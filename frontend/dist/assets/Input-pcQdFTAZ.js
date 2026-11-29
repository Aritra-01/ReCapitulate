import { r as c, j as i, d as u } from "./index-Aryenn0N.js";
const l = c.forwardRef(
  ({ className: o, label: t, error: e, hint: r, id: d, ...n }, a) => {
    const s = d || (t == null ? void 0 : t.toLowerCase().replace(/\s+/g, "-"));
    return i.jsxs("div", {
      className: "w-full",
      children: [
        t &&
          i.jsx("label", {
            htmlFor: s,
            className: "block text-sm font-medium mb-1.5 text-foreground",
            children: t,
          }),
        i.jsx("input", {
          ref: a,
          id: s,
          className: u(
            "flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200",
            e && "border-destructive focus-visible:ring-destructive",
            o,
          ),
          "aria-invalid": e ? "true" : "false",
          "aria-describedby": e ? `${s}-error` : r ? `${s}-hint` : void 0,
          ...n,
        }),
        e &&
          i.jsx("p", {
            id: `${s}-error`,
            className: "mt-1.5 text-sm text-destructive",
            role: "alert",
            children: e,
          }),
        r &&
          !e &&
          i.jsx("p", {
            id: `${s}-hint`,
            className: "mt-1.5 text-sm text-muted-foreground",
            children: r,
          }),
      ],
    });
  },
);
l.displayName = "Input";
export { l as I };
