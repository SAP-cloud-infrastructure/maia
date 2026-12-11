// SPDX-FileCopyrightText: 2026 SAP SE or an SAP affiliate company
// SPDX-License-Identifier: Apache-2.0

import { loginRedirectURL } from "./loginRedirect";

const query = { pathname: "/ui/query", search: "?g0.expr=up&g0.tab=graph" };
const returnTo = encodeURIComponent("/ui/query?g0.expr=up&g0.tab=graph");

describe("loginRedirectURL", () => {
  test("uses the domain cookie from an earlier login", () => {
    expect(loginRedirectURL("ccadmin", "monsoon3", query)).toBe(`/ccadmin?returnTo=${returnTo}`);
  });

  test("falls back to the server's default user domain without a cookie", () => {
    expect(loginRedirectURL(undefined, "monsoon3", query)).toBe(`/monsoon3?returnTo=${returnTo}`);
    expect(loginRedirectURL("", "monsoon3", query)).toBe(`/monsoon3?returnTo=${returnTo}`);
  });

  test("falls back to Default when no default domain is injected", () => {
    expect(loginRedirectURL(undefined, "", query)).toBe(`/Default?returnTo=${returnTo}`);
    expect(loginRedirectURL(undefined, "DEFAULT_USER_DOMAIN_PLACEHOLDER", query)).toBe(
      `/Default?returnTo=${returnTo}`
    );
  });

  test("keeps the current page and query as returnTo", () => {
    expect(loginRedirectURL("monsoon3", "monsoon3", { pathname: "/ui/alerts", search: "" })).toBe(
      `/monsoon3?returnTo=${encodeURIComponent("/ui/alerts")}`
    );
  });
});
