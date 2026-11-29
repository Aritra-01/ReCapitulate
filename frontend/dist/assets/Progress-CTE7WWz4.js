import { r as c, j as s, d as e } from "./index-Aryenn0N.js";
const m = c.forwardRef(
  (
    {
      className: a,
      value: t,
      max: n = 100,
      showLabel: o,
      variant: i = "default",
      ...d
    },
    l,
  ) => {
    const r = Math.min(Math.max((t / n) * 100, 0), 100),
      u = {
        default: "bg-primary",
        primary: "bg-primary",
        success: "bg-success",
        warning: "bg-warning",
        danger: "bg-destructive",
      };
    return s.jsxs("div", {
      ref: l,
      className: e(
        "relative h-2 w-full overflow-hidden rounded-full bg-secondary",
        a,
      ),
      ...d,
      children: [
        s.jsx("div", {
          className: e("h-full transition-all duration-300 ease-out", u[i]),
          style: { width: `${r}%` },
        }),
        o &&
          s.jsxs("span", {
            className:
              "absolute right-0 top-0 text-xs font-medium text-muted-foreground",
            children: [Math.round(r), "%"],
          }),
      ],
    });
  },
);
m.displayName = "Progress";
export { m as P };
