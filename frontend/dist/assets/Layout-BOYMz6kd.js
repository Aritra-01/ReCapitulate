import {
  c as o,
  h as k,
  s as y,
  v,
  u as j,
  w as N,
  b as w,
  j as e,
  X as M,
  N as L,
  d as m,
  O,
  t as h,
} from "./index-Aryenn0N.js";
import { f as C } from "./useAuth-Bii7z113.js";
import { A as x } from "./Avatar-OhluLFv6.js";
import { D as S, a as z, b as D, c as g, d as A } from "./Dropdown-Dq0OMj8n.js";
import { B } from "./book-open-Bxhjet_J.js";
import { B as T } from "./bar-chart-3-oKAGatyH.js";
import { C as E } from "./clock-DhAdLFMu.js";
import { B as I } from "./bookmark-DpkLRQEL.js";
import { F as R } from "./file-text-DGIZOOa_.js";
import { A as F } from "./award-Cdx-Xquj.js";
import { C as P } from "./chevron-down-R88EDf7h.js";
import { U } from "./user-BrF6Q3OM.js";
import "./useQuery-DdM_cTE_.js";
import "./useMutation-Cl7uapVx.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const V = o("LayoutDashboard", [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  [
    "rect",
    { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" },
  ],
  [
    "rect",
    { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" },
  ],
  [
    "rect",
    { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" },
  ],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const W = o("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const H = o("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _ = o("Settings", [
    [
      "path",
      {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ]),
  p = k()(
    y(
      (r) => ({
        theme: "system",
        sidebarOpen: !0,
        mobileMenuOpen: !1,
        setTheme: (s) => r({ theme: s }),
        toggleSidebar: () => r((s) => ({ sidebarOpen: !s.sidebarOpen })),
        setSidebarOpen: (s) => r({ sidebarOpen: s }),
        toggleMobileMenu: () =>
          r((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
        setMobileMenuOpen: (s) => r({ mobileMenuOpen: s }),
      }),
      { name: "ui-storage", storage: v(() => localStorage) },
    ),
  ),
  q = [
    { name: "Dashboard", href: "/dashboard", icon: V },
    { name: "Exams", href: "/exams", icon: B },
    { name: "Progress", href: "/progress", icon: T },
    { name: "SRS Review", href: "/srs", icon: E },
    { name: "Bookmarks", href: "/bookmarks", icon: I },
    { name: "Notes", href: "/notes", icon: R },
    { name: "Achievements", href: "/achievements", icon: F },
    { name: "Settings", href: "/settings", icon: _ },
  ];
function oe() {
  const r = j(),
    s = N(),
    { user: a } = w(),
    { mobileMenuOpen: d, setMobileMenuOpen: i, theme: l } = p(),
    u = C(),
    b = async () => {
      try {
        (await u.mutateAsync(),
          h({
            title: "Logged out",
            description: "You have been successfully logged out",
            variant: "success",
          }),
          r("/login"));
      } catch {
        h({
          title: "Error",
          description: "Failed to logout",
          variant: "danger",
        });
      }
    },
    f = () => {
      const t = ["light", "dark", "system"],
        n = t.indexOf(l),
        c = t[(n + 1) % t.length];
      (p.getState().setTheme(c),
        document.documentElement.classList.remove("light", "dark"),
        c === "dark" ||
        (c === "system" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
          ? document.documentElement.classList.add("dark")
          : document.documentElement.classList.add("light"));
    };
  return e.jsxs("div", {
    className: "min-h-screen bg-background",
    children: [
      d &&
        e.jsx("div", {
          className: "fixed inset-0 z-40 bg-black/50 lg:hidden",
          onClick: () => i(!1),
          "aria-hidden": "true",
        }),
      e.jsxs("aside", {
        className: m(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transition-transform duration-300 ease-in-out",
          "flex flex-col",
          d ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ),
        "aria-label": "Main navigation",
        children: [
          e.jsxs("div", {
            className:
              "flex h-16 items-center justify-between px-4 border-b border-border",
            children: [
              e.jsx("h1", {
                className: "text-xl font-bold text-primary",
                children: "ReCapitulate",
              }),
              e.jsx("button", {
                className: "lg:hidden p-2 rounded-lg hover:bg-accent",
                onClick: () => i(!1),
                "aria-label": "Close sidebar",
                children: e.jsx(M, { className: "h-5 w-5" }),
              }),
            ],
          }),
          e.jsx("nav", {
            className: "flex-1 p-4 space-y-1 overflow-y-auto",
            "aria-label": "Main",
            children: q.map((t) => {
              const n =
                s.pathname === t.href || s.pathname.startsWith(t.href + "/");
              return e.jsxs(
                L,
                {
                  to: t.href,
                  className: m(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    n
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  ),
                  "aria-current": n ? "page" : void 0,
                  children: [
                    e.jsx(t.icon, {
                      className: "h-5 w-5 flex-shrink-0",
                      "aria-hidden": "true",
                    }),
                    t.name,
                  ],
                },
                t.name,
              );
            }),
          }),
          e.jsx("div", {
            className: "p-4 border-t border-border",
            children: e.jsxs("div", {
              className: "flex items-center gap-3 px-3 py-2",
              children: [
                e.jsx(x, {
                  src: a == null ? void 0 : a.avatar_url,
                  name: a == null ? void 0 : a.name,
                  size: "md",
                }),
                e.jsxs("div", {
                  className: "flex-1 min-w-0",
                  children: [
                    e.jsx("p", {
                      className: "text-sm font-medium truncate",
                      children: a == null ? void 0 : a.name,
                    }),
                    e.jsx("p", {
                      className: "text-xs text-muted-foreground truncate",
                      children: a == null ? void 0 : a.email,
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
      e.jsxs("div", {
        className: "lg:pl-64 transition-all duration-300",
        children: [
          e.jsx("header", {
            className:
              "sticky top-0 z-30 h-16 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border",
            children: e.jsxs("div", {
              className:
                "flex h-full items-center justify-between px-4 lg:px-6",
              children: [
                e.jsx("div", {
                  className: "flex items-center gap-4",
                  children: e.jsx("button", {
                    className: "lg:hidden p-2 rounded-lg hover:bg-accent",
                    onClick: () => i(!0),
                    "aria-label": "Open menu",
                    children: e.jsx(H, { className: "h-5 w-5" }),
                  }),
                }),
                e.jsxs("div", {
                  className: "flex items-center gap-2 lg:gap-4",
                  children: [
                    e.jsx("button", {
                      onClick: f,
                      className:
                        "p-2 rounded-lg hover:bg-accent transition-colors",
                      "aria-label": "Toggle theme",
                      children:
                        l === "dark" ||
                        (l === "system" &&
                          window.matchMedia("(prefers-color-scheme: dark)")
                            .matches)
                          ? e.jsx("svg", {
                              className: "h-5 w-5",
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              children: e.jsx("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z",
                              }),
                            })
                          : e.jsx("svg", {
                              className: "h-5 w-5",
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              children: e.jsx("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z",
                              }),
                            }),
                    }),
                    e.jsxs(S, {
                      children: [
                        e.jsxs(z, {
                          className:
                            "flex items-center gap-2 p-1.5 rounded-lg hover:bg-accent transition-colors",
                          children: [
                            e.jsx(x, {
                              src: a == null ? void 0 : a.avatar_url,
                              name: a == null ? void 0 : a.name,
                              size: "sm",
                            }),
                            e.jsx("span", {
                              className: "hidden sm:block text-sm font-medium",
                              children: a == null ? void 0 : a.name,
                            }),
                            e.jsx(P, { className: "h-4 w-4" }),
                          ],
                        }),
                        e.jsxs(D, {
                          className: "w-48",
                          align: "end",
                          children: [
                            e.jsxs(g, {
                              onClick: () => r("/profile"),
                              children: [
                                e.jsx(U, { className: "h-4 w-4 mr-2" }),
                                " Profile",
                              ],
                            }),
                            e.jsx(A, {}),
                            e.jsxs(g, {
                              onClick: b,
                              destructive: !0,
                              children: [
                                e.jsx(W, { className: "h-4 w-4 mr-2" }),
                                " Log out",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          e.jsx("main", {
            className: "p-4 lg:p-6",
            role: "main",
            "aria-label": "Page content",
            children: e.jsx(O, {}),
          }),
        ],
      }),
    ],
  });
}
export { oe as Layout };
