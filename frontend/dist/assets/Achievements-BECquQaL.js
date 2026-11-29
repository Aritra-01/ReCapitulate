import {
  c as m,
  l as z,
  m as $,
  a as Q,
  r as P,
  j as e,
  n as u,
  C as p,
  d as h,
  f as j,
  t as E,
} from "./index-Aryenn0N.js";
import { u as J } from "./useQuery-DdM_cTE_.js";
import { u as W } from "./useMutation-Cl7uapVx.js";
import { C as n, d as i, a as Y, b as ee } from "./Card-SxsCBdKP.js";
import { B as se } from "./Button-Dv9myN4X.js";
import { B as M } from "./Badge-DiIax3_o.js";
import { P as g } from "./Progress-CTE7WWz4.js";
import { T as re, a as ae, b as f } from "./Tabs-J0l3jpej.js";
import { T as S } from "./trophy-CWXgPHTV.js";
import { T as K } from "./target-B8v0_gku.js";
import { L as te } from "./lock-m0uKjSc9.js";
import { A as D } from "./award-Cdx-Xquj.js";
import { B as le } from "./book-open-Bxhjet_J.js";
import { C as I } from "./clock-DhAdLFMu.js";
import { B as ne } from "./brain-C4zAdIwR.js";
import { F as ie } from "./flame-Bzcy1SVw.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const R = m("Crown", [
  ["path", { d: "m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14", key: "zkxr6b" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const de = m("Gift", [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl",
    },
  ],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ce = m("Sparkles", [
  [
    "path",
    {
      d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",
      key: "17u4zn",
    },
  ],
  ["path", { d: "M5 3v4", key: "bklmnn" }],
  ["path", { d: "M19 17v4", key: "iiml17" }],
  ["path", { d: "M3 5h4", key: "nem4j1" }],
  ["path", { d: "M17 19h4", key: "lbex7p" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const X = m("Star", [
  [
    "polygon",
    {
      points:
        "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
      key: "8f66p6",
    },
  ],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const F = m("Zap", [
  [
    "polygon",
    { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2", key: "45s27k" },
  ],
]);
function oe(l) {
  return J({
    queryKey: ["achievements", l],
    queryFn: async () => (await Q.get("/achievements", { params: l })).data,
  });
}
function me() {
  const l = z();
  return W({
    mutationFn: async (c) => (await Q.post(`/achievements/${c}/claim`)).data,
    onSuccess: () => {
      (l.invalidateQueries({ queryKey: ["user-achievements"] }),
        l.invalidateQueries({ queryKey: ["achievements"] }));
    },
    onError: (c) => {
      throw new Error($(c));
    },
  });
}
const xe = {
    streak: ie,
    accuracy: K,
    questions: ne,
    time: I,
    srs: le,
    quiz: F,
    subject: D,
    perfect: R,
    speed: F,
    comeback: ce,
  },
  ue = {
    common: "border-border",
    rare: "border-primary/50",
    epic: "border-purple/50",
    legendary: "border-warning/50",
  },
  pe = {
    common: "bg-muted/50",
    rare: "bg-primary/10",
    epic: "bg-purple/10",
    legendary: "bg-warning/10",
  };
function Be() {
  var k, _, C, A, T, q, L, B;
  const [l, c] = P.useState("all"),
    [x, U] = P.useState(""),
    { data: r, isLoading: Z, refetch: G } = oe(),
    N = me(),
    H = z(),
    y = [
      ...new Set(
        (k = r == null ? void 0 : r.items) == null
          ? void 0
          : k.map((s) => s.category).filter(Boolean),
      ),
    ],
    b =
      ((_ = r == null ? void 0 : r.items) == null
        ? void 0
        : _.filter((s) => {
            const t =
                l === "all" ||
                (l === "earned" && s.is_earned) ||
                (l === "locked" && !s.is_earned),
              a = !x || s.category === x;
            return t && a;
          })) || [],
    o =
      ((C = r == null ? void 0 : r.items) == null
        ? void 0
        : C.filter((s) => s.is_earned).length) || 0,
    d = (r == null ? void 0 : r.total) || 0,
    w =
      ((A = r == null ? void 0 : r.items) == null
        ? void 0
        : A.reduce((s, t) => s + (t.xp_reward || 0), 0)) || 0,
    v =
      ((T = r == null ? void 0 : r.items) == null
        ? void 0
        : T.filter((s) => s.is_earned).reduce(
            (s, t) => s + (t.xp_reward || 0),
            0,
          )) || 0,
    O = async (s) => {
      try {
        (await N.mutateAsync(s),
          E({
            title: "Achievement Claimed!",
            description: "XP added to your account",
            variant: "success",
          }),
          G(),
          H.invalidateQueries({ queryKey: ["user", "profile"] }));
      } catch {
        E({
          title: "Error",
          description: "Failed to claim achievement",
          variant: "danger",
        });
      }
    };
  return Z
    ? e.jsxs("div", {
        className: "space-y-6",
        children: [
          e.jsxs("div", {
            className: "animate-pulse space-y-4",
            children: [
              e.jsx("div", { className: "h-8 bg-muted rounded w-1/4" }),
              e.jsx("div", { className: "h-4 bg-muted rounded w-1/2" }),
            ],
          }),
          e.jsx("div", {
            className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
            children: [...Array(6)].map((s, t) =>
              e.jsx(n, { children: e.jsx(i, { className: "p-6 h-48" }) }, t),
            ),
          }),
        ],
      })
    : e.jsxs("div", {
        className: "space-y-6",
        children: [
          e.jsx("div", {
            className:
              "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
            children: e.jsxs("div", {
              children: [
                e.jsx("h1", {
                  className: "text-2xl font-bold",
                  children: "Achievements",
                }),
                e.jsx("p", {
                  className: "text-muted-foreground",
                  children: "Track your milestones and earn rewards",
                }),
              ],
            }),
          }),
          e.jsxs("div", {
            className: "grid gap-4 sm:grid-cols-4",
            children: [
              e.jsx(n, {
                children: e.jsxs(i, {
                  className: "p-6",
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center justify-between",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("p", {
                              className: "text-sm text-muted-foreground",
                              children: "Unlocked",
                            }),
                            e.jsxs("p", {
                              className: "text-3xl font-bold",
                              children: [o, " / ", d],
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className:
                            "p-3 rounded-xl bg-success/10 text-success",
                          children: e.jsx(S, { className: "h-6 w-6" }),
                        }),
                      ],
                    }),
                    e.jsx(g, {
                      value: u(o, d),
                      max: 100,
                      className: "h-2 mt-3",
                      variant: "success",
                    }),
                  ],
                }),
              }),
              e.jsx(n, {
                children: e.jsxs(i, {
                  className: "p-6",
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center justify-between",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("p", {
                              className: "text-sm text-muted-foreground",
                              children: "Total XP",
                            }),
                            e.jsxs("p", {
                              className: "text-3xl font-bold",
                              children: [
                                v.toLocaleString(),
                                " / ",
                                w.toLocaleString(),
                              ],
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className:
                            "p-3 rounded-xl bg-warning/10 text-warning",
                          children: e.jsx(X, { className: "h-6 w-6" }),
                        }),
                      ],
                    }),
                    e.jsx(g, {
                      value: u(v, w),
                      max: 100,
                      className: "h-2 mt-3",
                      variant: "warning",
                    }),
                  ],
                }),
              }),
              e.jsx(n, {
                children: e.jsxs(i, {
                  className: "p-6",
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center justify-between",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("p", {
                              className: "text-sm text-muted-foreground",
                              children: "Completion",
                            }),
                            e.jsxs("p", {
                              className: "text-3xl font-bold",
                              children: [
                                d > 0 ? Math.round((o / d) * 100) : 0,
                                "%",
                              ],
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className:
                            "p-3 rounded-xl bg-primary/10 text-primary",
                          children: e.jsx(K, { className: "h-6 w-6" }),
                        }),
                      ],
                    }),
                    e.jsx(g, {
                      value: u(o, d),
                      max: 100,
                      className: "h-2 mt-3",
                      variant: "primary",
                    }),
                  ],
                }),
              }),
              e.jsx(n, {
                children: e.jsx(i, {
                  className: "p-6",
                  children: e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [
                      e.jsxs("div", {
                        children: [
                          e.jsx("p", {
                            className: "text-sm text-muted-foreground",
                            children: "Rare+ Earned",
                          }),
                          e.jsx("p", {
                            className: "text-3xl font-bold",
                            children:
                              ((q = r == null ? void 0 : r.items) == null
                                ? void 0
                                : q.filter(
                                    (s) => s.is_earned && s.rarity !== "common",
                                  ).length) || 0,
                          }),
                        ],
                      }),
                      e.jsx("div", {
                        className: "p-3 rounded-xl bg-purple/10 text-purple",
                        children: e.jsx(R, { className: "h-6 w-6" }),
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
          e.jsx(n, {
            children: e.jsx(i, {
              className: "p-4",
              children: e.jsxs("div", {
                className: "flex flex-col sm:flex-row gap-4",
                children: [
                  e.jsx(re, {
                    value: l,
                    onValueChange: c,
                    className: "flex-1",
                    children: e.jsxs(ae, {
                      children: [
                        e.jsxs(f, {
                          value: "all",
                          children: ["All (", d, ")"],
                        }),
                        e.jsxs(f, {
                          value: "earned",
                          children: [
                            e.jsx(p, {
                              className: "h-3.5 w-3.5 mr-1.5 text-success",
                            }),
                            "Earned (",
                            o,
                            ")",
                          ],
                        }),
                        e.jsxs(f, {
                          value: "locked",
                          children: [
                            e.jsx(te, {
                              className:
                                "h-3.5 w-3.5 mr-1.5 text-muted-foreground",
                            }),
                            "Locked (",
                            d - o,
                            ")",
                          ],
                        }),
                      ],
                    }),
                  }),
                  y.length > 0 &&
                    e.jsxs("select", {
                      value: x,
                      onChange: (s) => U(s.target.value),
                      className:
                        "flex h-10 w-[200px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      children: [
                        e.jsx("option", {
                          value: "",
                          children: "All Categories",
                        }),
                        y.map((s) =>
                          e.jsx(
                            "option",
                            {
                              value: s,
                              children: s.charAt(0).toUpperCase() + s.slice(1),
                            },
                            s,
                          ),
                        ),
                      ],
                    }),
                ],
              }),
            }),
          }),
          b.length === 0
            ? e.jsx(n, {
                children: e.jsxs(i, {
                  className: "p-12 text-center",
                  children: [
                    e.jsx(S, {
                      className: "mx-auto h-12 w-12 text-muted-foreground mb-4",
                    }),
                    e.jsx("h3", {
                      className: "text-lg font-medium mb-2",
                      children: "No achievements found",
                    }),
                    e.jsx("p", {
                      className: "text-muted-foreground mb-4",
                      children:
                        l === "locked"
                          ? "All achievements unlocked! 🎉"
                          : "Try adjusting your filters",
                    }),
                  ],
                }),
              })
            : e.jsx("div", {
                className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
                children: b.map((s) => {
                  const t = xe[s.category] || D,
                    a = s.rarity || "common",
                    V =
                      s.current_progress && s.requirement_value
                        ? u(s.current_progress, s.requirement_value)
                        : s.is_earned
                          ? 100
                          : 0;
                  return e.jsxs(
                    n,
                    {
                      className: h(
                        "relative overflow-hidden transition-all duration-300",
                        s.is_earned
                          ? "border-" + ue[a]
                          : "border-border opacity-60",
                        pe[a],
                      ),
                      children: [
                        e.jsx("div", {
                          className: h(
                            "absolute top-0 left-0 right-0 h-1",
                            a === "common" &&
                              "bg-gradient-to-r from-muted to-muted",
                            a === "rare" &&
                              "bg-gradient-to-r from-primary to-blue-400",
                            a === "epic" &&
                              "bg-gradient-to-r from-purple to-pink-500",
                            a === "legendary" &&
                              "bg-gradient-to-r from-warning to-orange-500",
                          ),
                        }),
                        e.jsxs(i, {
                          className: "p-6",
                          children: [
                            e.jsxs("div", {
                              className:
                                "flex items-start justify-between gap-4",
                              children: [
                                e.jsxs("div", {
                                  className: "flex items-center gap-4",
                                  children: [
                                    e.jsx("div", {
                                      className: h(
                                        "p-3 rounded-xl flex-shrink-0",
                                        a === "common" &&
                                          "bg-muted text-muted-foreground",
                                        a === "rare" &&
                                          "bg-primary/10 text-primary",
                                        a === "epic" &&
                                          "bg-purple/10 text-purple",
                                        a === "legendary" &&
                                          "bg-warning/10 text-warning",
                                      ),
                                      children: e.jsx(t, {
                                        className: "h-8 w-8",
                                      }),
                                    }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsxs("div", {
                                          className: "flex items-center gap-2",
                                          children: [
                                            e.jsx("h3", {
                                              className: "font-semibold",
                                              children: s.name,
                                            }),
                                            s.is_earned &&
                                              e.jsx(M, {
                                                variant:
                                                  a === "legendary"
                                                    ? "warning"
                                                    : a === "epic"
                                                      ? "default"
                                                      : a === "rare"
                                                        ? "secondary"
                                                        : "outline",
                                                children:
                                                  a.charAt(0).toUpperCase() +
                                                  a.slice(1),
                                              }),
                                          ],
                                        }),
                                        e.jsx("p", {
                                          className:
                                            "text-sm text-muted-foreground mt-1",
                                          children: s.description,
                                        }),
                                        e.jsxs("div", {
                                          className:
                                            "flex items-center gap-3 mt-2 text-xs text-muted-foreground",
                                          children: [
                                            e.jsxs("span", {
                                              className:
                                                "flex items-center gap-1",
                                              children: [
                                                e.jsx(X, {
                                                  className: "h-3 w-3",
                                                }),
                                                " +",
                                                s.xp_reward,
                                                " XP",
                                              ],
                                            }),
                                            e.jsx("span", {
                                              className:
                                                "flex items-center gap-1 capitalize",
                                              children: s.category,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                s.is_earned &&
                                  s.earned_at &&
                                  e.jsxs("div", {
                                    className: "text-right",
                                    children: [
                                      e.jsxs(M, {
                                        variant: "success",
                                        className: "text-xs",
                                        children: [
                                          e.jsx(p, {
                                            className: "h-3 w-3 mr-1",
                                          }),
                                          " Earned",
                                        ],
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-xs text-muted-foreground mt-1",
                                        children: j(s.earned_at),
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                            !s.is_earned &&
                              s.requirement_value &&
                              e.jsxs("div", {
                                className: "mt-4 space-y-2",
                                children: [
                                  e.jsxs("div", {
                                    className:
                                      "flex items-center justify-between text-sm",
                                    children: [
                                      e.jsx("span", {
                                        className: "text-muted-foreground",
                                        children: "Progress",
                                      }),
                                      e.jsxs("span", {
                                        className: "font-medium",
                                        children: [
                                          s.current_progress || 0,
                                          " / ",
                                          s.requirement_value,
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsx(g, {
                                    value: V,
                                    max: 100,
                                    variant:
                                      a === "legendary"
                                        ? "warning"
                                        : a === "epic"
                                          ? "default"
                                          : a === "rare"
                                            ? "primary"
                                            : "success",
                                    className: "h-2",
                                  }),
                                ],
                              }),
                            s.is_earned &&
                              !s.claimed_at &&
                              e.jsxs(se, {
                                className: "mt-4 w-full",
                                onClick: () => O(s.id),
                                disabled: N.isPending,
                                children: [
                                  e.jsx(de, { className: "h-4 w-4 mr-2" }),
                                  " Claim ",
                                  s.xp_reward,
                                  " XP",
                                ],
                              }),
                            s.claimed_at &&
                              e.jsxs("div", {
                                className:
                                  "mt-4 text-center text-sm text-success",
                                children: [
                                  e.jsx(p, {
                                    className: "h-4 w-4 mx-auto mb-1",
                                  }),
                                  "Claimed ",
                                  j(s.claimed_at),
                                ],
                              }),
                          ],
                        }),
                      ],
                    },
                    s.id,
                  );
                }),
              }),
          (((L = r == null ? void 0 : r.items) == null
            ? void 0
            : L.filter((s) => s.is_earned).length) || 0) > 0 &&
            e.jsxs(n, {
              children: [
                e.jsx(Y, {
                  children: e.jsxs(ee, {
                    className: "flex items-center gap-2",
                    children: [
                      e.jsx(I, { className: "h-5 w-5" }),
                      "Recently Earned",
                    ],
                  }),
                }),
                e.jsx(i, {
                  children: e.jsx("div", {
                    className: "space-y-3",
                    children:
                      (B = r == null ? void 0 : r.items) == null
                        ? void 0
                        : B.filter((s) => s.is_earned)
                            .sort(
                              (s, t) =>
                                new Date(t.earned_at || 0).getTime() -
                                new Date(s.earned_at || 0).getTime(),
                            )
                            .slice(0, 5)
                            .map((s) =>
                              e.jsxs(
                                "div",
                                {
                                  className:
                                    "flex items-center gap-4 p-3 rounded-lg bg-muted/50",
                                  children: [
                                    e.jsx("div", {
                                      className:
                                        "p-2 rounded-lg bg-success/10 text-success",
                                      children: e.jsx(p, {
                                        className: "h-5 w-5",
                                      }),
                                    }),
                                    e.jsxs("div", {
                                      className: "flex-1 min-w-0",
                                      children: [
                                        e.jsx("p", {
                                          className: "font-medium truncate",
                                          children: s.name,
                                        }),
                                        e.jsx("p", {
                                          className:
                                            "text-sm text-muted-foreground truncate",
                                          children: s.description,
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      className: "text-right",
                                      children: [
                                        e.jsxs("span", {
                                          className:
                                            "text-sm font-medium text-warning",
                                          children: ["+", s.xp_reward, " XP"],
                                        }),
                                        e.jsx("p", {
                                          className:
                                            "text-xs text-muted-foreground",
                                          children: j(s.earned_at || ""),
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                s.id,
                              ),
                            ),
                  }),
                }),
              ],
            }),
        ],
      });
}
export { Be as AchievementsPage };
