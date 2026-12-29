// Mytko Assistant's task tools (assistant.js) against a real, disposable PostgreSQL: every change is seen through the
// app's own API, and every "Cofnij" puts the task back. Same database contract as integration.test.js (skipped unless
// the TEST_* URLs are set).
const { test, describe, before, after, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const path = require("node:path");
const express = require("express");

const { createPool, runMigrations, listMigrations } = require("../kit");
const { startApp, SAME_ORIGIN_JSON } = require("./support");
const { createTasksAssistant } = require("../assistant");

const OWNER_URL = process.env.TEST_MIGRATION_DATABASE_URL;
const APP_URL = process.env.TEST_DATABASE_URL;
const APP_ROLE = process.env.TEST_APP_DB_ROLE || "tasks_app";
const MIGRATIONS_DIR = path.join(__dirname, "..", "drizzle");
const VERSIONS = listMigrations(MIGRATIONS_DIR).map(m => m.hash);
const TOKEN = "a-long-random-assistant-token-0123456789";

const skip = !OWNER_URL || !APP_URL ? "TEST_MIGRATION_DATABASE_URL / TEST_DATABASE_URL not set" : false;

describe("Mytko Assistant: task tools", { skip, concurrency: false }, () => {
  let owner;
  let appPool;
  let ctx;
  let assistant;

  before(async () => {
    for (const url of [OWNER_URL, APP_URL]) {
      const parsed = new URL(url);
      if (!["localhost", "127.0.0.1", "::1", "db"].includes(parsed.hostname) || !/test/.test(parsed.pathname)) {
        throw new Error(`Refusing to run destructive tests against ${parsed.hostname}${parsed.pathname}`);
      }
    }
    owner = createPool({ connectionString: OWNER_URL, max: 2, statementTimeoutMs: 0 });
    appPool = createPool({ connectionString: APP_URL, max: 5 });
    const app = express();
    app.use("/api/assistant", express.json(), createTasksAssistant({ pool: appPool,
      config: { assistant: { tokenHash: crypto.createHash("sha256").update(TOKEN).digest("hex") } }, now: () => new Date("2026-11-12T10:00:00Z") }));
    assistant = await new Promise(resolve => { const server = app.listen(0, "127.0.0.1", () => resolve(server)); });
  });

  after(async () => {
    if (ctx) await ctx.close();
    await new Promise(resolve => assistant.close(resolve));
    await appPool.end();
    await owner.end();
  });

  beforeEach(async () => {
    await owner.query(`DROP TABLE IF EXISTS public.push_log, public.push_subscriptions, public.avatars, public.space_invites, public.space_members, public.app_settings, public.goals, public.meeting_briefs, public.mail_messages, public.users, public.clients, public.calendar_events, public.calendar_accounts, public.auth_sessions, public.task_history, public.task_time_entries, public.task_subtasks, public.task_notes,
      public.task_labels, public.tasks, public.projects, public.spaces, public.assignees, public.categories CASCADE`);
    await owner.query("DROP SCHEMA IF EXISTS drizzle CASCADE");
    await runMigrations(owner, { dir: MIGRATIONS_DIR, appRole: APP_ROLE, log: () => {} });
    if (ctx) await ctx.close();
    ctx = await startApp({ pool: appPool, migrationVersions: VERSIONS });
  });

  const call = async (url, method = "GET", body) => {
    const res = await ctx.request(url, method === "GET" ? {} : { method, headers: SAME_ORIGIN_JSON, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  const ask = async (path, body) => {
    const res = await fetch(`http://127.0.0.1:${assistant.address().port}/api/assistant${path}`, { method: body === undefined ? "GET" : "POST",
      headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  const run = (tool, input) => ask("/run", { tool, input });
  const undo = token => ask("/undo", { undo: token });
  const task = async id => (await call("/api/tasks")).body.find(t => t.id === id);
  const newTask = async (title, extra = {}) => (await call("/api/tasks", "POST", { title, date: "2026-11-12", ...extra })).body;
  const column = async status => (await call("/api/tasks")).body.filter(t => t.status === status).sort((a, b) => Number(a.position) - Number(b.position) || a.id - b.id).map(t => t.id);

  test("tasks.add_task: the same task as the app's form makes for that day (its deadline, the calendar's day), with its \"created\" entry; Cofnij deletes it", async () => {
    const space = (await call("/api/spaces", "POST", { name: "Dom", color: "#16a34a" })).body;
    await call("/api/projects", "POST", { name: "Remont", color: "#16a34a", spaceId: space.id });
    const form = await newTask("Kupić farbę", { dueDate: "2026-11-18", priority: "P1", spaceId: space.id });
    const said = await run("tasks.add_task", { title: "Kupić olej", date: "2026-11-18", priority: "P1", space: "dom" });
    assert.equal(said.status, 200, JSON.stringify(said.body));
    assert.equal(said.body.summary, "Zadanie: Kupić olej · 2026-11-18 · Dom · P1");
    const voice = await task(said.body.data.id);
    for (const key of ["date", "dueDate", "status", "priority", "spaceId", "projectId", "completed", "description"]) assert.deepEqual(voice[key], form[key], key);
    const history = (await call(`/api/tasks/${voice.id}/history`)).body;
    assert.deepEqual(history.map(h => [h.field, h.newValue, h.actor]), [["created", "Kupić olej", "owner"]]);
    assert.deepEqual(await undo(said.body.undo), { status: 200, body: { summary: "Cofnięto zadanie: Kupić olej" } });
    assert.equal(await task(voice.id), undefined);
    const plain = await run("tasks.add_task", { title: "Kupić chleb" });
    assert.deepEqual([(await task(plain.body.data.id)).dueDate, (await task(plain.body.data.id)).date], [null, form.date], "no day said: none, as the form left empty");
  });

  test("two spaces with a project of the same name: the space said with it decides, for adding, listing and moving", async () => {
    const home = (await call("/api/spaces", "POST", { name: "Dom", color: "#16a34a" })).body;
    const family = (await call("/api/spaces", "POST", { name: "Dom rodzinny", color: "#0ea5e9" })).body;
    const project = async (name, space) => (await call("/api/projects", "POST", { name, color: "#16a34a", spaceId: space.id })).body;
    const here = await project("Ogród", home), there = await project("Ogród", family);
    await project("Dach", family);

    const added = await run("tasks.add_task", { title: "Posadzić róże", project: "ogród", space: "Dom rodzinny" });
    assert.equal(added.status, 200, JSON.stringify(added.body));
    assert.deepEqual([(await task(added.body.data.id)).projectId, (await task(added.body.data.id)).spaceId], [there.id, family.id]);
    const other = (await run("tasks.add_task", { title: "Skosić trawę", project: "ogród", space: "dom" })).body.data.id;
    assert.equal((await task(other)).projectId, here.id);
    assert.deepEqual((await run("tasks.list", { project: "ogród", space: "dom rodzinny" })).body.data.tasks.map(t => t.id), [added.body.data.id]);
    assert.equal((await run("tasks.update_task", { task: "skosić", project: "ogród", space: "dom rodzinny" })).status, 200);
    assert.deepEqual([(await task(other)).projectId, (await task(other)).spaceId], [there.id, family.id]);

    // "Prywatne" said with a project is a space like any other: a private task never lands in a shared project of that name
    const priv = (await call("/api/spaces")).body.find(s => s.key === "private");
    const mine = await project("Ogród", priv);
    const own = await run("tasks.add_task", { title: "Kupić sekator", project: "ogród", space: "Prywatne" });
    assert.deepEqual([(await task(own.body.data.id)).projectId, (await task(own.body.data.id)).spaceId], [mine.id, priv.id]);
    const refused = await run("tasks.add_task", { title: "Sekret", project: "dach", space: "prywatne" });
    assert.deepEqual([refused.status, refused.body.message], [400, "Project \"Dach\" belongs to the space \"Dom rodzinny\""]);
    // no space said and more than one such project: a question back, not the first one found
    const which = await run("tasks.add_task", { title: "Podlać", project: "ogród" });
    assert.equal(which.status, 400);
    assert.match(which.body.message, /^Which project "Ogród"\? There is one in: .*Dom rodzinny/);

    // a name that only begins like the private space is a name: of a space and of a project
    const relatives = (await call("/api/spaces", "POST", { name: "Prywatne rodzinne", color: "#16a34a" })).body;
    const theirs = await project("Ogród", relatives), garden = await project("Private garden", relatives);
    const place = async input => { const answer = await run("tasks.add_task", { title: "Gdzie trafi", ...input }); assert.equal(answer.status, 200, JSON.stringify(answer.body));
      const row = await task(answer.body.data.id); return [row.spaceId, row.projectId]; };
    assert.deepEqual(await place({ project: "ogród", space: "Prywatne rodzinne" }), [relatives.id, theirs.id]);
    assert.deepEqual(await place({ space: "Prywatne rodzinne" }), [relatives.id, null]);
    assert.deepEqual(await place({ project: "Private garden" }), [relatives.id, garden.id]);
    assert.deepEqual(await place({ project: "Private garden", space: "Prywatne rodzinne" }), [relatives.id, garden.id]);
    assert.deepEqual(await place({ project: "prywatne" }), [priv.id, null], "said as the project: no project, the private space");
    assert.deepEqual(await place({ space: "prywatnej" }), [priv.id, null]);
    // even when a shared space or a project has exactly that name: what is private is never published
    const trap = (await call("/api/spaces", "POST", { name: "Private", color: "#16a34a", shared: true })).body;
    await project("Prywatne", trap);
    const secret = (await run("tasks.add_task", { title: "Tajna sprawa", project: "Ogród", space: "Prywatne" })).body.data.id;
    const mineAgain = async () => assert.equal((await run("tasks.update_task", { task: "tajna sprawa", project: "ogród", space: "Prywatne" })).status, 200);
    for (const input of [{ space: "private" }, { project: "prywatne" }, { project: "prywatne", space: "prywatne" }]) {
      assert.deepEqual(await place(input), [priv.id, null], JSON.stringify(input));
      const moved = await run("tasks.update_task", { task: "tajna sprawa", ...input });
      if (input.project) assert.equal(moved.status, 200, JSON.stringify(moved.body));
      assert.equal((await task(secret)).spaceId, priv.id, JSON.stringify(input));
      if (input.project) assert.equal((await task(secret)).projectId, null, JSON.stringify(input));
      await mineAgain();
    }
    // a project that only begins with the word is a project; the words with "space" are the private space; another private
    // expression is never guessed into a shared space that happens to begin with it
    const bank = await project("ПриватБанк", home);
    const team = (await call("/api/spaces", "POST", { name: "Private Space Team", color: "#16a34a", shared: true })).body;
    assert.deepEqual(await place({ project: "приватбанк" }), [home.id, bank.id]);
    assert.equal((await run("tasks.update_task", { task: "tajna sprawa", project: "ПриватБанк" })).status, 200);
    assert.equal((await task(secret)).projectId, bank.id);
    await mineAgain();
    for (const space of ["private space", "przestrzeń prywatna", "Prywatnej", "приватний простір", "особистому"]) assert.deepEqual(await place({ space }), [priv.id, null], space);
    // every form of the words, also when a shared space or a project has exactly that name: adding and changing
    const forms = ["приватною", "особистою", "privately", "приват", "prywat", "privat", "особист", "prywatność", "prywatnosc", "przestrzen prywatna", "приватність", "особистості", "privacy", "приватнім", "особистих", "prywatną", "prywatnymi"];
    for (const [k, form] of forms.entries()) {
      if (k < 13) { await call("/api/spaces", "POST", { name: form, color: "#16a34a", shared: true }); await project(form, trap); }
      for (const input of [{ space: form }, { project: form }]) {
        assert.deepEqual(await place(input), [priv.id, null], JSON.stringify(input));
        assert.equal((await run("tasks.update_task", { task: "tajna sprawa", ...input, priority: "P1" })).status, 200, JSON.stringify(input));
        assert.equal((await task(secret)).spaceId, priv.id, JSON.stringify(input));
        const listed = await run("tasks.list", input);
        assert.equal(listed.status, 200, JSON.stringify(input));
        assert.ok(listed.body.data.tasks.length && listed.body.data.tasks.every(row => row.space === priv.name), JSON.stringify(listed.body));
      }
    }
    assert.deepEqual((await run("tasks.list", { project: "приватбанк" })).body.data.tasks.map(row => row.project), ["ПриватБанк"]);
    await mineAgain();
    await call("/api/spaces", "POST", { name: "My Privat Team", color: "#16a34a", shared: true });
    await call("/api/spaces", "POST", { name: "Мій приват разом", color: "#16a34a", shared: true });
    await project("Mój prywat razem", trap);
    for (const input of [{ space: "private space te" }, { space: "my private" }, { space: "my privat" }, { project: "mój prywat" }, { space: "мій приват" }, { project: "приватб" }]) {
      assert.equal((await run("tasks.add_task", { title: "Nie zapisuj", ...input })).status, 400, JSON.stringify(input));
      assert.equal((await run("tasks.update_task", { task: "tajna sprawa", ...input })).status, 400, JSON.stringify(input));
      assert.equal((await run("tasks.list", input)).status, 400, JSON.stringify(input));
    }
    assert.deepEqual(await place({ space: "private space team" }), [team.id, null], "the exact name");
    // the private word as the project with a shared space: a contradiction, refused by every tool, nothing written
    for (const [tool, input] of [["add_task", { title: "Nie zapisuj" }], ["update_task", { task: "tajna sprawa" }], ["list", {}]]) {
      const answer = await run(`tasks.${tool}`, { ...input, project: "prywatne", space: "Dom" });
      assert.equal(answer.status, 400, `${tool} ${JSON.stringify(answer.body)}`);
      assert.match(answer.body.message, /^"prywatne" is the owner's private space, not a project in "Dom"/);
    }
    assert.deepEqual([(await task(secret)).spaceId, (await task(secret)).projectId], [priv.id, mine.id]);

    // the exact name wins over a longer one that happens to be here; two of the same name are refused and nothing is written
    await project("Dach garażu", home);
    await project("Taras", home); await project("Taras", home);
    await call("/api/spaces", "POST", { name: "Działka", color: "#16a34a" }); await call("/api/spaces", "POST", { name: "Działka", color: "#0ea5e9" });
    const before = (await call("/api/tasks")).body.length;
    for (const [input, message] of [[{ project: "dach", space: "Dom" }, /^Project "Dach" belongs to the space "Dom rodzinny"$/],
      [{ project: "taras", space: "Dom" }, /^There are 2 projects named "Taras"/], [{ project: "taras" }, /^There are 2 projects named "Taras"/], [{ space: "działka" }, /^There are 2 spaces named "Działka"/]]) {
      const answer = await run("tasks.add_task", { title: "Nie zapisuj", ...input });
      assert.equal(answer.status, 400, JSON.stringify(answer.body));
      assert.match(answer.body.message, message);
      assert.equal((await run("tasks.update_task", { task: "róże", ...input })).status, 400);
    }
    assert.equal((await call("/api/tasks")).body.length, before);
    assert.equal((await task(added.body.data.id)).projectId, there.id, "not moved either");
    assert.equal((await run("tasks.add_task", { title: "Naprawić bramę", project: "dach gar", space: "Dom" })).status, 200, "a part of the name is enough when it is clear");

    // "Dom" is not "Dom rodzinny": a project that is only there is refused, nothing lands in the wrong space
    const wrong = await run("tasks.add_task", { title: "Naprawić rynnę", project: "dach", space: "Dom" });
    assert.deepEqual([wrong.status, wrong.body.message], [400, "Project \"Dach\" belongs to the space \"Dom rodzinny\""]);
  });

  test("tasks.list: open tasks with ids, a day, a range, a column, a project, words", async () => {
    const space = (await call("/api/spaces", "POST", { name: "Dom", color: "#16a34a" })).body;
    const project = (await call("/api/projects", "POST", { name: "Remont", color: "#16a34a", spaceId: space.id })).body;
    const oil = await newTask("Kupić olej", { dueDate: "2026-11-14", priority: "P1" });
    const paint = await newTask("Kupić farbę", { projectId: project.id, description: "biała, matowa" });
    const call1 = await newTask("Zadzwonić do Ani", { status: "done" });
    const plan = await newTask("Nauczyć się japońskiego", { status: "planned", dueDate: "2031-11-12" });

    const all = await run("tasks.list", {});
    assert.equal(all.status, 200, JSON.stringify(all.body));
    assert.deepEqual(all.body.data.tasks.map(t => t.id), [paint.id, oil.id], "open: not done, not a long-term plan; by day");
    assert.deepEqual(all.body.data.tasks[1], { id: oil.id, title: "Kupić olej", status: "todo", date: "2026-11-12", dueDate: "2026-11-14", priority: "P1", space: "Prywatne", project: null });
    assert.equal(all.body.summary, "Zadania (2): Kupić farbę (ToDo, bez terminu, Dom › Remont); ❗ Kupić olej (ToDo, termin 2026-11-14, Prywatne)");
    assert.deepEqual((await run("tasks.list", { date: "2026-11-14" })).body.data.tasks.map(t => t.id), [oil.id], "the deadline, not the day it was written");
    assert.deepEqual((await run("tasks.list", { from: "2026-11-09", to: "2026-11-13" })).body.data.tasks.map(t => t.id), [], "a task without a deadline is on no day");
    // the database finishes it now, whatever day the assistant believes it is
    const finishedOn = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Warsaw" });
    const done = await run("tasks.list", { status: "done", date: finishedOn });
    assert.deepEqual(done.body.data.tasks.map(t => t.id), [call1.id], "finished that day");
    assert.deepEqual((await run("tasks.list", { status: "planned" })).body.data.tasks.map(t => t.id), [plan.id]);
    assert.equal((await run("tasks.list", { status: "all" })).body.data.total, 4);
    const inProject = await run("tasks.list", { project: "remont" });
    assert.equal(inProject.body.summary, "Zadania (1): Kupić farbę (ToDo, bez terminu)");
    assert.deepEqual((await run("tasks.list", { space: "prywatne" })).body.data.tasks.map(t => t.id), [oil.id]);
    assert.deepEqual((await run("tasks.list", { query: "MATOWA" })).body.data.tasks.map(t => t.id), [paint.id], "the description too");
    assert.equal((await run("tasks.list", { query: "nic takiego" })).body.summary, "Brak takich zadań.");
    assert.equal((await run("tasks.list", { date: "2026-11-12", from: "2026-11-01" })).status, 400);
    assert.equal((await run("tasks.list", { from: "2026-11-13", to: "2026-11-01" })).status, 400);
  });

  test("tasks.set_status: done, back, every column; by title; Cofnij puts it back where it was, only while it is there", async () => {
    const oil = await newTask("Kupić olej");
    const paint = await newTask("Kupić farbę");
    const bread = await newTask("Chleb");
    assert.deepEqual(await column("todo"), [oil.id, paint.id, bread.id]);

    const ambiguous = await run("tasks.set_status", { task: "kupić", status: "done" });
    assert.equal(ambiguous.status, 400);
    assert.match(ambiguous.body.message, new RegExp(`^Which task\\? ${oil.id}: Kupić olej \\(ToDo, bez terminu\\); ${paint.id}: Kupić farbę`));
    assert.equal((await run("tasks.set_status", { task: "kosmos", status: "done" })).status, 404);

    const finished = await run("tasks.set_status", { task: "kupić ol", status: "done" });
    assert.equal(finished.status, 200, JSON.stringify(finished.body));
    assert.equal(finished.body.summary, "„Kupić olej” → Zakończone");
    let row = await task(oil.id);
    assert.deepEqual([row.status, row.completed, Boolean(row.completedAt)], ["done", true, true]);
    const history = (await call(`/api/tasks/${oil.id}/history`)).body;
    assert.deepEqual([history[0].field, history[0].oldValue, history[0].newValue, history[0].actor], ["status", "todo", "done", "owner"]);
    assert.equal((await run("tasks.set_status", { task: String(oil.id), status: "done" })).body.summary, "„Kupić olej” jest już w kolumnie Zakończone");

    assert.deepEqual(await undo(finished.body.undo), { status: 200, body: { summary: "Cofnięto: „Kupić olej” → ToDo" } });
    row = await task(oil.id);
    assert.deepEqual([row.status, row.completed, row.completedAt], ["todo", false, null]);
    assert.deepEqual(await column("todo"), [oil.id, paint.id, bread.id], "back before the task that was below it");
    assert.equal((await undo(finished.body.undo)).status, 409, "no longer as the assistant left it");

    // a finished task back to the board: "przywróć z zrobionych"; the done one is not taken for the open one
    await call("/api/tasks/move", "POST", { id: bread.id, status: "done", beforeId: null, expected: (await call("/api/tasks")).body.map(t => ({ id: t.id, status: t.status, position: Number(t.position) })) });
    await newTask("Chleb");
    const back = await run("tasks.set_status", { task: "chleb", status: "todo" });
    assert.equal(back.status, 200, JSON.stringify(back.body));
    assert.equal((await task(bread.id)).status, "todo", "the one that is not there yet");

    for (const status of ["in_progress", "needs_review", "planned", "todo"]) {
      const moved = await run("tasks.set_status", { task: String(paint.id), status });
      assert.equal(moved.status, 200, status);
      assert.equal((await task(paint.id)).status, status);
    }
    const started = await run("tasks.set_status", { task: "farbę", status: "in_progress" });
    await call(`/api/tasks/${paint.id}/timer/start`, "POST", {});
    await run("tasks.set_status", { task: "farbę", status: "done" });
    assert.equal((await task(paint.id)).timerStartedAt, null, "leaving in progress stops the timer, as on the board");
    assert.equal((await undo(started.body.undo)).status, 409, "moved on since");
  });

  test("tasks.update_task: title, deadline, priority, description, project, space, assignee; Cofnij puts every value back", async () => {
    const space = (await call("/api/spaces", "POST", { name: "Dom", color: "#16a34a" })).body;
    const project = (await call("/api/projects", "POST", { name: "Remont", color: "#16a34a", spaceId: space.id })).body;
    const ania = (await call("/api/assignees", "POST", { name: "Ania", color: "#16a34a" })).body;
    const oil = await newTask("Kupić olej", { dueDate: "2026-11-14", description: "5W30" });
    const original = await task(oil.id);

    const changed = await run("tasks.update_task", { task: "olej", title: "Kupić olej silnikowy", dueDate: "2026-11-20", priority: "P0",
      description: "5W40", project: "remont", assignee: "ania" });
    assert.equal(changed.status, 200, JSON.stringify(changed.body));
    assert.equal(changed.body.summary, "Zmieniono „Kupić olej”: tytuł: Kupić olej silnikowy · termin 2026-11-20 · P0 · nowy opis · Dom › Remont · wykonawca: Ania");
    let row = await task(oil.id);
    assert.deepEqual([row.title, row.dueDate, row.priority, row.description, row.spaceId, row.projectId, row.assigneeId],
      ["Kupić olej silnikowy", "2026-11-20", "P0", "5W40", space.id, project.id, ania.id]);
    const fields = (await call(`/api/tasks/${oil.id}/history`)).body.map(h => h.field).sort();
    assert.deepEqual(fields, ["assignee_id", "created", "description", "due_date", "priority", "project_id", "space_id", "title"]);

    assert.deepEqual(await undo(changed.body.undo), { status: 200, body: { summary: "Cofnięto zmiany: Kupić olej silnikowy" } });
    row = await task(oil.id);
    for (const key of ["title", "dueDate", "priority", "description", "projectId", "assigneeId"]) assert.deepEqual(row[key], original[key], key);
    assert.equal(row.spaceId, original.spaceId ?? (await call("/api/spaces")).body.find(s => s.key === "private").id, "the private space");

    const none = await run("tasks.update_task", { task: "olej", dueDate: "none", assignee: "me" });
    assert.equal(none.status, 200, JSON.stringify(none.body));
    row = await task(oil.id);
    assert.equal(row.dueDate, null);
    assert.equal(row.assigneeId, (await call("/api/assignees")).body.find(a => a.self).id);
    await call(`/api/tasks/${oil.id}`, "PATCH", { dueDate: "2026-12-01" });
    assert.equal((await undo(none.body.undo)).status, 409, "the owner changed it since");
    assert.equal((await task(oil.id)).dueDate, "2026-12-01");

    const moved = await run("tasks.update_task", { task: "olej", space: "dom" });
    assert.equal(moved.body.summary, "Zmieniono „Kupić olej”: Dom");
    assert.equal((await task(oil.id)).spaceId, space.id);
    assert.equal((await run("tasks.update_task", { task: "olej", project: "remont", space: "Praca" })).status, 400, "a project brings its own space");
    assert.equal((await run("tasks.update_task", { task: "olej" })).status, 400, "nothing to change");
    assert.equal((await run("tasks.update_task", { task: "olej", dueDate: "2026-02-30" })).status, 400, "a real day, as in the app");
    assert.equal((await run("tasks.update_task", { task: "olej", assignee: "Kasia" })).status, 400);
    assert.equal((await run("tasks.update_task", { task: "olej", priority: "P2" })).body.summary, "„Kupić olej”: bez zmian");
    const long = await call(`/api/tasks/${oil.id}`, "PATCH", { description: "x".repeat(3000) });
    assert.equal(long.status, 200);
    const shortened = await run("tasks.update_task", { task: "olej", description: "krótko" });
    assert.deepEqual([shortened.status, shortened.body.undo], [200, null], "a long old description does not fit Cofnij");
  });

  test("tasks.restore_task: an archived task back to ToDo, and back to the archive with Cofnij", async () => {
    const oil = await newTask("Kupić olej", { status: "done" });
    await owner.query("UPDATE tasks SET completed_at = now() - interval '40 days', archived_at = now() - interval '10 days' WHERE id = $1", [oil.id]);
    const archivedAt = (await owner.query("SELECT archived_at, completed_at, position FROM tasks WHERE id = $1", [oil.id])).rows[0];
    const missing = await run("tasks.set_status", { task: "olej", status: "todo" });
    assert.deepEqual([missing.status, missing.body.message], [404, "\"olej\" is in the archive (finished long ago): tasks.restore_task brings it back to ToDo"]);

    const restored = await run("tasks.restore_task", { task: "olej" });
    assert.equal(restored.status, 200, JSON.stringify(restored.body));
    assert.equal(restored.body.summary, "Przywrócono z archiwum: „Kupić olej” → ToDo");
    const row = await task(oil.id);
    assert.deepEqual([row.status, row.archivedAt], ["todo", null]);

    assert.deepEqual(await undo(restored.body.undo), { status: 200, body: { summary: "Cofnięto: „Kupić olej” wraca do archiwum" } });
    assert.equal(await task(oil.id), undefined, "off the board again");
    const again = (await owner.query("SELECT status, completed, archived_at, completed_at, position FROM tasks WHERE id = $1", [oil.id])).rows[0];
    assert.deepEqual([again.status, again.completed, again.archived_at.toISOString(), again.completed_at.toISOString(), again.position],
      ["done", true, archivedAt.archived_at.toISOString(), archivedAt.completed_at.toISOString(), archivedAt.position]);
    assert.equal((await undo(restored.body.undo)).status, 409);
    assert.equal((await call("/api/archive")).body.tasks.length, 1);
  });

  test("notes and subtasks: add, tick, untick; Cofnij removes or unticks while unchanged", async () => {
    const repair = await newTask("Remont łazienki");
    const note = await run("tasks.add_note", { task: "remont", text: "  Czekam na fachowca  " });
    assert.equal(note.status, 200, JSON.stringify(note.body));
    assert.deepEqual((await call(`/api/tasks/${repair.id}/notes`)).body.map(n => n.body), ["Czekam na fachowca"]);
    assert.deepEqual(await undo(note.body.undo), { status: 200, body: { summary: "Cofnięto notatkę do: Remont łazienki" } });
    assert.deepEqual((await call(`/api/tasks/${repair.id}/notes`)).body, []);
    const edited = await run("tasks.add_note", { task: "remont", text: "Pierwsza" });
    await call(`/api/tasks/${repair.id}/notes/${edited.body.data.id}`, "PATCH", { body: "Zmieniona" });
    assert.equal((await undo(edited.body.undo)).status, 409, "the owner edited the note");

    const paint = await run("tasks.add_subtask", { task: "remont", title: "Kupić farbę" });
    const tiles = await run("tasks.add_subtask", { task: "remont", title: "Kupić płytki" });
    assert.equal(paint.body.summary, "Podzadanie: Kupić farbę · do „Remont łazienki”");
    const ambiguous = await run("tasks.set_subtask", { task: "remont", subtask: "kupić" });
    assert.match(ambiguous.body.message, /^Which subtask\? \d+: Kupić farbę; \d+: Kupić płytki/);
    const ticked = await run("tasks.set_subtask", { task: "remont", subtask: "farb" });
    assert.equal(ticked.body.summary, "✓ Kupić farbę · „Remont łazienki”");
    let subtasks = (await call(`/api/tasks/${repair.id}/subtasks`)).body;
    assert.deepEqual(subtasks.map(s => [s.title, s.done]), [["Kupić farbę", true], ["Kupić płytki", false]]);
    assert.equal((await task(repair.id)).subtaskDoneCount, 1);
    assert.equal((await run("tasks.set_subtask", { task: "remont", subtask: "farb" })).body.summary, "Kupić farbę: już zrobione");
    assert.equal((await undo(paint.body.undo)).status, 409, "a done subtask is not taken away");
    assert.deepEqual(await undo(ticked.body.undo), { status: 200, body: { summary: "Cofnięto: Kupić farbę" } });
    assert.equal((await undo(ticked.body.undo)).status, 409);
    const unticked = await run("tasks.set_subtask", { task: "remont", subtask: "farb", done: false });
    assert.equal(unticked.body.summary, "Kupić farbę: już niezrobione");
    assert.deepEqual(await undo(tiles.body.undo), { status: 200, body: { summary: "Cofnięto podzadanie: Kupić płytki" } });
    subtasks = (await call(`/api/tasks/${repair.id}/subtasks`)).body;
    assert.deepEqual(subtasks.map(s => [s.title, s.done]), [["Kupić farbę", false]]);
    assert.equal((await run("tasks.set_subtask", { task: "olej", subtask: "x" })).status, 404);
  });

  test("the context: today, the spaces, projects and assignees the planner may name", async () => {
    await call("/api/spaces");
    const space = (await call("/api/spaces", "POST", { name: "Dom", color: "#16a34a" })).body;
    await call("/api/projects", "POST", { name: "Remont", color: "#16a34a", spaceId: space.id });
    await call("/api/assignees", "POST", { name: "Ania", color: "#16a34a" });
    await call("/api/tasks");
    const tools = (await ask("/tools")).body;
    assert.deepEqual(tools.tools.map(t => t.name), ["tasks.add_task", "tasks.today", "tasks.list", "tasks.set_status", "tasks.update_task",
      "tasks.restore_task", "tasks.add_note", "tasks.add_subtask", "tasks.set_subtask"]);
    const { tasks: open, ...context } = tools.context; // the open tasks too: Home's planner picks the one meant
    assert.ok(Array.isArray(open));
    assert.deepEqual({ ...context, spaces: [...context.spaces].sort() },
      { today: "2026-11-12", spaces: ["Dom", "Praca", "Prywatne"], projects: [{ name: "Remont", space: "Dom" }], assignees: ["Ania"] }, "spaces in the app's order");
  });
});
