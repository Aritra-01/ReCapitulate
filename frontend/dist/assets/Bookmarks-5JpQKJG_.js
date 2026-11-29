import {
  l as D,
  m as K,
  a as z,
  r as h,
  j as e,
  f as S,
  X as U,
  t as B,
} from "./index-Aryenn0N.js";
import { u as O } from "./useQuery-DdM_cTE_.js";
import { u as V } from "./useMutation-Cl7uapVx.js";
import { C as m, d as x } from "./Card-SxsCBdKP.js";
import { B as p } from "./Button-Dv9myN4X.js";
import { B as d } from "./Badge-DiIax3_o.js";
import { T as X, a as G, b as j } from "./Tabs-J0l3jpej.js";
import { S as H } from "./search-CbUH17QA.js";
import { B as b } from "./bookmark-DpkLRQEL.js";
import { F as I } from "./file-text-DGIZOOa_.js";
import { C as A } from "./clock-DhAdLFMu.js";
import { A as T } from "./award-Cdx-Xquj.js";
import { B as J } from "./book-open-Bxhjet_J.js";
import { R as F } from "./rotate-ccw-G1b5JVAR.js";
function W(i) {
  return O({
    queryKey: ["bookmarks", i],
    queryFn: async () => (await z.get("/bookmarks", { params: i })).data,
  });
}
function Y() {
  const i = D();
  return V({
    mutationFn: async (r) => {
      await z.delete(`/bookmarks/${r}`);
    },
    onSuccess: () => {
      i.invalidateQueries({ queryKey: ["bookmarks"] });
    },
    onError: (r) => {
      throw new Error(K(r));
    },
  });
}
function me() {
  var g, v;
  const [i, r] = h.useState("questions"),
    [n, E] = h.useState(""),
    [l, Q] = h.useState(""),
    { data: t, isLoading: L, refetch: P } = W({ limit: 100 }),
    $ = Y(),
    f =
      ((g = t == null ? void 0 : t.items) == null
        ? void 0
        : g.filter((s) => {
            var c, N, q, w, y, _, C;
            const a =
                !n ||
                ((N = (c = s.question) == null ? void 0 : c.question_text) ==
                null
                  ? void 0
                  : N.toLowerCase().includes(n.toLowerCase())) ||
                ((y =
                  (w = (q = s.question) == null ? void 0 : q.subject) == null
                    ? void 0
                    : w.name) == null
                  ? void 0
                  : y.toLowerCase().includes(n.toLowerCase())),
              o =
                !l ||
                ((C = (_ = s.question) == null ? void 0 : _.subject) == null
                  ? void 0
                  : C.id) === l,
              u =
                i === "all" ||
                (i === "questions" && s.question) ||
                (i === "papers" && s.question_paper);
            return a && o && u;
          })) || [],
    M = [
      ...new Set(
        (v = t == null ? void 0 : t.items) == null
          ? void 0
          : v
              .map((s) => {
                var a;
                return (a = s.question) == null ? void 0 : a.subject;
              })
              .filter(Boolean),
      ),
    ].map((s) => ({ id: s.id, name: s.name })),
    R = async (s) => {
      try {
        (await $.mutateAsync(s),
          P(),
          B({
            title: "Removed",
            description: "Bookmark deleted",
            variant: "success",
          }));
      } catch {
        B({
          title: "Error",
          description: "Failed to delete bookmark",
          variant: "danger",
        });
      }
    };
  return L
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
            className: "space-y-4",
            children: [...Array(5)].map((s, a) =>
              e.jsx(m, { children: e.jsx(x, { className: "p-4 h-24" }) }, a),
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
                  children: "Bookmarks",
                }),
                e.jsxs("p", {
                  className: "text-muted-foreground",
                  children: [
                    (t == null ? void 0 : t.total) || 0,
                    " saved item",
                    (t == null ? void 0 : t.total) !== 1 ? "s" : "",
                  ],
                }),
              ],
            }),
          }),
          e.jsx(m, {
            children: e.jsx(x, {
              className: "p-4",
              children: e.jsxs("div", {
                className: "flex flex-col sm:flex-row gap-4",
                children: [
                  e.jsxs("div", {
                    className: "relative flex-1 max-w-md",
                    children: [
                      e.jsx(H, {
                        className:
                          "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
                      }),
                      e.jsx("input", {
                        type: "text",
                        placeholder: "Search bookmarks...",
                        value: n,
                        onChange: (s) => E(s.target.value),
                        className:
                          "w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      }),
                    ],
                  }),
                  e.jsxs("select", {
                    value: l,
                    onChange: (s) => Q(s.target.value),
                    className:
                      "flex h-10 w-[200px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    children: [
                      e.jsx("option", { value: "", children: "All Subjects" }),
                      M.map((s) =>
                        e.jsx(
                          "option",
                          { value: s.id, children: s.name },
                          s.id,
                        ),
                      ),
                    ],
                  }),
                  e.jsx(X, {
                    value: i,
                    onValueChange: r,
                    className: "flex-1",
                    children: e.jsxs(G, {
                      children: [
                        e.jsx(j, { value: "all", children: "All" }),
                        e.jsxs(j, {
                          value: "questions",
                          children: [
                            e.jsx(b, { className: "h-3.5 w-3.5 mr-1.5" }),
                            "Questions",
                          ],
                        }),
                        e.jsxs(j, {
                          value: "papers",
                          children: [
                            e.jsx(I, { className: "h-3.5 w-3.5 mr-1.5" }),
                            "Papers",
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
          }),
          f.length === 0
            ? e.jsx(m, {
                children: e.jsxs(x, {
                  className: "p-12 text-center",
                  children: [
                    e.jsx(b, {
                      className: "mx-auto h-12 w-12 text-muted-foreground mb-4",
                    }),
                    e.jsx("h3", {
                      className: "text-lg font-medium mb-2",
                      children: "No bookmarks found",
                    }),
                    e.jsx("p", {
                      className: "text-muted-foreground mb-4",
                      children:
                        n || l
                          ? "Try adjusting your search or filters"
                          : "Start practicing and bookmark questions you want to review later",
                    }),
                    !n &&
                      !l &&
                      e.jsx(p, {
                        asChild: !0,
                        children: e.jsx("a", {
                          href: "/quiz/start?mode=practice",
                          children: "Start Practice Quiz",
                        }),
                      }),
                  ],
                }),
              })
            : e.jsx("div", {
                className: "space-y-3",
                children: f.map((s) => {
                  var a, o, u, c;
                  return e.jsx(
                    m,
                    {
                      className: "hover:border-primary/50 transition-colors",
                      children: e.jsx(x, {
                        className: "p-4 sm:p-6",
                        children: e.jsxs("div", {
                          className:
                            "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4",
                          children: [
                            e.jsxs("div", {
                              className: "flex-1 min-w-0",
                              children: [
                                s.question &&
                                  e.jsxs(e.Fragment, {
                                    children: [
                                      e.jsxs("div", {
                                        className:
                                          "flex items-center gap-2 mb-2",
                                        children: [
                                          e.jsx(d, {
                                            variant: "secondary",
                                            children:
                                              ((a = s.question.question_type) ==
                                              null
                                                ? void 0
                                                : a.toUpperCase()) || "MCQ",
                                          }),
                                          e.jsx(d, {
                                            variant:
                                              s.question.difficulty === "easy"
                                                ? "success"
                                                : s.question.difficulty ===
                                                    "medium"
                                                  ? "warning"
                                                  : "danger",
                                            children:
                                              ((o = s.question.difficulty) ==
                                              null
                                                ? void 0
                                                : o.charAt(0).toUpperCase()) +
                                                ((u = s.question.difficulty) ==
                                                null
                                                  ? void 0
                                                  : u.slice(1)) || "Medium",
                                          }),
                                          s.question.subject &&
                                            e.jsx(d, {
                                              variant: "outline",
                                              children: s.question.subject.name,
                                            }),
                                        ],
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-lg font-medium line-clamp-2 mb-2",
                                        children: s.question.question_text,
                                      }),
                                      e.jsxs("div", {
                                        className:
                                          "flex flex-wrap items-center gap-4 text-sm text-muted-foreground",
                                        children: [
                                          e.jsxs("span", {
                                            className:
                                              "flex items-center gap-1",
                                            children: [
                                              e.jsx(A, {
                                                className: "h-3.5 w-3.5",
                                              }),
                                              s.created_at && S(s.created_at),
                                            ],
                                          }),
                                          s.question.marks &&
                                            e.jsxs("span", {
                                              className:
                                                "flex items-center gap-1",
                                              children: [
                                                e.jsx(T, {
                                                  className: "h-3.5 w-3.5",
                                                }),
                                                s.question.marks,
                                                " marks",
                                              ],
                                            }),
                                        ],
                                      }),
                                    ],
                                  }),
                                s.question_paper &&
                                  e.jsxs(e.Fragment, {
                                    children: [
                                      e.jsxs("div", {
                                        className:
                                          "flex items-center gap-2 mb-2",
                                        children: [
                                          e.jsx(d, {
                                            variant: "secondary",
                                            children: "Question Paper",
                                          }),
                                          e.jsx(d, {
                                            variant: "outline",
                                            children:
                                              ((c = s.question_paper.exam) ==
                                              null
                                                ? void 0
                                                : c.name) || "Exam",
                                          }),
                                        ],
                                      }),
                                      e.jsxs("p", {
                                        className: "text-lg font-medium mb-2",
                                        children: [
                                          s.question_paper.year,
                                          " ",
                                          s.question_paper.session &&
                                            `- ${s.question_paper.session}`,
                                          s.question_paper.title &&
                                            ` — ${s.question_paper.title}`,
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
                                              e.jsx(J, {
                                                className: "h-3.5 w-3.5",
                                              }),
                                              s.question_paper.total_questions,
                                              " questions",
                                            ],
                                          }),
                                          s.question_paper.total_marks &&
                                            e.jsxs("span", {
                                              className:
                                                "flex items-center gap-1",
                                              children: [
                                                e.jsx(T, {
                                                  className: "h-3.5 w-3.5",
                                                }),
                                                s.question_paper.total_marks,
                                                " marks",
                                              ],
                                            }),
                                          e.jsxs("span", {
                                            className:
                                              "flex items-center gap-1",
                                            children: [
                                              e.jsx(A, {
                                                className: "h-3.5 w-3.5",
                                              }),
                                              s.created_at && S(s.created_at),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                            e.jsxs("div", {
                              className:
                                "flex items-center gap-2 flex-shrink-0",
                              children: [
                                s.question &&
                                  e.jsx(p, {
                                    variant: "ghost",
                                    size: "sm",
                                    asChild: !0,
                                    children: e.jsxs("a", {
                                      href: `/quiz/start?question_id=${s.question.id}&mode=practice`,
                                      children: [
                                        e.jsx(F, { className: "h-4 w-4 mr-1" }),
                                        "Practice",
                                      ],
                                    }),
                                  }),
                                s.question_paper &&
                                  e.jsx(p, {
                                    variant: "ghost",
                                    size: "sm",
                                    asChild: !0,
                                    children: e.jsxs("a", {
                                      href: `/quiz/start?paper_id=${s.question_paper.id}&mode=previous_year`,
                                      children: [
                                        e.jsx(F, { className: "h-4 w-4 mr-1" }),
                                        "Attempt",
                                      ],
                                    }),
                                  }),
                                e.jsx(p, {
                                  variant: "ghost",
                                  size: "sm",
                                  onClick: () => R(s.id),
                                  className:
                                    "text-destructive hover:text-destructive hover:bg-destructive/10",
                                  children: e.jsx(U, { className: "h-4 w-4" }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    },
                    s.id,
                  );
                }),
              }),
        ],
      });
}
export { me as BookmarksPage };
