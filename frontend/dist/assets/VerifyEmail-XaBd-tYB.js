import {
  i as C,
  r as o,
  t as d,
  j as e,
  L as r,
  C as S,
  q as j,
  m as L,
  a as g,
} from "./index-Aryenn0N.js";
import { u as P } from "./useQuery-DdM_cTE_.js";
import { u as R } from "./useMutation-Cl7uapVx.js";
import { C as v, d as N, a as V, b as A, c as F } from "./Card-SxsCBdKP.js";
import { B as t } from "./Button-Dv9myN4X.js";
import { L as m } from "./loader-2-CWKGGu6i.js";
import { B as q } from "./brain-C4zAdIwR.js";
import { M as B } from "./mail-DOoveOQr.js";
import { R as y } from "./rotate-ccw-G1b5JVAR.js";
import { A as b } from "./arrow-left-DoMCtrDj.js";
function J() {
  const [w] = C(),
    n = w.get("token"),
    [a, u] = o.useState("verify"),
    [E, k] = o.useState(""),
    [l, x] = o.useState(""),
    {
      data: f,
      isLoading: c,
      isError: h,
    } = P({
      queryKey: ["auth", "verify-email", n],
      queryFn: async () => (await g.get(`/auth/verify-email?token=${n}`)).data,
      enabled: !!n && a === "verify",
      retry: !1,
    });
  o.useEffect(() => {
    (f &&
      !c &&
      (u("success"),
      d({
        title: "Email Verified",
        description: "Your email has been successfully verified",
        variant: "success",
      })),
      h &&
        !c &&
        (u("error"), k("This verification link is invalid or has expired.")));
  }, [f, h, c]);
  const i = R({
      mutationFn: async (s) =>
        (await g.post("/auth/resend-verification", { email: s })).data,
      onSuccess: () => {
        d({
          title: "Email Sent",
          description: "A new verification link has been sent",
          variant: "success",
        });
      },
      onError: (s) => {
        d({ title: "Error", description: L(s), variant: "danger" });
      },
    }),
    p = (s) => {
      (s.preventDefault(), l && i.mutate(l));
    };
  return c
    ? e.jsx("div", {
        className:
          "min-h-screen flex items-center justify-center p-4 bg-background",
        children: e.jsx("div", {
          className: "w-full max-w-md text-center",
          children: e.jsx(v, {
            children: e.jsxs(N, {
              className: "p-6",
              children: [
                e.jsx("div", {
                  className: "flex justify-center mb-4",
                  children: e.jsx(m, {
                    className: "h-8 w-8 animate-spin text-primary",
                  }),
                }),
                e.jsx("h2", {
                  className: "text-xl font-semibold mb-2",
                  children: "Verifying...",
                }),
                e.jsx("p", {
                  className: "text-muted-foreground",
                  children: "Please wait while we verify your email",
                }),
              ],
            }),
          }),
        }),
      })
    : e.jsx("div", {
        className:
          "min-h-screen flex items-center justify-center p-4 bg-background",
        children: e.jsxs("div", {
          className: "w-full max-w-md",
          children: [
            e.jsx("div", {
              className: "flex justify-center mb-8",
              children: e.jsxs(r, {
                to: "/",
                className:
                  "flex items-center gap-2 text-2xl font-bold text-primary",
                children: [e.jsx(q, { className: "h-8 w-8" }), "ReCapitulate"],
              }),
            }),
            e.jsxs(v, {
              children: [
                e.jsxs(V, {
                  className: "text-center",
                  children: [
                    e.jsx(A, {
                      className: "text-2xl",
                      children:
                        a === "verify"
                          ? "Verifying Email"
                          : a === "success"
                            ? "Email Verified!"
                            : "Verification Failed",
                    }),
                    e.jsx(F, {
                      children:
                        a === "verify"
                          ? "Please wait while we verify your email address"
                          : a === "success"
                            ? "Your email has been successfully verified. You can now access all features."
                            : "This verification link is invalid or has expired.",
                    }),
                  ],
                }),
                e.jsxs(N, {
                  className: "space-y-4",
                  children: [
                    a === "success" &&
                      e.jsxs("div", {
                        className: "space-y-4",
                        children: [
                          e.jsxs("div", {
                            className:
                              "flex items-center justify-center gap-3 p-4 rounded-lg bg-success/10",
                            children: [
                              e.jsx(S, { className: "h-8 w-8 text-success" }),
                              e.jsxs("div", {
                                className: "text-left",
                                children: [
                                  e.jsx("p", {
                                    className: "font-medium",
                                    children: "Email verified successfully!",
                                  }),
                                  e.jsx("p", {
                                    className: "text-sm text-muted-foreground",
                                    children:
                                      "You now have full access to your account",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx(t, {
                            className: "w-full",
                            asChild: !0,
                            children: e.jsxs(r, {
                              to: "/login",
                              children: [
                                e.jsx(B, { className: "h-4 w-4 mr-2" }),
                                "Go to Login",
                              ],
                            }),
                          }),
                        ],
                      }),
                    a === "error" &&
                      e.jsxs("div", {
                        className: "space-y-4",
                        children: [
                          e.jsxs("div", {
                            className:
                              "flex items-center justify-center gap-3 p-4 rounded-lg bg-destructive/10",
                            children: [
                              e.jsx(j, {
                                className: "h-8 w-8 text-destructive",
                              }),
                              e.jsxs("div", {
                                className: "text-left",
                                children: [
                                  e.jsx("p", {
                                    className: "font-medium",
                                    children: "Verification failed",
                                  }),
                                  e.jsx("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: E,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx("p", {
                            className:
                              "text-sm text-muted-foreground text-center",
                            children: "Request a new verification link",
                          }),
                          e.jsxs("form", {
                            onSubmit: p,
                            className: "space-y-3",
                            children: [
                              e.jsxs("div", {
                                className: "space-y-1",
                                children: [
                                  e.jsx("label", {
                                    className: "block text-sm font-medium",
                                    children: "Email Address",
                                  }),
                                  e.jsx("input", {
                                    type: "email",
                                    value: l,
                                    onChange: (s) => x(s.target.value),
                                    placeholder: "you@example.com",
                                    className:
                                      "w-full px-4 py-2 rounded-lg border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    required: !0,
                                  }),
                                ],
                              }),
                              e.jsx(t, {
                                type: "submit",
                                className: "w-full",
                                disabled: i.isPending,
                                children: i.isPending
                                  ? e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx(m, {
                                          className:
                                            "h-4 w-4 animate-spin mr-2",
                                        }),
                                        "Sending...",
                                      ],
                                    })
                                  : e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx(y, { className: "h-4 w-4 mr-2" }),
                                        "Resend Verification Email",
                                      ],
                                    }),
                              }),
                            ],
                          }),
                          e.jsx(t, {
                            variant: "outline",
                            className: "w-full",
                            asChild: !0,
                            children: e.jsxs(r, {
                              to: "/login",
                              children: [
                                e.jsx(b, { className: "h-4 w-4 mr-2" }),
                                "Back to Login",
                              ],
                            }),
                          }),
                        ],
                      }),
                    a === "verify" &&
                      !n &&
                      e.jsxs("div", {
                        className: "space-y-4",
                        children: [
                          e.jsxs("div", {
                            className:
                              "flex items-center justify-center gap-3 p-4 rounded-lg bg-warning/10",
                            children: [
                              e.jsx(j, { className: "h-8 w-8 text-warning" }),
                              e.jsxs("div", {
                                className: "text-left",
                                children: [
                                  e.jsx("p", {
                                    className: "font-medium",
                                    children: "No verification token",
                                  }),
                                  e.jsx("p", {
                                    className: "text-sm text-muted-foreground",
                                    children:
                                      "Please use the link sent to your email",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("form", {
                            onSubmit: p,
                            className: "space-y-3",
                            children: [
                              e.jsxs("div", {
                                className: "space-y-1",
                                children: [
                                  e.jsx("label", {
                                    className: "block text-sm font-medium",
                                    children: "Email Address",
                                  }),
                                  e.jsx("input", {
                                    type: "email",
                                    value: l,
                                    onChange: (s) => x(s.target.value),
                                    placeholder: "you@example.com",
                                    className:
                                      "w-full px-4 py-2 rounded-lg border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                    required: !0,
                                  }),
                                ],
                              }),
                              e.jsx(t, {
                                type: "submit",
                                className: "w-full",
                                disabled: i.isPending,
                                children: i.isPending
                                  ? e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx(m, {
                                          className:
                                            "h-4 w-4 animate-spin mr-2",
                                        }),
                                        "Sending...",
                                      ],
                                    })
                                  : e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx(y, { className: "h-4 w-4 mr-2" }),
                                        "Resend Verification Email",
                                      ],
                                    }),
                              }),
                            ],
                          }),
                          e.jsx(t, {
                            variant: "outline",
                            className: "w-full",
                            asChild: !0,
                            children: e.jsxs(r, {
                              to: "/login",
                              children: [
                                e.jsx(b, { className: "h-4 w-4 mr-2" }),
                                "Back to Login",
                              ],
                            }),
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
            e.jsxs("p", {
              className: "text-center text-sm text-muted-foreground mt-6",
              children: [
                "Don\\'t have an account?",
                " ",
                e.jsx(r, {
                  to: "/register",
                  className: "text-primary hover:underline font-medium",
                  children: "Sign up",
                }),
              ],
            }),
          ],
        }),
      });
}
export { J as VerifyEmail };
