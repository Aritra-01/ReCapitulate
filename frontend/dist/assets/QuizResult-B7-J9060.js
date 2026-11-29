import {
  g as L,
  u as P,
  j as e,
  L as y,
  k as I,
  f as k,
  d as o,
  e as i,
  A as M,
  C as U,
} from "./index-Aryenn0N.js";
import { i as E } from "./useQuiz-6dlfCKlH.js";
import { C as l, d as n, a as j, b as f } from "./Card-SxsCBdKP.js";
import { B as m } from "./Button-Dv9myN4X.js";
import { B as d } from "./Badge-DiIax3_o.js";
import { P as g } from "./Progress-CTE7WWz4.js";
import { T as O, a as W, b as x, c as h } from "./Tabs-J0l3jpej.js";
import { X as C, R as T } from "./x-circle-BbmI4kZq.js";
import { A as X } from "./arrow-left-DoMCtrDj.js";
import { C as N } from "./clock-DhAdLFMu.js";
import { T as G } from "./target-B8v0_gku.js";
import { A as H } from "./award-Cdx-Xquj.js";
import { B as q } from "./book-open-Bxhjet_J.js";
import { B as K } from "./brain-C4zAdIwR.js";
import { T as V } from "./trending-up-DeQMIV-D.js";
import "./useQuery-DdM_cTE_.js";
import "./useMutation-Cl7uapVx.js";
function ue() {
  var b;
  const { sessionId: A } = L(),
    S = P(),
    { data: v, isLoading: B, error: R, refetch: z } = E(A);
  if (B)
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
        e.jsx("div", {
          className: "grid gap-4 sm:grid-cols-4",
          children: [...Array(4)].map((s, p) =>
            e.jsx(l, { children: e.jsx(n, { className: "p-6 h-24" }) }, p),
          ),
        }),
      ],
    });
  if (R || !v)
    return e.jsxs("div", {
      className: "text-center py-12",
      children: [
        e.jsx(C, { className: "mx-auto h-12 w-12 text-destructive mb-4" }),
        e.jsx("h2", {
          className: "text-xl font-semibold mb-2",
          children: "Result not found",
        }),
        e.jsx("p", {
          className: "text-muted-foreground mb-4",
          children: "Unable to load quiz results.",
        }),
        e.jsxs("div", {
          className: "flex gap-2 justify-center",
          children: [
            e.jsxs(m, {
              variant: "outline",
              onClick: () => z(),
              children: [e.jsx(T, { className: "h-4 w-4 mr-2" }), " Retry"],
            }),
            e.jsx(m, {
              asChild: !0,
              children: e.jsx(y, {
                to: "/dashboard",
                children: "Back to Dashboard",
              }),
            }),
          ],
        }),
      ],
    });
  const {
      session: t,
      questions: r,
      subject_breakdown: c,
      topic_breakdown: a,
    } = v,
    u = I(t.percentage),
    D = r.filter((s) => s.is_correct).length,
    Q = r.filter((s) => s.is_attempted && !s.is_correct).length,
    $ = r.filter((s) => !s.is_attempted).length,
    F = () => {
      S(
        `/quiz/start?exam_id=${t.exam_id}&subject_id=${t.subject_id}&topic_id=${t.topic_id}&question_paper_id=${t.question_paper_id}&mode=${t.mode}`,
      );
    };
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
                children: "Quiz Results",
              }),
              e.jsxs("p", {
                className: "text-muted-foreground",
                children: [
                  t.mode.replace("_", " "),
                  " • ",
                  k(t.started_at),
                  t.completed_at && ` • Completed ${k(t.completed_at)}`,
                ],
              }),
            ],
          }),
          e.jsxs("div", {
            className: "flex gap-2",
            children: [
              e.jsxs(m, {
                variant: "outline",
                onClick: F,
                children: [
                  e.jsx(T, { className: "h-4 w-4 mr-2" }),
                  " Retake Quiz",
                ],
              }),
              e.jsx(m, {
                asChild: !0,
                children: e.jsxs(y, {
                  to: "/dashboard",
                  children: [
                    e.jsx(X, { className: "h-4 w-4 mr-2" }),
                    " Dashboard",
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
      e.jsx(l, {
        children: e.jsx(n, {
          className: "p-6",
          children: e.jsxs("div", {
            className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-5",
            children: [
              e.jsxs("div", {
                className:
                  "lg:col-span-2 sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-6",
                children: [
                  e.jsxs("div", {
                    className: "relative",
                    children: [
                      e.jsxs("svg", {
                        className: "w-32 h-32 transform -rotate-90",
                        viewBox: "0 0 100 100",
                        children: [
                          e.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            className: "text-muted",
                            fill: "none",
                            strokeWidth: "10",
                            stroke: "currentColor",
                          }),
                          e.jsx("circle", {
                            cx: "50",
                            cy: "50",
                            r: "45",
                            className: o(
                              "text-" + u,
                              "transition-all duration-1000",
                            ),
                            fill: "none",
                            strokeWidth: "10",
                            stroke: "currentColor",
                            strokeDasharray: 283,
                            strokeDashoffset: 283 - (283 * t.percentage) / 100,
                            strokeLinecap: "round",
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "absolute inset-0 flex flex-col items-center justify-center",
                        children: [
                          e.jsxs("span", {
                            className: "text-4xl font-bold text-foreground",
                            children: [t.percentage.toFixed(1), "%"],
                          }),
                          e.jsx("span", {
                            className: "text-sm text-muted-foreground",
                            children: "Accuracy",
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex-1 space-y-3",
                    children: [
                      e.jsx("div", {
                        className: "flex items-center gap-2",
                        children: e.jsx(d, {
                          variant:
                            u === "success"
                              ? "success"
                              : u === "warning"
                                ? "warning"
                                : "danger",
                          className: "text-lg px-4 py-2",
                          children:
                            t.percentage >= 70
                              ? "Excellent!"
                              : t.percentage >= 40
                                ? "Good Effort"
                                : "Keep Practicing",
                        }),
                      }),
                      e.jsxs("div", {
                        className: "grid grid-cols-3 gap-4 text-center",
                        children: [
                          e.jsxs("div", {
                            className: "p-3 rounded-lg bg-success/10",
                            children: [
                              e.jsx("p", {
                                className: "text-2xl font-bold text-success",
                                children: D,
                              }),
                              e.jsx("p", {
                                className: "text-xs text-muted-foreground",
                                children: "Correct",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "p-3 rounded-lg bg-destructive/10",
                            children: [
                              e.jsx("p", {
                                className:
                                  "text-2xl font-bold text-destructive",
                                children: Q,
                              }),
                              e.jsx("p", {
                                className: "text-xs text-muted-foreground",
                                children: "Incorrect",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "p-3 rounded-lg bg-muted",
                            children: [
                              e.jsx("p", {
                                className:
                                  "text-2xl font-bold text-muted-foreground",
                                children: $,
                              }),
                              e.jsx("p", {
                                className: "text-xs text-muted-foreground",
                                children: "Skipped",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "space-y-3",
                children: [
                  e.jsxs("div", {
                    className:
                      "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(N, {
                            className: "h-5 w-5 text-muted-foreground",
                          }),
                          e.jsx("span", {
                            className: "text-sm font-medium",
                            children: "Time Taken",
                          }),
                        ],
                      }),
                      e.jsx("span", {
                        className: "font-semibold",
                        children: i(t.time_taken_seconds),
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className:
                      "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(G, {
                            className: "h-5 w-5 text-muted-foreground",
                          }),
                          e.jsx("span", {
                            className: "text-sm font-medium",
                            children: "Questions",
                          }),
                        ],
                      }),
                      e.jsxs("span", {
                        className: "font-semibold",
                        children: [
                          t.attempted_questions,
                          "/",
                          t.total_questions,
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className:
                      "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(H, {
                            className: "h-5 w-5 text-muted-foreground",
                          }),
                          e.jsx("span", {
                            className: "text-sm font-medium",
                            children: "Score",
                          }),
                        ],
                      }),
                      e.jsxs("span", {
                        className: "font-semibold",
                        children: [
                          t.score,
                          "/",
                          t.total_questions *
                            (((b = t.settings) == null
                              ? void 0
                              : b.question_count) || 1),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className:
                      "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(q, {
                            className: "h-5 w-5 text-muted-foreground",
                          }),
                          e.jsx("span", {
                            className: "text-sm font-medium",
                            children: "Mode",
                          }),
                        ],
                      }),
                      e.jsx("span", {
                        className: "font-semibold capitalize",
                        children: t.mode.replace("_", " "),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      e.jsxs(O, {
        defaultValue: "overview",
        className: "space-y-4",
        children: [
          e.jsxs(W, {
            children: [
              e.jsx(x, { value: "overview", children: "Overview" }),
              e.jsxs(x, {
                value: "questions",
                children: ["Questions (", r.length, ")"],
              }),
              c &&
                c.length > 0 &&
                e.jsxs(x, {
                  value: "subjects",
                  children: ["Subjects (", c.length, ")"],
                }),
              a &&
                a.length > 0 &&
                e.jsxs(x, {
                  value: "topics",
                  children: ["Topics (", a.length, ")"],
                }),
            ],
          }),
          e.jsx(h, {
            value: "overview",
            children: e.jsxs("div", {
              className: "grid gap-6 lg:grid-cols-2",
              children: [
                c &&
                  c.length > 0 &&
                  e.jsxs(l, {
                    children: [
                      e.jsx(j, {
                        children: e.jsxs(f, {
                          className: "flex items-center gap-2",
                          children: [
                            e.jsx(q, { className: "h-5 w-5" }),
                            "Subject Performance",
                          ],
                        }),
                      }),
                      e.jsx(n, {
                        children: e.jsx("div", {
                          className: "space-y-4",
                          children: c.map((s) =>
                            e.jsxs(
                              "div",
                              {
                                className: "space-y-2",
                                children: [
                                  e.jsxs("div", {
                                    className:
                                      "flex items-center justify-between",
                                    children: [
                                      e.jsx("span", {
                                        className: "font-medium",
                                        children: s.subject_name,
                                      }),
                                      e.jsxs("span", {
                                        className: o(
                                          "font-semibold",
                                          s.percentage >= 70 && "text-success",
                                          s.percentage >= 40 &&
                                            s.percentage < 70 &&
                                            "text-warning",
                                          s.percentage < 40 &&
                                            "text-destructive",
                                        ),
                                        children: [
                                          s.percentage.toFixed(1),
                                          "%",
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsx(g, {
                                    value: s.percentage,
                                    max: 100,
                                    variant:
                                      s.percentage >= 70
                                        ? "success"
                                        : s.percentage >= 40
                                          ? "warning"
                                          : "danger",
                                    className: "h-2",
                                  }),
                                  e.jsxs("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: [
                                      s.correct,
                                      "/",
                                      s.total,
                                      " correct • ",
                                      s.incorrect,
                                      " incorrect • ",
                                      s.skipped,
                                      " skipped",
                                    ],
                                  }),
                                ],
                              },
                              s.subject_id,
                            ),
                          ),
                        }),
                      }),
                    ],
                  }),
                a &&
                  a.length > 0 &&
                  e.jsxs(l, {
                    children: [
                      e.jsx(j, {
                        children: e.jsxs(f, {
                          className: "flex items-center gap-2",
                          children: [
                            e.jsx(K, { className: "h-5 w-5" }),
                            "Topic Performance",
                          ],
                        }),
                      }),
                      e.jsx(n, {
                        children: e.jsxs("div", {
                          className: "space-y-4",
                          children: [
                            a
                              .slice(0, 10)
                              .map((s) =>
                                e.jsxs(
                                  "div",
                                  {
                                    className: "space-y-2",
                                    children: [
                                      e.jsxs("div", {
                                        className:
                                          "flex items-center justify-between",
                                        children: [
                                          e.jsx("span", {
                                            className:
                                              "font-medium truncate pr-2",
                                            children: s.topic_name,
                                          }),
                                          e.jsxs("span", {
                                            className: o(
                                              "font-semibold",
                                              s.percentage >= 70 &&
                                                "text-success",
                                              s.percentage >= 40 &&
                                                s.percentage < 70 &&
                                                "text-warning",
                                              s.percentage < 40 &&
                                                "text-destructive",
                                            ),
                                            children: [
                                              s.percentage.toFixed(1),
                                              "%",
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsx(g, {
                                        value: s.percentage,
                                        max: 100,
                                        variant:
                                          s.percentage >= 70
                                            ? "success"
                                            : s.percentage >= 40
                                              ? "warning"
                                              : "danger",
                                        className: "h-2",
                                      }),
                                      e.jsxs("p", {
                                        className:
                                          "text-xs text-muted-foreground",
                                        children: [
                                          s.correct,
                                          "/",
                                          s.total,
                                          " correct",
                                        ],
                                      }),
                                    ],
                                  },
                                  s.topic_id,
                                ),
                              ),
                            a.length > 10 &&
                              e.jsxs(m, {
                                variant: "ghost",
                                className: "w-full text-sm",
                                children: ["Show all ", a.length, " topics"],
                              }),
                          ],
                        }),
                      }),
                    ],
                  }),
                e.jsxs(l, {
                  children: [
                    e.jsx(j, {
                      children: e.jsxs(f, {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(N, { className: "h-5 w-5" }),
                          "Time Analysis",
                        ],
                      }),
                    }),
                    e.jsx(n, {
                      children: e.jsxs("div", {
                        className: "space-y-3",
                        children: [
                          e.jsxs("div", {
                            className:
                              "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                            children: [
                              e.jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  e.jsx(N, {
                                    className: "h-5 w-5 text-muted-foreground",
                                  }),
                                  e.jsx("span", {
                                    children: "Average time per question",
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className: "font-semibold",
                                children: i(
                                  Math.floor(
                                    t.time_taken_seconds / t.total_questions,
                                  ),
                                ),
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className:
                              "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                            children: [
                              e.jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  e.jsx(V, {
                                    className: "h-5 w-5 text-muted-foreground",
                                  }),
                                  e.jsx("span", {
                                    children: "Fastest correct answer",
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className: "font-semibold",
                                children:
                                  r.filter((s) => s.is_correct).length > 0
                                    ? i(
                                        Math.min(
                                          ...r
                                            .filter((s) => s.is_correct)
                                            .map((s) => s.time_spent_seconds),
                                        ),
                                      )
                                    : "N/A",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className:
                              "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                            children: [
                              e.jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  e.jsx(M, {
                                    className: "h-5 w-5 text-muted-foreground",
                                  }),
                                  e.jsx("span", {
                                    children: "Slowest question",
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className: "font-semibold",
                                children:
                                  r.length > 0
                                    ? i(
                                        Math.max(
                                          ...r.map((s) => s.time_spent_seconds),
                                        ),
                                      )
                                    : "N/A",
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          e.jsx(h, {
            value: "questions",
            children: e.jsx(l, {
              children: e.jsx(n, {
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
                                "p-4 text-left text-sm font-medium text-muted-foreground w-12",
                              children: "#",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground",
                              children: "Question",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-32",
                              children: "Status",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Time",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-20",
                              children: "Type",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-20",
                              children: "Difficulty",
                            }),
                          ],
                        }),
                      }),
                      e.jsx("tbody", {
                        className: "divide-y divide-border",
                        children: r.map((s, p) => {
                          var w, _;
                          return e.jsxs(
                            "tr",
                            {
                              className: "hover:bg-muted/50",
                              children: [
                                e.jsx("td", {
                                  className:
                                    "p-4 text-sm text-muted-foreground",
                                  children: p + 1,
                                }),
                                e.jsxs("td", {
                                  className: "p-4",
                                  children: [
                                    e.jsx("p", {
                                      className:
                                        "text-sm font-medium line-clamp-1 max-w-xs",
                                      children: s.question.question_text,
                                    }),
                                    e.jsx("p", {
                                      className:
                                        "text-xs text-muted-foreground",
                                      children:
                                        ((w = s.question.subject) == null
                                          ? void 0
                                          : w.name) || "Unknown",
                                    }),
                                  ],
                                }),
                                e.jsx("td", {
                                  className: "p-4",
                                  children: s.is_attempted
                                    ? s.is_correct
                                      ? e.jsxs(d, {
                                          variant: "success",
                                          className: "gap-1",
                                          children: [
                                            e.jsx(U, { className: "h-3 w-3" }),
                                            " Correct",
                                          ],
                                        })
                                      : e.jsxs(d, {
                                          variant: "danger",
                                          className: "gap-1",
                                          children: [
                                            e.jsx(C, { className: "h-3 w-3" }),
                                            " Incorrect",
                                          ],
                                        })
                                    : e.jsx(d, {
                                        variant: "secondary",
                                        children: "Skipped",
                                      }),
                                }),
                                e.jsx("td", {
                                  className:
                                    "p-4 text-sm text-muted-foreground",
                                  children: i(s.time_spent_seconds),
                                }),
                                e.jsx("td", {
                                  className: "p-4",
                                  children: e.jsx(d, {
                                    variant: "outline",
                                    className: "text-xs",
                                    children:
                                      (_ = s.question.question_type) == null
                                        ? void 0
                                        : _.toUpperCase(),
                                  }),
                                }),
                                e.jsx("td", {
                                  className: "p-4",
                                  children: e.jsx(d, {
                                    variant:
                                      s.question.difficulty === "easy"
                                        ? "success"
                                        : s.question.difficulty === "medium"
                                          ? "warning"
                                          : "danger",
                                    className: "text-xs",
                                    children: s.question.difficulty,
                                  }),
                                }),
                              ],
                            },
                            s.question.id,
                          );
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
          c &&
            c.length > 0 &&
            e.jsx(h, {
              value: "subjects",
              children: e.jsx("div", {
                className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
                children: c.map((s) =>
                  e.jsx(
                    l,
                    {
                      children: e.jsxs(n, {
                        className: "p-6",
                        children: [
                          e.jsx("h3", {
                            className: "font-semibold mb-3",
                            children: s.subject_name,
                          }),
                          e.jsxs("div", {
                            className: "text-3xl font-bold mb-2",
                            style: {
                              color: `hsl(${s.percentage >= 70 ? 142 : s.percentage >= 40 ? 38 : 0}, 70%, 50%)`,
                            },
                            children: [s.percentage.toFixed(1), "%"],
                          }),
                          e.jsx(g, {
                            value: s.percentage,
                            max: 100,
                            variant:
                              s.percentage >= 70
                                ? "success"
                                : s.percentage >= 40
                                  ? "warning"
                                  : "danger",
                            className: "h-2 mb-3",
                          }),
                          e.jsxs("div", {
                            className:
                              "grid grid-cols-3 gap-2 text-center text-sm",
                            children: [
                              e.jsxs("div", {
                                className: "p-2 rounded bg-success/10",
                                children: [
                                  e.jsx("p", {
                                    className: "font-bold text-success",
                                    children: s.correct,
                                  }),
                                  e.jsx("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: "Correct",
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "p-2 rounded bg-destructive/10",
                                children: [
                                  e.jsx("p", {
                                    className: "font-bold text-destructive",
                                    children: s.incorrect,
                                  }),
                                  e.jsx("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: "Incorrect",
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "p-2 rounded bg-muted",
                                children: [
                                  e.jsx("p", {
                                    className:
                                      "font-bold text-muted-foreground",
                                    children: s.skipped,
                                  }),
                                  e.jsx("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: "Skipped",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    s.subject_id,
                  ),
                ),
              }),
            }),
          a &&
            a.length > 0 &&
            e.jsx(h, {
              value: "topics",
              children: e.jsx(l, {
                children: e.jsx(n, {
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
                                children: "Topic",
                              }),
                              e.jsx("th", {
                                className:
                                  "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                                children: "Accuracy",
                              }),
                              e.jsx("th", {
                                className:
                                  "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                                children: "Correct",
                              }),
                              e.jsx("th", {
                                className:
                                  "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                                children: "Incorrect",
                              }),
                              e.jsx("th", {
                                className:
                                  "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                                children: "Skipped",
                              }),
                            ],
                          }),
                        }),
                        e.jsx("tbody", {
                          className: "divide-y divide-border",
                          children: a.map((s) =>
                            e.jsxs(
                              "tr",
                              {
                                className: "hover:bg-muted/50",
                                children: [
                                  e.jsx("td", {
                                    className: "p-4",
                                    children: e.jsx("p", {
                                      className: "font-medium",
                                      children: s.topic_name,
                                    }),
                                  }),
                                  e.jsx("td", {
                                    className: "p-4",
                                    children: e.jsxs("span", {
                                      className: o(
                                        "font-semibold",
                                        s.percentage >= 70 && "text-success",
                                        s.percentage >= 40 &&
                                          s.percentage < 70 &&
                                          "text-warning",
                                        s.percentage < 40 && "text-destructive",
                                      ),
                                      children: [s.percentage.toFixed(1), "%"],
                                    }),
                                  }),
                                  e.jsx("td", {
                                    className: "p-4 text-success font-medium",
                                    children: s.correct,
                                  }),
                                  e.jsx("td", {
                                    className:
                                      "p-4 text-destructive font-medium",
                                    children: s.incorrect,
                                  }),
                                  e.jsx("td", {
                                    className:
                                      "p-4 text-muted-foreground font-medium",
                                    children: s.skipped,
                                  }),
                                ],
                              },
                              s.topic_id,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
                }),
              }),
            }),
        ],
      }),
    ],
  });
}
export { ue as QuizResult };
