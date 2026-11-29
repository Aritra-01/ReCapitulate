import {
  r as n,
  j as e,
  L as o,
  C as u,
  t as l,
  m as x,
  a as p,
} from "./index-Aryenn0N.js";
import { u as h } from "./useMutation-Cl7uapVx.js";
import { C as j, a as f, b as g, c as N, d as v } from "./Card-SxsCBdKP.js";
import { B as r } from "./Button-Dv9myN4X.js";
import { I as w } from "./Input-pcQdFTAZ.js";
import { L as y } from "./Label-Cbgc9D-X.js";
import { B as C } from "./brain-C4zAdIwR.js";
import { M as b } from "./mail-DOoveOQr.js";
import { L as k } from "./loader-2-CWKGGu6i.js";
import { A as E } from "./arrow-left-DoMCtrDj.js";
function z() {
  const [a, c] = n.useState(""),
    [m, i] = n.useState("request"),
    t = h({
      mutationFn: async (s) =>
        (await p.post("/auth/forgot-password", { email: s })).data,
      onSuccess: () => {
        (i("sent"),
          l({
            title: "Email Sent",
            description: "Check your inbox for password reset instructions",
            variant: "success",
          }));
      },
      onError: (s) => {
        l({ title: "Error", description: x(s), variant: "danger" });
      },
    }),
    d = (s) => {
      (s.preventDefault(), t.mutate(a));
    };
  return e.jsx("div", {
    className:
      "min-h-screen flex items-center justify-center p-4 bg-background",
    children: e.jsxs("div", {
      className: "w-full max-w-md",
      children: [
        e.jsx("div", {
          className: "flex justify-center mb-8",
          children: e.jsxs(o, {
            to: "/",
            className:
              "flex items-center gap-2 text-2xl font-bold text-primary",
            children: [e.jsx(C, { className: "h-8 w-8" }), "ReCapitulate"],
          }),
        }),
        e.jsxs(j, {
          children: [
            e.jsxs(f, {
              className: "text-center",
              children: [
                e.jsx(g, {
                  className: "text-2xl",
                  children: "Forgot Password",
                }),
                e.jsx(N, {
                  children: "Enter your email to receive a password reset link",
                }),
              ],
            }),
            e.jsx(v, {
              className: "space-y-4",
              children:
                m === "request"
                  ? e.jsxs("form", {
                      onSubmit: d,
                      className: "space-y-4",
                      children: [
                        e.jsxs("div", {
                          className: "space-y-1.5",
                          children: [
                            e.jsx(y, { htmlFor: "email", children: "Email" }),
                            e.jsxs("div", {
                              className: "relative",
                              children: [
                                e.jsx(b, {
                                  className:
                                    "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
                                }),
                                e.jsx(w, {
                                  id: "email",
                                  type: "email",
                                  placeholder: "you@example.com",
                                  value: a,
                                  onChange: (s) => c(s.target.value),
                                  className: "pl-10",
                                  required: !0,
                                  disabled: t.isPending,
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsx(r, {
                          type: "submit",
                          className: "w-full",
                          disabled: t.isPending,
                          children: t.isPending
                            ? e.jsxs(e.Fragment, {
                                children: [
                                  e.jsx(k, {
                                    className: "h-4 w-4 animate-spin mr-2",
                                  }),
                                  "Sending...",
                                ],
                              })
                            : "Send Reset Link",
                        }),
                      ],
                    })
                  : e.jsxs("div", {
                      className: "text-center space-y-4",
                      children: [
                        e.jsx("div", {
                          className:
                            "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success",
                          children: e.jsx(u, { className: "h-6 w-6" }),
                        }),
                        e.jsx("h3", {
                          className: "text-lg font-medium",
                          children: "Check your email",
                        }),
                        e.jsxs("p", {
                          className: "text-sm text-muted-foreground",
                          children: [
                            "We've sent password reset instructions to ",
                            e.jsx("strong", { children: a }),
                          ],
                        }),
                        e.jsxs("p", {
                          className: "text-sm text-muted-foreground",
                          children: [
                            "Didn't receive it? Check your spam folder or",
                            e.jsx(r, {
                              variant: "ghost",
                              size: "sm",
                              onClick: () => i("request"),
                              children: "try again",
                            }),
                          ],
                        }),
                        e.jsx(o, {
                          to: "/login",
                          children: e.jsxs(r, {
                            variant: "outline",
                            className: "w-full",
                            children: [
                              e.jsx(E, { className: "h-4 w-4 mr-2" }),
                              "Back to Login",
                            ],
                          }),
                        }),
                      ],
                    }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { z as ForgotPassword };
