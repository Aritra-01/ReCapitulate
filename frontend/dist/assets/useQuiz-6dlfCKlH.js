import { u as o } from "./useQuery-DdM_cTE_.js";
import { l as a, m as t, a as n } from "./index-Aryenn0N.js";
import { u } from "./useMutation-Cl7uapVx.js";
function z(s) {
  return o({
    queryKey: ["quiz-sessions", s],
    queryFn: async () => (await n.get("/quiz/sessions", { params: s })).data,
  });
}
function w(s) {
  return o({
    queryKey: ["quiz-result", s],
    queryFn: async () => (await n.get(`/quiz/sessions/${s}/result`)).data,
    enabled: !!s,
  });
}
function m() {
  return u({
    mutationFn: async (s) => (await n.post("/quiz/start", s)).data,
    onError: (s) => {
      throw new Error(t(s));
    },
  });
}
function d() {
  const s = a();
  return u({
    mutationFn: async ({ id: e, data: r }) =>
      (await n.post(`/quiz/sessions/${e}/submit`, r)).data,
    onSuccess: (e, { id: r }) => {
      (s.invalidateQueries({ queryKey: ["quiz-session", r] }),
        s.invalidateQueries({ queryKey: ["quiz-result", r] }),
        s.invalidateQueries({ queryKey: ["quiz-sessions"] }));
    },
    onError: (e) => {
      throw new Error(t(e));
    },
  });
}
function Q() {
  const s = a();
  return u({
    mutationFn: async (e) => {
      await n.post(`/quiz/sessions/${e}/abandon`);
    },
    onSuccess: (e, r) => {
      (s.invalidateQueries({ queryKey: ["quiz-session", r] }),
        s.invalidateQueries({ queryKey: ["quiz-sessions"] }));
    },
    onError: (e) => {
      throw new Error(t(e));
    },
  });
}
function l(s) {
  return o({
    queryKey: ["quiz-questions", s],
    queryFn: async () => (await n.get(`/quiz/sessions/${s}/questions`)).data,
    enabled: !!s,
  });
}
function E() {
  return u({
    mutationFn: async ({
      sessionId: s,
      questionId: e,
      answer: r,
      timeSpent: i,
    }) =>
      (
        await n.post(`/quiz/sessions/${s}/answer`, {
          question_id: e,
          answer: r,
          time_spent_seconds: i,
        })
      ).data,
    onError: (s) => {
      throw new Error(t(s));
    },
  });
}
function f() {
  return u({
    mutationFn: async ({ sessionId: s, questionId: e }) =>
      (await n.post(`/quiz/sessions/${s}/bookmark`, { question_id: e })).data,
    onError: (s) => {
      throw new Error(t(s));
    },
  });
}
function F(s) {
  return u({
    mutationFn: async () => (await n.post(`/quiz/sessions/${s}/pause`)).data,
    onError: (e) => {
      throw new Error(t(e));
    },
  });
}
function h(s) {
  return u({
    mutationFn: async () => (await n.post(`/quiz/sessions/${s}/resume`)).data,
    onError: (e) => {
      throw new Error(t(e));
    },
  });
}
export {
  m as a,
  l as b,
  E as c,
  f as d,
  d as e,
  Q as f,
  F as g,
  h,
  w as i,
  z as u,
};
