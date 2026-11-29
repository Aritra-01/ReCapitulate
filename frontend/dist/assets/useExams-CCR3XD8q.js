import { u as a } from "./useQuery-DdM_cTE_.js";
import { a as r } from "./index-Aryenn0N.js";
function o(e) {
  return a({
    queryKey: ["exams", e],
    queryFn: async () => (await r.get("/exams", { params: e })).data,
  });
}
function y(e, s) {
  return a({
    queryKey: ["exam", e, s],
    queryFn: async () => (await r.get(`/exams/${e}`, { params: s })).data,
    enabled: !!e,
  });
}
export { y as a, o as u };
