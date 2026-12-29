// Types of oauth.js for apps in TypeScript (Website Factory imports it from ESM: named exports of a CommonJS module).
// Kept by hand: test/backend/oauth.test.js checks that it names exactly what oauth.js exports.
export type OAuthProvider = "google";
/**
 * denied: the person said no at the provider (or it could not go on); state: no cookie, a cookie not signed with the
 * secret or of another sign-in; expired: the cookie's time is up; exchange: the token endpoint failed or did not
 * answer; token: the id_token is missing or not for this client, issuer, time or nonce; unverified: no verified e-mail.
 */
export type OAuthError = "denied" | "state" | "expired" | "exchange" | "token" | "unverified";
/** The app's own small JSON object, carried through the provider in the signed cookie (e.g. the order's token). */
export type OAuthData = Record<string, unknown>;

export interface OAuthOptions {
  /** The app's id: the cookie is __Host-mytko-<appId>-oauth. */
  appId: string;
  provider?: OAuthProvider;
  clientId: string;
  clientSecret: string;
  /** The callback URL exactly as registered with the provider. */
  redirectUri: string;
  /** 32+ bytes, the app's own (e.g. OAUTH_SECRET): signs the transaction cookie. */
  secret: string | Buffer;
  /** An array or a space-separated string; default: the provider's (Google: openid email profile). */
  scopes?: string[] | string;
  fetchImpl?: typeof fetch;
  now?: () => number;
  /** How long the person has to sign in at the provider (default 10 minutes). */
  ttlMs?: number;
  /** The provider's endpoints instead of the kit's table (a local mock): https, or http on localhost. */
  authBase?: string;
  tokenUrl?: string;
}
export interface OAuthCookie { name: string; value: string; maxAgeSeconds: number }
export interface OAuthStart { url: string; cookie: OAuthCookie }
export interface OAuthSignedIn<D extends OAuthData = OAuthData> {
  ok: true;
  provider: OAuthProvider;
  /** Normalized like the e-mail code's (trimmed, lowercase). */
  email: string;
  emailVerified: true;
  name: string | null;
  /** https only, else null. */
  picture: string | null;
  /** The provider's stable id of the person (sub). */
  subject: string;
  returnTo: string;
  data: D;
}
export interface OAuthRefusal { ok: false; error: OAuthError; returnTo?: string }
export type OAuthAnswer<D extends OAuthData = OAuthData> = OAuthSignedIn<D> | OAuthRefusal;

export interface OAuth {
  readonly provider: OAuthProvider;
  readonly cookieName: string;
  readonly ttlMs: number;
  /** Throws when data is not an object or makes the cookie bigger than ~3 KB. */
  start(options?: { returnTo?: string; data?: OAuthData }): OAuthStart;
  finish<D extends OAuthData = OAuthData>(input: {
    query: { code?: unknown; state?: unknown; error?: unknown };
    cookie: string | null | undefined;
  }): Promise<OAuthAnswer<D>>;
}

export function createOAuth(options: OAuthOptions): OAuth;
export function oauthCookieName(appId: string): string;
/** name=value; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=… */
export function oauthCookieHeader(name: string, value: string, maxAgeSeconds: number): string;
/** The same cookie with Max-Age=0. */
export function oauthClearCookieHeader(name: string): string;
/** A path of this site ("/x?y=1"), else fallback ("/"). */
export function safeReturnTo(value: unknown, fallback?: string): string;
export const OAUTH_PROVIDERS: readonly OAuthProvider[];
