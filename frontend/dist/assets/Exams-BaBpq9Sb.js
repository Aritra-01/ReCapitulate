import { r as c, j as e, d as S, L as k } from "./index-Aryenn0N.js";
import { u as T } from "./useExams-CCR3XD8q.js";
import { C as a, d as l, a as B, b as L } from "./Card-SxsCBdKP.js";
import { B as h } from "./Button-Dv9myN4X.js";
import { B as g } from "./Badge-DiIax3_o.js";
import { I as E } from "./Input-pcQdFTAZ.js";
import { B as f } from "./book-open-Bxhjet_J.js";
import { A as j } from "./award-Cdx-Xquj.js";
import { T as v } from "./trending-up-DeQMIV-D.js";
import { S as q } from "./search-CbUH17QA.js";
import { C as A } from "./clock-DhAdLFMu.js";
import { C as P } from "./chevron-down-R88EDf7h.js";
import "./useQuery-DdM_cTE_.js";
const F = [
  { value: "", label: "All Types" },
  { value: "entrance", label: "Entrance" },
  { value: "competitive", label: "Competitive" },
  { value: "university", label: "University" },
  { value: "certification", label: "Certification" },
  { value: "other", label: "Other" },
];
function K() {
  var x;
  const [i, m] = c.useState(""),
    [n, d] = c.useState(""),
    [o, N] = c.useState("name"),
    { data: r, isLoading: b, error: y, refetch: w } = T({ include_stats: !0 }),
    u =
      ((x = r == null ? void 0 : r.items) == null
        ? void 0
        : x
            .filter((s) => {
              var p;
              const t =
                  s.name.toLowerCase().includes(i.toLowerCase()) ||
                  ((p = s.full_name) == null
                    ? void 0
                    : p.toLowerCase().includes(i.toLowerCase())),
                C = !n || s.exam_type === n;
              return t && C;
            })
            .sort((s, t) =>
              o === "name"
                ? s.name.localeCompare(t.name)
                : o === "paper_count"
                  ? (t.paper_count || 0) - (s.paper_count || 0)
                  : (t.question_count || 0) - (s.question_count || 0),
            )) || [],
    _ = [
      {
        label: "Total Exams",
        value: (r == null ? void 0 : r.total) || 0,
        icon: f,
        color: "text-primary",
      },
      {
        label: "Total Papers",
        value:
          (r == null
            ? void 0
            : r.items.reduce((s, t) => s + (t.paper_count || 0), 0)) || 0,
        icon: j,
        color: "text-success",
      },
      {
        label: "Total Questions",
        value:
          (r == null
            ? void 0
            : r.items.reduce((s, t) => s + (t.question_count || 0), 0)) || 0,
        icon: v,
        color: "text-warning",
      },
    ];
  return e.jsxs("div", {
    className: "space-y-6",
    children: [
      e.jsx("div", {
        className:
          "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
        children: e.jsxs("div", {
          children: [
            e.jsx("h1", { className: "text-2xl font-bold", children: "Exams" }),
            e.jsx("p", {
              className: "text-muted-foreground",
              children: "Browse and practice previous year questions",
            }),
          ],
        }),
      }),
      e.jsx("div", {
        className: "grid gap-4 sm:grid-cols-3",
        children: _.map((s) =>
          e.jsx(
            a,
            {
              children: e.jsx(l, {
                className: "p-6",
                children: e.jsxs("div", {
                  className: "flex items-center justify-between",
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("p", {
                          className: "text-sm text-muted-foreground",
                          children: s.label,
                        }),
                        e.jsx("p", {
                          className: "text-3xl font-bold text-foreground",
                          children: s.value.toLocaleString(),
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: S("p-3 rounded-xl", `${s.color}/10`, s.color),
                      children: e.jsx(s.icon, { className: "h-6 w-6" }),
                    }),
                  ],
                }),
              }),
            },
            s.label,
          ),
        ),
      }),
      e.jsx(a, {
        children: e.jsx(l, {
          className: "p-4",
          children: e.jsxs("div", {
            className: "flex flex-col sm:flex-row gap-4",
            children: [
              e.jsxs("div", {
                className: "relative flex-1 max-w-md",
                children: [
                  e.jsx(q, {
                    className:
                      "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
                  }),
                  e.jsx(E, {
                    placeholder: "Search exams...",
                    value: i,
                    onChange: (s) => m(s.target.value),
                    className: "pl-10",
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex items-center gap-2",
                children: [
                  e.jsx("select", {
                    value: n,
                    onChange: (s) => d(s.target.value),
                    className:
                      "flex h-10 w-[180px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    children: F.map((s) =>
                      e.jsx(
                        "option",
                        { value: s.value, children: s.label },
                        s.value,
                      ),
                    ),
                  }),
                  e.jsxs("select", {
                    value: o,
                    onChange: (s) => N(s.target.value),
                    className:
                      "flex h-10 items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    children: [
                      e.jsx("option", {
                        value: "name",
                        children: "Sort by Name",
                      }),
                      e.jsx("option", {
                        value: "paper_count",
                        children: "Sort by Papers",
                      }),
                      e.jsx("option", {
                        value: "question_count",
                        children: "Sort by Questions",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      b
        ? e.jsx("div", {
            className:
              "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
            children: [...Array(8)].map((s, t) =>
              e.jsx(
                a,
                {
                  className: "animate-pulse",
                  children: e.jsxs(l, {
                    className: "p-6",
                    children: [
                      e.jsx("div", {
                        className: "h-4 bg-muted rounded w-3/4 mb-2",
                      }),
                      e.jsx("div", {
                        className: "h-3 bg-muted rounded w-1/2 mb-4",
                      }),
                      e.jsx("div", { className: "h-3 bg-muted rounded w-1/4" }),
                    ],
                  }),
                },
                t,
              ),
            ),
          })
        : y
          ? e.jsx(a, {
              children: e.jsxs(l, {
                className: "p-6 text-center",
                children: [
                  e.jsx("p", {
                    className: "text-destructive",
                    children: "Failed to load exams. Please try again.",
                  }),
                  e.jsx(h, {
                    variant: "outline",
                    onClick: () => w(),
                    className: "mt-4",
                    children: "Retry",
                  }),
                ],
              }),
            })
          : u.length === 0
            ? e.jsx(a, {
                children: e.jsxs(l, {
                  className: "p-12 text-center",
                  children: [
                    e.jsx(f, {
                      className: "mx-auto h-12 w-12 text-muted-foreground mb-4",
                    }),
                    e.jsx("h3", {
                      className: "text-lg font-medium mb-2",
                      children: "No exams found",
                    }),
                    e.jsx("p", {
                      className: "text-muted-foreground mb-4",
                      children: "Try adjusting your search or filters",
                    }),
                    e.jsx(h, {
                      variant: "outline",
                      onClick: () => {
                        (m(""), d(""));
                      },
                      children: "Clear filters",
                    }),
                  ],
                }),
              })
            : e.jsx("div", {
                className:
                  "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
                children: u.map((s) =>
                  e.jsx(
                    k,
                    {
                      to: `/exams/${s.id}`,
                      className: "group",
                      children: e.jsxs(a, {
                        className:
                          "hover:border-primary/50 hover:shadow-md transition-all duration-200 h-full",
                        children: [
                          e.jsx(B, {
                            className: "pb-2",
                            children: e.jsxs("div", {
                              className:
                                "flex items-start justify-between gap-2",
                              children: [
                                e.jsxs("div", {
                                  className: "flex-1 min-w-0",
                                  children: [
                                    e.jsx(L, {
                                      className:
                                        "text-lg group-hover:text-primary transition-colors line-clamp-1",
                                      children: s.name,
                                    }),
                                    s.full_name &&
                                      e.jsx("p", {
                                        className:
                                          "text-sm text-muted-foreground line-clamp-1 mt-1",
                                        children: s.full_name,
                                      }),
                                  ],
                                }),
                                e.jsx(g, {
                                  variant: "secondary",
                                  className: "flex-shrink-0 mt-0.5",
                                  children:
                                    s.exam_type.charAt(0).toUpperCase() +
                                    s.exam_type.slice(1),
                                }),
                              ],
                            }),
                          }),
                          e.jsxs(l, {
                            className: "space-y-3",
                            children: [
                              s.description &&
                                e.jsx("p", {
                                  className:
                                    "text-sm text-muted-foreground line-clamp-2",
                                  children: s.description,
                                }),
                              e.jsxs("div", {
                                className:
                                  "flex items-center gap-4 text-xs text-muted-foreground",
                                children: [
                                  (s.paper_count || 0) > 0 &&
                                    e.jsxs("span", {
                                      className: "flex items-center gap-1",
                                      children: [
                                        e.jsx(j, { className: "h-3.5 w-3.5" }),
                                        s.paper_count,
                                        " papers",
                                      ],
                                    }),
                                  (s.question_count || 0) > 0 &&
                                    e.jsxs("span", {
                                      className: "flex items-center gap-1",
                                      children: [
                                        e.jsx(v, { className: "h-3.5 w-3.5" }),
                                        (
                                          s.question_count || 0
                                        ).toLocaleString(),
                                        " Qs",
                                      ],
                                    }),
                                ],
                              }),
                              s.duration_minutes &&
                                e.jsxs("div", {
                                  className:
                                    "flex items-center gap-1 text-xs text-muted-foreground",
                                  children: [
                                    e.jsx(A, { className: "h-3.5 w-3.5" }),
                                    s.duration_minutes,
                                    " min",
                                  ],
                                }),
                              s.negative_marking &&
                                e.jsxs(g, {
                                  variant: "danger",
                                  className: "text-xs",
                                  children: [
                                    "Negative Marking: ",
                                    s.negative_marking_ratio
                                      ? `${s.negative_marking_ratio}x`
                                      : "Yes",
                                  ],
                                }),
                              e.jsxs("div", {
                                className:
                                  "flex items-center justify-between pt-2 border-t border-border",
                                children: [
                                  e.jsx("span", {
                                    className:
                                      "text-sm font-medium text-primary",
                                    children: "Start Practicing",
                                  }),
                                  e.jsx(P, {
                                    className:
                                      "h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    s.id,
                  ),
                ),
              }),
    ],
  });
}
export { K as Exams };
