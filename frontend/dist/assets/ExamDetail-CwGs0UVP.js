import {
  a as P,
  g as $,
  u as A,
  j as e,
  L as j,
  A as L,
  e as y,
} from "./index-Aryenn0N.js";
import { a as S } from "./useExams-CCR3XD8q.js";
import { u as Q } from "./useQuery-DdM_cTE_.js";
import { C as l, d as n } from "./Card-SxsCBdKP.js";
import { B as d } from "./Button-Dv9myN4X.js";
import { B as m } from "./Badge-DiIax3_o.js";
import { T as E, a as F, b as _, c as k } from "./Tabs-J0l3jpej.js";
import { B as o } from "./book-open-Bxhjet_J.js";
import { C as x } from "./clock-DhAdLFMu.js";
import { P as q } from "./play-5Xfuq1AJ.js";
import { F as C } from "./file-text-DGIZOOa_.js";
import { T } from "./trending-up-DeQMIV-D.js";
import { A as z } from "./award-Cdx-Xquj.js";
import { C as D } from "./chevron-right-taFQrJ6f.js";
function K(t, c) {
  return Q({
    queryKey: ["question-papers", t, c],
    queryFn: async () =>
      (await P.get(`/exams/${t}/papers`, { params: c })).data,
    enabled: !!t,
  });
}
function R(t, c) {
  return Q({
    queryKey: ["subjects", t, c],
    queryFn: async () =>
      (await P.get("/subjects", { params: { exam_id: t, ...c } })).data,
    enabled: !!t,
  });
}
function ae() {
  var N, f, p, g, v, w, b;
  const { examId: t } = $(),
    c = A(),
    { data: a, isLoading: B } = S(t, { include_stats: !0 }),
    { data: r } = K(t),
    { data: i } = R(t);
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
        e.jsx(l, {
          className: "animate-pulse",
          children: e.jsx(n, { className: "p-6 h-64" }),
        }),
      ],
    });
  if (!a)
    return e.jsxs("div", {
      className: "text-center py-12",
      children: [
        e.jsx(o, { className: "mx-auto h-12 w-12 text-muted-foreground mb-4" }),
        e.jsx("h2", {
          className: "text-xl font-semibold mb-2",
          children: "Exam not found",
        }),
        e.jsx("p", {
          className: "text-muted-foreground mb-4",
          children: "The exam you're looking for doesn't exist.",
        }),
        e.jsx(d, {
          asChild: !0,
          children: e.jsx(j, { to: "/exams", children: "Back to Exams" }),
        }),
      ],
    });
  const u = (s) => {
    c(`/quiz/start?exam_id=${t}&mode=${s}`);
  };
  return e.jsxs("div", {
    className: "space-y-6",
    children: [
      e.jsx(l, {
        children: e.jsx(n, {
          className: "p-6",
          children: e.jsxs("div", {
            className:
              "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4",
            children: [
              e.jsxs("div", {
                className: "flex-1",
                children: [
                  e.jsxs("div", {
                    className: "flex items-center gap-3 mb-2",
                    children: [
                      e.jsx(m, { variant: "secondary", children: a.exam_type }),
                      a.duration_minutes &&
                        e.jsxs(m, {
                          variant: "outline",
                          children: [
                            e.jsx(x, { className: "h-3 w-3 mr-1" }),
                            " ",
                            a.duration_minutes,
                            " min",
                          ],
                        }),
                      a.negative_marking &&
                        e.jsxs(m, {
                          variant: "destructive",
                          children: [
                            e.jsx(L, { className: "h-3 w-3 mr-1" }),
                            " Negative: ",
                            a.negative_marking_ratio || "Yes",
                          ],
                        }),
                    ],
                  }),
                  e.jsx("h1", {
                    className: "text-3xl font-bold mb-2",
                    children: a.name,
                  }),
                  a.full_name &&
                    e.jsx("p", {
                      className: "text-xl text-muted-foreground mb-4",
                      children: a.full_name,
                    }),
                  a.description &&
                    e.jsx("p", {
                      className: "text-muted-foreground max-w-2xl",
                      children: a.description,
                    }),
                ],
              }),
              e.jsxs("div", {
                className: "flex flex-col sm:flex-row gap-3 w-full sm:w-auto",
                children: [
                  e.jsxs(d, {
                    size: "lg",
                    onClick: () => u("practice"),
                    className: "w-full sm:w-auto",
                    children: [
                      e.jsx(q, { className: "h-4 w-4 mr-2" }),
                      "Practice Quiz",
                    ],
                  }),
                  e.jsxs(d, {
                    size: "lg",
                    variant: "outline",
                    onClick: () => u("mock"),
                    className: "w-full sm:w-auto",
                    children: [
                      e.jsx(x, { className: "h-4 w-4 mr-2" }),
                      "Mock Test",
                    ],
                  }),
                  e.jsxs(d, {
                    size: "lg",
                    variant: "outline",
                    onClick: () => u("previous_year"),
                    className: "w-full sm:w-auto",
                    children: [
                      e.jsx(C, { className: "h-4 w-4 mr-2" }),
                      "Previous Years",
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      e.jsxs("div", {
        className: "grid gap-4 sm:grid-cols-4",
        children: [
          e.jsx(l, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Question Papers",
                      }),
                      e.jsx("p", {
                        className: "text-3xl font-bold",
                        children: a.paper_count || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "p-3 rounded-xl bg-primary/10 text-primary",
                    children: e.jsx(o, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(l, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Total Questions",
                      }),
                      e.jsx("p", {
                        className: "text-3xl font-bold",
                        children: (a.question_count || 0).toLocaleString(),
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "p-3 rounded-xl bg-success/10 text-success",
                    children: e.jsx(T, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(l, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Subjects",
                      }),
                      e.jsx("p", {
                        className: "text-3xl font-bold",
                        children:
                          ((N = i == null ? void 0 : i.items) == null
                            ? void 0
                            : N.length) || 0,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "p-3 rounded-xl bg-warning/10 text-warning",
                    children: e.jsx(z, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
          e.jsx(l, {
            children: e.jsx(n, {
              className: "p-6",
              children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Duration",
                      }),
                      e.jsx("p", {
                        className: "text-3xl font-bold",
                        children: a.duration_minutes
                          ? y(a.duration_minutes)
                          : "N/A",
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "p-3 rounded-xl bg-info/10 text-info",
                    children: e.jsx(x, { className: "h-6 w-6" }),
                  }),
                ],
              }),
            }),
          }),
        ],
      }),
      e.jsxs(E, {
        defaultValue: "papers",
        className: "space-y-4",
        children: [
          e.jsxs(F, {
            children: [
              e.jsxs(_, {
                value: "papers",
                children: [
                  "Question Papers (",
                  ((f = r == null ? void 0 : r.items) == null
                    ? void 0
                    : f.length) || 0,
                  ")",
                ],
              }),
              e.jsxs(_, {
                value: "subjects",
                children: [
                  "Subjects (",
                  ((p = i == null ? void 0 : i.items) == null
                    ? void 0
                    : p.length) || 0,
                  ")",
                ],
              }),
            ],
          }),
          e.jsx(k, {
            value: "papers",
            children:
              (((g = r == null ? void 0 : r.items) == null
                ? void 0
                : g.length) || 0) === 0
                ? e.jsx(l, {
                    children: e.jsxs(n, {
                      className: "p-12 text-center",
                      children: [
                        e.jsx(C, {
                          className:
                            "mx-auto h-12 w-12 text-muted-foreground mb-4",
                        }),
                        e.jsx("h3", {
                          className: "text-lg font-medium mb-2",
                          children: "No question papers yet",
                        }),
                        e.jsx("p", {
                          className: "text-muted-foreground",
                          children:
                            "Question papers will appear here when available.",
                        }),
                      ],
                    }),
                  })
                : e.jsx("div", {
                    className: "space-y-3",
                    children:
                      (v = r == null ? void 0 : r.items) == null
                        ? void 0
                        : v.map((s) =>
                            e.jsx(
                              j,
                              {
                                to: `/exams/${t}/papers/${s.id}`,
                                className: "group",
                                children: e.jsx(l, {
                                  className:
                                    "hover:border-primary/50 transition-colors",
                                  children: e.jsx(n, {
                                    className: "p-4 sm:p-6",
                                    children: e.jsxs("div", {
                                      className:
                                        "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                                      children: [
                                        e.jsxs("div", {
                                          className: "flex-1",
                                          children: [
                                            e.jsxs("div", {
                                              className:
                                                "flex items-center gap-3 mb-2",
                                              children: [
                                                e.jsxs("span", {
                                                  className:
                                                    "text-lg font-semibold",
                                                  children: [
                                                    s.year,
                                                    " ",
                                                    s.session &&
                                                      `- ${s.session}`,
                                                  ],
                                                }),
                                                s.paper_code &&
                                                  e.jsx(m, {
                                                    variant: "secondary",
                                                    children: s.paper_code,
                                                  }),
                                                s.title &&
                                                  e.jsxs("span", {
                                                    className:
                                                      "text-muted-foreground",
                                                    children: ["— ", s.title],
                                                  }),
                                              ],
                                            }),
                                            e.jsxs("div", {
                                              className:
                                                "flex flex-wrap items-center gap-4 text-sm text-muted-foreground",
                                              children: [
                                                e.jsxs("span", {
                                                  className:
                                                    "flex items-center gap-1",
                                                  children: [
                                                    e.jsx(o, {
                                                      className: "h-3.5 w-3.5",
                                                    }),
                                                    " ",
                                                    s.total_questions,
                                                    " questions",
                                                  ],
                                                }),
                                                s.total_marks &&
                                                  e.jsxs("span", {
                                                    className:
                                                      "flex items-center gap-1",
                                                    children: [
                                                      e.jsx(z, {
                                                        className:
                                                          "h-3.5 w-3.5",
                                                      }),
                                                      " ",
                                                      s.total_marks,
                                                      " marks",
                                                    ],
                                                  }),
                                                s.duration_minutes &&
                                                  e.jsxs("span", {
                                                    className:
                                                      "flex items-center gap-1",
                                                    children: [
                                                      e.jsx(x, {
                                                        className:
                                                          "h-3.5 w-3.5",
                                                      }),
                                                      " ",
                                                      y(s.duration_minutes),
                                                    ],
                                                  }),
                                              ],
                                            }),
                                            s.subject_breakdown &&
                                              s.subject_breakdown.length > 0 &&
                                              e.jsxs("div", {
                                                className:
                                                  "mt-3 flex flex-wrap gap-2",
                                                children: [
                                                  s.subject_breakdown
                                                    .slice(0, 5)
                                                    .map((h) =>
                                                      e.jsxs(
                                                        m,
                                                        {
                                                          variant: "outline",
                                                          className: "text-xs",
                                                          children: [
                                                            h.subject_name,
                                                            ": ",
                                                            h.question_count,
                                                          ],
                                                        },
                                                        h.subject_id,
                                                      ),
                                                    ),
                                                  s.subject_breakdown.length >
                                                    5 &&
                                                    e.jsxs(m, {
                                                      variant: "outline",
                                                      className: "text-xs",
                                                      children: [
                                                        "+",
                                                        s.subject_breakdown
                                                          .length - 5,
                                                        " more",
                                                      ],
                                                    }),
                                                ],
                                              }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          className: "flex items-center gap-2",
                                          children: [
                                            e.jsx(d, {
                                              variant: "ghost",
                                              size: "sm",
                                              asChild: !0,
                                              children: e.jsxs(j, {
                                                to: `/quiz/start?paper_id=${s.id}&mode=previous_year`,
                                                children: [
                                                  e.jsx(q, {
                                                    className: "h-4 w-4 mr-1",
                                                  }),
                                                  " Attempt",
                                                ],
                                              }),
                                            }),
                                            e.jsx(D, {
                                              className:
                                                "h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  }),
                                }),
                              },
                              s.id,
                            ),
                          ),
                  }),
          }),
          e.jsx(k, {
            value: "subjects",
            children:
              ((w = i == null ? void 0 : i.items) == null
                ? void 0
                : w.length) === 0
                ? e.jsx(l, {
                    children: e.jsxs(n, {
                      className: "p-12 text-center",
                      children: [
                        e.jsx(o, {
                          className:
                            "mx-auto h-12 w-12 text-muted-foreground mb-4",
                        }),
                        e.jsx("h3", {
                          className: "text-lg font-medium mb-2",
                          children: "No subjects yet",
                        }),
                        e.jsx("p", {
                          className: "text-muted-foreground",
                          children: "Subjects will appear here when available.",
                        }),
                      ],
                    }),
                  })
                : e.jsx("div", {
                    className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
                    children:
                      (b = i == null ? void 0 : i.items) == null
                        ? void 0
                        : b.map((s) =>
                            e.jsx(
                              l,
                              {
                                className:
                                  "hover:border-primary/50 transition-colors",
                                children: e.jsx(n, {
                                  className: "p-4 sm:p-6",
                                  children: e.jsxs("div", {
                                    className:
                                      "flex items-start justify-between gap-4",
                                    children: [
                                      e.jsxs("div", {
                                        children: [
                                          e.jsx("h3", {
                                            className:
                                              "font-semibold text-lg mb-1",
                                            children: s.name,
                                          }),
                                          e.jsx("p", {
                                            className:
                                              "text-sm text-muted-foreground line-clamp-2",
                                            children:
                                              s.description || "No description",
                                          }),
                                          e.jsxs("div", {
                                            className:
                                              "mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground",
                                            children: [
                                              s.topic_count !== void 0 &&
                                                e.jsxs("span", {
                                                  className:
                                                    "flex items-center gap-1",
                                                  children: [
                                                    e.jsx(o, {
                                                      className: "h-3.5 w-3.5",
                                                    }),
                                                    " ",
                                                    s.topic_count,
                                                    " topics",
                                                  ],
                                                }),
                                              s.question_count !== void 0 &&
                                                e.jsxs("span", {
                                                  className:
                                                    "flex items-center gap-1",
                                                  children: [
                                                    e.jsx(T, {
                                                      className: "h-3.5 w-3.5",
                                                    }),
                                                    " ",
                                                    s.question_count,
                                                    " questions",
                                                  ],
                                                }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsx(m, {
                                        variant: "outline",
                                        children: s.display_order,
                                      }),
                                    ],
                                  }),
                                }),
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
export { ae as ExamDetail };
