/* Mytko Kit: light, dark or the device's own theme (0.40.0). A classic script, not a module: the page loads it in <head>
 * before its stylesheet, so the very first picture has the right colours (the CSP allows no inline script):
 *
 *   <script src="./vendor/mytko-kit/js/theme.js"></script>
 *
 * It sets data-theme ("light" | "dark") on <html>, keeps <meta name="theme-color"> on the colour around the app's frame,
 * follows the device while nothing is chosen, and does the clicks of shell.js: themeButton() (data-theme-toggle) and
 * themeBlock() (radios named "theme": system, light, dark). The choice stays on this device ("mytko-theme", the same key
 * in every Mytko app, each on its own address). globalThis.mytkoTheme: { choice(), set(choice) }.
 *
 * It also decides whether the start-up animation plays (0.41.0; ui.js startIntro): data-intro="play" on <html>, once per
 * opening of the app and never for a viewer who asked for less motion; otherwise the mark stands still. */
(() => {
  const KEY = "mytko-theme";
  const PAGE = { light: "#dbdacf", dark: "#0a0a0a" }; // --page of look-calm.css
  const device = globalThis.matchMedia?.("(prefers-color-scheme: dark)");
  let chosen = "system";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") chosen = saved;
  } catch { /* storage blocked: the device's theme, a choice lasts until the page closes */ }

  const now = () => (chosen === "system" ? (device && !device.matches ? "light" : "dark") : chosen);
  function apply() {
    document.documentElement.dataset.theme = now();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PAGE[now()]);
  }
  function set(choice) {
    chosen = choice === "light" || choice === "dark" ? choice : "system";
    try {
      if (chosen === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, chosen);
    } catch { /* as above */ }
    apply();
    for (const radio of document.querySelectorAll('input[name="theme"]')) radio.checked = radio.value === chosen;
  }

  globalThis.mytkoTheme = { choice: () => chosen, set };
  apply();
  try {
    if (sessionStorage.getItem("mytko.intro-seen") !== "1" && !globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.dataset.intro = "play";
  } catch { /* what was seen cannot be remembered: the still mark */ }
  device?.addEventListener?.("change", apply);
  document.addEventListener("click", event => {
    if (event.target.closest?.("[data-theme-toggle]")) set(now() === "dark" ? "light" : "dark");
  });
  document.addEventListener("change", event => {
    if (event.target.name === "theme" && event.target.type === "radio") set(event.target.value);
  });
})();
