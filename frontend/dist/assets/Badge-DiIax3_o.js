import { r as n, j as o, d as s } from "./index-Aryenn0N.js";
const g = n.forwardRef(({ className: e, variant: r = "primary", ...t }, d) => {
  const a = {
    primary: "bg-primary/10 text-primary",
    success:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    warning:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    danger: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    destructive: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-border bg-transparent text-foreground",
    default: "bg-muted text-muted-foreground",
  };
  return o.jsx("span", {
    ref: d,
    className: s(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
      a[r],
      e,
    ),
    ...t,
  });
});
g.displayName = "Badge";
export { g as B };
