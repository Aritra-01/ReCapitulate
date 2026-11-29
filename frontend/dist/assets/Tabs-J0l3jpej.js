import { r as c, j as r, d as u } from "./index-Aryenn0N.js";
const b = c.createContext(null);
function m({
  children: e,
  defaultValue: n,
  value: s,
  onValueChange: t,
  className: i,
}) {
  const [a, l] = c.useState(n || ""),
    o = s !== void 0,
    f = o ? s : a,
    g = (d) => {
      (o || l(d), t == null || t(d));
    };
  return r.jsx(b.Provider, {
    value: { value: f, onValueChange: g },
    children: r.jsx("div", { className: u("space-y-4", i), children: e }),
  });
}
function v({ children: e, className: n }) {
  return r.jsx("div", {
    className: u(
      "inline-flex h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      n,
    ),
    role: "tablist",
    children: e,
  });
}
function p({ value: e, children: n, className: s, disabled: t }) {
  const i = c.useContext(b);
  if (!i) throw new Error("TabsTrigger must be used within Tabs");
  const { value: a, onValueChange: l } = i,
    o = a === e;
  return r.jsx("button", {
    type: "button",
    role: "tab",
    "aria-selected": o,
    "aria-controls": `panel-${e}`,
    id: `tab-${e}`,
    onClick: () => !t && l(e),
    disabled: t,
    className: u(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-all",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      o
        ? "bg-background text-foreground shadow-sm"
        : "hover:bg-background/50 hover:text-foreground",
      s,
    ),
    children: n,
  });
}
function T({ value: e, children: n, className: s }) {
  const t = c.useContext(b);
  if (!t) throw new Error("TabsContent must be used within Tabs");
  const { value: i } = t;
  return i === e
    ? r.jsx("div", {
        role: "tabpanel",
        id: `panel-${e}`,
        "aria-labelledby": `tab-${e}`,
        className: u(
          "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          s,
        ),
        children: n,
      })
    : null;
}
export { m as T, v as a, p as b, T as c };
