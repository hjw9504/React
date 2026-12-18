export function getIdpRedirect(value: unknown): string {
  const fallback = "/sns/mypage";
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }

  try {
    const url = new URL(value, window.location.origin);
    return url.origin === window.location.origin ? url.href : fallback;
  } catch {
    return fallback;
  }
}

const pendingKey = "idp_redirect";

export function rememberIdpRedirect(provider: string, redirect: string | null) {
  sessionStorage.removeItem(pendingKey);
  if (redirect) {
    const expires = Date.now() + 10 * 60 * 1000;
    sessionStorage.setItem(pendingKey, JSON.stringify({provider, redirect, expires}));
  }
}

export function takeIdpRedirect(provider: string, redirect: string | null): string | null {
  const stored = sessionStorage.getItem(pendingKey);
  sessionStorage.removeItem(pendingKey);
  if (redirect !== null || !stored) return redirect;

  try {
    const pending = JSON.parse(stored);
    return pending.provider === provider && pending.expires > Date.now()
      ? pending.redirect
      : null;
  } catch {
    return null;
  }
}
