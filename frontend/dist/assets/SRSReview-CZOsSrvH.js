import {
  c as W,
  r as p,
  l as Z,
  j as e,
  A as P,
  C as ee,
  d as Q,
  f as se,
  t as U,
} from "./index-Aryenn0N.js";
import { d as ae, e as te } from "./useProgress-DBxnM6YE.js";
import { C as c, d as x, a as re, b as le } from "./Card-SxsCBdKP.js";
import { B as h } from "./Button-Dv9myN4X.js";
import { B as v } from "./Badge-DiIax3_o.js";
import { P as ne } from "./Progress-CTE7WWz4.js";
import { T as de, a as ie, b as g, c as w } from "./Tabs-J0l3jpej.js";
import { B as z } from "./brain-C4zAdIwR.js";
import { R as F, X as ce } from "./x-circle-BbmI4kZq.js";
import { C as $ } from "./clock-DhAdLFMu.js";
import { B as xe } from "./book-open-Bxhjet_J.js";
import { T as _ } from "./trophy-CWXgPHTV.js";
import { R as H } from "./rotate-ccw-G1b5JVAR.js";
import { C as oe } from "./chevron-left-BliIQdHY.js";
import { C as me } from "./chevron-right-taFQrJ6f.js";
import "./useQuery-DdM_cTE_.js";
import "./useMutation-Cl7uapVx.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const he = W("MinusCircle", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
  ]),
  S = {
    again: "destructive",
    hard: "warning",
    good: "success",
    easy: "primary",
  };
function Te() {
  var A, T, D, L, B, I, E, G;
  const [l, u] = p.useState(0),
    [b, f] = p.useState(!1),
    [y, N] = p.useState(null),
    [R, k] = p.useState(!1),
    { data: t, isLoading: X, refetch: C } = ae({ due_only: !0, limit: 50 }),
    K = te(),
    O = Z(),
    n = (A = t == null ? void 0 : t.items) == null ? void 0 : A[l],
    d = ((T = t == null ? void 0 : t.items) == null ? void 0 : T.length) || 0,
    V = d > 0 ? ((l + 1) / d) * 100 : 0,
    M = l === d - 1,
    o = p.useMemo(() => {
      const s = (t == null ? void 0 : t.items) || [];
      return {
        due_now: s.filter(
          (r) => r.next_review_at && new Date(r.next_review_at) <= new Date(),
        ).length,
        due_today: s.filter(
          (r) =>
            r.next_review_at &&
            new Date(r.next_review_at) <= new Date(Date.now() + 864e5),
        ).length,
        learning: s.filter((r) => r.repetitions === 0).length,
        review: s.filter((r) => r.repetitions > 0 && r.repetitions < 8).length,
        mastered: s.filter((r) => r.repetitions >= 8).length,
      };
    }, [t == null ? void 0 : t.items]),
    Y = async (s) => {
      if (!n) return;
      (N(s), k(!0));
      const i = { again: 0, hard: 3, good: 4, easy: 5 }[s];
      try {
        (await K.mutateAsync({ item: n, quality: i }),
          M
            ? (U({
                title: "Review Complete!",
                description: "All due cards reviewed.",
                variant: "success",
              }),
              u(0),
              f(!1),
              N(null),
              C(),
              O.invalidateQueries({ queryKey: ["srs", "items"] }))
            : (u(l + 1), f(!1), N(null)));
      } catch {
        U({
          title: "Error",
          description: "Failed to submit review",
          variant: "danger",
        });
      } finally {
        k(!1);
      }
    },
    q = () => {
      f(!0);
    },
    J = () => {
      (u(M ? 0 : l + 1), f(!1), N(null));
    };
  if (X)
    return e.jsxs("div", {
      className: "space-y-6",
      children: [
        e.jsxs("div", {
          className: "animate-pulse space-y-4",
          children: [
            e.jsx("div", { className: "h-8 bg-muted rounded w-1/4" }),
            e.jsx("div", { className: "h-4 bg-muted rounded w-1/2" }),
          ],
        }),
        e.jsx(c, { children: e.jsx(x, { className: "p-6 h-96" }) }),
      ],
    });
  if (!((D = t == null ? void 0 : t.items) != null && D.length))
    return e.jsxs("div", {
      className: "text-center py-12",
      children: [
        e.jsx(z, { className: "mx-auto h-12 w-12 text-muted-foreground mb-4" }),
        e.jsx("h2", {
          className: "text-xl font-semibold mb-2",
          children: "No cards due for review",
        }),
        e.jsx("p", {
          className: "text-muted-foreground mb-6",
          children: "Great job! You're all caught up.",
        }),
        e.jsxs("div", {
          className: "flex gap-2 justify-center",
          children: [
            e.jsxs(h, {
              variant: "outline",
              onClick: () => C(),
              children: [
                e.jsx(F, { className: "h-4 w-4 mr-2" }),
                " Check Again",
              ],
            }),
            e.jsx(h, {
              asChild: !0,
              children: e.jsx("a", {
                href: "/quiz/start?mode=practice",
                children: "Start Practice Quiz",
              }),
            }),
          ],
        }),
      ],
    });
  const a = n == null ? void 0 : n.question;
  return e.jsxs("div", {
    className: "space-y-6",
    children: [
      e.jsxs("div", {
        className:
          "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("h1", {
                className: "text-2xl font-bold",
                children: "SRS Review",
              }),
              e.jsxs("p", {
                className: "text-muted-foreground",
                children: [
                  d,
                  " card",
                  d !== 1 ? "s" : "",
                  " due •",
                  l + 1,
                  " of ",
                  d,
                ],
              }),
            ],
          }),
          e.jsx("div", {
            className: "flex items-center gap-2",
            children: e.jsxs(h, {
              variant: "outline",
              onClick: () => C(),
              children: [e.jsx(F, { className: "h-4 w-4 mr-2" }), " Refresh"],
            }),
          }),
        ],
      }),
      e.jsx(c, {
        children: e.jsxs(x, {
          className: "p-4",
          children: [
            e.jsxs("div", {
              className: "flex items-center justify-between mb-2",
              children: [
                e.jsx("span", {
                  className: "text-sm font-medium",
                  children: "Session Progress",
                }),
                e.jsxs("span", {
                  className: "text-sm text-muted-foreground",
                  children: [l + 1, " / ", d],
                }),
              ],
            }),
            e.jsx(ne, { value: V, max: 100, className: "h-3" }),
          ],
        }),
      }),
      e.jsxs("div", {
        className: "grid gap-4 sm:grid-cols-4",
        children: [
          e.jsx(c, {
            children: e.jsx(x, {
              className: "p-4",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Due Now",
                      }),
                      e.jsx("p", {
                        className: "text-2xl font-bold",
                        children: o.due_now || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className:
                      "p-3 rounded-xl bg-destructive/10 text-destructive",
                    children: e.jsx(P, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(c, {
            children: e.jsx(x, {
              className: "p-4",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Due Today",
                      }),
                      e.jsx("p", {
                        className: "text-2xl font-bold",
                        children: o.due_today || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "p-3 rounded-xl bg-warning/10 text-warning",
                    children: e.jsx($, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(c, {
            children: e.jsx(x, {
              className: "p-4",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Learning",
                      }),
                      e.jsx("p", {
                        className: "text-2xl font-bold",
                        children: o.learning || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "p-3 rounded-xl bg-primary/10 text-primary",
                    children: e.jsx(xe, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(c, {
            children: e.jsx(x, {
              className: "p-4",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Mastered",
                      }),
                      e.jsx("p", {
                        className: "text-2xl font-bold",
                        children: o.mastered || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "p-3 rounded-xl bg-success/10 text-success",
                    children: e.jsx(_, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
        ],
      }),
      e.jsx(c, {
        className: "h-[50vh] min-h-[400px]",
        children: e.jsxs(x, {
          className: "p-6 h-full flex flex-col",
          children: [
            e.jsxs("div", {
              className: "flex items-center justify-between mb-4",
              children: [
                e.jsxs("div", {
                  className: "flex items-center gap-2",
                  children: [
                    e.jsx(v, {
                      variant: "secondary",
                      children:
                        ((L = a == null ? void 0 : a.question_type) == null
                          ? void 0
                          : L.toUpperCase()) || "MCQ",
                    }),
                    e.jsx(v, {
                      variant:
                        (a == null ? void 0 : a.difficulty) === "easy"
                          ? "success"
                          : (a == null ? void 0 : a.difficulty) === "medium"
                            ? "warning"
                            : "danger",
                      children:
                        a != null && a.difficulty
                          ? a.difficulty.charAt(0).toUpperCase() +
                            a.difficulty.slice(1)
                          : "Medium",
                    }),
                    (a == null ? void 0 : a.subject) &&
                      e.jsx(v, {
                        variant: "outline",
                        children: a.subject.name,
                      }),
                  ],
                }),
                e.jsxs("div", {
                  className:
                    "flex items-center gap-2 text-sm text-muted-foreground",
                  children: [
                    e.jsxs("span", {
                      children: [
                        "Interval: ",
                        (n == null ? void 0 : n.interval_days) || 0,
                        "d",
                      ],
                    }),
                    e.jsxs("span", {
                      children: [
                        "Ease: ",
                        ((n == null ? void 0 : n.ease_factor) || 2.5).toFixed(
                          2,
                        ),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsx("div", {
              className:
                "prose prose-slate dark:prose-invert max-w-none flex-1 mb-6",
              children: e.jsx("p", {
                className: "text-xl leading-relaxed",
                children: a == null ? void 0 : a.question_text,
              }),
            }),
            !b &&
              (a == null ? void 0 : a.options) &&
              a.options.length > 0 &&
              e.jsx("div", {
                className: "space-y-2 mb-6",
                children: a.options.map((s) =>
                  e.jsxs(
                    "div",
                    {
                      className:
                        "p-4 rounded-lg border border-border bg-muted/50",
                      children: [
                        e.jsx("p", {
                          className: "text-sm",
                          children: s.option_text,
                        }),
                        s.is_correct &&
                          e.jsx("p", {
                            className: "text-xs text-success mt-1",
                            children: "✓ Correct answer",
                          }),
                      ],
                    },
                    s.id,
                  ),
                ),
              }),
            (a == null ? void 0 : a.question_type) === "numerical" &&
              !b &&
              e.jsxs("div", {
                className:
                  "mb-6 p-4 rounded-lg border border-border bg-muted/50",
                children: [
                  e.jsx("p", {
                    className: "text-sm text-muted-foreground",
                    children: "Numerical answer question",
                  }),
                  e.jsx("p", {
                    className: "text-lg font-mono font-bold mt-1",
                    children:
                      ((I =
                        (B = a.options) == null
                          ? void 0
                          : B.find((s) => s.is_correct)) == null
                        ? void 0
                        : I.option_text) || "N/A",
                  }),
                ],
              }),
            b
              ? e.jsxs("div", {
                  className: "space-y-4 mb-4",
                  children: [
                    (a == null ? void 0 : a.explanation) &&
                      e.jsx("div", {
                        className:
                          "p-4 rounded-lg bg-muted/50 border border-border",
                        children: e.jsxs("div", {
                          className: "flex items-start gap-2",
                          children: [
                            e.jsx(P, {
                              className:
                                "h-5 w-5 text-warning mt-0.5 flex-shrink-0",
                            }),
                            e.jsxs("div", {
                              children: [
                                e.jsx("p", {
                                  className: "font-medium mb-1",
                                  children: "Explanation",
                                }),
                                e.jsx("p", {
                                  className: "text-sm text-muted-foreground",
                                  children: a.explanation,
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    e.jsx("div", {
                      className: "grid grid-cols-2 gap-3",
                      children: [
                        {
                          grade: "again",
                          label: "Again",
                          desc: "< 1 min",
                          Icon: ce,
                        },
                        {
                          grade: "hard",
                          label: "Hard",
                          desc: "< 10 min",
                          Icon: he,
                        },
                        {
                          grade: "good",
                          label: "Good",
                          desc: "< 1 day",
                          Icon: ee,
                        },
                        {
                          grade: "easy",
                          label: "Easy",
                          desc: "< 4 days",
                          Icon: _,
                        },
                      ].map(({ grade: s, label: r, desc: i, Icon: m }) =>
                        e.jsxs(
                          h,
                          {
                            onClick: () => Y(s),
                            disabled: R,
                            variant: y === s ? "secondary" : "outline",
                            className: Q(
                              "h-20 flex-col gap-2",
                              y === s && `bg-${S[s]}/10 border-${S[s]}`,
                            ),
                            children: [
                              e.jsx(m, {
                                className: Q(
                                  "h-5 w-5",
                                  y === s && `text-${S[s]}`,
                                ),
                              }),
                              e.jsx("span", {
                                className: "font-medium",
                                children: r,
                              }),
                              e.jsx("span", {
                                className: "text-xs text-muted-foreground",
                                children: i,
                              }),
                            ],
                          },
                          s,
                        ),
                      ),
                    }),
                  ],
                })
              : e.jsxs(h, {
                  onClick: q,
                  className: "w-full py-4 text-lg mb-4",
                  size: "lg",
                  children: [
                    e.jsx(H, { className: "h-5 w-5 mr-2" }),
                    " Show Answer",
                  ],
                }),
            e.jsxs("div", {
              className:
                "flex items-center justify-between pt-4 border-t border-border",
              children: [
                e.jsxs(h, {
                  variant: "ghost",
                  onClick: () => u(Math.max(0, l - 1)),
                  disabled: l === 0,
                  children: [
                    e.jsx(oe, { className: "h-4 w-4 mr-1" }),
                    "Previous",
                  ],
                }),
                e.jsxs("span", {
                  className: "text-sm text-muted-foreground",
                  children: ["Card ", l + 1, " of ", d],
                }),
                e.jsxs(h, {
                  variant: "ghost",
                  onClick: J,
                  disabled: R,
                  children: ["Skip", e.jsx(me, { className: "h-4 w-4 ml-1" })],
                }),
              ],
            }),
          ],
        }),
      }),
      d > 1 &&
        e.jsxs(c, {
          children: [
            e.jsx(re, {
              children: e.jsxs(le, {
                className: "flex items-center gap-2",
                children: [
                  e.jsx($, { className: "h-5 w-5" }),
                  "Upcoming in This Session",
                ],
              }),
            }),
            e.jsx(x, {
              children: e.jsx("div", {
                className: "flex gap-2 overflow-x-auto pb-2",
                children:
                  (E = t == null ? void 0 : t.items) == null
                    ? void 0
                    : E.slice(l + 1, l + 6).map((s, r) => {
                        var i, m, j;
                        return e.jsxs(
                          "div",
                          {
                            className:
                              "flex-shrink-0 w-40 p-3 rounded-lg bg-muted/50 border border-border",
                            children: [
                              e.jsx("p", {
                                className: "text-xs font-medium line-clamp-1",
                                children:
                                  (i = s.question) == null
                                    ? void 0
                                    : i.question_text,
                              }),
                              e.jsxs("p", {
                                className: "text-xs text-muted-foreground mt-1",
                                children: [
                                  ((j =
                                    (m = s.question) == null
                                      ? void 0
                                      : m.subject) == null
                                    ? void 0
                                    : j.name) || "Unknown",
                                  " • ",
                                  s.interval_days,
                                  "d",
                                ],
                              }),
                              r === 0 &&
                                e.jsx(v, {
                                  variant: "secondary",
                                  className: "mt-1 text-xs",
                                  children: "Next",
                                }),
                            ],
                          },
                          s.id,
                        );
                      }),
              }),
            }),
          ],
        }),
      e.jsxs(de, {
        defaultValue: "due",
        className: "space-y-4 mt-6",
        children: [
          e.jsxs(ie, {
            children: [
              e.jsxs(g, {
                value: "due",
                children: ["Due Now (", o.due_now || 0, ")"],
              }),
              e.jsxs(g, {
                value: "learning",
                children: ["Learning (", o.learning || 0, ")"],
              }),
              e.jsxs(g, {
                value: "review",
                children: ["Review (", o.review || 0, ")"],
              }),
              e.jsxs(g, {
                value: "mastered",
                children: ["Mastered (", o.mastered || 0, ")"],
              }),
            ],
          }),
          e.jsx(w, {
            value: "due",
            children: e.jsx(c, {
              children: e.jsx(x, {
                className: "p-0",
                children: e.jsx("div", {
                  className: "overflow-x-auto",
                  children: e.jsxs("table", {
                    className: "w-full",
                    children: [
                      e.jsx("thead", {
                        children: e.jsxs("tr", {
                          className: "border-b border-border",
                          children: [
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground",
                              children: "Question",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-32",
                              children: "Subject",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Interval",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Ease",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Due",
                            }),
                          ],
                        }),
                      }),
                      e.jsx("tbody", {
                        className: "divide-y divide-border",
                        children:
                          (G = t == null ? void 0 : t.items) == null
                            ? void 0
                            : G.slice(0, 20).map((s) => {
                                var r, i, m, j;
                                return e.jsxs(
                                  "tr",
                                  {
                                    className: "hover:bg-muted/50",
                                    children: [
                                      e.jsx("td", {
                                        className: "p-4",
                                        children: e.jsx("p", {
                                          className:
                                            "text-sm line-clamp-1 max-w-xs",
                                          children:
                                            (r = s.question) == null
                                              ? void 0
                                              : r.question_text,
                                        }),
                                      }),
                                      e.jsx("td", {
                                        className:
                                          "p-4 text-sm text-muted-foreground",
                                        children:
                                          ((m =
                                            (i = s.question) == null
                                              ? void 0
                                              : i.subject) == null
                                            ? void 0
                                            : m.name) || "Unknown",
                                      }),
                                      e.jsxs("td", {
                                        className: "p-4 text-sm",
                                        children: [s.interval_days, "d"],
                                      }),
                                      e.jsx("td", {
                                        className: "p-4 text-sm font-mono",
                                        children:
                                          (j = s.ease_factor) == null
                                            ? void 0
                                            : j.toFixed(2),
                                      }),
                                      e.jsx("td", {
                                        className:
                                          "p-4 text-sm text-muted-foreground",
                                        children: se(s.next_review_at),
                                      }),
                                    ],
                                  },
                                  s.id,
                                );
                              }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
          e.jsx(w, {
            value: "learning",
            children: e.jsxs("div", {
              className: "text-center py-8 text-muted-foreground",
              children: [
                e.jsx(z, { className: "mx-auto h-12 w-12 mb-4" }),
                e.jsx("p", {
                  children:
                    "Learning cards will appear here when you start reviewing new cards.",
                }),
              ],
            }),
          }),
          e.jsx(w, {
            value: "review",
            children: e.jsxs("div", {
              className: "text-center py-8 text-muted-foreground",
              children: [
                e.jsx(H, { className: "mx-auto h-12 w-12 mb-4" }),
                e.jsx("p", {
                  children:
                    "Review cards will appear here based on your SRS schedule.",
                }),
              ],
            }),
          }),
          e.jsx(w, {
            value: "mastered",
            children: e.jsxs("div", {
              className: "text-center py-8 text-muted-foreground",
              children: [
                e.jsx(_, { className: "mx-auto h-12 w-12 mb-4 text-success" }),
                e.jsx("p", {
                  children:
                    "Mastered cards have long intervals and are rarely reviewed.",
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
export { Te as SRSReview };
