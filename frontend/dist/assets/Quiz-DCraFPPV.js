import {
  c as K,
  h as ke,
  g as Ne,
  u as ze,
  i as Ae,
  r as J,
  t as v,
  j as e,
  X as G,
  e as Ce,
  d as f,
  A as Ie,
} from "./index-Aryenn0N.js";
import {
  a as Se,
  b as Pe,
  c as Qe,
  d as Te,
  e as Me,
  f as Re,
  g as qe,
  h as Be,
} from "./useQuiz-6dlfCKlH.js";
import { B as g } from "./Button-Dv9myN4X.js";
import { C as H, d as V, b as Ee } from "./Card-SxsCBdKP.js";
import { P as Fe } from "./Progress-CTE7WWz4.js";
import { B as C } from "./Badge-DiIax3_o.js";
import { C as De } from "./clock-DhAdLFMu.js";
import { B as Le } from "./bookmark-DpkLRQEL.js";
import { P as Oe } from "./play-5Xfuq1AJ.js";
import { C as X } from "./chevron-left-BliIQdHY.js";
import { C as M } from "./chevron-right-taFQrJ6f.js";
import { C as Ue } from "./check-Bg6WyQ99.js";
import "./useQuery-DdM_cTE_.js";
import "./useMutation-Cl7uapVx.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $e = K("Flag", [
  [
    "path",
    {
      d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",
      key: "i9b6wo",
    },
  ],
  ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Je = K("Pause", [
    ["rect", { width: "4", height: "16", x: "6", y: "4", key: "iffhe4" }],
    ["rect", { width: "4", height: "16", x: "14", y: "4", key: "sjin7j" }],
  ]),
  Ge = {
    question_count: 20,
    time_limit_minutes: 60,
    shuffle_questions: !0,
    shuffle_options: !0,
    show_explanation: !0,
    allow_review: !0,
    difficulty: "mixed",
  },
  Y = ke((r) => ({
    currentSession: null,
    questions: [],
    currentIndex: 0,
    settings: Ge,
    isActive: !1,
    isPaused: !1,
    timeRemaining: 0,
    startTime: 0,
    pausedTime: 0,
    setSession: (a) => r({ currentSession: a }),
    setQuestions: (a) => r({ questions: a, currentIndex: 0 }),
    setCurrentIndex: (a) =>
      r((o) => ({
        currentIndex: Math.max(0, Math.min(a, o.questions.length - 1)),
      })),
    setSettings: (a) => r({ settings: a }),
    setIsActive: (a) =>
      r((o) => ({ isActive: a, startTime: a ? Date.now() : o.startTime })),
    setIsPaused: (a) =>
      r((o) => ({ isPaused: a, pausedTime: a ? Date.now() : o.pausedTime })),
    setTimeRemaining: (a) => r({ timeRemaining: a }),
    updateAnswer: (a, o, u, I) =>
      r((S) => ({
        questions: S.questions.map((_) =>
          _.question.id === a
            ? {
                ..._,
                user_answer: o,
                is_correct: u,
                is_attempted: !0,
                time_spent_seconds: I,
              }
            : _,
        ),
      })),
    toggleBookmark: (a) =>
      r((o) => ({
        questions: o.questions.map((u) =>
          u.question.id === a ? { ...u, is_bookmarked: !u.is_bookmarked } : u,
        ),
      })),
    nextQuestion: () =>
      r((a) => ({
        currentIndex: Math.min(a.currentIndex + 1, a.questions.length - 1),
      })),
    prevQuestion: () =>
      r((a) => ({ currentIndex: Math.max(a.currentIndex - 1, 0) })),
    reset: () =>
      r({
        currentSession: null,
        questions: [],
        currentIndex: 0,
        isActive: !1,
        isPaused: !1,
        timeRemaining: 0,
        startTime: 0,
        pausedTime: 0,
      }),
  })),
  He = ["A", "B", "C", "D", "E", "F", "G", "H"];
function ds() {
  var O, U, $;
  const { sessionId: r } = Ne(),
    a = ze(),
    [o] = Ae(),
    u = o.get("exam_id"),
    I = o.get("paper_id"),
    S = o.get("mode") || "practice",
    _ = o.get("subject_id"),
    W = o.get("topic_id"),
    {
      currentSession: j,
      questions: x,
      currentIndex: p,
      settings: d,
      isActive: w,
      isPaused: b,
      timeRemaining: R,
      setSession: q,
      setQuestions: Z,
      setCurrentIndex: ee,
      setIsActive: y,
      setIsPaused: B,
      setTimeRemaining: P,
      updateAnswer: se,
      toggleBookmark: te,
      nextQuestion: ie,
      prevQuestion: re,
      reset: ae,
    } = Y((s) => ({
      currentSession: s.currentSession,
      questions: s.questions,
      currentIndex: s.currentIndex,
      settings: s.settings,
      isActive: s.isActive,
      isPaused: s.isPaused,
      timeRemaining: s.timeRemaining,
      setSession: s.setSession,
      setQuestions: s.setQuestions,
      setCurrentIndex: s.setCurrentIndex,
      setIsActive: s.setIsActive,
      setIsPaused: s.setIsPaused,
      setTimeRemaining: s.setTimeRemaining,
      updateAnswer: s.updateAnswer,
      toggleBookmark: s.toggleBookmark,
      nextQuestion: s.nextQuestion,
      prevQuestion: s.prevQuestion,
      reset: s.reset,
    })),
    ne = Se(),
    { data: k } = Pe(r || ""),
    oe = Qe(),
    ce = Te(),
    E = Me(),
    de = Re(),
    le = qe(r || ""),
    me = Be(r || ""),
    t = x[p],
    N = p === x.length - 1,
    ue = x.filter((s) => s.is_attempted).length,
    xe = x.filter((s) => s.is_bookmarked).length;
  (J.useEffect(() => {
    r && !j && k
      ? (q(k.session),
        Z(
          k.questions.map((s) => ({
            question: s.question,
            user_answer: s.user_answer,
            is_correct: s.is_correct,
            is_attempted: s.is_attempted,
            is_bookmarked: s.is_bookmarked,
            time_spent_seconds: s.time_spent_seconds,
          })),
        ),
        P(d.time_limit_minutes ? d.time_limit_minutes * 60 : 0),
        y(!0))
      : !r && u && !j && pe();
  }, [r, k, u, j]),
    J.useEffect(() => {
      if (!w || b || !d.time_limit_minutes) return;
      const s = setInterval(() => {
        const n = Y.getState().timeRemaining;
        n <= 1 ? (ge(), P(0)) : P(n - 1);
      }, 1e3);
      return () => clearInterval(s);
    }, [w, b, d.time_limit_minutes]));
  const pe = async () => {
      try {
        const s = await ne.mutateAsync({
          exam_id: u || void 0,
          subject_id: _ || void 0,
          topic_id: W || void 0,
          question_paper_id: I || void 0,
          mode: S,
          question_count: d.question_count,
          time_limit_minutes: d.time_limit_minutes,
          difficulty: d.difficulty,
          shuffle_questions: d.shuffle_questions,
          shuffle_options: d.shuffle_options,
          show_explanation: d.show_explanation,
          allow_review: d.allow_review,
        });
        q(s);
      } catch {
        (v({
          title: "Error",
          description: "Failed to start quiz",
          variant: "danger",
        }),
          a("/exams"));
      }
    },
    ge = async () => {
      (y(!1), await je());
    },
    F = async (s) => {
      var z, A;
      if (!t || !r) return;
      const n = t.question,
        l = Date.now();
      let m = !1;
      if (n.question_type === "mcq")
        m =
          ((z = n.options) == null
            ? void 0
            : z.some((h) => h.id === s && h.is_correct)) || !1;
      else if (n.question_type === "msq") {
        const h =
            ((A = n.options) == null
              ? void 0
              : A.filter((T) => T.is_correct).map((T) => T.id)) || [],
          ye = Array.isArray(s) ? s : [s];
        m = JSON.stringify(h.sort()) === JSON.stringify(ye.sort());
      }
      const c = Math.floor((Date.now() - l) / 1e3);
      se(n.id, s, m, c);
      try {
        await oe.mutateAsync({
          sessionId: r,
          questionId: n.id,
          answer: s,
          timeSpent: c,
        });
      } catch (h) {
        console.error("Failed to save answer:", h);
      }
    },
    he = async () => {
      if (!(!t || !r)) {
        te(t.question.id);
        try {
          await ce.mutateAsync({ sessionId: r, questionId: t.question.id });
        } catch (s) {
          console.error("Failed to toggle bookmark:", s);
        }
      }
    },
    Q = () => {
      N || ie();
    },
    D = () => {
      p > 0 && re();
    },
    fe = async () => {
      try {
        (await le.mutateAsync(), B(!0));
      } catch {
        v({
          title: "Error",
          description: "Failed to pause quiz",
          variant: "danger",
        });
      }
    },
    be = async () => {
      try {
        (await me.mutateAsync(), B(!1));
      } catch {
        v({
          title: "Error",
          description: "Failed to resume quiz",
          variant: "danger",
        });
      }
    },
    L = () =>
      x.map((s) => ({
        question_id: s.question.id,
        answer: s.user_answer ?? "",
        time_spent_seconds: s.time_spent_seconds || 0,
      })),
    ve = async () => {
      if (r)
        try {
          (y(!1),
            await E.mutateAsync({
              id: r,
              data: { session_id: r, answers: L(), force_submit: !0 },
            }),
            a(`/quiz/${r}/result`));
        } catch {
          (v({
            title: "Error",
            description: "Failed to submit quiz",
            variant: "danger",
          }),
            y(!0));
        }
    },
    _e = async () => {
      if (
        r &&
        confirm(
          "Are you sure you want to abandon this quiz? Your progress will be lost.",
        )
      )
        try {
          (await de.mutateAsync(r),
            ae(),
            a("/dashboard"),
            v({ title: "Quiz abandoned", variant: "info" }));
        } catch {
          v({
            title: "Error",
            description: "Failed to abandon quiz",
            variant: "danger",
          });
        }
    },
    je = async () => {
      if (r)
        try {
          (await E.mutateAsync({
            id: r,
            data: { session_id: r, answers: L(), force_submit: !0 },
          }),
            a(`/quiz/${r}/result`));
        } catch (s) {
          console.error("Submit failed:", s);
        }
    };
  if (!t && !(!r && u && !j))
    return e.jsx("div", {
      className: "flex items-center justify-center h-[60vh]",
      children: e.jsx("div", {
        className:
          "animate-spin rounded-full h-8 w-8 border-b-2 border-primary",
      }),
    });
  const i = t == null ? void 0 : t.question,
    we = x.length > 0 ? ((p + 1) / x.length) * 100 : 0;
  return e.jsxs("div", {
    className: "h-screen flex flex-col bg-background",
    children: [
      e.jsxs("header", {
        className:
          "sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        children: [
          e.jsxs("div", {
            className: "container-app h-14 flex items-center justify-between",
            children: [
              e.jsxs("div", {
                className: "flex items-center gap-4",
                children: [
                  e.jsxs(g, {
                    variant: "ghost",
                    size: "sm",
                    onClick: _e,
                    children: [e.jsx(G, { className: "h-4 w-4 mr-1" }), "Quit"],
                  }),
                  e.jsx("div", {
                    className: "hidden sm:block",
                    children: e.jsxs("span", {
                      className: "text-sm font-medium",
                      children: ["Question ", p + 1, " of ", x.length],
                    }),
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex items-center gap-4",
                children: [
                  d.time_limit_minutes &&
                    e.jsxs("div", {
                      className: f(
                        "flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-mono font-medium",
                        R < 60
                          ? "bg-destructive/10 text-destructive animate-pulse"
                          : "bg-muted text-foreground",
                      ),
                      children: [
                        e.jsx(De, { className: "h-4 w-4" }),
                        Ce(Math.ceil(R / 60)),
                      ],
                    }),
                  e.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      e.jsxs(g, {
                        variant: "outline",
                        size: "sm",
                        onClick: he,
                        className: f(
                          (t == null ? void 0 : t.is_bookmarked) &&
                            "bg-warning/10 text-warning border-warning",
                        ),
                        children: [
                          e.jsx(Le, {
                            className: f(
                              "h-4 w-4",
                              (t == null ? void 0 : t.is_bookmarked) &&
                                "fill-warning",
                            ),
                          }),
                          e.jsx("span", {
                            className: "hidden sm:inline",
                            children: xe,
                          }),
                        ],
                      }),
                      e.jsx(g, {
                        variant: "outline",
                        size: "sm",
                        onClick: b ? be : fe,
                        children: b
                          ? e.jsxs(e.Fragment, {
                              children: [
                                e.jsx(Oe, { className: "h-4 w-4 mr-1" }),
                                "Resume",
                              ],
                            })
                          : e.jsxs(e.Fragment, {
                              children: [
                                e.jsx(Je, { className: "h-4 w-4 mr-1" }),
                                "Pause",
                              ],
                            }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          e.jsx("div", {
            className: "h-1.5 bg-muted",
            children: e.jsx(Fe, {
              value: we,
              max: 100,
              className: "h-1.5 rounded-none",
            }),
          }),
        ],
      }),
      e.jsx("main", {
        className: "flex-1 overflow-y-auto p-4 lg:p-6",
        children: e.jsxs("div", {
          className: "container-app max-w-4xl",
          children: [
            e.jsxs("div", {
              className:
                "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4",
              children: [
                e.jsxs("div", {
                  className: "flex items-center gap-2 flex-wrap",
                  children: [
                    e.jsx(C, {
                      variant: "secondary",
                      children:
                        ((O = i == null ? void 0 : i.question_type) == null
                          ? void 0
                          : O.toUpperCase()) || "MCQ",
                    }),
                    e.jsx(C, {
                      variant:
                        (i == null ? void 0 : i.difficulty) === "easy"
                          ? "success"
                          : (i == null ? void 0 : i.difficulty) === "medium"
                            ? "warning"
                            : "danger",
                      children:
                        ((U = i == null ? void 0 : i.difficulty) == null
                          ? void 0
                          : U.charAt(0).toUpperCase()) +
                          (($ = i == null ? void 0 : i.difficulty) == null
                            ? void 0
                            : $.slice(1)) || "Medium",
                    }),
                    (i == null ? void 0 : i.marks) &&
                      e.jsxs(C, {
                        variant: "outline",
                        children: [i.marks, " marks"],
                      }),
                    (i == null ? void 0 : i.negative_marks) &&
                      e.jsxs(C, {
                        variant: "destructive",
                        children: ["-", i.negative_marks, " penalty"],
                      }),
                  ],
                }),
                e.jsxs("div", {
                  className: "flex items-center gap-2",
                  children: [
                    e.jsx(g, {
                      variant: "ghost",
                      size: "sm",
                      onClick: D,
                      disabled: p === 0,
                      children: e.jsx(X, { className: "h-4 w-4" }),
                    }),
                    e.jsxs("span", {
                      className: "text-sm font-medium w-20 text-center",
                      children: [p + 1, " / ", x.length],
                    }),
                    e.jsx(g, {
                      variant: "ghost",
                      size: "sm",
                      onClick: Q,
                      disabled: N,
                      children: e.jsx(M, { className: "h-4 w-4" }),
                    }),
                  ],
                }),
              ],
            }),
            e.jsx(H, {
              children: e.jsxs(V, {
                className: "p-6",
                children: [
                  e.jsx("div", {
                    className: "prose prose-slate dark:prose-invert max-w-none",
                    children: e.jsx("p", {
                      className: "text-lg leading-relaxed mb-6",
                      children: i == null ? void 0 : i.question_text,
                    }),
                  }),
                  (i == null ? void 0 : i.options) &&
                    i.options.length > 0 &&
                    e.jsx("div", {
                      className: "space-y-2",
                      children: i.options.map((s, n) => {
                        const l =
                            (t == null ? void 0 : t.user_answer) === s.id ||
                            (Array.isArray(
                              t == null ? void 0 : t.user_answer,
                            ) &&
                              t.user_answer.includes(s.id)),
                          m = s.is_correct,
                          c =
                            (t == null ? void 0 : t.is_attempted) &&
                            d.show_explanation;
                        return e.jsx(
                          "button",
                          {
                            onClick: () =>
                              F(
                                i.question_type === "msq"
                                  ? [
                                      ...(Array.isArray(
                                        t == null ? void 0 : t.user_answer,
                                      )
                                        ? t.user_answer
                                        : []),
                                      s.id,
                                    ].filter((z, A, h) => h.indexOf(z) === A)
                                  : s.id,
                              ),
                            disabled:
                              (t == null ? void 0 : t.is_attempted) || !w || b,
                            className: f(
                              "relative w-full p-4 rounded-lg border-2 text-left transition-all duration-200",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                              "disabled:opacity-70",
                              l && !c && "border-primary bg-primary/5",
                              c && l && m && "border-success bg-success/5",
                              c &&
                                l &&
                                !m &&
                                "border-destructive bg-destructive/5",
                              c && !l && m && "border-success bg-success/5",
                              !l &&
                                !c &&
                                "border-border hover:border-primary/50 hover:bg-accent/50",
                            ),
                            children: e.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                e.jsx("span", {
                                  className: f(
                                    "flex h-8 w-8 items-center justify-center rounded-full border font-medium text-sm",
                                    l &&
                                      !c &&
                                      "border-primary bg-primary text-primary-foreground",
                                    c &&
                                      l &&
                                      m &&
                                      "border-success bg-success text-success-foreground",
                                    c &&
                                      l &&
                                      !m &&
                                      "border-destructive bg-destructive text-destructive-foreground",
                                    c &&
                                      !l &&
                                      m &&
                                      "border-success bg-success text-success-foreground",
                                    !l && !c && "border-border",
                                  ),
                                  children: He[n],
                                }),
                                e.jsx("span", {
                                  className: "flex-1",
                                  children: s.option_text,
                                }),
                                c &&
                                  m &&
                                  e.jsx(Ue, {
                                    className: "h-5 w-5 text-success",
                                  }),
                                c &&
                                  l &&
                                  !m &&
                                  e.jsx(G, {
                                    className: "h-5 w-5 text-destructive",
                                  }),
                              ],
                            }),
                          },
                          s.id,
                        );
                      }),
                    }),
                  (i == null ? void 0 : i.question_type) === "numerical" &&
                    e.jsxs("div", {
                      className: "mt-4",
                      children: [
                        e.jsx("label", {
                          className: "block text-sm font-medium mb-2",
                          children: "Enter your answer",
                        }),
                        e.jsx("input", {
                          type: "text",
                          value: (t == null ? void 0 : t.user_answer) || "",
                          onChange: (s) => F(s.target.value),
                          disabled:
                            (t == null ? void 0 : t.is_attempted) || !w || b,
                          className: f(
                            "w-full max-w-xs px-4 py-3 rounded-lg border border-input bg-background text-lg font-mono",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            (t == null ? void 0 : t.is_attempted) &&
                              "border-success bg-success/5",
                          ),
                          placeholder: "Enter numerical answer",
                        }),
                      ],
                    }),
                  (t == null ? void 0 : t.is_attempted) &&
                    d.show_explanation &&
                    (i == null ? void 0 : i.explanation) &&
                    e.jsx("div", {
                      className:
                        "mt-6 p-4 rounded-lg bg-muted/50 border border-border",
                      children: e.jsxs("div", {
                        className: "flex items-start gap-2",
                        children: [
                          e.jsx(Ie, {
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
                                children: i.explanation,
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                ],
              }),
            }),
            e.jsx(H, {
              className: "mt-4",
              children: e.jsxs(V, {
                className: "p-4",
                children: [
                  e.jsxs("div", {
                    className: "flex items-center justify-between mb-3",
                    children: [
                      e.jsx(Ee, {
                        className: "text-sm",
                        children: "Question Navigator",
                      }),
                      e.jsxs("span", {
                        className: "text-sm text-muted-foreground",
                        children: [ue, "/", x.length, " answered"],
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "grid grid-cols-10 gap-2",
                    role: "tablist",
                    "aria-label": "Question navigator",
                    children: x.map((s, n) =>
                      e.jsx(
                        "button",
                        {
                          onClick: () => ee(n),
                          className: f(
                            "aspect-square rounded-lg border-2 font-medium transition-all duration-200",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            n === p && "border-primary bg-primary/10",
                            s.is_bookmarked && "border-warning bg-warning/10",
                            s.is_attempted &&
                              !s.is_bookmarked &&
                              "border-success bg-success/10",
                            !s.is_attempted &&
                              !s.is_bookmarked &&
                              "border-border",
                          ),
                          "aria-label": `Question ${n + 1}`,
                          "aria-selected": n === p,
                          role: "tab",
                          children: n + 1,
                        },
                        s.question.id,
                      ),
                    ),
                  }),
                ],
              }),
            }),
          ],
        }),
      }),
      e.jsx("footer", {
        className:
          "border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4",
        children: e.jsxs("div", {
          className:
            "container-app max-w-4xl flex items-center justify-between",
          children: [
            e.jsxs("div", {
              className: "flex items-center gap-4",
              children: [
                e.jsxs(g, {
                  variant: "ghost",
                  onClick: D,
                  disabled: p === 0,
                  children: [
                    e.jsx(X, { className: "h-4 w-4 mr-1" }),
                    "Previous",
                  ],
                }),
                e.jsxs(g, {
                  variant: "ghost",
                  onClick: Q,
                  disabled: N,
                  children: ["Next", e.jsx(M, { className: "h-4 w-4 ml-1" })],
                }),
              ],
            }),
            e.jsx("div", {
              className: "flex items-center gap-3",
              children: N
                ? e.jsxs(g, {
                    onClick: ve,
                    size: "lg",
                    className: "gap-2",
                    children: [
                      e.jsx($e, { className: "h-4 w-4" }),
                      "Submit Quiz",
                    ],
                  })
                : e.jsxs(g, {
                    variant: "outline",
                    onClick: Q,
                    size: "lg",
                    children: [
                      "Next Question",
                      e.jsx(M, { className: "h-4 w-4 ml-1" }),
                    ],
                  }),
            }),
          ],
        }),
      }),
    ],
  });
}
export { ds as Quiz };
