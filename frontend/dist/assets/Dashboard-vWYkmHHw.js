import {
  c as y,
  a as S,
  b as C,
  j as e,
  L as a,
  f as v,
  d as c,
  e as k,
} from "./index-Aryenn0N.js";
import { u as R, a as q } from "./useProgress-DBxnM6YE.js";
import { u as A } from "./useQuery-DdM_cTE_.js";
import { u as _ } from "./useQuiz-6dlfCKlH.js";
import { C as i, d as n, a as x, b as m, c as u } from "./Card-SxsCBdKP.js";
import { B as l } from "./Button-Dv9myN4X.js";
import { P as z } from "./Progress-CTE7WWz4.js";
import { C as B } from "./calendar-J7odRfEA.js";
import { T as D } from "./target-B8v0_gku.js";
import { B as j } from "./bar-chart-3-oKAGatyH.js";
import { F as w } from "./flame-Bzcy1SVw.js";
import { C as b } from "./clock-DhAdLFMu.js";
import { B as p } from "./book-open-Bxhjet_J.js";
import { B as g } from "./brain-C4zAdIwR.js";
import { T as F } from "./trophy-CWXgPHTV.js";
import "./useMutation-Cl7uapVx.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const P = y("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
function Q() {
  return A({
    queryKey: ["streak"],
    queryFn: async () => (await S.get("/streak")).data,
  });
}
const T = [
  {
    name: "Start Quiz",
    href: "/exams",
    icon: p,
    description: "Practice with previous year questions",
    color: "bg-primary/10 text-primary",
  },
  {
    name: "Progress Tracker",
    href: "/progress",
    icon: j,
    description: "View your detailed analytics",
    color: "bg-success/10 text-success",
  },
  {
    name: "SRS Review",
    href: "/srs",
    icon: g,
    description: "Review questions using spaced repetition",
    color: "bg-warning/10 text-warning",
  },
  {
    name: "Achievements",
    href: "/achievements",
    icon: F,
    description: "Unlock badges and track milestones",
    color: "bg-purple/10 text-purple",
  },
];
function ee() {
  var N;
  const o = C((s) => s.user),
    { data: t } = R(),
    { data: d } = q(),
    { data: r } = Q(),
    { data: h } = _({ limit: 5 }),
    f = (h == null ? void 0 : h.items) || [];
  return e.jsxs("div", {
    className: "space-y-6",
    children: [
      e.jsxs("div", {
        className:
          "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
        children: [
          e.jsxs("div", {
            children: [
              e.jsxs("h1", {
                className: "text-2xl font-bold text-foreground",
                children: [
                  "Welcome back, ",
                  ((N = o == null ? void 0 : o.name) == null
                    ? void 0
                    : N.split(" ")[0]) || "there",
                  "! 👋",
                ],
              }),
              e.jsx("p", {
                className: "text-muted-foreground mt-1",
                children: "Ready to continue your preparation journey?",
              }),
            ],
          }),
          e.jsx("div", {
            className: "flex items-center gap-3",
            children: e.jsxs(a, {
              to: "/settings",
              className:
                "text-sm text-muted-foreground hover:text-foreground transition-colors",
              children: [
                e.jsx(B, { className: "h-4 w-4 inline mr-1" }),
                v(new Date(), {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                }),
              ],
            }),
          }),
        ],
      }),
      e.jsxs("div", {
        className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
        children: [
          e.jsx(i, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Questions Attempted",
                      }),
                      e.jsx("p", {
                        className: "text-3xl font-bold text-foreground",
                        children:
                          (t == null ? void 0 : t.attempted_questions) || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: c(
                      "p-3 rounded-xl",
                      "bg-primary/10 text-primary",
                    ),
                    children: e.jsx(D, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(i, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Accuracy Rate",
                      }),
                      e.jsx("p", {
                        className: "text-3xl font-bold text-foreground",
                        children:
                          t != null && t.accuracy
                            ? `${t.accuracy.toFixed(1)}%`
                            : "0%",
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: c(
                      "p-3 rounded-xl",
                      "bg-success/10 text-success",
                    ),
                    children: e.jsx(j, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(i, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Study Streak",
                      }),
                      e.jsxs("p", {
                        className: "text-3xl font-bold text-foreground",
                        children: [
                          (r == null ? void 0 : r.current_streak) || 0,
                          " days",
                        ],
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: c(
                      "p-3 rounded-xl",
                      "bg-warning/10 text-warning",
                    ),
                    children: e.jsx(w, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(i, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "SRS Due for Review",
                      }),
                      e.jsx("p", {
                        className: "text-3xl font-bold text-foreground",
                        children: (d == null ? void 0 : d.count) || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: c("p-3 rounded-xl", "bg-info/10 text-info"),
                    children: e.jsx(b, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
        ],
      }),
      e.jsxs("div", {
        children: [
          e.jsx("h2", {
            className: "text-lg font-semibold mb-4",
            children: "Quick Actions",
          }),
          e.jsx("div", {
            className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
            children: T.map((s) =>
              e.jsxs(
                a,
                {
                  to: s.href,
                  className: c(
                    "group p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-200",
                    "flex flex-col items-start gap-3",
                  ),
                  children: [
                    e.jsx("div", {
                      className: c("p-3 rounded-lg", s.color),
                      children: e.jsx(s.icon, { className: "h-5 w-5" }),
                    }),
                    e.jsxs("div", {
                      children: [
                        e.jsx("h3", {
                          className:
                            "font-medium text-foreground group-hover:text-primary transition-colors",
                          children: s.name,
                        }),
                        e.jsx("p", {
                          className: "text-sm text-muted-foreground",
                          children: s.description,
                        }),
                      ],
                    }),
                  ],
                },
                s.name,
              ),
            ),
          }),
        ],
      }),
      e.jsxs("div", {
        className: "grid gap-6 lg:grid-cols-3",
        children: [
          e.jsxs(i, {
            className: "lg:col-span-2",
            children: [
              e.jsxs(x, {
                children: [
                  e.jsxs(m, {
                    className: "flex items-center gap-2",
                    children: [
                      e.jsx(g, { className: "h-5 w-5" }),
                      "Spaced Repetition Review",
                    ],
                  }),
                  e.jsx(u, {
                    children:
                      "Questions due for review based on SM-2 algorithm",
                  }),
                ],
              }),
              e.jsx(n, {
                children:
                  d && d.count > 0
                    ? e.jsx("div", {
                        className: "space-y-3",
                        children: e.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                e.jsx("div", {
                                  className:
                                    "p-2 rounded-lg bg-warning/10 text-warning",
                                  children: e.jsx(b, { className: "h-5 w-5" }),
                                }),
                                e.jsxs("div", {
                                  children: [
                                    e.jsxs("p", {
                                      className: "font-medium",
                                      children: [
                                        "You have ",
                                        d.count,
                                        " questions due for review",
                                      ],
                                    }),
                                    e.jsx("p", {
                                      className:
                                        "text-sm text-muted-foreground",
                                      children:
                                        "Keep your retention strong with spaced repetition",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx(l, {
                              asChild: !0,
                              children: e.jsxs(a, {
                                to: "/srs",
                                children: [
                                  "Start Review ",
                                  e.jsx(P, { className: "h-4 w-4 ml-2" }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      })
                    : e.jsxs("div", {
                        className: "text-center py-8",
                        children: [
                          e.jsx("div", {
                            className:
                              "mx-auto mb-3 p-3 rounded-full bg-success/10 text-success w-12 h-12 flex items-center justify-center",
                            children: e.jsx(g, { className: "h-6 w-6" }),
                          }),
                          e.jsx("h3", {
                            className: "font-medium",
                            children: "All caught up!",
                          }),
                          e.jsx("p", {
                            className: "text-sm text-muted-foreground mt-1",
                            children:
                              "No questions due for review right now. Great job!",
                          }),
                          e.jsx(l, {
                            asChild: !0,
                            variant: "outline",
                            className: "mt-4",
                            children: e.jsx(a, {
                              to: "/srs",
                              children: "Browse SRS Items",
                            }),
                          }),
                        ],
                      }),
              }),
            ],
          }),
          e.jsxs(i, {
            children: [
              e.jsxs(x, {
                children: [
                  e.jsxs(m, {
                    className: "flex items-center gap-2",
                    children: [
                      e.jsx(w, { className: "h-5 w-5 text-warning" }),
                      "Study Streak",
                    ],
                  }),
                  e.jsx(u, { children: "Keep the momentum going" }),
                ],
              }),
              e.jsx(n, {
                children: e.jsxs("div", {
                  className: "space-y-4",
                  children: [
                    e.jsxs("div", {
                      className: "text-center",
                      children: [
                        e.jsx("div", {
                          className: "relative inline-flex",
                          children: e.jsx("div", {
                            className:
                              "w-24 h-24 rounded-full border-4 border-warning/20 flex items-center justify-center",
                            children: e.jsx("div", {
                              className:
                                "w-20 h-20 rounded-full border-4 border-warning flex items-center justify-center bg-warning/5",
                              children: e.jsx("span", {
                                className: "text-3xl font-bold text-warning",
                                children:
                                  (r == null ? void 0 : r.current_streak) || 0,
                              }),
                            }),
                          }),
                        }),
                        e.jsx("p", {
                          className: "mt-2 text-sm text-muted-foreground",
                          children: "Current Streak",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "grid grid-cols-2 gap-4 text-center",
                      children: [
                        e.jsxs("div", {
                          className: "p-3 rounded-lg bg-muted/50",
                          children: [
                            e.jsx("p", {
                              className: "text-2xl font-bold text-foreground",
                              children:
                                (r == null ? void 0 : r.longest_streak) || 0,
                            }),
                            e.jsx("p", {
                              className: "text-xs text-muted-foreground",
                              children: "Longest Streak",
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "p-3 rounded-lg bg-muted/50",
                          children: [
                            e.jsx("p", {
                              className: "text-2xl font-bold text-foreground",
                              children:
                                (r == null ? void 0 : r.freeze_count) || 0,
                            }),
                            e.jsx("p", {
                              className: "text-xs text-muted-foreground",
                              children: "Freezes Used",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsx(l, {
                      asChild: !0,
                      variant: "outline",
                      className: "w-full",
                      children: e.jsx(a, {
                        to: "/progress",
                        children: "View Detailed Analytics",
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
      e.jsxs("div", {
        className: "grid gap-6 lg:grid-cols-2",
        children: [
          e.jsxs(i, {
            children: [
              e.jsxs(x, {
                className: "flex flex-row items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx(m, { children: "Recent Activity" }),
                      e.jsx(u, { children: "Your latest quiz attempts" }),
                    ],
                  }),
                  e.jsx(l, {
                    asChild: !0,
                    variant: "ghost",
                    size: "sm",
                    children: e.jsx(a, {
                      to: "/progress",
                      children: "View All",
                    }),
                  }),
                ],
              }),
              e.jsx(n, {
                children:
                  f.length > 0
                    ? e.jsx("div", {
                        className: "space-y-3",
                        children: f
                          .slice(0, 5)
                          .map((s) =>
                            e.jsxs(
                              a,
                              {
                                to: `/quiz/${s.id}/result`,
                                className:
                                  "flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors group",
                                children: [
                                  e.jsxs("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      e.jsx("div", {
                                        className: c(
                                          "p-2 rounded-lg",
                                          s.percentage >= 70
                                            ? "bg-success/10 text-success"
                                            : s.percentage >= 40
                                              ? "bg-warning/10 text-warning"
                                              : "bg-destructive/10 text-destructive",
                                        ),
                                        children: e.jsx(p, {
                                          className: "h-4 w-4",
                                        }),
                                      }),
                                      e.jsxs("div", {
                                        children: [
                                          e.jsxs("p", {
                                            className: "font-medium text-sm",
                                            children: [
                                              s.mode.replace("_", " "),
                                              " Quiz",
                                            ],
                                          }),
                                          e.jsxs("p", {
                                            className:
                                              "text-xs text-muted-foreground",
                                            children: [
                                              v(s.started_at),
                                              " • ",
                                              k(s.time_taken_seconds),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs("div", {
                                    className: "text-right",
                                    children: [
                                      e.jsxs("p", {
                                        className: c(
                                          "font-semibold",
                                          s.percentage >= 70
                                            ? "text-success"
                                            : s.percentage >= 40
                                              ? "text-warning"
                                              : "text-destructive",
                                        ),
                                        children: [
                                          s.percentage.toFixed(1),
                                          "%",
                                        ],
                                      }),
                                      e.jsxs("p", {
                                        className:
                                          "text-xs text-muted-foreground",
                                        children: [
                                          s.correct_answers,
                                          "/",
                                          s.total_questions,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              s.id,
                            ),
                          ),
                      })
                    : e.jsxs("div", {
                        className: "text-center py-8",
                        children: [
                          e.jsx("div", {
                            className:
                              "mx-auto mb-3 p-3 rounded-full bg-muted/50",
                            children: e.jsx(p, {
                              className: "h-6 w-6 text-muted-foreground",
                            }),
                          }),
                          e.jsx("h3", {
                            className: "font-medium",
                            children: "No recent activity",
                          }),
                          e.jsx("p", {
                            className: "text-sm text-muted-foreground mt-1",
                            children:
                              "Start your first quiz to see activity here",
                          }),
                          e.jsx(l, {
                            asChild: !0,
                            className: "mt-4",
                            children: e.jsx(a, {
                              to: "/exams",
                              children: "Browse Exams",
                            }),
                          }),
                        ],
                      }),
              }),
            ],
          }),
          e.jsxs(i, {
            children: [
              e.jsxs(x, {
                className: "flex flex-row items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx(m, { children: "Subject Progress" }),
                      e.jsx(u, { children: "Your performance by subject" }),
                    ],
                  }),
                  e.jsx(l, {
                    asChild: !0,
                    variant: "ghost",
                    size: "sm",
                    children: e.jsx(a, {
                      to: "/progress",
                      children: "View All",
                    }),
                  }),
                ],
              }),
              e.jsx(n, {
                children:
                  t != null && t.subjects && t.subjects.length > 0
                    ? e.jsxs("div", {
                        className: "space-y-4",
                        children: [
                          t.subjects
                            .slice(0, 5)
                            .map((s) =>
                              e.jsxs(
                                "div",
                                {
                                  className: "space-y-1.5",
                                  children: [
                                    e.jsxs("div", {
                                      className:
                                        "flex items-center justify-between",
                                      children: [
                                        e.jsx("span", {
                                          className:
                                            "text-sm font-medium truncate pr-2",
                                          children: s.subject_name,
                                        }),
                                        e.jsxs("span", {
                                          className:
                                            "text-sm text-muted-foreground",
                                          children: [
                                            s.accuracy.toFixed(1),
                                            "%",
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsx(z, {
                                      value: s.accuracy,
                                      max: 100,
                                      variant:
                                        s.accuracy >= 70
                                          ? "success"
                                          : s.accuracy >= 40
                                            ? "warning"
                                            : "danger",
                                      className: "h-1.5",
                                    }),
                                    e.jsxs("p", {
                                      className:
                                        "text-xs text-muted-foreground",
                                      children: [
                                        s.attempted,
                                        "/",
                                        s.total,
                                        " questions attempted",
                                      ],
                                    }),
                                  ],
                                },
                                s.subject_id,
                              ),
                            ),
                          t.subjects.length > 5 &&
                            e.jsx(l, {
                              asChild: !0,
                              variant: "ghost",
                              className: "w-full mt-2",
                              size: "sm",
                              children: e.jsxs(a, {
                                to: "/progress",
                                children: [
                                  "View all ",
                                  t.subjects.length,
                                  " subjects",
                                ],
                              }),
                            }),
                        ],
                      })
                    : e.jsxs("div", {
                        className: "text-center py-8",
                        children: [
                          e.jsx("div", {
                            className:
                              "mx-auto mb-3 p-3 rounded-full bg-muted/50",
                            children: e.jsx(j, {
                              className: "h-6 w-6 text-muted-foreground",
                            }),
                          }),
                          e.jsx("h3", {
                            className: "font-medium",
                            children: "No subject data yet",
                          }),
                          e.jsx("p", {
                            className: "text-sm text-muted-foreground mt-1",
                            children:
                              "Attempt questions to see subject-wise progress",
                          }),
                          e.jsx(l, {
                            asChild: !0,
                            className: "mt-4",
                            children: e.jsx(a, {
                              to: "/exams",
                              children: "Start Practicing",
                            }),
                          }),
                        ],
                      }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { ee as Dashboard };
