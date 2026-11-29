import {
  c as H,
  b as te,
  l as le,
  r as m,
  j as e,
  f as ne,
  C as ie,
  e as ce,
  d as oe,
  t as n,
} from "./index-Aryenn0N.js";
import { b as de, c as me, d as ue, e as he } from "./useAuth-Bii7z113.js";
import { C as t, d as l, a as u, b as h, c as f } from "./Card-SxsCBdKP.js";
import { B as i } from "./Button-Dv9myN4X.js";
import { I as x } from "./Input-pcQdFTAZ.js";
import { L as d } from "./Label-Cbgc9D-X.js";
import { B } from "./Badge-DiIax3_o.js";
import { A as xe, a as pe, b as je } from "./Avatar-OhluLFv6.js";
import { T as fe, a as ve, b as C, c as P } from "./Tabs-J0l3jpej.js";
import { C as ge } from "./calendar-J7odRfEA.js";
import { U as I } from "./user-BrF6Q3OM.js";
import { S as Q, M as we } from "./shield-DXqLNboF.js";
import { A as g } from "./award-Cdx-Xquj.js";
import { L as S } from "./loader-2-CWKGGu6i.js";
import { S as Ne, T as R } from "./trash-2-B1IT2u8V.js";
import { L as ye } from "./lock-m0uKjSc9.js";
import { E as A, a as T } from "./eye-B6NWOPH4.js";
import { B as K } from "./brain-C4zAdIwR.js";
import { T as be } from "./target-B8v0_gku.js";
import { C as F } from "./clock-DhAdLFMu.js";
import { F as _e } from "./flame-Bzcy1SVw.js";
import { T as Ce } from "./trophy-CWXgPHTV.js";
import "./useQuery-DdM_cTE_.js";
import "./useMutation-Cl7uapVx.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pe = H("Camera", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg",
    },
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }],
]);
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $ = H("Key", [
  ["circle", { cx: "7.5", cy: "15.5", r: "5.5", key: "yqb3hr" }],
  ["path", { d: "m21 2-9.6 9.6", key: "1j0ho8" }],
  ["path", { d: "m15.5 7.5 3 3L22 7l-3-3", key: "1rn1fs" }],
]);
function Ze() {
  var q;
  const s = te((a) => a.user),
    { isLoading: V } = de(),
    k = me(),
    E = ue(),
    z = he(),
    L = le(),
    [G, O] = m.useState("profile"),
    [p, j] = m.useState({
      full_name: (s == null ? void 0 : s.full_name) || "",
      username: (s == null ? void 0 : s.username) || "",
      email: (s == null ? void 0 : s.email) || "",
      timezone: "UTC",
      language: "en",
    }),
    [c, v] = m.useState({
      current_password: "",
      new_password: "",
      confirm_password: "",
    }),
    [w, W] = m.useState(!1),
    [N, Y] = m.useState(!1),
    [y, Z] = m.useState(!1),
    [J, X] = m.useState(null),
    U = k.isPending,
    D = E.isPending,
    M = z.isPending,
    ee = async (a) => {
      a.preventDefault();
      try {
        (await k.mutateAsync(p),
          n({
            title: "Saved",
            description: "Profile updated successfully",
            variant: "success",
          }),
          L.invalidateQueries({ queryKey: ["user", "profile"] }),
          L.invalidateQueries({ queryKey: ["auth", "user"] }));
      } catch {
        n({
          title: "Error",
          description: "Failed to update profile",
          variant: "danger",
        });
      }
    },
    se = async (a) => {
      if ((a.preventDefault(), c.new_password !== c.confirm_password)) {
        n({
          title: "Error",
          description: "New passwords do not match",
          variant: "danger",
        });
        return;
      }
      if (c.new_password.length < 8) {
        n({
          title: "Error",
          description: "Password must be at least 8 characters",
          variant: "danger",
        });
        return;
      }
      try {
        (await E.mutateAsync({
          current_password: c.current_password,
          new_password: c.new_password,
        }),
          n({
            title: "Success",
            description: "Password changed successfully",
            variant: "success",
          }),
          v({ current_password: "", new_password: "", confirm_password: "" }));
      } catch {
        n({
          title: "Error",
          description: "Failed to change password",
          variant: "danger",
        });
      }
    },
    ae = async () => {
      if (prompt('Type "DELETE" to confirm account deletion:') !== "DELETE") {
        n({
          title: "Cancelled",
          description: "Account deletion cancelled",
          variant: "info",
        });
        return;
      }
      try {
        (await z.mutateAsync(),
          n({
            title: "Account Deleted",
            description: "Your account has been permanently deleted",
            variant: "success",
          }));
      } catch {
        n({
          title: "Error",
          description: "Failed to delete account",
          variant: "danger",
        });
      }
    },
    re = (a) => {
      var b;
      const r = (b = a.target.files) == null ? void 0 : b[0];
      if (r) {
        const _ = new FileReader();
        ((_.onloadend = () => {
          X(_.result);
        }),
          _.readAsDataURL(r));
      }
    };
  if (V)
    return e.jsxs("div", {
      className: "space-y-6",
      children: [
        e.jsxs("div", {
          className: "animate-pulse space-y-4",
          children: [
            e.jsx("div", { className: "h-8 bg-muted rounded w-1/4" }),
            e.jsx("div", { className: "h-4 bg-muted rounded w-1/2" }),
          ],
        }),
        e.jsx(t, { children: e.jsx(l, { className: "p-6 h-64" }) }),
      ],
    });
  const o = {
    total_quizzes: 0,
    total_questions: 0,
    average_score: 0,
    total_study_time: 0,
    current_streak: 0,
    longest_streak: 0,
    achievements_unlocked: 0,
    srs_cards_mastered: 0,
  };
  return e.jsxs("div", {
    className: "space-y-6",
    children: [
      e.jsx("div", {
        className:
          "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
        children: e.jsxs("div", {
          children: [
            e.jsx("h1", {
              className: "text-2xl font-bold",
              children: "Profile",
            }),
            e.jsx("p", {
              className: "text-muted-foreground",
              children: "Manage your account and view your statistics",
            }),
          ],
        }),
      }),
      e.jsx(t, {
        children: e.jsx(l, {
          className: "p-6",
          children: e.jsxs("div", {
            className:
              "flex flex-col sm:flex-row items-start sm:items-center gap-6",
            children: [
              e.jsxs("div", {
                className: "relative",
                children: [
                  e.jsxs(xe, {
                    className: "h-24 w-24",
                    children: [
                      e.jsx(pe, {
                        src: J || (s == null ? void 0 : s.avatar_url) || void 0,
                        alt: (s == null ? void 0 : s.username) || "User",
                      }),
                      e.jsx(je, {
                        className: "text-2xl font-bold",
                        children:
                          ((q = s == null ? void 0 : s.username) == null
                            ? void 0
                            : q.charAt(0).toUpperCase()) || "U",
                      }),
                    ],
                  }),
                  e.jsxs("label", {
                    className: "absolute bottom-0 right-0 cursor-pointer",
                    children: [
                      e.jsx("input", {
                        type: "file",
                        accept: "image/*",
                        onChange: re,
                        className: "sr-only",
                      }),
                      e.jsx(i, {
                        variant: "outline",
                        size: "icon",
                        className: "h-8 w-8 rounded-full",
                        children: e.jsx(Pe, { className: "h-4 w-4" }),
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex-1 text-center sm:text-left",
                children: [
                  e.jsx("h2", {
                    className: "text-2xl font-bold",
                    children:
                      (s == null ? void 0 : s.full_name) ||
                      (s == null ? void 0 : s.username),
                  }),
                  e.jsxs("p", {
                    className: "text-muted-foreground",
                    children: ["@", s == null ? void 0 : s.username],
                  }),
                  e.jsx("p", {
                    className: "text-sm text-muted-foreground mt-1",
                    children: s == null ? void 0 : s.email,
                  }),
                  e.jsxs("div", {
                    className:
                      "flex items-center justify-center sm:justify-start gap-4 mt-3",
                    children: [
                      e.jsxs("span", {
                        className:
                          "flex items-center gap-1 text-sm text-muted-foreground",
                        children: [
                          e.jsx(ge, { className: "h-3.5 w-3.5" }),
                          "Member since ",
                          ne((s == null ? void 0 : s.created_at) || ""),
                        ],
                      }),
                      (s == null ? void 0 : s.email_verified) &&
                        e.jsxs(B, {
                          variant: "success",
                          className: "gap-1",
                          children: [
                            e.jsx(ie, { className: "h-3 w-3" }),
                            " Verified",
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      e.jsxs(fe, {
        value: G,
        onValueChange: O,
        className: "space-y-4",
        children: [
          e.jsxs(ve, {
            className: "grid w-full grid-cols-3",
            children: [
              e.jsxs(C, {
                value: "profile",
                children: [e.jsx(I, { className: "h-4 w-4 mr-2" }), " Profile"],
              }),
              e.jsxs(C, {
                value: "security",
                children: [
                  e.jsx(Q, { className: "h-4 w-4 mr-2" }),
                  " Security",
                ],
              }),
              e.jsxs(C, {
                value: "stats",
                children: [
                  e.jsx(g, { className: "h-4 w-4 mr-2" }),
                  " Statistics",
                ],
              }),
            ],
          }),
          e.jsx("form", {
            onSubmit: ee,
            children: e.jsxs(P, {
              value: "profile",
              className: "space-y-6",
              children: [
                e.jsxs(t, {
                  children: [
                    e.jsxs(u, {
                      children: [
                        e.jsxs(h, {
                          className: "flex items-center gap-2",
                          children: [
                            e.jsx(I, { className: "h-5 w-5" }),
                            "Personal Information",
                          ],
                        }),
                        e.jsx(f, { children: "Update your profile details" }),
                      ],
                    }),
                    e.jsxs(l, {
                      className: "space-y-4",
                      children: [
                        e.jsxs("div", {
                          className: "grid gap-4 sm:grid-cols-2",
                          children: [
                            e.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                e.jsx(d, {
                                  htmlFor: "full_name",
                                  children: "Full Name",
                                }),
                                e.jsx(x, {
                                  id: "full_name",
                                  value: p.full_name,
                                  onChange: (a) =>
                                    j((r) => ({
                                      ...r,
                                      full_name: a.target.value,
                                    })),
                                  placeholder: "Enter your full name",
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                e.jsx(d, {
                                  htmlFor: "username",
                                  children: "Username",
                                }),
                                e.jsx(x, {
                                  id: "username",
                                  value: p.username,
                                  onChange: (a) =>
                                    j((r) => ({
                                      ...r,
                                      username: a.target.value,
                                    })),
                                  disabled: !0,
                                }),
                                e.jsx("p", {
                                  className: "text-xs text-muted-foreground",
                                  children: "Username cannot be changed",
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                e.jsx(d, {
                                  htmlFor: "email",
                                  children: "Email",
                                }),
                                e.jsx(x, {
                                  id: "email",
                                  type: "email",
                                  value: p.email,
                                  onChange: (a) =>
                                    j((r) => ({ ...r, email: a.target.value })),
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                e.jsx(d, {
                                  htmlFor: "timezone",
                                  children: "Timezone",
                                }),
                                e.jsx(x, {
                                  id: "timezone",
                                  value: p.timezone,
                                  onChange: (a) =>
                                    j((r) => ({
                                      ...r,
                                      timezone: a.target.value,
                                    })),
                                  placeholder: "UTC",
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "space-y-1",
                              children: [
                                e.jsx(d, {
                                  htmlFor: "language",
                                  children: "Language",
                                }),
                                e.jsxs("select", {
                                  id: "language",
                                  value: p.language,
                                  onChange: (a) =>
                                    j((r) => ({
                                      ...r,
                                      language: a.target.value,
                                    })),
                                  className:
                                    "flex h-10 w-full items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  children: [
                                    e.jsx("option", {
                                      value: "en",
                                      children: "English",
                                    }),
                                    e.jsx("option", {
                                      value: "hi",
                                      children: "Hindi",
                                    }),
                                    e.jsx("option", {
                                      value: "bn",
                                      children: "Bengali",
                                    }),
                                    e.jsx("option", {
                                      value: "te",
                                      children: "Telugu",
                                    }),
                                    e.jsx("option", {
                                      value: "ta",
                                      children: "Tamil",
                                    }),
                                    e.jsx("option", {
                                      value: "mr",
                                      children: "Marathi",
                                    }),
                                    e.jsx("option", {
                                      value: "gu",
                                      children: "Gujarati",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs(i, {
                          type: "submit",
                          disabled: U,
                          className: "w-full sm:w-auto",
                          children: [
                            U
                              ? e.jsx(S, {
                                  className: "h-4 w-4 animate-spin mr-2",
                                })
                              : e.jsx(Ne, { className: "h-4 w-4 mr-2" }),
                            "Save Profile",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs(t, {
                  children: [
                    e.jsx(u, {
                      children: e.jsxs(h, {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(g, { className: "h-5 w-5" }),
                          "Subscription",
                        ],
                      }),
                    }),
                    e.jsx(l, {
                      children: e.jsxs("div", {
                        className:
                          "flex items-center justify-between p-4 rounded-lg bg-primary/10",
                        children: [
                          e.jsxs("div", {
                            children: [
                              e.jsx("p", {
                                className: "font-medium",
                                children: "Free Plan",
                              }),
                              e.jsx("p", {
                                className: "text-sm text-muted-foreground",
                                children: "Access to all core features",
                              }),
                            ],
                          }),
                          e.jsx(i, {
                            variant: "outline",
                            size: "sm",
                            children: "Upgrade",
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          e.jsxs(P, {
            value: "security",
            className: "space-y-6",
            children: [
              e.jsxs(t, {
                children: [
                  e.jsxs(u, {
                    children: [
                      e.jsxs(h, {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(ye, { className: "h-5 w-5" }),
                          "Change Password",
                        ],
                      }),
                      e.jsx(f, { children: "Update your account password" }),
                    ],
                  }),
                  e.jsx(l, {
                    children: e.jsxs("form", {
                      onSubmit: se,
                      className: "space-y-4",
                      children: [
                        e.jsxs("div", {
                          className: "space-y-1",
                          children: [
                            e.jsx(d, {
                              htmlFor: "current_password",
                              children: "Current Password",
                            }),
                            e.jsxs("div", {
                              className: "relative",
                              children: [
                                e.jsx(x, {
                                  id: "current_password",
                                  type: w ? "text" : "password",
                                  value: c.current_password,
                                  onChange: (a) =>
                                    v((r) => ({
                                      ...r,
                                      current_password: a.target.value,
                                    })),
                                  placeholder: "Enter current password",
                                }),
                                e.jsx(i, {
                                  type: "button",
                                  variant: "ghost",
                                  size: "icon",
                                  className:
                                    "absolute right-2 top-1/2 -translate-y-1/2",
                                  onClick: () => W(!w),
                                  children: w
                                    ? e.jsx(A, { className: "h-4 w-4" })
                                    : e.jsx(T, { className: "h-4 w-4" }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "space-y-1",
                          children: [
                            e.jsx(d, {
                              htmlFor: "new_password",
                              children: "New Password",
                            }),
                            e.jsxs("div", {
                              className: "relative",
                              children: [
                                e.jsx(x, {
                                  id: "new_password",
                                  type: N ? "text" : "password",
                                  value: c.new_password,
                                  onChange: (a) =>
                                    v((r) => ({
                                      ...r,
                                      new_password: a.target.value,
                                    })),
                                  placeholder:
                                    "Enter new password (min 8 characters)",
                                }),
                                e.jsx(i, {
                                  type: "button",
                                  variant: "ghost",
                                  size: "icon",
                                  className:
                                    "absolute right-2 top-1/2 -translate-y-1/2",
                                  onClick: () => Y(!N),
                                  children: N
                                    ? e.jsx(A, { className: "h-4 w-4" })
                                    : e.jsx(T, { className: "h-4 w-4" }),
                                }),
                              ],
                            }),
                            e.jsx("p", {
                              className: "text-xs text-muted-foreground",
                              children: "Must be at least 8 characters",
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "space-y-1",
                          children: [
                            e.jsx(d, {
                              htmlFor: "confirm_password",
                              children: "Confirm New Password",
                            }),
                            e.jsxs("div", {
                              className: "relative",
                              children: [
                                e.jsx(x, {
                                  id: "confirm_password",
                                  type: y ? "text" : "password",
                                  value: c.confirm_password,
                                  onChange: (a) =>
                                    v((r) => ({
                                      ...r,
                                      confirm_password: a.target.value,
                                    })),
                                  placeholder: "Confirm new password",
                                }),
                                e.jsx(i, {
                                  type: "button",
                                  variant: "ghost",
                                  size: "icon",
                                  className:
                                    "absolute right-2 top-1/2 -translate-y-1/2",
                                  onClick: () => Z(!y),
                                  children: y
                                    ? e.jsx(A, { className: "h-4 w-4" })
                                    : e.jsx(T, { className: "h-4 w-4" }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs(i, {
                          type: "submit",
                          disabled: D,
                          className: "w-full sm:w-auto",
                          children: [
                            D
                              ? e.jsx(S, {
                                  className: "h-4 w-4 animate-spin mr-2",
                                })
                              : e.jsx($, { className: "h-4 w-4 mr-2" }),
                            "Change Password",
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              e.jsxs(t, {
                children: [
                  e.jsxs(u, {
                    children: [
                      e.jsxs(h, {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx(Q, { className: "h-5 w-5" }),
                          "Two-Factor Authentication",
                        ],
                      }),
                      e.jsx(f, { children: "Add an extra layer of security" }),
                    ],
                  }),
                  e.jsx(l, {
                    children: e.jsxs("div", {
                      className:
                        "flex items-center justify-between p-4 rounded-lg border border-border",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("p", {
                              className: "font-medium",
                              children: "Authenticator App",
                            }),
                            e.jsx("p", {
                              className: "text-sm text-muted-foreground",
                              children:
                                "Use Google Authenticator, Authy, or similar",
                            }),
                          ],
                        }),
                        e.jsx(i, {
                          variant: "outline",
                          children: "Enable 2FA",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              e.jsxs(t, {
                children: [
                  e.jsxs(u, {
                    children: [
                      e.jsxs(h, {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx($, { className: "h-5 w-5" }),
                          "Sessions",
                        ],
                      }),
                      e.jsx(f, { children: "Manage your active sessions" }),
                    ],
                  }),
                  e.jsx(l, {
                    children: e.jsxs("div", {
                      className: "space-y-3",
                      children: [
                        e.jsxs("div", {
                          className:
                            "flex items-center justify-between p-3 rounded-lg bg-muted/50",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                e.jsx("div", {
                                  className:
                                    "p-2 rounded-lg bg-primary/10 text-primary",
                                  children: e.jsx(we, { className: "h-5 w-5" }),
                                }),
                                e.jsxs("div", {
                                  children: [
                                    e.jsx("p", {
                                      className: "font-medium",
                                      children: "Current Session",
                                    }),
                                    e.jsx("p", {
                                      className:
                                        "text-sm text-muted-foreground",
                                      children:
                                        "Chrome on Windows • Active now",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx(B, {
                              variant: "success",
                              children: "Current",
                            }),
                          ],
                        }),
                        e.jsx("p", {
                          className:
                            "text-sm text-muted-foreground text-center py-2",
                          children: "No other active sessions",
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              e.jsxs(t, {
                className: "border-destructive/50",
                children: [
                  e.jsxs(u, {
                    children: [
                      e.jsxs(h, {
                        className: "flex items-center gap-2 text-destructive",
                        children: [
                          e.jsx(R, { className: "h-5 w-5" }),
                          "Danger Zone",
                        ],
                      }),
                      e.jsx(f, { children: "Irreversible actions" }),
                    ],
                  }),
                  e.jsx(l, {
                    children: e.jsxs("div", {
                      className:
                        "flex items-center justify-between p-4 rounded-lg border border-destructive/50 bg-destructive/5",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("p", {
                              className: "font-medium text-destructive",
                              children: "Delete Account",
                            }),
                            e.jsx("p", {
                              className: "text-sm text-muted-foreground",
                              children:
                                "Permanently delete your account and all data. This cannot be undone.",
                            }),
                          ],
                        }),
                        e.jsxs(i, {
                          variant: "destructive",
                          onClick: ae,
                          disabled: M,
                          children: [
                            M
                              ? e.jsx(S, {
                                  className: "h-4 w-4 animate-spin mr-2",
                                })
                              : e.jsx(R, { className: "h-4 w-4 mr-2" }),
                            "Delete Account",
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
          e.jsxs(P, {
            value: "stats",
            className: "space-y-6",
            children: [
              e.jsx("div", {
                className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
                children: [
                  {
                    label: "Total Quizzes",
                    value: o.total_quizzes,
                    icon: K,
                    color: "primary",
                  },
                  {
                    label: "Questions Answered",
                    value: o.total_questions,
                    icon: g,
                    color: "success",
                  },
                  {
                    label: "Average Score",
                    value: `${o.average_score.toFixed(1)}%`,
                    icon: be,
                    color: "warning",
                  },
                  {
                    label: "Study Time",
                    value: ce(o.total_study_time),
                    icon: F,
                    color: "info",
                  },
                  {
                    label: "Current Streak",
                    value: `${o.current_streak} days`,
                    icon: _e,
                    color: "warning",
                  },
                  {
                    label: "Longest Streak",
                    value: `${o.longest_streak} days`,
                    icon: Ce,
                    color: "warning",
                  },
                  {
                    label: "Achievements",
                    value: o.achievements_unlocked,
                    icon: g,
                    color: "purple",
                  },
                  {
                    label: "SRS Mastered",
                    value: o.srs_cards_mastered,
                    icon: K,
                    color: "success",
                  },
                ].map((a) =>
                  e.jsx(
                    t,
                    {
                      children: e.jsx(l, {
                        className: "p-6",
                        children: e.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            e.jsxs("div", {
                              children: [
                                e.jsx("p", {
                                  className: "text-sm text-muted-foreground",
                                  children: a.label,
                                }),
                                e.jsx("p", {
                                  className:
                                    "text-3xl font-bold text-foreground",
                                  children: a.value,
                                }),
                              ],
                            }),
                            e.jsx("div", {
                              className: oe(
                                "p-3 rounded-xl",
                                `${a.color}/10`,
                                a.color,
                              ),
                              children: e.jsx(a.icon, { className: "h-6 w-6" }),
                            }),
                          ],
                        }),
                      }),
                    },
                    a.label,
                  ),
                ),
              }),
              e.jsxs(t, {
                children: [
                  e.jsx(u, {
                    children: e.jsxs(h, {
                      className: "flex items-center gap-2",
                      children: [
                        e.jsx(F, { className: "h-5 w-5" }),
                        "Recent Activity",
                      ],
                    }),
                  }),
                  e.jsx(l, {
                    children: e.jsxs("div", {
                      className: "text-center py-8 text-muted-foreground",
                      children: [
                        e.jsx(F, { className: "mx-auto h-12 w-12 mb-4" }),
                        e.jsx("p", { children: "No recent activity" }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { Ze as ProfilePage };
