import { r as f, j as l, x as n, d as m } from "./index-Aryenn0N.js";
const c = f.forwardRef(
    ({ className: t, src: a, alt: s, name: e, size: r = "md", ...o }, i) => {
      const d = {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
        xl: "h-16 w-16 text-lg",
      };
      return l.jsx("div", {
        ref: i,
        className: m(
          "relative inline-flex shrink-0 overflow-hidden rounded-full bg-muted",
          d[r],
          t,
        ),
        ...o,
        children: a
          ? l.jsx("img", {
              src: a,
              alt: s || e || "Avatar",
              className: "h-full w-full object-cover",
            })
          : l.jsx("span", {
              className:
                "flex h-full w-full items-center justify-center font-medium text-muted-foreground",
              children: e ? n(e) : "?",
            }),
      });
    },
  ),
  u = f.forwardRef(({ className: t, src: a, alt: s, ...e }, r) =>
    l.jsx("img", {
      ref: r,
      src: a,
      alt: s,
      className: m("h-full w-full object-cover", t),
      ...e,
    }),
  ),
  x = f.forwardRef(({ className: t, children: a, ...s }, e) =>
    l.jsx("span", {
      ref: e,
      className: m(
        "flex h-full w-full items-center justify-center font-medium text-muted-foreground",
        t,
      ),
      ...s,
      children: a,
    }),
  );
c.displayName = "Avatar";
u.displayName = "AvatarImage";
x.displayName = "AvatarFallback";
export { c as A, u as a, x as b };
