import { u as c } from "./useQuery-DdM_cTE_.js";
import { l as u, b as s, a as n, m as a } from "./index-Aryenn0N.js";
import { u as o } from "./useMutation-Cl7uapVx.js";
function h() {
  const t = u(),
    r = s((e) => e.setAuth);
  return o({
    mutationFn: async (e) => (await n.post("/auth/login", e)).data,
    onSuccess: (e) => {
      (r(e.user, e.tokens), t.invalidateQueries({ queryKey: ["user"] }));
    },
    onError: (e) => {
      throw new Error(a(e));
    },
  });
}
function w() {
  const t = u(),
    r = s((e) => e.setAuth);
  return o({
    mutationFn: async (e) => (await n.post("/auth/register", e)).data,
    onSuccess: (e) => {
      (r(e.user, e.tokens), t.invalidateQueries({ queryKey: ["user"] }));
    },
    onError: (e) => {
      throw new Error(a(e));
    },
  });
}
function d() {
  const t = u(),
    r = s((e) => e.logout);
  return o({
    mutationFn: async () => {
      await n.post("/auth/logout");
    },
    onSuccess: () => {
      (r(), t.clear());
    },
    onError: () => {
      (r(), t.clear());
    },
  });
}
function m() {
  const t = s((r) => r.isAuthenticated);
  return c({
    queryKey: ["user"],
    queryFn: async () => (await n.get("/auth/me")).data,
    enabled: t,
    staleTime: 1e3 * 60 * 10,
  });
}
function f() {
  const t = u(),
    r = s((e) => e.updateUser);
  return o({
    mutationFn: async (e) => (await n.put("/auth/profile", e)).data,
    onSuccess: (e) => {
      (r(e), t.invalidateQueries({ queryKey: ["user"] }));
    },
    onError: (e) => {
      throw new Error(a(e));
    },
  });
}
function g() {
  return o({
    mutationFn: async (t) => (await n.post("/auth/change-password", t)).data,
    onError: (t) => {
      throw new Error(a(t));
    },
  });
}
function E() {
  const t = u(),
    r = s((e) => e.logout);
  return o({
    mutationFn: async () => {
      await n.delete("/auth/account");
    },
    onSuccess: () => {
      (r(), t.clear());
    },
    onError: (e) => {
      throw new Error(a(e));
    },
  });
}
export { w as a, m as b, f as c, g as d, E as e, d as f, h as u };
