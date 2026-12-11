// SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company
// SPDX-License-Identifier: Apache-2.0

// MAIA: builds the login URL for a UI session without a valid token.
// The domain comes from the X-User-Domain-Name cookie of an earlier login, else
// from the server's configured default user domain (injected into index.html).
// The current page is passed as returnTo so the user lands on it after login.
const DEFAULT_DOMAIN_PLACEHOLDER = "DEFAULT_USER_DOMAIN_PLACEHOLDER";

export function loginRedirectURL(
  cookieDomain: string | undefined,
  defaultDomain: string,
  location: { pathname: string; search: string }
): string {
  // The placeholder survives only when index.html was not served by Maia (dev server).
  const fallback = defaultDomain === DEFAULT_DOMAIN_PLACEHOLDER ? "" : defaultDomain;
  // || (not ??) so that an empty domain never yields a protocol-relative "//" URL.
  const domain = cookieDomain || fallback || "Default";
  const returnTo = location.pathname + location.search;
  return `/${encodeURIComponent(domain)}?returnTo=${encodeURIComponent(returnTo)}`;
}
