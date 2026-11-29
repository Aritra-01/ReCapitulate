import {
  i as E,
  r,
  j as s,
  q as L,
  L as n,
  C as S,
  t as i,
  m as R,
  a as A,
} from "./index-Aryenn0N.js";
import { u as B } from "./useMutation-Cl7uapVx.js";
import { C as h, d as p, a as F, b as I, c as q } from "./Card-SxsCBdKP.js";
import { B as a } from "./Button-Dv9myN4X.js";
import { I as j } from "./Input-pcQdFTAZ.js";
import { L as w } from "./Label-Cbgc9D-X.js";
import { B as D } from "./brain-C4zAdIwR.js";
import { L as o } from "./lock-m0uKjSc9.js";
import { E as f, a as N } from "./eye-B6NWOPH4.js";
import { L as M } from "./loader-2-CWKGGu6i.js";
import { A as Y } from "./arrow-left-DoMCtrDj.js";
function X() {
  const [g] = E(),
    c = g.get("token"),
    [l, v] = r.useState(""),
    [u, b] = r.useState(""),
    [d, y] = r.useState(!1),
    [m, C] = r.useState(!1),
    [x, P] = r.useState("reset"),
    t = B({
      mutationFn: async (e) => (await A.post("/auth/reset-password", e)).data,
      onSuccess: () => {
        (P("success"),
          i({
            title: "Password Reset",
            description: "Your password has been successfully updated",
            variant: "success",
          }));
      },
      onError: (e) => {
        i({ title: "Error", description: R(e), variant: "danger" });
      },
    }),
    k = (e) => {
      if ((e.preventDefault(), !c)) {
        i({
          title: "Error",
          description: "Invalid or missing reset token",
          variant: "danger",
        });
        return;
      }
      if (l !== u) {
        i({
          title: "Error",
          description: "Passwords do not match",
          variant: "danger",
        });
        return;
      }
      if (l.length < 8) {
        i({
          title: "Error",
          description: "Password must be at least 8 characters",
          variant: "danger",
        });
        return;
      }
      t.mutate({ token: c, password: l });
    };
  return c
    ? s.jsx("div", {
        className:
          "min-h-screen flex items-center justify-center p-4 bg-background",
        children: s.jsxs("div", {
          className: "w-full max-w-md",
          children: [
            s.jsx("div", {
              className: "flex justify-center mb-8",
              children: s.jsxs(n, {
                to: "/",
                className:
                  "flex items-center gap-2 text-2xl font-bold text-primary",
                children: [s.jsx(D, { className: "h-8 w-8" }), "ReCapitulate"],
              }),
            }),
            s.jsxs(h, {
              children: [
                s.jsxs(F, {
                  className: "text-center",
                  children: [
                    s.jsx(I, {
                      className: "text-2xl",
                      children:
                        x === "reset"
                          ? "Reset Password"
                          : "Password Reset Complete",
                    }),
                    s.jsx(q, {
                      children:
                        x === "reset"
                          ? "Enter your new password below"
                          : "Your password has been successfully updated",
                    }),
                  ],
                }),
                s.jsxs(p, {
                  className: "space-y-4",
                  children: [
                    x === "reset"
                      ? s.jsxs("form", {
                          onSubmit: k,
                          className: "space-y-4",
                          children: [
                            s.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                s.jsx(w, {
                                  htmlFor: "password",
                                  children: "New Password",
                                }),
                                s.jsxs("div", {
                                  className: "relative",
                                  children: [
                                    s.jsx(o, {
                                      className:
                                        "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
                                    }),
                                    s.jsx(j, {
                                      id: "password",
                                      type: d ? "text" : "password",
                                      value: l,
                                      onChange: (e) => v(e.target.value),
                                      placeholder:
                                        "Enter new password (min 8 characters)",
                                      className: "pl-10 pr-10",
                                      required: !0,
                                      disabled: t.isPending,
                                    }),
                                    s.jsx(a, {
                                      type: "button",
                                      variant: "ghost",
                                      size: "icon",
                                      className:
                                        "absolute right-3 top-1/2 -translate-y-1/2",
                                      onClick: () => y(!d),
                                      children: d
                                        ? s.jsx(f, { className: "h-4 w-4" })
                                        : s.jsx(N, { className: "h-4 w-4" }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                s.jsx(w, {
                                  htmlFor: "confirm_password",
                                  children: "Confirm New Password",
                                }),
                                s.jsxs("div", {
                                  className: "relative",
                                  children: [
                                    s.jsx(o, {
                                      className:
                                        "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
                                    }),
                                    s.jsx(j, {
                                      id: "confirm_password",
                                      type: m ? "text" : "password",
                                      value: u,
                                      onChange: (e) => b(e.target.value),
                                      placeholder: "Confirm new password",
                                      className: "pl-10 pr-10",
                                      required: !0,
                                      disabled: t.isPending,
                                    }),
                                    s.jsx(a, {
                                      type: "button",
                                      variant: "ghost",
                                      size: "icon",
                                      className:
                                        "absolute right-3 top-1/2 -translate-y-1/2",
                                      onClick: () => C(!m),
                                      children: m
                                        ? s.jsx(f, { className: "h-4 w-4" })
                                        : s.jsx(N, { className: "h-4 w-4" }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            s.jsx("div", {
                              className: "text-sm text-muted-foreground",
                              children: s.jsxs("ul", {
                                className: "list-disc list-inside space-y-1",
                                children: [
                                  s.jsx("li", {
                                    children: "At least 8 characters",
                                  }),
                                  s.jsx("li", {
                                    children: "Mix of uppercase and lowercase",
                                  }),
                                  s.jsx("li", {
                                    children: "Include numbers and symbols",
                                  }),
                                ],
                              }),
                            }),
                            s.jsx(a, {
                              type: "submit",
                              className: "w-full",
                              disabled: t.isPending,
                              children: t.isPending
                                ? s.jsxs(s.Fragment, {
                                    children: [
                                      s.jsx(M, {
                                        className: "h-4 w-4 animate-spin mr-2",
                                      }),
                                      "Resetting...",
                                    ],
                                  })
                                : s.jsxs(s.Fragment, {
                                    children: [
                                      s.jsx(o, { className: "h-4 w-4 mr-2" }),
                                      "Reset Password",
                                    ],
                                  }),
                            }),
                          ],
                        })
                      : s.jsxs("div", {
                          className: "space-y-4 text-center",
                          children: [
                            s.jsxs("div", {
                              className:
                                "flex items-center justify-center gap-3 p-4 rounded-lg bg-success/10",
                              children: [
                                s.jsx(S, { className: "h-8 w-8 text-success" }),
                                s.jsxs("div", {
                                  className: "text-left",
                                  children: [
                                    s.jsx("p", {
                                      className: "font-medium",
                                      children: "Password successfully reset",
                                    }),
                                    s.jsx("p", {
                                      className:
                                        "text-sm text-muted-foreground",
                                      children:
                                        "You can now log in with your new password",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            s.jsx(a, {
                              className: "w-full",
                              asChild: !0,
                              children: s.jsxs(n, {
                                to: "/login",
                                children: [
                                  s.jsx(o, { className: "h-4 w-4 mr-2" }),
                                  "Go to Login",
                                ],
                              }),
                            }),
                          ],
                        }),
                    s.jsxs("div", {
                      className: "relative",
                      children: [
                        s.jsx("div", {
                          className: "absolute inset-0 flex items-center",
                          children: s.jsx("span", {
                            className: "w-full border-t",
                          }),
                        }),
                        s.jsx("div", {
                          className:
                            "relative flex justify-center text-xs uppercase",
                          children: s.jsx("span", {
                            className:
                              "bg-background px-2 text-muted-foreground",
                            children: "Or",
                          }),
                        }),
                      ],
                    }),
                    s.jsx(a, {
                      variant: "outline",
                      className: "w-full",
                      asChild: !0,
                      children: s.jsxs(n, {
                        to: "/login",
                        children: [
                          s.jsx(Y, { className: "h-4 w-4 mr-2" }),
                          "Back to Login",
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
            s.jsxs("p", {
              className: "text-center text-sm text-muted-foreground mt-6",
              children: [
                "Don\\'t have an account?",
                " ",
                s.jsx(n, {
                  to: "/register",
                  className: "text-primary hover:underline font-medium",
                  children: "Sign up",
                }),
              ],
            }),
          ],
        }),
      })
    : s.jsx("div", {
        className:
          "min-h-screen flex items-center justify-center p-4 bg-background",
        children: s.jsx("div", {
          className: "w-full max-w-md text-center",
          children: s.jsx(h, {
            children: s.jsxs(p, {
              className: "p-6",
              children: [
                s.jsx(L, {
                  className: "mx-auto h-12 w-12 text-destructive mb-4",
                }),
                s.jsx("h2", {
                  className: "text-xl font-semibold mb-2",
                  children: "Invalid Reset Link",
                }),
                s.jsx("p", {
                  className: "text-muted-foreground mb-6",
                  children:
                    "This password reset link is invalid or has expired.",
                }),
                s.jsx(a, {
                  asChild: !0,
                  children: s.jsx(n, {
                    to: "/forgot-password",
                    children: "Request New Link",
                  }),
                }),
              ],
            }),
          }),
        }),
      });
}
export { X as ResetPassword };
