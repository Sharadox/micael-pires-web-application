/**
 * Signing in on micaelpires.com: people sign in with their Sharadox account, at account.sharadox.com (owner's decision,
 * 2026-12-25), and the session then holds on every micaelpires.com site. `signIn` is the one switch for the bar's Sign
 * In button: off until account.sharadox.com answers (it would lead nowhere before), then on.
 */
export const ACCOUNT = {
  signIn: false,
  /** Where signing in happens; `?return=` brings the visitor back to the page they left. */
  signInUrl: "https://account.sharadox.com",
  label: { en: "Sign In", pt: "Iniciar Sessão" },
} as const;
