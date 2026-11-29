import { r as u, j as e, d as g } from "./index-Aryenn0N.js";
const x = u.forwardRef(
  (
    {
      className: t,
      variant: s = "primary",
      size: o = "md",
      loading: r,
      disabled: n,
      children: a,
      asChild: i,
      ...c
    },
    d,
  ) => {
    const l =
        "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      b = {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary shadow-sm hover:shadow-md",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border",
        ghost: "bg-transparent hover:bg-accent text-accent-foreground",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-border bg-transparent hover:bg-accent text-accent-foreground",
      },
      p = {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2.5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-8 w-8 p-0",
      },
      m = i ? "span" : "button";
    return e.jsxs(m, {
      ref: d,
      className: g(l, b[s], p[o], t),
      disabled: n || r,
      ...c,
      children: [
        r &&
          e.jsxs("svg", {
            className: "animate-spin h-4 w-4",
            viewBox: "0 0 24 24",
            children: [
              e.jsx("circle", {
                className: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                strokeWidth: "3",
                fill: "none",
              }),
              e.jsx("path", {
                className: "opacity-75",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z",
              }),
            ],
          }),
        a,
      ],
    });
  },
);
x.displayName = "Button";
export { x as B };
