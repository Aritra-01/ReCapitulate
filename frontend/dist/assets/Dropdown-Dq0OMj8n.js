import { r as c, j as d, d as l } from "./index-Aryenn0N.js";
import { C as p } from "./chevron-down-R88EDf7h.js";
const f = c.createContext(null);
function g({ children: s }) {
  const [i, r] = c.useState(!1),
    t = c.useRef(null),
    n = c.useRef(null),
    a = () => r((e) => !e),
    o = () => r(!1);
  return (
    c.useEffect(() => {
      function e(u) {
        t.current &&
          !t.current.contains(u.target) &&
          n.current &&
          !n.current.contains(u.target) &&
          o();
      }
      return (
        document.addEventListener("mousedown", e),
        () => document.removeEventListener("mousedown", e)
      );
    }, []),
    c.useEffect(() => {
      if (i) {
        const e = (u) => {
          u.key === "Escape" && o();
        };
        return (
          document.addEventListener("keydown", e),
          () => document.removeEventListener("keydown", e)
        );
      }
    }, [i]),
    d.jsx(f.Provider, {
      value: { isOpen: i, toggle: a, close: o, triggerRef: t, contentRef: n },
      children: d.jsx("div", {
        className: "relative inline-block",
        children: s,
      }),
    })
  );
}
function v({ children: s, className: i, asChild: r, ...t }) {
  const n = c.useContext(f);
  if (!n) throw new Error("DropdownTrigger must be used within Dropdown");
  const { isOpen: a, toggle: o, triggerRef: e } = n,
    u = r ? "span" : "button";
  return d.jsxs(u, {
    ref: e,
    type: r ? void 0 : "button",
    onClick: o,
    className: l(
      "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
      "hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      i,
    ),
    "aria-haspopup": "true",
    "aria-expanded": a,
    ...t,
    children: [
      s,
      d.jsx(p, {
        className: l("h-4 w-4 transition-transform", a && "rotate-180"),
      }),
    ],
  });
}
function b({ children: s, className: i, align: r, ...t }) {
  const n = c.useContext(f);
  if (!n) throw new Error("DropdownContent must be used within Dropdown");
  const { isOpen: a, contentRef: o } = n;
  return a
    ? d.jsx("div", {
        ref: o,
        className: l(
          "fixed z-50 min-w-[160px] rounded-lg border border-border bg-popover p-1 shadow-lg",
          "animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2",
          r === "end" && "right-0",
          i,
        ),
        role: "menu",
        ...t,
        children: s,
      })
    : null;
}
function w({
  children: s,
  className: i,
  onClick: r,
  disabled: t,
  destructive: n,
  ...a
}) {
  const o = c.useContext(f),
    e = o == null ? void 0 : o.close,
    u = () => {
      (!t && r && r(), e == null || e());
    };
  return d.jsx("button", {
    type: "button",
    onClick: u,
    disabled: t,
    className: l(
      "flex w-full items-center rounded-sm px-2 py-1.5 text-sm transition-colors",
      "focus-visible:outline-none focus-visible:bg-accent focus-visible:text-accent-foreground",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      n
        ? "text-destructive focus-visible:text-destructive"
        : "text-popover-foreground",
      i,
    ),
    role: "menuitem",
    "aria-disabled": t,
    ...a,
    children: s,
  });
}
function h({ className: s }) {
  return d.jsx("div", {
    className: l("-mx-1 my-1 h-px bg-border", s),
    role: "separator",
  });
}
export { g as D, v as a, b, w as c, h as d };
