import { u as t } from "./useQuery-DdM_cTE_.js";
import { l as n, m as a, a as r } from "./index-Aryenn0N.js";
import { u } from "./useMutation-Cl7uapVx.js";
function p() {
  return t({
    queryKey: ["progress", "stats"],
    queryFn: async () => (await r.get("/progress/stats")).data,
  });
}
function g(e = 30) {
  return t({
    queryKey: ["progress", "daily", e],
    queryFn: async () =>
      (await r.get("/progress/daily", { params: { days: e } })).data,
  });
}
function d(e) {
  return t({
    queryKey: ["srs", "items", e],
    queryFn: async () => (await r.get("/srs/items", { params: e })).data,
  });
}
function q() {
  const e = n();
  return u({
    mutationFn: async (s) => (await r.post("/srs/review", s)).data,
    onSuccess: () => {
      (e.invalidateQueries({ queryKey: ["srs", "items"] }),
        e.invalidateQueries({ queryKey: ["progress", "stats"] }));
    },
    onError: (s) => {
      throw new Error(a(s));
    },
  });
}
function m() {
  return t({
    queryKey: ["srs", "due-count"],
    queryFn: async () => (await r.get("/srs/due-count")).data,
    refetchInterval: 1e3 * 60 * 5,
  });
}
function f(e) {
  return t({
    queryKey: ["progress", "stats", e],
    queryFn: async () => (await r.get("/progress/stats", { params: e })).data,
  });
}
export { m as a, f as b, g as c, d, q as e, p as u };
