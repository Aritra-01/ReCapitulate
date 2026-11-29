import {
  c as F,
  r as M,
  C as I,
  e as v,
  j as e,
  d as h,
  A as ee,
  n as te,
  f as P,
} from "./index-Aryenn0N.js";
import {
  b as se,
  u as ae,
  c as re,
  d as ce,
  a as le,
} from "./useProgress-DBxnM6YE.js";
import { C as r, d as c, a as l, b as i, c as n } from "./Card-SxsCBdKP.js";
import { T as ie, a as ne, b as m, c as u } from "./Tabs-J0l3jpej.js";
import { B as de } from "./Badge-DiIax3_o.js";
import { P as q } from "./Progress-CTE7WWz4.js";
import {
  S as oe,
  a as xe,
  b as me,
  c as ue,
  d as j,
} from "./Select-Bn8QHWmH.js";
import { T as Q } from "./target-B8v0_gku.js";
import { A as $ } from "./award-Cdx-Xquj.js";
import { C as O } from "./clock-DhAdLFMu.js";
import { B as y } from "./brain-C4zAdIwR.js";
import { T as E } from "./trophy-CWXgPHTV.js";
import { B as he } from "./book-open-Bxhjet_J.js";
import { C as je } from "./calendar-J7odRfEA.js";
import "./useQuery-DdM_cTE_.js";
import "./useMutation-Cl7uapVx.js";
import "./chevron-down-R88EDf7h.js";
import "./check-Bg6WyQ99.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pe = F("Activity", [
  ["path", { d: "M22 12h-4l-3 9L9 3l-3 9H2", key: "d5dnw9" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fe = F("BarChart2", [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }],
]);
function Qe() {
  var N, w, b, S, _, D, T, C, A, R, k;
  const [o, H] = M.useState("month"),
    [V, Y] = M.useState("overview"),
    { data: a } = se({ time_range: o }),
    { data: p } = ae(),
    { data: f } = re(
      o === "week" ? 7 : o === "month" ? 30 : o === "quarter" ? 90 : 365,
    ),
    { data: s } = ce({ due_only: !0, limit: 100 }),
    { data: d } = le(),
    g = (a == null ? void 0 : a.total_questions) || 0,
    W = (a == null ? void 0 : a.attempted_questions) || 0,
    U = (a == null ? void 0 : a.correct_answers) || 0,
    z = g > 0 ? ((U / g) * 100).toFixed(1) : 0,
    G = (a == null ? void 0 : a.total_time_seconds) || 0,
    J = (a == null ? void 0 : a.current_streak) || 0,
    K = [
      { label: "Total Questions", value: g, icon: Q, color: "text-primary" },
      { label: "Attempted", value: W, icon: I, color: "text-success" },
      { label: "Accuracy", value: `${z}%`, icon: $, color: "text-warning" },
      { label: "Study Time", value: v(G), icon: O, color: "text-info" },
      {
        label: "SRS Due",
        value: (d == null ? void 0 : d.count) || 0,
        icon: y,
        color: "text-purple",
      },
      { label: "Streak", value: `${J} days`, icon: E, color: "text-warning" },
    ];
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
                children: "Progress Analytics",
              }),
              e.jsx("p", {
                className: "text-muted-foreground",
                children:
                  "Track your learning journey and identify areas for improvement",
              }),
            ],
          }),
          e.jsx("div", {
            className: "flex items-center gap-3",
            children: e.jsxs(oe, {
              value: o,
              onValueChange: (t) => H(t),
              children: [
                e.jsx(xe, { className: "w-[180px]", children: e.jsx(me, {}) }),
                e.jsxs(ue, {
                  children: [
                    e.jsx(j, { value: "week", children: "Last 7 Days" }),
                    e.jsx(j, { value: "month", children: "Last 30 Days" }),
                    e.jsx(j, { value: "quarter", children: "Last 90 Days" }),
                    e.jsx(j, { value: "year", children: "Last Year" }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
      e.jsx("div", {
        className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
        children: K.map((t) =>
          e.jsx(
            r,
            {
              children: e.jsx(c, {
                className: "p-6",
                children: e.jsxs("div", {
                  className: "flex items-center justify-between",
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("p", {
                          className: "text-sm text-muted-foreground",
                          children: t.label,
                        }),
                        e.jsx("p", {
                          className: "text-3xl font-bold text-foreground",
                          children: t.value,
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: h("p-3 rounded-xl", `${t.color}/10`, t.color),
                      children: e.jsx(t.icon, { className: "h-6 w-6" }),
                    }),
                  ],
                }),
              }),
            },
            t.label,
          ),
        ),
      }),
      e.jsxs(ie, {
        value: V,
        onValueChange: Y,
        className: "space-y-4",
        children: [
          e.jsxs(ne, {
            className: "grid w-full grid-cols-5",
            children: [
              e.jsxs(m, {
                value: "overview",
                children: [
                  e.jsx(fe, { className: "h-4 w-4 mr-2" }),
                  " Overview",
                ],
              }),
              e.jsxs(m, {
                value: "subjects",
                children: [
                  e.jsx(he, { className: "h-4 w-4 mr-2" }),
                  " Subjects",
                ],
              }),
              e.jsxs(m, {
                value: "topics",
                children: [e.jsx(Q, { className: "h-4 w-4 mr-2" }), " Topics"],
              }),
              e.jsxs(m, {
                value: "srs",
                children: [e.jsx(y, { className: "h-4 w-4 mr-2" }), " SRS"],
              }),
              e.jsxs(m, {
                value: "activity",
                children: [
                  e.jsx(pe, { className: "h-4 w-4 mr-2" }),
                  " Activity",
                ],
              }),
            ],
          }),
          e.jsxs(u, {
            value: "overview",
            className: "space-y-6",
            children: [
              e.jsxs(r, {
                children: [
                  e.jsxs(l, {
                    children: [
                      e.jsx(i, { children: "Accuracy Trend" }),
                      e.jsx(n, { children: "Your answer accuracy over time" }),
                    ],
                  }),
                  e.jsx(c, {
                    children: e.jsx("div", {
                      className: "h-64",
                      id: "accuracy-chart",
                      children: e.jsx("div", {
                        className:
                          "h-full flex items-center justify-center text-muted-foreground",
                        children:
                          "Chart placeholder - integrate Recharts or similar",
                      }),
                    }),
                  }),
                ],
              }),
              e.jsxs(r, {
                children: [
                  e.jsxs(l, {
                    children: [
                      e.jsx(i, { children: "Study Time" }),
                      e.jsx(n, { children: "Daily study duration" }),
                    ],
                  }),
                  e.jsx(c, {
                    children: e.jsx("div", {
                      className: "h-64",
                      id: "time-chart",
                      children: e.jsx("div", {
                        className:
                          "h-full flex items-center justify-center text-muted-foreground",
                        children:
                          "Chart placeholder - integrate Recharts or similar",
                      }),
                    }),
                  }),
                ],
              }),
              e.jsxs(r, {
                children: [
                  e.jsxs(l, {
                    children: [
                      e.jsx(i, { children: "Question Type Distribution" }),
                      e.jsx(n, { children: "Breakdown of questions by type" }),
                    ],
                  }),
                  e.jsx(c, {
                    children: e.jsx("div", {
                      className: "grid gap-4 sm:grid-cols-4",
                      children: [
                        { type: "MCQ", count: 0, color: "primary" },
                        { type: "MSQ", count: 0, color: "success" },
                        { type: "Numerical", count: 0, color: "warning" },
                        { type: "Descriptive", count: 0, color: "info" },
                      ].map((t) =>
                        e.jsxs(
                          "div",
                          {
                            className: "text-center p-4 rounded-lg bg-muted/50",
                            children: [
                              e.jsx("p", {
                                className: "text-2xl font-bold",
                                style: { color: `hsl(var(--${t.color}))` },
                                children: t.count,
                              }),
                              e.jsx("p", {
                                className: "text-sm text-muted-foreground",
                                children: t.type,
                              }),
                            ],
                          },
                          t.type,
                        ),
                      ),
                    }),
                  }),
                ],
              }),
              e.jsxs(r, {
                children: [
                  e.jsxs(l, {
                    children: [
                      e.jsx(i, { children: "Difficulty Distribution" }),
                      e.jsx(n, {
                        children: "Questions attempted by difficulty",
                      }),
                    ],
                  }),
                  e.jsx(c, {
                    children: e.jsx("div", {
                      className: "grid gap-4 sm:grid-cols-3",
                      children: [
                        { level: "Easy", count: 0, color: "success" },
                        { level: "Medium", count: 0, color: "warning" },
                        { level: "Hard", count: 0, color: "danger" },
                      ].map((t) =>
                        e.jsxs(
                          "div",
                          {
                            className: "text-center p-4 rounded-lg bg-muted/50",
                            children: [
                              e.jsx("p", {
                                className: "text-2xl font-bold",
                                style: { color: `hsl(var(--${t.color}))` },
                                children: t.count,
                              }),
                              e.jsx("p", {
                                className: "text-sm text-muted-foreground",
                                children: t.level,
                              }),
                            ],
                          },
                          t.level,
                        ),
                      ),
                    }),
                  }),
                ],
              }),
            ],
          }),
          e.jsx(u, {
            value: "subjects",
            children: e.jsx(r, {
              children: e.jsx(c, {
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
                              children: "Subject",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Attempted",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Correct",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Accuracy",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-32",
                              children: "Avg Time",
                            }),
                          ],
                        }),
                      }),
                      e.jsx("tbody", {
                        className: "divide-y divide-border",
                        children:
                          (N = p == null ? void 0 : p.subjects) == null
                            ? void 0
                            : N.map((t) =>
                                e.jsxs(
                                  "tr",
                                  {
                                    className: "hover:bg-muted/50",
                                    children: [
                                      e.jsx("td", {
                                        className: "p-4",
                                        children: e.jsx("p", {
                                          className: "font-medium",
                                          children: t.subject_name,
                                        }),
                                      }),
                                      e.jsx("td", {
                                        className:
                                          "p-4 text-sm text-muted-foreground",
                                        children: t.attempted,
                                      }),
                                      e.jsx("td", {
                                        className:
                                          "p-4 text-success font-medium",
                                        children: t.correct,
                                      }),
                                      e.jsx("td", {
                                        className: "p-4",
                                        children: e.jsxs("div", {
                                          className: "flex items-center gap-2",
                                          children: [
                                            e.jsx(q, {
                                              value: t.accuracy,
                                              max: 100,
                                              variant:
                                                t.accuracy >= 70
                                                  ? "success"
                                                  : t.accuracy >= 40
                                                    ? "warning"
                                                    : "danger",
                                              className: "h-2 flex-1",
                                            }),
                                            e.jsxs("span", {
                                              className: h(
                                                "text-sm font-medium",
                                                t.accuracy >= 70 &&
                                                  "text-success",
                                                t.accuracy >= 40 &&
                                                  t.accuracy < 70 &&
                                                  "text-warning",
                                                t.accuracy < 40 &&
                                                  "text-destructive",
                                              ),
                                              children: [
                                                t.accuracy.toFixed(1),
                                                "%",
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                      e.jsx("td", {
                                        className:
                                          "p-4 text-sm text-muted-foreground",
                                        children: v(t.total_time_seconds || 0),
                                      }),
                                    ],
                                  },
                                  t.subject_id,
                                ),
                              ),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
          e.jsx(u, {
            value: "topics",
            children: e.jsx(r, {
              children: e.jsx(c, {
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
                                "p-4 text-left text-sm font-medium text-muted-foreground w-32",
                              children: "Subject",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Attempted",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Correct",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Accuracy",
                            }),
                            e.jsx("th", {
                              className:
                                "p-4 text-left text-sm font-medium text-muted-foreground w-24",
                              children: "Mastery",
                            }),
                          ],
                        }),
                      }),
                      e.jsx("tbody", {
                        className: "divide-y divide-border",
                        children:
                          (w = a == null ? void 0 : a.topics) == null
                            ? void 0
                            : w
                                .slice(0, 50)
                                .map((t) =>
                                  e.jsxs(
                                    "tr",
                                    {
                                      className: "hover:bg-muted/50",
                                      children: [
                                        e.jsx("td", {
                                          className: "p-4",
                                          children: e.jsx("p", {
                                            className: "font-medium",
                                            children: t.topic_name,
                                          }),
                                        }),
                                        e.jsx("td", {
                                          className:
                                            "p-4 text-sm text-muted-foreground",
                                          children: t.subject_name || "",
                                        }),
                                        e.jsx("td", {
                                          className:
                                            "p-4 text-sm text-muted-foreground",
                                          children: t.attempted || 0,
                                        }),
                                        e.jsx("td", {
                                          className:
                                            "p-4 text-success font-medium",
                                          children: t.correct || 0,
                                        }),
                                        e.jsx("td", {
                                          className: "p-4",
                                          children: e.jsxs("span", {
                                            className: h(
                                              "font-medium",
                                              t.accuracy >= 70 &&
                                                "text-success",
                                              t.accuracy >= 40 &&
                                                t.accuracy < 70 &&
                                                "text-warning",
                                              t.accuracy < 40 &&
                                                "text-destructive",
                                            ),
                                            children: [
                                              (t.accuracy || 0).toFixed(1),
                                              "%",
                                            ],
                                          }),
                                        }),
                                        e.jsx("td", {
                                          className: "p-4",
                                          children: e.jsx(de, {
                                            variant: "secondary",
                                            children: "Review",
                                          }),
                                        }),
                                      ],
                                    },
                                    t.topic_id,
                                  ),
                                ),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
          e.jsx(u, {
            value: "srs",
            children: e.jsxs("div", {
              className: "grid gap-6 lg:grid-cols-2",
              children: [
                e.jsxs(r, {
                  children: [
                    e.jsxs(l, {
                      children: [
                        e.jsx(i, { children: "SRS Overview" }),
                        e.jsx(n, {
                          children: "Spaced repetition system status",
                        }),
                      ],
                    }),
                    e.jsx(c, {
                      children: e.jsx("div", {
                        className: "grid gap-4 sm:grid-cols-3",
                        children: [
                          {
                            label: "Due Now",
                            value: (d == null ? void 0 : d.count) || 0,
                            color: "destructive",
                            icon: ee,
                          },
                          {
                            label: "Due Today",
                            value:
                              ((b = s == null ? void 0 : s.items) == null
                                ? void 0
                                : b.filter(
                                    (t) =>
                                      t.next_review_at &&
                                      new Date(t.next_review_at) <=
                                        new Date(Date.now() + 864e5),
                                  ).length) || 0,
                            color: "warning",
                            icon: O,
                          },
                          {
                            label: "This Week",
                            value:
                              ((S = s == null ? void 0 : s.items) == null
                                ? void 0
                                : S.filter(
                                    (t) =>
                                      t.next_review_at &&
                                      new Date(t.next_review_at) <=
                                        new Date(Date.now() + 6048e5),
                                  ).length) || 0,
                            color: "info",
                            icon: je,
                          },
                          {
                            label: "Learning",
                            value:
                              ((_ = s == null ? void 0 : s.items) == null
                                ? void 0
                                : _.filter((t) => t.repetitions === 0)
                                    .length) || 0,
                            color: "primary",
                            icon: y,
                          },
                          {
                            label: "Review",
                            value:
                              ((D = s == null ? void 0 : s.items) == null
                                ? void 0
                                : D.filter(
                                    (t) =>
                                      t.repetitions > 0 && t.repetitions < 8,
                                  ).length) || 0,
                            color: "success",
                            icon: $,
                          },
                          {
                            label: "Mastered",
                            value:
                              ((T = s == null ? void 0 : s.items) == null
                                ? void 0
                                : T.filter((t) => t.repetitions >= 8).length) ||
                              0,
                            color: "purple",
                            icon: E,
                          },
                        ].map((t) =>
                          e.jsxs(
                            "div",
                            {
                              className:
                                "p-4 rounded-lg bg-muted/50 text-center",
                              children: [
                                e.jsx(t.icon, {
                                  className: h(
                                    "h-6 w-6 mx-auto mb-2",
                                    `text-${t.color}`,
                                  ),
                                }),
                                e.jsx("p", {
                                  className: "text-2xl font-bold",
                                  children: t.value,
                                }),
                                e.jsx("p", {
                                  className: "text-xs text-muted-foreground",
                                  children: t.label,
                                }),
                              ],
                            },
                            t.label,
                          ),
                        ),
                      }),
                    }),
                  ],
                }),
                e.jsxs(r, {
                  children: [
                    e.jsxs(l, {
                      children: [
                        e.jsx(i, { children: "Mastery Progress" }),
                        e.jsx(n, {
                          children: "Cards moving through SRS stages",
                        }),
                      ],
                    }),
                    e.jsx(c, {
                      children: e.jsx("div", {
                        className: "space-y-4",
                        children: [
                          {
                            stage: "New",
                            count:
                              ((C = s == null ? void 0 : s.items) == null
                                ? void 0
                                : C.filter((t) => t.repetitions === 0)
                                    .length) || 0,
                            total: (s == null ? void 0 : s.total) || 1,
                            color: "primary",
                          },
                          {
                            stage: "Learning",
                            count:
                              ((A = s == null ? void 0 : s.items) == null
                                ? void 0
                                : A.filter(
                                    (t) =>
                                      t.repetitions > 0 && t.repetitions < 3,
                                  ).length) || 0,
                            total: (s == null ? void 0 : s.total) || 1,
                            color: "info",
                          },
                          {
                            stage: "Review",
                            count:
                              ((R = s == null ? void 0 : s.items) == null
                                ? void 0
                                : R.filter(
                                    (t) =>
                                      t.repetitions >= 3 && t.repetitions < 8,
                                  ).length) || 0,
                            total: (s == null ? void 0 : s.total) || 1,
                            color: "warning",
                          },
                          {
                            stage: "Mastered",
                            count:
                              ((k = s == null ? void 0 : s.items) == null
                                ? void 0
                                : k.filter((t) => t.repetitions >= 8).length) ||
                              0,
                            total: (s == null ? void 0 : s.total) || 1,
                            color: "success",
                          },
                        ].map((t) =>
                          e.jsxs(
                            "div",
                            {
                              className: "space-y-1",
                              children: [
                                e.jsxs("div", {
                                  className:
                                    "flex items-center justify-between text-sm",
                                  children: [
                                    e.jsx("span", { children: t.stage }),
                                    e.jsxs("span", {
                                      className: "font-medium",
                                      children: [t.count, " / ", t.total],
                                    }),
                                  ],
                                }),
                                e.jsx(q, {
                                  value: te(t.count, t.total),
                                  max: 100,
                                  variant:
                                    t.color === "success"
                                      ? "success"
                                      : t.color === "warning"
                                        ? "warning"
                                        : "primary",
                                  className: "h-2",
                                }),
                              ],
                            },
                            t.stage,
                          ),
                        ),
                      }),
                    }),
                  ],
                }),
                e.jsxs(r, {
                  children: [
                    e.jsxs(l, {
                      children: [
                        e.jsx(i, { children: "Upcoming Reviews" }),
                        e.jsx(n, { children: "Next 7 days forecast" }),
                      ],
                    }),
                    e.jsx(c, {
                      children: e.jsx("div", {
                        className: "space-y-2",
                        children: Array.from({ length: 7 }).map((t, X) => {
                          var B;
                          const x = new Date();
                          x.setDate(x.getDate() + X);
                          const Z =
                            ((B = s == null ? void 0 : s.items) == null
                              ? void 0
                              : B.filter((L) =>
                                  L.next_review_at
                                    ? new Date(
                                        L.next_review_at,
                                      ).toDateString() === x.toDateString()
                                    : !1,
                                ).length) || 0;
                          return e.jsxs(
                            "div",
                            {
                              className:
                                "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                              children: [
                                e.jsx("span", {
                                  className: "font-medium",
                                  children: P(x.toISOString()),
                                }),
                                e.jsxs("span", {
                                  className: "text-sm text-muted-foreground",
                                  children: [Z, " cards due"],
                                }),
                              ],
                            },
                            x.toDateString(),
                          );
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          e.jsx(u, {
            value: "activity",
            children: e.jsxs(r, {
              children: [
                e.jsxs(l, {
                  children: [
                    e.jsx(i, { children: "Daily Activity" }),
                    e.jsx(n, {
                      children: "Your study activity over the selected period",
                    }),
                  ],
                }),
                e.jsxs(c, {
                  children: [
                    e.jsx("div", {
                      className: "h-64",
                      id: "activity-chart",
                      children: e.jsx("div", {
                        className:
                          "h-full flex items-center justify-center text-muted-foreground",
                        children:
                          "Activity heatmap / calendar view placeholder",
                      }),
                    }),
                    e.jsx("div", {
                      className: "mt-6 grid gap-4 sm:grid-cols-4",
                      children:
                        f == null
                          ? void 0
                          : f
                              .slice(0, 4)
                              .map((t) =>
                                e.jsxs(
                                  "div",
                                  {
                                    className:
                                      "p-4 rounded-lg bg-muted/50 text-center",
                                    children: [
                                      e.jsxs("p", {
                                        className:
                                          "text-sm text-muted-foreground",
                                        children: ["Week of ", P(t.date)],
                                      }),
                                      e.jsxs("p", {
                                        className: "text-2xl font-bold",
                                        children: [
                                          t.questions_attempted || 0,
                                          " questions",
                                        ],
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-sm text-muted-foreground",
                                        children: v(t.time_seconds || 0),
                                      }),
                                    ],
                                  },
                                  t.date,
                                ),
                              ),
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
export { Qe as Progress };
