import { u as y, r as b, j as e, L as C, t as p } from "./index-Aryenn0N.js";
import { u as L } from "./index.esm-BjKU51fh.js";
import { a as S } from "./useAuth-Bii7z113.js";
import { B as k } from "./Button-Dv9myN4X.js";
import { I as i } from "./Input-pcQdFTAZ.js";
import { L as l } from "./Label-Cbgc9D-X.js";
import {
  C as E,
  a as P,
  b as q,
  c as F,
  d as A,
  e as M,
} from "./Card-SxsCBdKP.js";
import { U as R } from "./user-BrF6Q3OM.js";
import { M as _ } from "./mail-DOoveOQr.js";
import { L as x } from "./lock-m0uKjSc9.js";
import { E as B, a as I } from "./eye-B6NWOPH4.js";
import { L as Z } from "./loader-2-CWKGGu6i.js";
import "./useQuery-DdM_cTE_.js";
import "./useMutation-Cl7uapVx.js";
function Y() {
  var d, m, n, c;
  const h = y(),
    [a, f] = b.useState(!1),
    {
      register: t,
      handleSubmit: j,
      watch: w,
      formState: { errors: o, isSubmitting: s },
    } = L(),
    g = S(),
    N = w("password"),
    v = async (r) => {
      try {
        (await g.mutateAsync({
          name: r.name,
          email: r.email,
          password: r.password,
        }),
          p({
            title: "Account created!",
            description: "Welcome to ReCapitulate",
            variant: "success",
          }),
          h("/dashboard"));
      } catch (u) {
        p({
          title: "Registration failed",
          description: u instanceof Error ? u.message : "Something went wrong",
          variant: "danger",
        });
      }
    };
  return e.jsx("div", {
    className:
      "min-h-screen flex items-center justify-center bg-background px-4 py-12",
    children: e.jsxs(E, {
      className: "w-full max-w-md",
      children: [
        e.jsxs(P, {
          className: "text-center",
          children: [
            e.jsx("div", {
              className:
                "mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary",
              children: e.jsx("svg", {
                className: "h-7 w-7",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor",
                children: e.jsx("path", {
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeWidth: 2,
                  d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
                }),
              }),
            }),
            e.jsx(q, { className: "text-2xl", children: "Create account" }),
            e.jsx(F, { children: "Start your exam preparation journey" }),
          ],
        }),
        e.jsx(A, {
          children: e.jsxs("form", {
            onSubmit: j(v),
            className: "space-y-4",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx(l, { htmlFor: "name", children: "Full Name" }),
                  e.jsxs("div", {
                    className: "relative mt-1.5",
                    children: [
                      e.jsx(R, {
                        className:
                          "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground",
                        "aria-hidden": "true",
                      }),
                      e.jsx(i, {
                        id: "name",
                        type: "text",
                        placeholder: "John Doe",
                        className: "pl-10",
                        ...t("name", {
                          required: "Name is required",
                          minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters",
                          },
                        }),
                        error: (d = o.name) == null ? void 0 : d.message,
                        disabled: s,
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx(l, { htmlFor: "email", children: "Email" }),
                  e.jsxs("div", {
                    className: "relative mt-1.5",
                    children: [
                      e.jsx(_, {
                        className:
                          "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground",
                        "aria-hidden": "true",
                      }),
                      e.jsx(i, {
                        id: "email",
                        type: "email",
                        placeholder: "you@example.com",
                        className: "pl-10",
                        ...t("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        }),
                        error: (m = o.email) == null ? void 0 : m.message,
                        disabled: s,
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx(l, { htmlFor: "password", children: "Password" }),
                  e.jsxs("div", {
                    className: "relative mt-1.5",
                    children: [
                      e.jsx(x, {
                        className:
                          "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground",
                        "aria-hidden": "true",
                      }),
                      e.jsx(i, {
                        id: "password",
                        type: a ? "text" : "password",
                        placeholder: "••••••••",
                        className: "pl-10 pr-10",
                        ...t("password", {
                          required: "Password is required",
                          minLength: {
                            value: 8,
                            message: "Password must be at least 8 characters",
                          },
                        }),
                        error: (n = o.password) == null ? void 0 : n.message,
                        disabled: s,
                      }),
                      e.jsx("button", {
                        type: "button",
                        className:
                          "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                        onClick: () => f(!a),
                        "aria-label": a ? "Hide password" : "Show password",
                        children: a
                          ? e.jsx(B, { className: "h-5 w-5" })
                          : e.jsx(I, { className: "h-5 w-5" }),
                      }),
                    ],
                  }),
                  e.jsx("p", {
                    className: "mt-1 text-xs text-muted-foreground",
                    children: "Must be at least 8 characters",
                  }),
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx(l, {
                    htmlFor: "confirm_password",
                    children: "Confirm Password",
                  }),
                  e.jsxs("div", {
                    className: "relative mt-1.5",
                    children: [
                      e.jsx(x, {
                        className:
                          "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground",
                        "aria-hidden": "true",
                      }),
                      e.jsx(i, {
                        id: "confirm_password",
                        type: a ? "text" : "password",
                        placeholder: "••••••••",
                        className: "pl-10",
                        ...t("confirm_password", {
                          required: "Please confirm your password",
                          validate: (r) => r === N || "Passwords do not match",
                        }),
                        error:
                          (c = o.confirm_password) == null ? void 0 : c.message,
                        disabled: s,
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs(k, {
                type: "submit",
                className: "w-full",
                loading: s,
                disabled: s,
                children: [
                  s && e.jsx(Z, { className: "h-4 w-4 animate-spin" }),
                  "Create account",
                ],
              }),
            ],
          }),
        }),
        e.jsx(M, {
          className: "flex flex-col space-y-3",
          children: e.jsxs("p", {
            className: "text-sm text-muted-foreground text-center",
            children: [
              "Already have an account? ",
              e.jsx(C, {
                to: "/login",
                className: "text-primary font-medium hover:underline",
                children: "Sign in",
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
export { Y as Register };
