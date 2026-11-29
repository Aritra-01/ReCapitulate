import {
  c as C,
  l as S,
  m as k,
  a as b,
  r as d,
  j as e,
  d as Y,
  X as ee,
  f as U,
  t as p,
} from "./index-Aryenn0N.js";
import { u as se } from "./useQuery-DdM_cTE_.js";
import { u as _ } from "./useMutation-Cl7uapVx.js";
import { C as j, d as f, a as te, b as ae, c as re } from "./Card-SxsCBdKP.js";
import { B as g } from "./Button-Dv9myN4X.js";
import { B as I } from "./Badge-DiIax3_o.js";
import { I as w } from "./Input-pcQdFTAZ.js";
import {
  D as ie,
  a as ne,
  b as le,
  c as H,
  d as oe,
} from "./Dropdown-Dq0OMj8n.js";
import { S as ce } from "./search-CbUH17QA.js";
import { L as de } from "./loader-2-CWKGGu6i.js";
import { S as ue, T as me } from "./trash-2-B1IT2u8V.js";
import { F as xe } from "./file-text-DGIZOOa_.js";
import { C as he } from "./clock-DhAdLFMu.js";
import { C as pe } from "./chevron-down-R88EDf7h.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const je = C("PenSquare", [
  [
    "path",
    {
      d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
      key: "1qinfi",
    },
  ],
  [
    "path",
    { d: "M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z", key: "w2jsv5" },
  ],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const z = C("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fe = C("Tag", [
  [
    "path",
    {
      d: "M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z",
      key: "14b2ls",
    },
  ],
  ["path", { d: "M7 7h.01", key: "7u93v4" }],
]);
function ge(r, t) {
  return se({
    queryKey: ["notes", r, t],
    queryFn: async () =>
      (await b.get("/notes", { params: { question_id: r, ...t } })).data,
    enabled: !1,
  });
}
function ve() {
  const r = S();
  return _({
    mutationFn: async (t) => (await b.post("/notes", t)).data,
    onSuccess: (t, a) => {
      r.invalidateQueries({ queryKey: ["notes", a.question_id] });
    },
    onError: (t) => {
      throw new Error(k(t));
    },
  });
}
function be() {
  const r = S();
  return _({
    mutationFn: async ({ id: t, data: a }) =>
      (await b.put(`/notes/${t}`, a)).data,
    onSuccess: (t, { id: a }) => {
      (r.invalidateQueries({ queryKey: ["notes"] }),
        r.invalidateQueries({ queryKey: ["note", a] }));
    },
    onError: (t) => {
      throw new Error(k(t));
    },
  });
}
function Ne() {
  const r = S();
  return _({
    mutationFn: async (t) => {
      await b.delete(`/notes/${t}`);
    },
    onSuccess: () => {
      r.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (t) => {
      throw new Error(k(t));
    },
  });
}
const R = d.forwardRef(
  ({ className: r, label: t, error: a, hint: u, id: c, ...N }, y) => {
    const o = c || (t == null ? void 0 : t.toLowerCase().replace(/\s+/g, "-"));
    return e.jsxs("div", {
      className: "w-full",
      children: [
        t &&
          e.jsx("label", {
            htmlFor: o,
            className: "block text-sm font-medium mb-1.5 text-foreground",
            children: t,
          }),
        e.jsx("textarea", {
          ref: y,
          id: o,
          className: Y(
            "flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200 resize-y",
            a && "border-destructive focus-visible:ring-destructive",
            r,
          ),
          "aria-invalid": a ? "true" : "false",
          "aria-describedby": a ? `${o}-error` : u ? `${o}-hint` : void 0,
          ...N,
        }),
        a &&
          e.jsx("p", {
            id: `${o}-error`,
            className: "mt-1.5 text-sm text-destructive",
            role: "alert",
            children: a,
          }),
        u &&
          !a &&
          e.jsx("p", {
            id: `${o}-hint`,
            className: "mt-1.5 text-sm text-muted-foreground",
            children: u,
          }),
      ],
    });
  },
);
R.displayName = "Textarea";
function Pe() {
  var A, P, B;
  const [r, t] = d.useState(""),
    [a, u] = d.useState(""),
    [c, N] = d.useState(""),
    [y, o] = d.useState(!1),
    [m, E] = d.useState(null),
    [i, x] = d.useState({ title: "", content: "", subject_id: "", tags: "" }),
    { data: n, isLoading: W, refetch: T } = ge(void 0, { limit: 100 }),
    D = ve(),
    q = be(),
    Z = Ne(),
    X = [
      ...new Set(
        (A = n == null ? void 0 : n.items) == null
          ? void 0
          : A.flatMap((s) => s.tags || []),
      ),
    ],
    F =
      ((P = n == null ? void 0 : n.items) == null
        ? void 0
        : P.filter((s) => {
            var Q, $, K;
            const l =
                !r ||
                ((Q = s.title) == null
                  ? void 0
                  : Q.toLowerCase().includes(r.toLowerCase())) ||
                (($ = s.content) == null
                  ? void 0
                  : $.toLowerCase().includes(r.toLowerCase())),
              h = !a || s.subject_id === a,
              V = !c || ((K = s.tags) == null ? void 0 : K.includes(c));
            return l && h && V;
          })) || [],
    L = [
      ...new Set(
        (B = n == null ? void 0 : n.items) == null
          ? void 0
          : B.map((s) => s.subject).filter((s) => s !== null),
      ),
    ].map((s) => ({ id: s.id, name: s.name })),
    v = () => {
      (x({ title: "", content: "", subject_id: "", tags: "" }), E(null), o(!1));
    },
    G = async (s) => {
      s.preventDefault();
      const l = !!m;
      try {
        (l
          ? (await q.mutateAsync({
              id: m.id,
              data: {
                title: i.title,
                content: i.content,
                subject_id: i.subject_id || void 0,
                tags: i.tags
                  .split(",")
                  .map((h) => h.trim())
                  .filter(Boolean),
              },
            }),
            p({
              title: "Updated",
              description: "Note saved successfully",
              variant: "success",
            }))
          : (await D.mutateAsync({
              title: i.title,
              content: i.content,
              subject_id: i.subject_id || void 0,
              tags: i.tags
                .split(",")
                .map((h) => h.trim())
                .filter(Boolean),
            }),
            p({
              title: "Created",
              description: "Note created successfully",
              variant: "success",
            })),
          v(),
          T());
      } catch {
        p({
          title: "Error",
          description: l ? "Failed to update note" : "Failed to create note",
          variant: "danger",
        });
      }
    },
    J = (s) => {
      var l;
      (E(s),
        x({
          title: s.title || "",
          content: s.content || "",
          subject_id: s.subject_id || "",
          tags: ((l = s.tags) == null ? void 0 : l.join(", ")) || "",
        }),
        o(!0));
    },
    O = async (s) => {
      if (confirm("Are you sure you want to delete this note?"))
        try {
          (await Z.mutateAsync(s),
            p({
              title: "Deleted",
              description: "Note removed",
              variant: "success",
            }),
            T());
        } catch {
          p({
            title: "Error",
            description: "Failed to delete note",
            variant: "danger",
          });
        }
    },
    M = D.isPending || q.isPending;
  return W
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
            children: [...Array(5)].map((s, l) =>
              e.jsx(j, { children: e.jsx(f, { className: "p-4 h-32" }) }, l),
            ),
          }),
        ],
      })
    : e.jsxs("div", {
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
                    children: "Notes",
                  }),
                  e.jsxs("p", {
                    className: "text-muted-foreground",
                    children: [
                      (n == null ? void 0 : n.total) || 0,
                      " note",
                      (n == null ? void 0 : n.total) !== 1 ? "s" : "",
                      " saved",
                    ],
                  }),
                ],
              }),
              e.jsxs(g, {
                onClick: () => {
                  (v(), o(!0));
                },
                children: [
                  e.jsx(z, { className: "h-4 w-4 mr-2" }),
                  " New Note",
                ],
              }),
            ],
          }),
          e.jsx(j, {
            children: e.jsx(f, {
              className: "p-4",
              children: e.jsxs("div", {
                className: "flex flex-col sm:flex-row gap-4",
                children: [
                  e.jsxs("div", {
                    className: "relative flex-1 max-w-md",
                    children: [
                      e.jsx(ce, {
                        className:
                          "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
                      }),
                      e.jsx(w, {
                        placeholder: "Search notes...",
                        value: r,
                        onChange: (s) => t(s.target.value),
                        className: "pl-10",
                      }),
                    ],
                  }),
                  e.jsxs("select", {
                    value: a,
                    onChange: (s) => u(s.target.value),
                    className:
                      "flex h-10 w-[200px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    children: [
                      e.jsx("option", { value: "", children: "All Subjects" }),
                      L.map((s) =>
                        e.jsx(
                          "option",
                          { value: s.id, children: s.name },
                          s.id,
                        ),
                      ),
                    ],
                  }),
                  e.jsxs("select", {
                    value: c,
                    onChange: (s) => N(s.target.value),
                    className:
                      "flex h-10 w-[180px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    children: [
                      e.jsx("option", { value: "", children: "All Tags" }),
                      X.map((s) =>
                        e.jsxs("option", { value: s, children: ["#", s] }, s),
                      ),
                    ],
                  }),
                ],
              }),
            }),
          }),
          (y || m) &&
            e.jsxs(j, {
              children: [
                e.jsxs(te, {
                  children: [
                    e.jsx(ae, { children: m ? "Edit Note" : "Create Note" }),
                    e.jsx(re, {
                      children: m
                        ? "Update your note"
                        : "Write a new note for future reference",
                    }),
                  ],
                }),
                e.jsx(f, {
                  children: e.jsxs("form", {
                    onSubmit: G,
                    className: "space-y-4",
                    children: [
                      e.jsxs("div", {
                        children: [
                          e.jsx("label", {
                            className: "block text-sm font-medium mb-1",
                            children: "Title",
                          }),
                          e.jsx(w, {
                            value: i.title,
                            onChange: (s) => x({ ...i, title: s.target.value }),
                            placeholder: "Enter note title",
                            required: !0,
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        children: [
                          e.jsx("label", {
                            className: "block text-sm font-medium mb-1",
                            children: "Content",
                          }),
                          e.jsx(R, {
                            value: i.content,
                            onChange: (s) =>
                              x({ ...i, content: s.target.value }),
                            placeholder: "Write your note here...",
                            className: "min-h-[150px]",
                            required: !0,
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "grid gap-4 sm:grid-cols-2",
                        children: [
                          e.jsxs("div", {
                            children: [
                              e.jsx("label", {
                                className: "block text-sm font-medium mb-1",
                                children: "Subject (optional)",
                              }),
                              e.jsxs("select", {
                                value: i.subject_id,
                                onChange: (s) =>
                                  x({ ...i, subject_id: s.target.value }),
                                className:
                                  "flex h-10 w-full items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                children: [
                                  e.jsx("option", {
                                    value: "",
                                    children: "None",
                                  }),
                                  L.map((s) =>
                                    e.jsx(
                                      "option",
                                      { value: s.id, children: s.name },
                                      s.id,
                                    ),
                                  ),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("label", {
                                className: "block text-sm font-medium mb-1",
                                children: "Tags (comma separated)",
                              }),
                              e.jsx(w, {
                                value: i.tags,
                                onChange: (s) =>
                                  x({ ...i, tags: s.target.value }),
                                placeholder: "important, review, formula",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "flex gap-2",
                        children: [
                          e.jsxs(g, {
                            type: "submit",
                            disabled: M,
                            children: [
                              M
                                ? e.jsx(de, {
                                    className: "h-4 w-4 animate-spin",
                                  })
                                : e.jsx(ue, { className: "h-4 w-4 mr-2" }),
                              m ? "Update" : "Create",
                            ],
                          }),
                          e.jsxs(g, {
                            type: "button",
                            variant: "outline",
                            onClick: v,
                            children: [
                              e.jsx(ee, { className: "h-4 w-4 mr-2" }),
                              " Cancel",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          F.length === 0
            ? e.jsx(j, {
                children: e.jsxs(f, {
                  className: "p-12 text-center",
                  children: [
                    e.jsx(xe, {
                      className: "mx-auto h-12 w-12 text-muted-foreground mb-4",
                    }),
                    e.jsx("h3", {
                      className: "text-lg font-medium mb-2",
                      children:
                        r || a || c
                          ? "No notes match your filters"
                          : "No notes yet",
                    }),
                    e.jsx("p", {
                      className: "text-muted-foreground mb-4",
                      children:
                        r || a || c
                          ? "Try adjusting your search or filters"
                          : "Create your first note to save important concepts, formulas, or reminders",
                    }),
                    !r &&
                      !a &&
                      !c &&
                      e.jsxs(g, {
                        onClick: () => {
                          (v(), o(!0));
                        },
                        children: [
                          e.jsx(z, { className: "h-4 w-4 mr-2" }),
                          " Create Note",
                        ],
                      }),
                  ],
                }),
              })
            : e.jsx("div", {
                className: "space-y-3",
                children: F.map((s) =>
                  e.jsx(
                    j,
                    {
                      className: "hover:border-primary/50 transition-colors",
                      children: e.jsx(f, {
                        className: "p-4 sm:p-6",
                        children: e.jsxs("div", {
                          className:
                            "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4",
                          children: [
                            e.jsxs("div", {
                              className: "flex-1 min-w-0",
                              children: [
                                e.jsxs("div", {
                                  className: "flex items-center gap-2 mb-2",
                                  children: [
                                    e.jsx("h3", {
                                      className: "font-semibold text-lg",
                                      children: s.title || "Untitled",
                                    }),
                                    s.subject &&
                                      e.jsx(I, {
                                        variant: "outline",
                                        children: s.subject.name,
                                      }),
                                  ],
                                }),
                                e.jsx("p", {
                                  className:
                                    "text-muted-foreground line-clamp-3 mb-3",
                                  children: s.content,
                                }),
                                e.jsxs("div", {
                                  className:
                                    "flex flex-wrap items-center gap-3 text-sm text-muted-foreground",
                                  children: [
                                    e.jsxs("span", {
                                      className: "flex items-center gap-1",
                                      children: [
                                        e.jsx(he, { className: "h-3.5 w-3.5" }),
                                        s.updated_at
                                          ? U(s.updated_at)
                                          : s.created_at && U(s.created_at),
                                      ],
                                    }),
                                    s.tags &&
                                      s.tags.length > 0 &&
                                      e.jsxs("div", {
                                        className: "flex items-center gap-1",
                                        children: [
                                          e.jsx(fe, {
                                            className: "h-3.5 w-3.5",
                                          }),
                                          s.tags.map((l) =>
                                            e.jsxs(
                                              I,
                                              {
                                                variant: "secondary",
                                                className: "text-xs",
                                                children: ["#", l],
                                              },
                                              l,
                                            ),
                                          ),
                                        ],
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx("div", {
                              className:
                                "flex items-center gap-2 flex-shrink-0",
                              children: e.jsxs(ie, {
                                children: [
                                  e.jsx(ne, {
                                    asChild: !0,
                                    children: e.jsx(g, {
                                      variant: "ghost",
                                      size: "icon",
                                      children: e.jsx(pe, {
                                        className: "h-4 w-4",
                                      }),
                                    }),
                                  }),
                                  e.jsxs(le, {
                                    align: "end",
                                    children: [
                                      e.jsxs(H, {
                                        onClick: () => J(s),
                                        children: [
                                          e.jsx(je, {
                                            className: "h-4 w-4 mr-2",
                                          }),
                                          " Edit",
                                        ],
                                      }),
                                      e.jsx(oe, {}),
                                      e.jsxs(H, {
                                        onClick: () => O(s.id),
                                        className: "text-destructive",
                                        children: [
                                          e.jsx(me, {
                                            className: "h-4 w-4 mr-2",
                                          }),
                                          " Delete",
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      }),
                    },
                    s.id,
                  ),
                ),
              }),
        ],
      });
}
export { Pe as NotesPage };
