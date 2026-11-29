var Cn = (e) => {
  throw TypeError(e);
};
var En = (e, t, n) => t.has(e) || Cn("Cannot " + n);
var ne = (e, t, n) => (
    En(e, t, "read from private field"),
    n ? n.call(e) : t.get(e)
  ),
  Pn = (e, t, n) =>
    t.has(e)
      ? Cn("Cannot add the same private member more than once")
      : t instanceof WeakSet
        ? t.add(e)
        : t.set(e, n),
  Mt = (e, t, n, r) => (
    En(e, t, "write to private field"),
    r ? r.call(e, n) : t.set(e, n),
    n
  );
import {
  c as No,
  r as a,
  j as E,
  o as Ge,
  p as nt,
  d as Oe,
} from "./index-Aryenn0N.js";
import { C as nr } from "./chevron-down-R88EDf7h.js";
import { C as Do } from "./check-Bg6WyQ99.js";
/**
 * @license lucide-react v0.303.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mo = No("ChevronUp", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }],
]);
var Lo = Object.defineProperty,
  ko = (e, t) => Lo(e, "name", { value: t, configurable: !0 });
function Ht(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
ko(Ht, "clamp");
var jo = Object.defineProperty,
  qe = (e, t) => jo(e, "name", { value: t, configurable: !0 }),
  rr = !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  );
function X(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return qe(function (o) {
    if ((e == null || e(o), n === !1 || !o || !o.defaultPrevented))
      return t == null ? void 0 : t(o);
  }, "handleEvent");
}
qe(X, "composeEventHandlers");
function Fo(e) {
  var t;
  if (!rr) throw new Error("Cannot access window outside of the DOM");
  return (
    ((t = e == null ? void 0 : e.ownerDocument) == null
      ? void 0
      : t.defaultView) ?? window
  );
}
qe(Fo, "getOwnerWindow");
function zt(e) {
  if (!rr) throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
qe(zt, "getOwnerDocument");
function or(e, t = !1) {
  const { activeElement: n } = zt(e);
  if (!(n != null && n.nodeName)) return null;
  if (ir(n) && n.contentDocument) return or(n.contentDocument.body, t);
  if (t) {
    const r = n.getAttribute("aria-activedescendant");
    if (r) {
      const o = zt(n).getElementById(r);
      if (o) return o;
    }
  }
  return n;
}
qe(or, "getActiveElement");
function ir(e) {
  return e.tagName === "IFRAME";
}
qe(ir, "isFrame");
var Bo = Object.defineProperty,
  le = (e, t) => Bo(e, "name", { value: t, configurable: !0 });
function $o(e, t) {
  const n = a.createContext(t);
  n.displayName = e + "Context";
  const r = le((i) => {
    const { children: s, ...c } = i,
      l = a.useMemo(() => c, Object.values(c));
    return E.jsx(n.Provider, { value: l, children: s });
  }, "Provider");
  r.displayName = e + "Provider";
  function o(i, s = {}) {
    const { optional: c = !1 } = s,
      l = a.useContext(n);
    if (l) return l;
    if (t !== void 0) return t;
    if (!c) throw new Error(`\`${i}\` must be used within \`${e}\``);
  }
  return (le(o, "useContext"), [r, o]);
}
le($o, "createContext");
function rt(e, t = []) {
  let n = [];
  function r(i, s) {
    const c = a.createContext(s);
    c.displayName = i + "Context";
    const l = n.length;
    n = [...n, s];
    const u = le((f) => {
      var g;
      const { scope: d, children: v, ...y } = f,
        h = ((g = d == null ? void 0 : d[e]) == null ? void 0 : g[l]) || c,
        m = a.useMemo(() => y, Object.values(y));
      return E.jsx(h.Provider, { value: m, children: v });
    }, "Provider");
    u.displayName = i + "Provider";
    function p(f, d, v = {}) {
      var g;
      const { optional: y = !1 } = v,
        h = ((g = d == null ? void 0 : d[e]) == null ? void 0 : g[l]) || c,
        m = a.useContext(h);
      if (m) return m;
      if (s !== void 0) return s;
      if (!y) throw new Error(`\`${f}\` must be used within \`${i}\``);
    }
    return (le(p, "useContext"), [u, p]);
  }
  le(r, "createContext");
  const o = le(() => {
    const i = n.map((s) => a.createContext(s));
    return le(function (c) {
      const l = (c == null ? void 0 : c[e]) || i;
      return a.useMemo(() => ({ [`__scope${e}`]: { ...c, [e]: l } }), [c, l]);
    }, "useScope");
  }, "createScope");
  return ((o.scopeName = e), [r, sr(o, ...t)]);
}
le(rt, "createContextScope");
function sr(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = le(() => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return le(function (i) {
      const s = r.reduce((c, { useScope: l, scopeName: u }) => {
        const f = l(i)[`__scope${u}`];
        return { ...c, ...f };
      }, {});
      return a.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
    }, "useComposedScopes");
  }, "createScope");
  return ((n.scopeName = t.scopeName), n);
}
le(sr, "composeContextScopes");
var Wo = Object.defineProperty,
  on = (e, t) => Wo(e, "name", { value: t, configurable: !0 });
function Kt(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
on(Kt, "setRef");
function cr(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((o) => {
      const i = Kt(o, t);
      return (!n && typeof i == "function" && (n = !0), i);
    });
    if (n)
      return () => {
        for (let o = 0; o < r.length; o++) {
          const i = r[o];
          typeof i == "function" ? i() : Kt(e[o], null);
        }
      };
  };
}
on(cr, "composeRefs");
function G(...e) {
  return a.useCallback(cr(...e), e);
}
on(G, "useComposedRefs");
var Vo = Object.defineProperty,
  ae = (e, t) => Vo(e, "name", { value: t, configurable: !0 });
function Le(e) {
  const t = a.forwardRef((n, r) => {
    let { children: o, ...i } = n,
      s = null,
      c = !1;
    const l = [];
    ((o = pr(o)),
      a.Children.forEach(o, (d) => {
        var v;
        if (fr(d)) {
          c = !0;
          const y = d;
          let h = "child" in y.props ? y.props.child : y.props.children;
          for (; sn(h) && typeof St == "function";) h = St(h._payload);
          ((s = Ho(y, h)),
            l.push(
              (v = s == null ? void 0 : s.props) == null ? void 0 : v.children,
            ));
        } else l.push(d);
      }),
      s
        ? (s = a.cloneElement(s, void 0, l))
        : !c && a.Children.count(o) === 1 && a.isValidElement(o) && (s = o));
    const u = s ? ur(s) : void 0,
      p = G(r, u);
    if (!s) {
      if (o || o === 0) throw new Error(c ? Yo(e) : Ko(e));
      return o;
    }
    const f = lr(i, s.props ?? {});
    return (s.type !== a.Fragment && (f.ref = r ? p : u), a.cloneElement(s, f));
  });
  return ((t.displayName = `${e}.Slot`), t);
}
ae(Le, "createSlot");
var ar = Symbol.for("radix.slottable");
function Uo(e) {
  const t = ae(
    (n) => ("child" in n ? n.children(n.child) : n.children),
    "Slottable",
  );
  return ((t.displayName = `${e}.Slottable`), (t.__radixId = ar), t);
}
ae(Uo, "createSlottable");
var Ho = ae(
  (e, t) =>
    "child" in e.props
      ? a.isValidElement(t)
        ? a.cloneElement(t, void 0, e.props.children(t.props.children))
        : null
      : a.isValidElement(t)
        ? t
        : null,
  "getSlottableElementFromSlottable",
);
function lr(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r],
      i = t[r];
    /^on[A-Z]/.test(r)
      ? o && i
        ? (n[r] = (...c) => {
            const l = i(...c);
            return (o(...c), l);
          })
        : o && (n[r] = o)
      : r === "style"
        ? (n[r] = { ...o, ...i })
        : r === "className"
          ? (n[r] = [o, i].filter(Boolean).join(" "))
          : r === "aria-describedby" && (n[r] = mr(i, o));
  }
  return { ...e, ...n };
}
ae(lr, "mergeProps");
function ur(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
ae(ur, "getElementRef");
function fr(e) {
  return (
    a.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === ar
  );
}
ae(fr, "isSlottable");
var zo = Symbol.for("react.lazy");
function sn(e) {
  return (
    e != null &&
    typeof e == "object" &&
    "$$typeof" in e &&
    e.$$typeof === zo &&
    "_payload" in e &&
    dr(e._payload)
  );
}
ae(sn, "isLazyComponent");
function dr(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
ae(dr, "isPromiseLike");
function pr(e) {
  let t = e;
  for (; sn(t) && typeof St == "function";) t = St(t._payload);
  return t;
}
ae(pr, "useUnwrappedLazy");
function mr(...e) {
  const t = new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/)) r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
ae(mr, "concatAriaDescribedby");
var Ko = ae(
    (e) =>
      `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    "createSlotError",
  ),
  Yo = ae(
    (e) =>
      `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    "createSlottableError",
  ),
  St = Ge[" use ".trim().toString()],
  Q = globalThis != null && globalThis.document ? a.useLayoutEffect : () => {},
  Xo = Object.defineProperty,
  J = (e, t) => Xo(e, "name", { value: t, configurable: !0 });
function hr(e) {
  const t = e + "CollectionProvider",
    [n, r] = rt(t),
    [o, i] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    s = J((h) => {
      const { scope: m, children: g } = h,
        x = a.useRef(null),
        S = a.useRef(new Map()).current;
      return E.jsx(o, { scope: m, itemMap: S, collectionRef: x, children: g });
    }, "CollectionProvider");
  s.displayName = t;
  const c = e + "CollectionSlot",
    l = Le(c),
    u = a.forwardRef((h, m) => {
      const { scope: g, children: x } = h,
        S = i(c, g),
        w = G(m, S.collectionRef);
      return E.jsx(l, { ref: w, children: x });
    });
  u.displayName = c;
  const p = e + "CollectionItemSlot",
    f = "data-radix-collection-item",
    d = Le(p),
    v = a.forwardRef((h, m) => {
      const { scope: g, children: x, ...S } = h,
        w = a.useRef(null),
        C = G(m, w),
        b = i(p, g);
      return (
        a.useEffect(
          () => (
            b.itemMap.set(w, { ref: w, ...S }),
            () => void b.itemMap.delete(w)
          ),
        ),
        E.jsx(d, { [f]: "", ref: C, children: x })
      );
    });
  v.displayName = p;
  function y(h) {
    const m = i(e + "CollectionConsumer", h);
    return a.useCallback(() => {
      const x = m.collectionRef.current;
      if (!x) return [];
      const S = Array.from(x.querySelectorAll(`[${f}]`));
      return Array.from(m.itemMap.values()).sort(
        (b, P) => S.indexOf(b.ref.current) - S.indexOf(P.ref.current),
      );
    }, [m.collectionRef, m.itemMap]);
  }
  return (J(y, "useCollection"), [{ Provider: s, Slot: u, ItemSlot: v }, y, r]);
}
J(hr, "createCollection");
var Rn = new WeakMap(),
  Y,
  ce,
  ct =
    ((ce = class extends Map {
      constructor(n) {
        super(n);
        Pn(this, Y);
        (Mt(this, Y, [...super.keys()]), Rn.set(this, !0));
      }
      set(n, r) {
        return (
          Rn.get(this) && !this.has(n) && ne(this, Y).push(n),
          super.set(n, r),
          this
        );
      }
      insert(n, r, o) {
        const i = this.has(r),
          s = i ? this.size : this.size + 1,
          c = cn(n),
          l = c >= 0 ? Math.min(c, s - 1) : Math.max(s + c, 0);
        if (i ? ne(this, Y).indexOf(r) === l : l === this.size)
          return (this.set(r, o), this);
        const u = ne(this, Y).filter((f) => f !== r);
        u.splice(l, 0, r);
        const p = u.map((f) => [f, f === r ? o : this.get(f)]);
        this.clear();
        for (const [f, d] of p) this.set(f, d);
        return this;
      }
      with(n, r, o) {
        const i = new ce(this);
        return (i.insert(n, r, o), i);
      }
      before(n) {
        const r = ne(this, Y).indexOf(n) - 1;
        if (!(r < 0)) return this.entryAt(r);
      }
      setBefore(n, r, o) {
        const i = ne(this, Y).indexOf(n);
        if (i === -1) return this;
        const s = ne(this, Y).indexOf(r),
          c = s !== -1 && s < i ? i - 1 : i;
        return this.insert(c, r, o);
      }
      after(n) {
        let r = ne(this, Y).indexOf(n);
        if (((r = r === -1 || r === this.size - 1 ? -1 : r + 1), r !== -1))
          return this.entryAt(r);
      }
      setAfter(n, r, o) {
        const i = ne(this, Y).indexOf(n);
        if (i === -1) return this;
        const s = ne(this, Y).indexOf(r),
          c = s !== -1 && s <= i ? i : i + 1;
        return this.insert(c, r, o);
      }
      first() {
        return this.entryAt(0);
      }
      last() {
        return this.entryAt(-1);
      }
      clear() {
        return (Mt(this, Y, []), super.clear());
      }
      delete(n) {
        const r = super.delete(n);
        return (r && ne(this, Y).splice(ne(this, Y).indexOf(n), 1), r);
      }
      deleteAt(n) {
        const r = this.keyAt(n);
        return r !== void 0 ? this.delete(r) : !1;
      }
      at(n) {
        const r = ht(ne(this, Y), n);
        if (r !== void 0) return this.get(r);
      }
      entryAt(n) {
        const r = ht(ne(this, Y), n);
        if (r !== void 0) return [r, this.get(r)];
      }
      indexOf(n) {
        return ne(this, Y).indexOf(n);
      }
      keyAt(n) {
        return ht(ne(this, Y), n);
      }
      from(n, r) {
        const o = this.indexOf(n);
        if (o === -1) return;
        let i = o + r;
        return (
          i < 0 && (i = 0),
          i >= this.size && (i = this.size - 1),
          this.at(i)
        );
      }
      keyFrom(n, r) {
        const o = this.indexOf(n);
        if (o === -1) return;
        let i = o + r;
        return (
          i < 0 && (i = 0),
          i >= this.size && (i = this.size - 1),
          this.keyAt(i)
        );
      }
      find(n, r) {
        let o = 0;
        for (const i of this) {
          if (Reflect.apply(n, r, [i, o, this])) return i;
          o++;
        }
      }
      findIndex(n, r) {
        let o = 0;
        for (const i of this) {
          if (Reflect.apply(n, r, [i, o, this])) return o;
          o++;
        }
        return -1;
      }
      filter(n, r) {
        const o = [];
        let i = 0;
        for (const s of this)
          (Reflect.apply(n, r, [s, i, this]) && o.push(s), i++);
        return new ce(o);
      }
      map(n, r) {
        const o = [];
        let i = 0;
        for (const s of this)
          (o.push([s[0], Reflect.apply(n, r, [s, i, this])]), i++);
        return new ce(o);
      }
      reduce(...n) {
        const [r, o] = n,
          i = n.length > 1;
        if (!i && this.size === 0)
          throw new TypeError(
            "Reduce of empty OrderedDict with no initial value",
          );
        let s = 0,
          c = o;
        for (const l of this)
          (s === 0 && !i
            ? (c = l)
            : (c = Reflect.apply(r, this, [c, l, s, this])),
            s++);
        return c;
      }
      reduceRight(...n) {
        const [r, o] = n,
          i = n.length > 1;
        if (!i && this.size === 0)
          throw new TypeError(
            "Reduce of empty OrderedDict with no initial value",
          );
        let s = o;
        for (let c = this.size - 1; c >= 0; c--) {
          const l = this.entryAt(c);
          c === this.size - 1 && !i
            ? (s = l)
            : (s = Reflect.apply(r, this, [s, l, c, this]));
        }
        return s;
      }
      sort(n) {
        if (typeof n != "function")
          throw new TypeError("OrderedDict.sort requires a compare function");
        const r = [...this.entries()].sort(n);
        this.clear();
        for (const [o, i] of r) this.set(o, i);
        return this;
      }
      toSorted(n) {
        if (typeof n != "function")
          throw new TypeError(
            "OrderedDict.toSorted requires a compare function",
          );
        const r = [...this.entries()].sort(n);
        return new ce(r);
      }
      toReversed() {
        const n = new ce();
        for (let r = this.size - 1; r >= 0; r--) {
          const o = this.keyAt(r),
            i = this.get(o);
          n.set(o, i);
        }
        return n;
      }
      toSpliced(...n) {
        const r = [...this.entries()];
        return (r.splice(...n), new ce(r));
      }
      slice(n, r) {
        const o = new ce();
        for (const i of ne(this, Y).slice(n, r)) o.set(i, this.get(i));
        return o;
      }
      every(n, r) {
        let o = 0;
        for (const i of this) {
          if (!Reflect.apply(n, r, [i, o, this])) return !1;
          o++;
        }
        return !0;
      }
      some(n, r) {
        let o = 0;
        for (const i of this) {
          if (Reflect.apply(n, r, [i, o, this])) return !0;
          o++;
        }
        return !1;
      }
    }),
    (Y = new WeakMap()),
    J(ce, "OrderedDict"),
    ce);
function ht(e, t) {
  if ("at" in Array.prototype) return Array.prototype.at.call(e, t);
  const n = vr(e, t);
  return n === -1 ? void 0 : e[n];
}
J(ht, "at");
function vr(e, t) {
  const n = e.length,
    r = cn(t),
    o = r >= 0 ? r : n + r;
  return o < 0 || o >= n ? -1 : o;
}
J(vr, "toSafeIndex");
function cn(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
J(cn, "toSafeInteger");
function Go(e) {
  const t = e + "CollectionProvider",
    [n, r] = rt(t),
    [o, i] = n(t);
  o.displayName = e + "CollectionStableContextProvider";
  const [s, c] = n(t);
  s.displayName = e + "CollectionStatefulContextProvider";
  const l = J(
    ({ state: b, ...P }) =>
      b ? E.jsx(p, { ...P, state: b }) : E.jsx(u, { ...P }),
    "CollectionProvider",
  );
  l.displayName = t;
  const u = J((b) => {
    const P = x();
    return E.jsx(p, { ...b, state: P });
  }, "CollectionInit");
  u.displayName = e + "CollectionInit";
  const p = J((b) => {
    const { scope: P, children: R, state: I } = b,
      T = a.useRef(null),
      [_, O] = a.useState(null),
      M = G(T, O),
      [L, W] = I,
      k = a.useRef(new ct()),
      H = a.useCallback(() => {
        const A = k.current;
        return (wr(A) || A.sort(vt), A);
      }, []);
    return (
      a.useEffect(() => {
        if (!_) return;
        const A = Sr(() => {
          W((j) => {
            const N = j.toSorted(vt);
            return N.some(([q], oe) => j.keyAt(oe) !== q) ? N : j;
          });
        });
        return (
          A.observe(_, { childList: !0, subtree: !0 }),
          () => {
            A.disconnect();
          }
        );
      }, [_, W]),
      E.jsx(o, {
        scope: P,
        collectionElementRef: M,
        collectionElementRefObject: T,
        getCollection: H,
        setCollection: W,
        registryRef: k,
        children: E.jsx(s, {
          scope: P,
          collectionElement: _,
          collection: L,
          children: R,
        }),
      })
    );
  }, "CollectionProviderImpl");
  p.displayName = e + "CollectionProviderImpl";
  const f = e + "CollectionSlot",
    d = Le(f),
    v = a.forwardRef((b, P) => {
      const { scope: R, children: I } = b,
        T = i(f, R),
        _ = G(P, T.collectionElementRef);
      return E.jsx(d, { ref: _, children: I });
    });
  v.displayName = f;
  const y = e + "CollectionItemSlot",
    h = "data-radix-collection-item",
    m = Le(y),
    g = a.forwardRef((b, P) => {
      const { scope: R, children: I, ...T } = b,
        _ = a.useRef(null),
        O = i(y, R),
        { setCollection: M, registryRef: L } = O,
        W = a.useRef(T);
      gr(W.current, T) || (W.current = T);
      const k = W.current,
        H = a.useCallback(
          (N) => {
            const V = L.current;
            N
              ? V.set(N, { ...W.current, element: N })
              : _.current && V.delete(_.current);
          },
          [L],
        ),
        A = G(P, H, _);
      Q(() => {
        const N = _.current,
          V = L.current;
        N && V.has(N) && V.set(N, { ...k, element: N });
      }, [k, L]);
      const j = a.useRef(null);
      return (
        a.useEffect(() => {
          const N = _.current,
            V = j.current;
          (((V == null ? void 0 : V.element) ?? null) === N &&
            (!N || (V == null ? void 0 : V.itemData) === k)) ||
            ((j.current = N ? { element: N, itemData: k } : null),
            M((q) => {
              const oe = new ct(q);
              return (
                V && V.element !== N && oe.delete(V.element),
                N && oe.set(N, { ...k, element: N }),
                oe.sort(vt)
              );
            }));
        }),
        a.useEffect(
          () => () => {
            const N = j.current;
            ((j.current = null),
              N &&
                M((V) => {
                  if (!V.has(N.element)) return V;
                  const q = new ct(V);
                  return (q.delete(N.element), q);
                }));
          },
          [M],
        ),
        E.jsx(m, { [h]: "", ref: A, children: I })
      );
    });
  g.displayName = y;
  function x() {
    return a.useState(new ct());
  }
  J(x, "useInitCollection");
  function S(b) {
    const { collection: P } = c(e + "CollectionConsumer", b);
    return P;
  }
  J(S, "useCollection");
  function w(b) {
    const { getCollection: P } = i(e + "CollectionConsumer", b);
    return P;
  }
  return (
    J(w, "useGetCollection"),
    [
      { Provider: l, Slot: v, ItemSlot: g },
      {
        createCollectionScope: r,
        useCollection: S,
        useGetCollection: w,
        useInitCollection: x,
      },
    ]
  );
}
J(Go, "createCollection");
function gr(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null)
    return !1;
  const n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (const o of n)
    if (!Object.prototype.hasOwnProperty.call(t, o) || e[o] !== t[o]) return !1;
  return !0;
}
J(gr, "shallowEqual");
function yr(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
J(yr, "isElementPreceding");
function wr(e) {
  let t;
  for (const n of e.keys()) {
    if (t) {
      const r = t.compareDocumentPosition(n);
      if (
        !(r & Node.DOCUMENT_POSITION_DISCONNECTED) &&
        r & Node.DOCUMENT_POSITION_PRECEDING
      )
        return !1;
    }
    t = n;
  }
  return !0;
}
J(wr, "isInDocumentOrder");
function vt(e, t) {
  return !e[1].element || !t[1].element
    ? 0
    : yr(e[1].element, t[1].element)
      ? -1
      : 1;
}
J(vt, "sortByDocumentPosition");
function Sr(e) {
  return new MutationObserver((n) => {
    for (const r of n)
      if (r.type === "childList") {
        e();
        return;
      }
  });
}
J(Sr, "getChildListObserver");
var qo = Object.defineProperty,
  Zo = (e, t) => qo(e, "name", { value: t, configurable: !0 }),
  Qo = { LTR: "ltr" },
  Jo = a.createContext(void 0);
function xr(e) {
  const t = a.useContext(Jo);
  return e || t || Qo.LTR;
}
Zo(xr, "useDirection");
var ei = Object.defineProperty,
  ti = (e, t) => ei(e, "name", { value: t, configurable: !0 }),
  ni = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  re = ni.reduce((e, t) => {
    const n = Le(`Primitive.${t}`),
      r = a.forwardRef((o, i) => {
        const { asChild: s, ...c } = o,
          l = s ? n : t;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          E.jsx(l, { ...c, ref: i })
        );
      });
    return ((r.displayName = `Primitive.${t}`), { ...e, [t]: r });
  }, {});
function br(e, t) {
  e && nt.flushSync(() => e.dispatchEvent(t));
}
ti(br, "dispatchDiscreteCustomEvent");
var ri = Object.defineProperty,
  oi = (e, t) => ri(e, "name", { value: t, configurable: !0 }),
  On = Ge[" useInsertionEffect ".trim().toString()];
function he(e) {
  const t = a.useRef(e);
  return (
    typeof On == "function"
      ? On(() => {
          t.current = e;
        })
      : Q(() => {
          t.current = e;
        }),
    a.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      [],
    )
  );
}
oi(he, "useCallbackRef");
var ii = Object.defineProperty,
  te = (e, t) => ii(e, "name", { value: t, configurable: !0 }),
  Yt = "dismissableLayer.update",
  si = "dismissableLayer.pointerDownOutside",
  ci = "dismissableLayer.focusOutside",
  An,
  Cr = a.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
    dismissableSurfaces: new Set(),
  }),
  ai = a.forwardRef(
    te(function (t, n) {
      const {
          disableOutsidePointerEvents: r = !1,
          deferPointerDownOutside: o = !1,
          onEscapeKeyDown: i,
          onPointerDownOutside: s,
          onFocusOutside: c,
          onInteractOutside: l,
          onDismiss: u,
          ...p
        } = t,
        f = a.useContext(Cr),
        [d, v] = a.useState(null),
        y =
          (d == null ? void 0 : d.ownerDocument) ??
          (globalThis == null ? void 0 : globalThis.document),
        [, h] = a.useState({}),
        m = G(n, v),
        g = Array.from(f.layers),
        [x] = [...f.layersWithOutsidePointerEventsDisabled].slice(-1),
        S = x ? g.indexOf(x) : -1,
        w = d ? g.indexOf(d) : -1,
        C = f.layersWithOutsidePointerEventsDisabled.size > 0,
        b = w >= S,
        P = a.useRef(!1),
        R = Er(
          (O) => {
            (s == null || s(O),
              l == null || l(O),
              O.defaultPrevented || u == null || u());
          },
          {
            ownerDocument: y,
            deferPointerDownOutside: o,
            isDeferredPointerDownOutsideRef: P,
            dismissableSurfaces: f.dismissableSurfaces,
            shouldHandlePointerDownOutside: a.useCallback(
              (O) => {
                if (!(O instanceof Node)) return !1;
                const M = [...f.branches].some((L) => L.contains(O));
                return b && !M;
              },
              [f.branches, b],
            ),
          },
        ),
        I = Pr((O) => {
          if (o && P.current) return;
          const M = O.target;
          [...f.branches].some((W) => W.contains(M)) ||
            (c == null || c(O),
            l == null || l(O),
            O.defaultPrevented || u == null || u());
        }, y),
        T = d ? w === g.length - 1 : !1,
        _ = he((O) => {
          O.key === "Escape" &&
            (i == null || i(O),
            !O.defaultPrevented && u && (O.preventDefault(), u()));
        });
      return (
        a.useEffect(() => {
          if (T)
            return (
              y.addEventListener("keydown", _, { capture: !0 }),
              () => y.removeEventListener("keydown", _, { capture: !0 })
            );
        }, [y, T, _]),
        a.useEffect(() => {
          if (d)
            return (
              r &&
                (f.layersWithOutsidePointerEventsDisabled.size === 0 &&
                  ((An = y.body.style.pointerEvents),
                  (y.body.style.pointerEvents = "none")),
                f.layersWithOutsidePointerEventsDisabled.add(d)),
              f.layers.add(d),
              Xt(),
              () => {
                r &&
                  (f.layersWithOutsidePointerEventsDisabled.delete(d),
                  f.layersWithOutsidePointerEventsDisabled.size === 0 &&
                    (y.body.style.pointerEvents = An));
              }
            );
        }, [d, y, r, f]),
        a.useEffect(
          () => () => {
            d &&
              (f.layers.delete(d),
              f.layersWithOutsidePointerEventsDisabled.delete(d),
              Xt());
          },
          [d, f],
        ),
        a.useEffect(() => {
          const O = te(() => h({}), "handleUpdate");
          return (
            document.addEventListener(Yt, O),
            () => document.removeEventListener(Yt, O)
          );
        }, []),
        E.jsx(re.div, {
          ...p,
          ref: m,
          style: {
            pointerEvents: C ? (b ? "auto" : "none") : void 0,
            ...t.style,
          },
          onFocusCapture: X(t.onFocusCapture, I.onFocusCapture),
          onBlurCapture: X(t.onBlurCapture, I.onBlurCapture),
          onPointerDownCapture: X(
            t.onPointerDownCapture,
            R.onPointerDownCapture,
          ),
        })
      );
    }, "DismissableLayer"),
  );
function li() {
  const e = a.useContext(Cr),
    [t, n] = a.useState(null);
  return (
    a.useEffect(() => {
      if (t)
        return (
          e.dismissableSurfaces.add(t),
          () => {
            e.dismissableSurfaces.delete(t);
          }
        );
    }, [t, e.dismissableSurfaces]),
    n
  );
}
te(li, "useDismissableLayerSurface");
var ui = te(() => !0, "IS_TRUE");
function Er(e, t) {
  const {
      ownerDocument: n = globalThis == null ? void 0 : globalThis.document,
      deferPointerDownOutside: r = !1,
      isDeferredPointerDownOutsideRef: o,
      dismissableSurfaces: i,
      shouldHandlePointerDownOutside: s = ui,
    } = t,
    c = he(e),
    l = a.useRef(!1),
    u = a.useRef(!1),
    p = a.useRef(new Map()),
    f = a.useRef(() => {});
  return (
    a.useEffect(() => {
      function d() {
        ((u.current = !1), (o.current = !1), p.current.clear());
      }
      te(d, "resetOutsideInteraction");
      function v() {
        return Array.from(p.current.values()).some(Boolean);
      }
      te(v, "isOutsideInteractionIntercepted");
      function y(S) {
        if (!u.current) return;
        const w = S.target;
        ((w instanceof Node && [...i].some((b) => b.contains(w))) ||
          p.current.set(S.type, !0),
          S.type === "click" &&
            window.setTimeout(() => {
              u.current && f.current();
            }, 0));
      }
      te(y, "handleInteractionCapture");
      function h(S) {
        u.current && p.current.set(S.type, !1);
      }
      te(h, "handleInteractionBubble");
      const m = te((S) => {
          if (S.target && !l.current) {
            let w = function () {
              n.removeEventListener("click", f.current);
              const b = v();
              (d(), b || an(si, c, C, { discrete: !0 }));
            };
            if (
              (te(w, "handleAndDispatchPointerDownOutsideEvent"), !s(S.target))
            ) {
              (n.removeEventListener("click", f.current),
                d(),
                (l.current = !1));
              return;
            }
            const C = { originalEvent: S };
            ((u.current = !0),
              (o.current = r && S.button === 0),
              p.current.clear(),
              !r || S.button !== 0
                ? w()
                : (n.removeEventListener("click", f.current),
                  (f.current = w),
                  n.addEventListener("click", f.current, { once: !0 })));
          } else (n.removeEventListener("click", f.current), d());
          l.current = !1;
        }, "handlePointerDown"),
        g = [
          "pointerup",
          "mousedown",
          "mouseup",
          "touchstart",
          "touchend",
          "click",
        ];
      for (const S of g)
        (n.addEventListener(S, y, !0), n.addEventListener(S, h));
      const x = window.setTimeout(() => {
        n.addEventListener("pointerdown", m);
      }, 0);
      return () => {
        (window.clearTimeout(x),
          n.removeEventListener("pointerdown", m),
          n.removeEventListener("click", f.current));
        for (const S of g)
          (n.removeEventListener(S, y, !0), n.removeEventListener(S, h));
      };
    }, [n, c, r, o, i, s]),
    { onPointerDownCapture: te(() => (l.current = !0), "onPointerDownCapture") }
  );
}
te(Er, "usePointerDownOutside");
function Pr(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = he(e),
    r = a.useRef(!1);
  return (
    a.useEffect(() => {
      const o = te((i) => {
        i.target &&
          !r.current &&
          an(ci, n, { originalEvent: i }, { discrete: !1 });
      }, "handleFocus");
      return (
        t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
      );
    }, [t, n]),
    {
      onFocusCapture: te(() => (r.current = !0), "onFocusCapture"),
      onBlurCapture: te(() => (r.current = !1), "onBlurCapture"),
    }
  );
}
te(Pr, "useFocusOutside");
function Xt() {
  const e = new CustomEvent(Yt);
  document.dispatchEvent(e);
}
te(Xt, "dispatchUpdate");
function an(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target,
    i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  (t && o.addEventListener(e, t, { once: !0 }),
    r ? br(o, i) : o.dispatchEvent(i));
}
te(an, "handleAndDispatchCustomEvent");
var fi = Object.defineProperty,
  ln = (e, t) => fi(e, "name", { value: t, configurable: !0 }),
  at = 0,
  de = null;
function di(e) {
  return (un(), e.children);
}
ln(di, "FocusGuards");
function un() {
  a.useEffect(() => {
    de || (de = { start: Gt(), end: Gt() });
    const { start: e, end: t } = de;
    return (
      document.body.firstElementChild !== e &&
        document.body.insertAdjacentElement("afterbegin", e),
      document.body.lastElementChild !== t &&
        document.body.insertAdjacentElement("beforeend", t),
      at++,
      () => {
        (at === 1 &&
          (de == null || de.start.remove(),
          de == null || de.end.remove(),
          (de = null)),
          (at = Math.max(0, at - 1)));
      }
    );
  }, []);
}
ln(un, "useFocusGuards");
function Gt() {
  const e = document.createElement("span");
  return (
    e.setAttribute("data-radix-focus-guard", ""),
    (e.tabIndex = 0),
    (e.style.outline = "none"),
    (e.style.opacity = "0"),
    (e.style.position = "fixed"),
    (e.style.pointerEvents = "none"),
    e
  );
}
ln(Gt, "createFocusGuard");
var pi = Object.defineProperty,
  Z = (e, t) => pi(e, "name", { value: t, configurable: !0 }),
  Lt = "focusScope.autoFocusOnMount",
  kt = "focusScope.autoFocusOnUnmount",
  In = { bubbles: !1, cancelable: !0 },
  mi = a.forwardRef(
    Z(function (t, n) {
      const {
          loop: r = !1,
          trapped: o = !1,
          branches: i,
          onMountAutoFocus: s,
          onUnmountAutoFocus: c,
          ...l
        } = t,
        [u, p] = a.useState(null),
        f = he(s),
        d = he(c),
        v = a.useRef(null),
        y = G(n, p),
        h = a.useRef(i);
      a.useEffect(() => {
        h.current = i;
      });
      const m = a.useCallback(
          (S) => {
            var w;
            return S
              ? u != null && u.contains(S)
                ? !0
                : !!((w = h.current) != null && w.some((C) => C.contains(S)))
              : !1;
          },
          [u],
        ),
        g = a.useRef({
          paused: !1,
          pause() {
            this.paused = !0;
          },
          resume() {
            this.paused = !1;
          },
        }).current;
      (a.useEffect(() => {
        if (o) {
          let S = function (P) {
              if (g.paused || !u) return;
              const R = P.target;
              m(R) ? (v.current = R) : Se(v.current, { select: !0 });
            },
            w = function (P) {
              if (g.paused || !u) return;
              const R = P.relatedTarget;
              R !== null && (m(R) || Se(v.current, { select: !0 }));
            },
            C = function (P) {
              if (document.activeElement === document.body)
                for (const I of P) I.removedNodes.length > 0 && Se(u);
            };
          (Z(S, "handleFocusIn"),
            Z(w, "handleFocusOut"),
            Z(C, "handleMutations"),
            document.addEventListener("focusin", S),
            document.addEventListener("focusout", w));
          const b = new MutationObserver(C);
          return (
            u && b.observe(u, { childList: !0, subtree: !0 }),
            () => {
              (document.removeEventListener("focusin", S),
                document.removeEventListener("focusout", w),
                b.disconnect());
            }
          );
        }
      }, [o, u, g.paused, m]),
        a.useEffect(() => {
          if (u) {
            Tn.add(g);
            const S = document.activeElement;
            if (!u.contains(S)) {
              const C = new CustomEvent(Lt, In);
              (u.addEventListener(Lt, f),
                u.dispatchEvent(C),
                C.defaultPrevented ||
                  (Or(Nr(fn(u)), { select: !0 }),
                  document.activeElement === S && Se(u)));
            }
            return () => {
              u.removeEventListener(Lt, f);
              const C = u.ownerDocument,
                b = CustomEvent;
              setTimeout(() => {
                const P = new b(kt, In);
                (u.addEventListener(kt, d),
                  u.dispatchEvent(P),
                  P.defaultPrevented || Se(S ?? C.body, { select: !0 }),
                  u.removeEventListener(kt, d),
                  Tn.remove(g));
              }, 0);
            };
          }
        }, [u, f, d, g]));
      const x = a.useCallback(
        (S) => {
          if ((!r && !o) || g.paused) return;
          const w = S.key === "Tab" && !S.altKey && !S.ctrlKey && !S.metaKey,
            C = document.activeElement;
          if (w && C) {
            const b = S.currentTarget,
              [P, R] = Ar(b);
            P && R
              ? !S.shiftKey && C === R
                ? (S.preventDefault(), r && Se(P, { select: !0 }))
                : S.shiftKey &&
                  C === P &&
                  (S.preventDefault(), r && Se(R, { select: !0 }))
              : C === b && S.preventDefault();
          }
        },
        [r, o, g.paused],
      );
      return E.jsx(re.div, { tabIndex: -1, ...l, ref: y, onKeyDown: x });
    }, "FocusScope"),
  ),
  Rr = a.createContext(null);
function hi({ registry: e, children: t }) {
  return e ? E.jsx(Rr.Provider, { value: e, children: t }) : t;
}
Z(hi, "FocusScopeBranchProvider");
function vi() {
  const [e, t] = a.useState([]),
    n = a.useMemo(
      () => ({
        add: Z((r) => t((o) => (o.includes(r) ? o : [...o, r])), "add"),
        remove: Z((r) => t((o) => o.filter((i) => i !== r)), "remove"),
      }),
      [],
    );
  return { nodes: e, registry: n };
}
Z(vi, "useFocusScopeBranchRegistry");
function gi(e) {
  const t = a.useContext(Rr);
  a.useEffect(() => {
    if (!(!e || !t)) return (t.add(e), () => t.remove(e));
  }, [e, t]);
}
Z(gi, "useFocusScopeBranch");
function Or(e, { select: t = !1 } = {}) {
  const n = document.activeElement;
  for (const r of e)
    if ((Se(r, { select: t }), document.activeElement !== n)) return;
}
Z(Or, "focusFirst");
function Ar(e) {
  const t = fn(e),
    n = qt(t, e),
    r = qt(t.reverse(), e);
  return [n, r];
}
Z(Ar, "getTabbableEdges");
function fn(e) {
  const t = [],
    r = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: Z((o) => {
        const i = o.tagName === "INPUT" && o.type === "hidden";
        return o.disabled || o.hidden || i
          ? NodeFilter.FILTER_SKIP
          : o.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      }, "acceptNode"),
    });
  for (; r.nextNode();) t.push(r.currentNode);
  return t;
}
Z(fn, "getTabbableCandidates");
function qt(e, t) {
  const n =
    typeof t.checkVisibility == "function" &&
    t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of e)
    if (
      !(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : Ir(r, { upTo: t }))
    )
      return r;
}
Z(qt, "findVisible");
function Ir(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e;) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
Z(Ir, "isHidden");
function Tr(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
Z(Tr, "isSelectableInput");
function Se(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const r = (e.ownerDocument ?? document).activeElement;
    (e.focus({ preventScroll: !0 }), e !== r && Tr(e) && t && e.select());
  }
}
Z(Se, "focus");
var Tn = _r();
function _r() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      (t !== n && (n == null || n.pause()), (e = Zt(e, t)), e.unshift(t));
    },
    remove(t) {
      var n;
      ((e = Zt(e, t)), (n = e[0]) == null || n.resume());
    },
  };
}
Z(_r, "createFocusScopesStack");
function Zt(e, t) {
  const n = [...e],
    r = n.indexOf(t);
  return (r !== -1 && n.splice(r, 1), n);
}
Z(Zt, "arrayRemove");
function Nr(e) {
  return e.filter((t) => t.tagName !== "A");
}
Z(Nr, "removeLinks");
var yi = Object.defineProperty,
  wi = (e, t) => yi(e, "name", { value: t, configurable: !0 }),
  Si = Ge[" useId ".trim().toString()] || (() => {}),
  xi = 0;
function dn(e) {
  const [t, n] = a.useState(Si());
  return (
    Q(() => {
      e || n((r) => r ?? String(xi++));
    }, [e]),
    e || (t ? `radix-${t}` : "")
  );
}
wi(dn, "useId");
const bi = ["top", "right", "bottom", "left"],
  Ae = Math.min,
  xe = Math.max,
  xt = Math.round,
  lt = Math.floor,
  be = (e) => ({ x: e, y: e }),
  Ci = { left: "right", right: "left", bottom: "top", top: "bottom" };
function Dr(e, t, n) {
  return xe(e, Ae(t, n));
}
function Ce(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Ie(e) {
  return e.split("-")[0];
}
function Ze(e) {
  return e.split("-")[1];
}
function pn(e) {
  return e === "x" ? "y" : "x";
}
function mn(e) {
  return e === "y" ? "height" : "width";
}
function me(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function hn(e) {
  return pn(me(e));
}
function Ei(e, t, n) {
  n === void 0 && (n = !1);
  const r = Ze(e),
    o = hn(e),
    i = mn(o);
  let s =
    o === "x"
      ? r === (n ? "end" : "start")
        ? "right"
        : "left"
      : r === "start"
        ? "bottom"
        : "top";
  return (t.reference[i] > t.floating[i] && (s = bt(s)), [s, bt(s)]);
}
function Pi(e) {
  const t = bt(e);
  return [Qt(e), t, Qt(t)];
}
function Qt(e) {
  return e.includes("start")
    ? e.replace("start", "end")
    : e.replace("end", "start");
}
const _n = ["left", "right"],
  Nn = ["right", "left"],
  Ri = ["top", "bottom"],
  Oi = ["bottom", "top"];
function Ai(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? Nn : _n) : t ? _n : Nn;
    case "left":
    case "right":
      return t ? Ri : Oi;
    default:
      return [];
  }
}
function Ii(e, t, n, r) {
  const o = Ze(e);
  let i = Ai(Ie(e), n === "start", r);
  return (
    o && ((i = i.map((s) => s + "-" + o)), t && (i = i.concat(i.map(Qt)))),
    i
  );
}
function bt(e) {
  const t = Ie(e);
  return Ci[t] + e.slice(t.length);
}
function Ti(e) {
  var t, n, r, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (o = e.left) != null ? o : 0,
  };
}
function Mr(e) {
  return typeof e != "number"
    ? Ti(e)
    : { top: e, right: e, bottom: e, left: e };
}
function Ct(e) {
  const { x: t, y: n, width: r, height: o } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n,
  };
}
function Dn(e, t, n) {
  let { reference: r, floating: o } = e;
  const i = me(t),
    s = hn(t),
    c = mn(s),
    l = Ie(t),
    u = i === "y",
    p = r.x + r.width / 2 - o.width / 2,
    f = r.y + r.height / 2 - o.height / 2,
    d = r[c] / 2 - o[c] / 2;
  let v;
  switch (l) {
    case "top":
      v = { x: p, y: r.y - o.height };
      break;
    case "bottom":
      v = { x: p, y: r.y + r.height };
      break;
    case "right":
      v = { x: r.x + r.width, y: f };
      break;
    case "left":
      v = { x: r.x - o.width, y: f };
      break;
    default:
      v = { x: r.x, y: r.y };
  }
  const y = Ze(t);
  return (y && (v[s] += d * (y === "end" ? 1 : -1) * (n && u ? -1 : 1)), v);
}
async function _i(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: o, platform: i, rects: s, elements: c, strategy: l } = e,
    {
      boundary: u = "clippingAncestors",
      rootBoundary: p = "viewport",
      elementContext: f = "floating",
      altBoundary: d = !1,
      padding: v = 0,
    } = Ce(t, e),
    y = Mr(v),
    m = c[d ? (f === "floating" ? "reference" : "floating") : f],
    g = Ct(
      await i.getClippingRect({
        element:
          (n = await (i.isElement == null ? void 0 : i.isElement(m))) == null ||
          n
            ? m
            : m.contextElement ||
              (await (i.getDocumentElement == null
                ? void 0
                : i.getDocumentElement(c.floating))),
        boundary: u,
        rootBoundary: p,
        strategy: l,
      }),
    ),
    x =
      f === "floating"
        ? { x: r, y: o, width: s.floating.width, height: s.floating.height }
        : s.reference,
    S = await (i.getOffsetParent == null
      ? void 0
      : i.getOffsetParent(c.floating)),
    w = ((await (i.isElement == null ? void 0 : i.isElement(S))) &&
      (await (i.getScale == null ? void 0 : i.getScale(S)))) || { x: 1, y: 1 },
    C = Ct(
      i.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: c,
            rect: x,
            offsetParent: S,
            strategy: l,
          })
        : x,
    );
  return {
    top: (g.top - C.top + y.top) / w.y,
    bottom: (C.bottom - g.bottom + y.bottom) / w.y,
    left: (g.left - C.left + y.left) / w.x,
    right: (C.right - g.right + y.right) / w.x,
  };
}
const Ni = 50,
  Di = async (e, t, n) => {
    const {
        placement: r = "bottom",
        strategy: o = "absolute",
        middleware: i = [],
        platform: s,
      } = n,
      c = s.detectOverflow ? s : { ...s, detectOverflow: _i },
      l = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let u = await s.getElementRects({ reference: e, floating: t, strategy: o }),
      { x: p, y: f } = Dn(u, r, l),
      d = r,
      v = 0;
    const y = {};
    for (let h = 0; h < i.length; h++) {
      const m = i[h];
      if (!m) continue;
      const { name: g, fn: x } = m,
        {
          x: S,
          y: w,
          data: C,
          reset: b,
        } = await x({
          x: p,
          y: f,
          initialPlacement: r,
          placement: d,
          strategy: o,
          middlewareData: y,
          rects: u,
          platform: c,
          elements: { reference: e, floating: t },
        });
      ((p = S ?? p),
        (f = w ?? f),
        (y[g] = { ...y[g], ...C }),
        b &&
          v < Ni &&
          (v++,
          typeof b == "object" &&
            (b.placement && (d = b.placement),
            b.rects &&
              (u =
                b.rects === !0
                  ? await s.getElementRects({
                      reference: e,
                      floating: t,
                      strategy: o,
                    })
                  : b.rects),
            ({ x: p, y: f } = Dn(u, d, l))),
          (h = -1)));
    }
    return { x: p, y: f, placement: d, strategy: o, middlewareData: y };
  },
  Mi = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: r,
          placement: o,
          rects: i,
          platform: s,
          elements: c,
          middlewareData: l,
        } = t,
        { element: u, padding: p = 0 } = Ce(e, t) || {};
      if (u == null) return {};
      const f = Mr(p),
        d = { x: n, y: r },
        v = hn(o),
        y = mn(v),
        h = await s.getDimensions(u),
        m = v === "y",
        g = m ? "top" : "left",
        x = m ? "bottom" : "right",
        S = m ? "clientHeight" : "clientWidth",
        w = i.reference[y] + i.reference[v] - d[v] - i.floating[y],
        C = d[v] - i.reference[v],
        b = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
      let P = b ? b[S] : 0;
      (!P || !(await (s.isElement == null ? void 0 : s.isElement(b)))) &&
        (P = c.floating[S] || i.floating[y]);
      const R = w / 2 - C / 2,
        I = P / 2 - h[y] / 2 - 1,
        T = Ae(f[g], I),
        _ = Ae(f[x], I),
        O = P - h[y] - _,
        M = P / 2 - h[y] / 2 + R,
        L = Dr(T, M, O),
        W =
          !l.arrow &&
          Ze(o) != null &&
          M !== L &&
          i.reference[y] / 2 - (M < T ? T : _) - h[y] / 2 < 0,
        k = W ? (M < T ? M - T : M - O) : 0;
      return {
        [v]: d[v] + k,
        data: {
          [v]: L,
          centerOffset: M - L - k,
          ...(W && { alignmentOffset: k }),
        },
        reset: W,
      };
    },
  }),
  Li = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var n, r;
          const {
              placement: o,
              middlewareData: i,
              rects: s,
              initialPlacement: c,
              platform: l,
              elements: u,
            } = t,
            {
              mainAxis: p = !0,
              crossAxis: f = !0,
              fallbackPlacements: d,
              fallbackStrategy: v = "bestFit",
              fallbackAxisSideDirection: y = "none",
              flipAlignment: h = !0,
              ...m
            } = Ce(e, t);
          if ((n = i.arrow) != null && n.alignmentOffset) return {};
          const g = Ie(o),
            x = me(c),
            S = Ie(c) === c,
            w = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)),
            C = d || (S || !h ? [bt(c)] : Pi(c)),
            b = y !== "none";
          !d && b && C.push(...Ii(c, h, y, w));
          const P = [c, ...C],
            R = await l.detectOverflow(t, m),
            I = [];
          let T = ((r = i.flip) == null ? void 0 : r.overflows) || [];
          if ((p && I.push(R[g]), f)) {
            const L = Ei(o, s, w);
            I.push(R[L[0]], R[L[1]]);
          }
          if (
            ((T = [...T, { placement: o, overflows: I }]),
            !I.every((L) => L <= 0))
          ) {
            var _, O;
            const L = (((_ = i.flip) == null ? void 0 : _.index) || 0) + 1,
              W = P[L];
            if (
              W &&
              (!(f === "alignment" ? x !== me(W) : !1) ||
                T.every((A) =>
                  me(A.placement) === x ? A.overflows[0] > 0 : !0,
                ))
            )
              return {
                data: { index: L, overflows: T },
                reset: { placement: W },
              };
            let k =
              (O = T.filter((H) => H.overflows[0] <= 0).sort(
                (H, A) => H.overflows[1] - A.overflows[1],
              )[0]) == null
                ? void 0
                : O.placement;
            if (!k)
              switch (v) {
                case "bestFit": {
                  var M;
                  const H =
                    (M = T.filter((A) => {
                      if (b) {
                        const j = me(A.placement);
                        return j === x || j === "y";
                      }
                      return !0;
                    })
                      .map((A) => [
                        A.placement,
                        A.overflows
                          .filter((j) => j > 0)
                          .reduce((j, N) => j + N, 0),
                      ])
                      .sort((A, j) => A[1] - j[1])[0]) == null
                      ? void 0
                      : M[0];
                  H && (k = H);
                  break;
                }
                case "initialPlacement":
                  k = c;
                  break;
              }
            if (o !== k) return { reset: { placement: k } };
          }
          return {};
        },
      }
    );
  };
function Mn(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function Ln(e) {
  return bi.some((t) => e[t] >= 0);
}
const ki = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "hide",
        options: e,
        async fn(t) {
          const { rects: n, platform: r } = t,
            { strategy: o = "referenceHidden", ...i } = Ce(e, t);
          switch (o) {
            case "referenceHidden": {
              const s = await r.detectOverflow(t, {
                  ...i,
                  elementContext: "reference",
                }),
                c = Mn(s, n.reference);
              return {
                data: { referenceHiddenOffsets: c, referenceHidden: Ln(c) },
              };
            }
            case "escaped": {
              const s = await r.detectOverflow(t, { ...i, altBoundary: !0 }),
                c = Mn(s, n.floating);
              return { data: { escapedOffsets: c, escaped: Ln(c) } };
            }
            default:
              return {};
          }
        },
      }
    );
  },
  Lr = new Set(["left", "top"]);
async function ji(e, t) {
  const { placement: n, platform: r, elements: o } = e,
    i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)),
    s = Ie(n),
    c = Ze(n),
    l = me(n) === "y",
    u = Lr.has(s) ? -1 : 1,
    p = i && l ? -1 : 1,
    f = Ce(t, e);
  let {
    mainAxis: d,
    crossAxis: v,
    alignmentAxis: y,
  } = typeof f == "number"
    ? { mainAxis: f, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: f.mainAxis || 0,
        crossAxis: f.crossAxis || 0,
        alignmentAxis: f.alignmentAxis,
      };
  return (
    c && typeof y == "number" && (v = c === "end" ? y * -1 : y),
    l ? { x: v * p, y: d * u } : { x: d * u, y: v * p }
  );
}
const Fi = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, r;
          const { x: o, y: i, placement: s, middlewareData: c } = t,
            l = await ji(t, e);
          return s === ((n = c.offset) == null ? void 0 : n.placement) &&
            (r = c.arrow) != null &&
            r.alignmentOffset
            ? {}
            : { x: o + l.x, y: i + l.y, data: { ...l, placement: s } };
        },
      }
    );
  },
  Bi = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: r, placement: o, platform: i } = t,
            {
              mainAxis: s = !0,
              crossAxis: c = !1,
              limiter: l = {
                fn: (x) => {
                  let { x: S, y: w } = x;
                  return { x: S, y: w };
                },
              },
              ...u
            } = Ce(e, t),
            p = { x: n, y: r },
            f = await i.detectOverflow(t, u),
            d = me(o),
            v = pn(d);
          let y = p[v],
            h = p[d];
          const m = (x, S) =>
            Dr(
              S + f[x === "y" ? "top" : "left"],
              S,
              S - f[x === "y" ? "bottom" : "right"],
            );
          (s && (y = m(v, y)), c && (h = m(d, h)));
          const g = l.fn({ ...t, [v]: y, [d]: h });
          return {
            ...g,
            data: { x: g.x - n, y: g.y - r, enabled: { [v]: s, [d]: c } },
          };
        },
      }
    );
  },
  $i = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          var n, r;
          const { x: o, y: i, placement: s, rects: c, middlewareData: l } = t,
            { offset: u = 0, mainAxis: p = !0, crossAxis: f = !0 } = Ce(e, t),
            d = { x: o, y: i },
            v = me(s),
            y = pn(v);
          let h = d[y],
            m = d[v];
          const g = Ce(u, t),
            x =
              typeof g == "number"
                ? { mainAxis: g, crossAxis: 0 }
                : {
                    mainAxis: (n = g.mainAxis) != null ? n : 0,
                    crossAxis: (r = g.crossAxis) != null ? r : 0,
                  };
          if (p) {
            const C = y === "y" ? "height" : "width",
              b = c.reference[y] - c.floating[C] + x.mainAxis,
              P = c.reference[y] + c.reference[C] - x.mainAxis;
            h < b ? (h = b) : h > P && (h = P);
          }
          if (f) {
            var S, w;
            const C = y === "y" ? "width" : "height",
              b = Lr.has(Ie(s)),
              P =
                c.reference[v] -
                c.floating[C] +
                ((b && ((S = l.offset) == null ? void 0 : S[v])) || 0) +
                (b ? 0 : x.crossAxis),
              R =
                c.reference[v] +
                c.reference[C] +
                (b ? 0 : ((w = l.offset) == null ? void 0 : w[v]) || 0) -
                (b ? x.crossAxis : 0);
            m < P ? (m = P) : m > R && (m = R);
          }
          return { [y]: h, [v]: m };
        },
      }
    );
  },
  Wi = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          const { placement: n, rects: r, platform: o, elements: i } = t,
            { apply: s = () => {}, ...c } = Ce(e, t),
            l = await o.detectOverflow(t, c),
            u = Ie(n),
            p = Ze(n),
            f = me(n) === "y",
            { width: d, height: v } = r.floating;
          let y, h;
          u === "top" || u === "bottom"
            ? ((y = u),
              (h =
                p ===
                ((await (o.isRTL == null ? void 0 : o.isRTL(i.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((h = u), (y = p === "end" ? "top" : "bottom"));
          const m = v - l.top - l.bottom,
            g = d - l.left - l.right,
            x = Ae(v - l[y], m),
            S = Ae(d - l[h], g),
            w = t.middlewareData.shift,
            C = !w;
          let b = x,
            P = S;
          (w != null && w.enabled.x && (P = g),
            w != null && w.enabled.y && (b = m),
            C &&
              !p &&
              (f
                ? (P = d - 2 * xe(l.left, l.right))
                : (b = v - 2 * xe(l.top, l.bottom))),
            await s({ ...t, availableWidth: P, availableHeight: b }));
          const R = await o.getDimensions(i.floating);
          return d !== R.width || v !== R.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function Pt() {
  return typeof window < "u";
}
function Qe(e) {
  return kr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function se(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function Pe(e) {
  var t;
  return (t = (kr(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function kr(e) {
  return Pt() ? e instanceof Node || e instanceof se(e).Node : !1;
}
function ve(e) {
  return Pt() ? e instanceof Element || e instanceof se(e).Element : !1;
}
function Te(e) {
  return Pt() ? e instanceof HTMLElement || e instanceof se(e).HTMLElement : !1;
}
function kn(e) {
  return !Pt() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof se(e).ShadowRoot;
}
function Rt(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: o } = ge(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    o !== "inline" &&
    o !== "contents"
  );
}
function Vi(e) {
  return /^(table|td|th)$/.test(Qe(e));
}
function Ot(e) {
  try {
    if (e.matches(":popover-open")) return !0;
  } catch {}
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const Ui = /transform|translate|scale|rotate|perspective|filter/,
  Hi = /paint|layout|strict|content/,
  Me = (e) => !!e && e !== "none";
let jt;
function vn(e) {
  const t = ve(e) ? ge(e) : e;
  return (
    Me(t.transform) ||
    Me(t.translate) ||
    Me(t.scale) ||
    Me(t.rotate) ||
    Me(t.perspective) ||
    (!gn() && (Me(t.backdropFilter) || Me(t.filter))) ||
    Ui.test(t.willChange || "") ||
    Hi.test(t.contain || "")
  );
}
function zi(e) {
  let t = ke(e);
  for (; Te(t) && !et(t);) {
    if (vn(t)) return t;
    if (Ot(t)) return null;
    t = ke(t);
  }
  return null;
}
function gn() {
  return (
    jt == null &&
      (jt =
        typeof CSS < "u" &&
        CSS.supports &&
        CSS.supports("-webkit-backdrop-filter", "none")),
    jt
  );
}
function et(e) {
  return /^(html|body|#document)$/.test(Qe(e));
}
function ge(e) {
  return se(e).getComputedStyle(e);
}
function At(e) {
  return ve(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function ke(e) {
  if (Qe(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (kn(e) && e.host) || Pe(e);
  return kn(t) ? t.host : t;
}
function jr(e) {
  const t = ke(e);
  return et(t) ? (e.ownerDocument || e).body : Te(t) && Rt(t) ? t : jr(t);
}
function tt(e, t, n) {
  var r;
  (t === void 0 && (t = []), n === void 0 && (n = !0));
  const o = jr(e),
    i = o === ((r = e.ownerDocument) == null ? void 0 : r.body),
    s = se(o);
  if (i) {
    const c = Jt(s);
    return t.concat(
      s,
      s.visualViewport || [],
      Rt(o) ? o : [],
      c && n ? tt(c) : [],
    );
  } else return t.concat(o, tt(o, [], n));
}
function Jt(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Fr(e) {
  const t = ge(e);
  let n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0;
  const o = Te(e),
    i = o ? e.offsetWidth : n,
    s = o ? e.offsetHeight : r,
    c = xt(n) !== i || xt(r) !== s;
  return (c && ((n = i), (r = s)), { width: n, height: r, $: c });
}
function yn(e) {
  return ve(e) ? e : e.contextElement;
}
function Ke(e) {
  const t = yn(e);
  if (!Te(t)) return be(1);
  const n = t.getBoundingClientRect(),
    { width: r, height: o, $: i } = Fr(t);
  let s = (i ? xt(n.width) : n.width) / r,
    c = (i ? xt(n.height) : n.height) / o;
  return (
    (!s || !Number.isFinite(s)) && (s = 1),
    (!c || !Number.isFinite(c)) && (c = 1),
    { x: s, y: c }
  );
}
const Ki = be(0);
function Br(e) {
  const t = se(e);
  return !gn() || !t.visualViewport
    ? Ki
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function Yi(e, t, n) {
  return (t === void 0 && (t = !1), !!n && t && n === se(e));
}
function je(e, t, n, r) {
  (t === void 0 && (t = !1), n === void 0 && (n = !1));
  const o = e.getBoundingClientRect(),
    i = yn(e);
  let s = be(1);
  t && (r ? ve(r) && (s = Ke(r)) : (s = Ke(e)));
  const c = Yi(i, n, r) ? Br(i) : be(0);
  let l = (o.left + c.x) / s.x,
    u = (o.top + c.y) / s.y,
    p = o.width / s.x,
    f = o.height / s.y;
  if (i && r) {
    const d = se(i),
      v = ve(r) ? se(r) : r;
    let y = d,
      h = Jt(y);
    for (; h && v !== y;) {
      const m = Ke(h),
        g = h.getBoundingClientRect(),
        x = ge(h),
        S = g.left + (h.clientLeft + parseFloat(x.paddingLeft)) * m.x,
        w = g.top + (h.clientTop + parseFloat(x.paddingTop)) * m.y;
      ((l *= m.x),
        (u *= m.y),
        (p *= m.x),
        (f *= m.y),
        (l += S),
        (u += w),
        (y = se(h)),
        (h = Jt(y)));
    }
  }
  return Ct({ width: p, height: f, x: l, y: u });
}
function It(e, t) {
  const n = At(e).scrollLeft;
  return t ? t.left + n : je(Pe(e)).left + n;
}
function $r(e, t) {
  const n = e.getBoundingClientRect(),
    r = n.left + t.scrollLeft - It(e, n),
    o = n.top + t.scrollTop;
  return { x: r, y: o };
}
function Xi(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: o } = e;
  const i = o === "fixed",
    s = Pe(r),
    c = t ? Ot(t.floating) : !1;
  if (r === s || (c && i)) return n;
  let l = { scrollLeft: 0, scrollTop: 0 },
    u = be(1);
  const p = be(0),
    f = Te(r);
  if ((f || !i) && ((Qe(r) !== "body" || Rt(s)) && (l = At(r)), f)) {
    const v = je(r);
    ((u = Ke(r)), (p.x = v.x + r.clientLeft), (p.y = v.y + r.clientTop));
  }
  const d = s && !f && !i ? $r(s, l) : be(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - l.scrollLeft * u.x + p.x + d.x,
    y: n.y * u.y - l.scrollTop * u.y + p.y + d.y,
  };
}
function Gi(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function qi(e) {
  const t = At(e),
    n = e.ownerDocument.body,
    r = xe(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth),
    o = xe(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + It(e);
  const s = -t.scrollTop;
  return (
    ge(n).direction === "rtl" && (i += xe(e.clientWidth, n.clientWidth) - r),
    { width: r, height: o, x: i, y: s }
  );
}
const Zi = 25;
function Qi(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport",
    o = se(e),
    i = Pe(e),
    s = o.visualViewport;
  let c = i.clientWidth,
    l = i.clientHeight,
    u = 0,
    p = 0;
  if (s) {
    const d = !gn() || t === "fixed";
    r
      ? d || ((u = -s.offsetLeft), (p = -s.offsetTop))
      : ((c = s.width),
        (l = s.height),
        d && ((u = s.offsetLeft), (p = s.offsetTop)));
  }
  if (It(i) <= 0) {
    const d = i.ownerDocument,
      v = d.body,
      y = getComputedStyle(v),
      h =
        (d.compatMode === "CSS1Compat" &&
          parseFloat(y.marginLeft) + parseFloat(y.marginRight)) ||
        0,
      m = Math.abs(i.clientWidth - v.clientWidth - h),
      g =
        getComputedStyle(i).scrollbarGutter === "stable both-edges" ? m / 2 : m;
    g <= Zi && (c -= g);
  }
  return { width: c, height: l, x: u, y: p };
}
function Ji(e, t) {
  const n = je(e, !0, t === "fixed"),
    r = n.top + e.clientTop,
    o = n.left + e.clientLeft,
    i = Ke(e),
    s = e.clientWidth * i.x,
    c = e.clientHeight * i.y,
    l = o * i.x,
    u = r * i.y;
  return { width: s, height: c, x: l, y: u };
}
function jn(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport") r = Qi(e, n, t);
  else if (t === "document") r = qi(Pe(e));
  else if (ve(t)) r = Ji(t, n);
  else {
    const o = Br(e);
    r = { x: t.x - o.x, y: t.y - o.y, width: t.width, height: t.height };
  }
  return Ct(r);
}
function es(e, t) {
  const n = t.get(e);
  if (n) return n;
  let r = tt(e, [], !1).filter((c) => ve(c) && Qe(c) !== "body"),
    o = null;
  const i = ge(e).position === "fixed";
  let s = i ? ke(e) : e;
  for (; ve(s) && !et(s);) {
    const c = ge(s),
      l = vn(s),
      u = o ? o.position : i ? "fixed" : "";
    (!l && (u === "fixed" || (u === "absolute" && c.position === "static"))
      ? (r = r.filter((f) => f !== s))
      : (o = c),
      (s = ke(s)));
  }
  return (t.set(e, r), r);
}
function ts(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: o } = e;
  const s = [
      ...(n === "clippingAncestors"
        ? Ot(t)
          ? []
          : es(t, this._c)
        : [].concat(n)),
      r,
    ],
    c = jn(t, s[0], o);
  let l = c.top,
    u = c.right,
    p = c.bottom,
    f = c.left;
  for (let d = 1; d < s.length; d++) {
    const v = jn(t, s[d], o);
    ((l = xe(v.top, l)),
      (u = Ae(v.right, u)),
      (p = Ae(v.bottom, p)),
      (f = xe(v.left, f)));
  }
  return { width: u - f, height: p - l, x: f, y: l };
}
function ns(e) {
  const { width: t, height: n } = Fr(e);
  return { width: t, height: n };
}
function rs(e, t, n) {
  const r = Te(t),
    o = Pe(t),
    i = n === "fixed",
    s = je(e, !0, i, t);
  let c = { scrollLeft: 0, scrollTop: 0 };
  const l = be(0);
  if ((r || !i) && ((Qe(t) !== "body" || Rt(o)) && (c = At(t)), r)) {
    const d = je(t, !0, i, t);
    ((l.x = d.x + t.clientLeft), (l.y = d.y + t.clientTop));
  }
  !r && o && (l.x = It(o));
  const u = o && !r && !i ? $r(o, c) : be(0),
    p = s.left + c.scrollLeft - l.x - u.x,
    f = s.top + c.scrollTop - l.y - u.y;
  return { x: p, y: f, width: s.width, height: s.height };
}
function Ft(e) {
  return ge(e).position === "static";
}
function Fn(e, t) {
  if (!Te(e) || ge(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return (Pe(e) === n && (n = n.ownerDocument.body), n);
}
function Wr(e, t) {
  const n = se(e);
  if (Ot(e)) return n;
  if (!Te(e)) {
    let o = ke(e);
    for (; o && !et(o);) {
      if (ve(o) && !Ft(o)) return o;
      o = ke(o);
    }
    return n;
  }
  let r = Fn(e, t);
  for (; r && Vi(r) && Ft(r);) r = Fn(r, t);
  return r && et(r) && Ft(r) && !vn(r) ? n : r || zi(e) || n;
}
const os = async function (e) {
  const t = this.getOffsetParent || Wr,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: rs(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function is(e) {
  return ge(e).direction === "rtl";
}
const ss = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Xi,
  getDocumentElement: Pe,
  getClippingRect: ts,
  getOffsetParent: Wr,
  getElementRects: os,
  getClientRects: Gi,
  getDimensions: ns,
  getScale: Ke,
  isElement: ve,
  isRTL: is,
};
function Vr(e, t) {
  return (
    e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  );
}
function cs(e, t, n) {
  let r = null,
    o;
  const i = Pe(e);
  function s() {
    var p;
    (clearTimeout(o), (p = r) == null || p.disconnect(), (r = null));
  }
  function c(p, f) {
    (p === void 0 && (p = !1), f === void 0 && (f = 1), s());
    const d = e.getBoundingClientRect(),
      { left: v, top: y, width: h, height: m } = d;
    if ((p || t(), !h || !m)) return;
    const g = lt(y),
      x = lt(i.clientWidth - (v + h)),
      S = lt(i.clientHeight - (y + m)),
      w = lt(v),
      b = {
        rootMargin: -g + "px " + -x + "px " + -S + "px " + -w + "px",
        threshold: xe(0, Ae(1, f)) || 1,
      };
    let P = !0;
    function R(I) {
      const T = I[0].intersectionRatio;
      if (!Vr(d, e.getBoundingClientRect())) return c();
      if (T !== f) {
        if (!P) return c();
        T
          ? c(!1, T)
          : (o = setTimeout(() => {
              c(!1, 1e-7);
            }, 1e3));
      }
      P = !1;
    }
    try {
      r = new IntersectionObserver(R, { ...b, root: i.ownerDocument });
    } catch {
      r = new IntersectionObserver(R, b);
    }
    r.observe(e);
  }
  const l = se(e),
    u = () => c(n);
  return (
    l.addEventListener("resize", u),
    c(!0),
    () => {
      (l.removeEventListener("resize", u), s());
    }
  );
}
function as(e, t, n, r) {
  r === void 0 && (r = {});
  const {
      ancestorScroll: o = !0,
      ancestorResize: i = !0,
      elementResize: s = typeof ResizeObserver == "function",
      layoutShift: c = typeof IntersectionObserver == "function",
      animationFrame: l = !1,
    } = r,
    u = yn(e),
    p = o || i ? [...(u ? tt(u) : []), ...(t ? tt(t) : [])] : [];
  p.forEach((g) => {
    (o && g.addEventListener("scroll", n),
      i && g.addEventListener("resize", n));
  });
  const f = u && c ? cs(u, n, i) : null;
  let d = -1,
    v = null;
  s &&
    ((v = new ResizeObserver((g) => {
      let [x] = g;
      (x &&
        x.target === u &&
        v &&
        t &&
        (v.unobserve(t),
        cancelAnimationFrame(d),
        (d = requestAnimationFrame(() => {
          var S;
          (S = v) == null || S.observe(t);
        }))),
        n());
    })),
    u && !l && v.observe(u),
    t && v.observe(t));
  let y,
    h = l ? je(e) : null;
  l && m();
  function m() {
    const g = je(e);
    (h && !Vr(h, g) && n(), (h = g), (y = requestAnimationFrame(m)));
  }
  return (
    n(),
    () => {
      var g;
      (p.forEach((x) => {
        (o && x.removeEventListener("scroll", n),
          i && x.removeEventListener("resize", n));
      }),
        f == null || f(),
        (g = v) == null || g.disconnect(),
        (v = null),
        l && cancelAnimationFrame(y));
    }
  );
}
const ls = Fi,
  us = Bi,
  fs = Li,
  ds = Wi,
  ps = ki,
  Bn = Mi,
  ms = $i,
  hs = (e, t, n) => {
    const r = new Map(),
      o = n ?? {},
      i = { ...ss, ...o.platform, _c: r };
    return Di(e, t, { ...o, platform: i });
  };
var vs = typeof document < "u",
  gs = function () {},
  gt = vs ? a.useLayoutEffect : gs;
function Et(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0;) if (!Et(e[r], t[r])) return !1;
      return !0;
    }
    if (((o = Object.keys(e)), (n = o.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, o[r])) return !1;
    for (r = n; r-- !== 0;) {
      const i = o[r];
      if (!(i === "_owner" && e.$$typeof) && !Et(e[i], t[i])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Ur(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function $n(e, t) {
  const n = Ur(e);
  return Math.round(t * n) / n;
}
function Bt(e) {
  const t = a.useRef(e);
  return (
    gt(() => {
      t.current = e;
    }),
    t
  );
}
function ys(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: r = [],
      platform: o,
      elements: { reference: i, floating: s } = {},
      transform: c = !0,
      whileElementsMounted: l,
      open: u,
    } = e,
    [p, f] = a.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [d, v] = a.useState(r);
  Et(d, r) || v(r);
  const [y, h] = a.useState(null),
    [m, g] = a.useState(null),
    x = a.useCallback((A) => {
      A !== b.current && ((b.current = A), h(A));
    }, []),
    S = a.useCallback((A) => {
      A !== P.current && ((P.current = A), g(A));
    }, []),
    w = i || y,
    C = s || m,
    b = a.useRef(null),
    P = a.useRef(null),
    R = a.useRef(p),
    I = l != null,
    T = Bt(l),
    _ = Bt(o),
    O = Bt(u),
    M = a.useCallback(() => {
      if (!b.current || !P.current) return;
      const A = { placement: t, strategy: n, middleware: d };
      (_.current && (A.platform = _.current),
        hs(b.current, P.current, A).then((j) => {
          const N = { ...j, isPositioned: O.current !== !1 };
          L.current &&
            !Et(R.current, N) &&
            ((R.current = N),
            nt.flushSync(() => {
              f(N);
            }));
        }));
    }, [d, t, n, _, O]);
  gt(() => {
    u === !1 &&
      R.current.isPositioned &&
      ((R.current.isPositioned = !1), f((A) => ({ ...A, isPositioned: !1 })));
  }, [u]);
  const L = a.useRef(!1);
  (gt(
    () => (
      (L.current = !0),
      () => {
        L.current = !1;
      }
    ),
    [],
  ),
    gt(() => {
      if ((w && (b.current = w), C && (P.current = C), w && C)) {
        if (T.current) return T.current(w, C, M);
        M();
      }
    }, [w, C, M, T, I]));
  const W = a.useMemo(
      () => ({ reference: b, floating: P, setReference: x, setFloating: S }),
      [x, S],
    ),
    k = a.useMemo(() => ({ reference: w, floating: C }), [w, C]),
    H = a.useMemo(() => {
      const A = { position: n, left: 0, top: 0 };
      if (!k.floating) return A;
      const j = $n(k.floating, p.x),
        N = $n(k.floating, p.y);
      return c
        ? {
            ...A,
            transform: "translate(" + j + "px, " + N + "px)",
            ...(Ur(k.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: j, top: N };
    }, [n, c, k.floating, p.x, p.y]);
  return a.useMemo(
    () => ({ ...p, update: M, refs: W, elements: k, floatingStyles: H }),
    [p, M, W, k, H],
  );
}
const ws = (e) => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const { element: r, padding: o } = typeof e == "function" ? e(n) : e;
        return r && t(r)
          ? r.current != null
            ? Bn({ element: r.current, padding: o }).fn(n)
            : {}
          : r
            ? Bn({ element: r, padding: o }).fn(n)
            : {};
      },
    };
  },
  Ss = (e, t) => {
    const n = ls(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  xs = (e, t) => {
    const n = us(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  bs = (e, t) => ({ fn: ms(e).fn, options: [e, t] }),
  Cs = (e, t) => {
    const n = fs(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  Es = (e, t) => {
    const n = ds(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  Ps = (e, t) => {
    const n = ps(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  },
  Rs = (e, t) => {
    const n = ws(e);
    return { name: n.name, fn: n.fn, options: [e, t] };
  };
var Os = Object.defineProperty,
  As = (e, t) => Os(e, "name", { value: t, configurable: !0 });
function Hr(e) {
  const [t, n] = a.useState(void 0);
  return (
    Q(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        let r = 0;
        const o = new ResizeObserver((i) => {
          if (!Array.isArray(i) || !i.length) return;
          const s = i[0];
          (window.cancelAnimationFrame(r),
            (r = window.requestAnimationFrame(() => {
              let c, l;
              if ("borderBoxSize" in s) {
                const u = s.borderBoxSize,
                  p = Array.isArray(u) ? u[0] : u;
                ((c = p.inlineSize), (l = p.blockSize));
              } else ((c = e.offsetWidth), (l = e.offsetHeight));
              n({ width: c, height: l });
            })));
        });
        return (
          o.observe(e, { box: "border-box" }),
          () => {
            (window.cancelAnimationFrame(r), o.unobserve(e));
          }
        );
      } else n(void 0);
    }, [e]),
    t
  );
}
As(Hr, "useSize");
var Is = Object.defineProperty,
  Re = (e, t) => Is(e, "name", { value: t, configurable: !0 }),
  Wn = { Partial: "partial" },
  Vn = { Optimized: "optimized", Always: "always" },
  zr = "Popper",
  [Kr, Yr] = rt(zr),
  [Ts, Xr] = Kr(zr),
  _s = Re((e) => {
    const { __scopePopper: t, children: n } = e,
      [r, o] = a.useState(null),
      [i, s] = a.useState(void 0);
    return E.jsx(Ts, {
      scope: t,
      anchor: r,
      onAnchorChange: o,
      placementState: i,
      setPlacementState: s,
      children: n,
    });
  }, "Popper"),
  Ns = "PopperAnchor",
  Ds = a.forwardRef(
    Re(function (t, n) {
      const { __scopePopper: r, virtualRef: o, ...i } = t,
        s = Xr(Ns, r),
        c = a.useRef(null),
        l = s.onAnchorChange,
        u = a.useCallback(
          (h) => {
            ((c.current = h), h && l(h));
          },
          [l],
        ),
        p = G(n, u),
        f = a.useRef(null);
      a.useEffect(() => {
        if (!o) return;
        const h = f.current;
        ((f.current = o.current), h !== f.current && l(f.current));
      });
      const d = s.placementState && Tt(s.placementState),
        v = d == null ? void 0 : d[0],
        y = d == null ? void 0 : d[1];
      return o
        ? null
        : E.jsx(re.div, {
            "data-radix-popper-side": v,
            "data-radix-popper-align": y,
            ...i,
            ref: p,
          });
    }, "PopperAnchor"),
  ),
  Gr = "PopperContent",
  [Ms, xa] = Kr(Gr),
  Ls = a.forwardRef(
    Re(function (t, n) {
      var we, D, K, z, B, $, U;
      const {
          __scopePopper: r,
          side: o = "bottom",
          sideOffset: i = 0,
          align: s = "center",
          alignOffset: c = 0,
          arrowPadding: l = 0,
          avoidCollisions: u = !0,
          collisionBoundary: p = [],
          collisionPadding: f = 0,
          sticky: d = Wn.Partial,
          hideWhenDetached: v = !1,
          updatePositionStrategy: y = Vn.Optimized,
          onPlaced: h,
          ...m
        } = t,
        g = Xr(Gr, r),
        [x, S] = a.useState(null),
        w = G(n, S),
        [C, b] = a.useState(null),
        P = Hr(C),
        R = (P == null ? void 0 : P.width) ?? 0,
        I = (P == null ? void 0 : P.height) ?? 0,
        T = o + (s !== "center" ? "-" + s : ""),
        _ =
          typeof f == "number"
            ? f
            : { top: 0, right: 0, bottom: 0, left: 0, ...f },
        O = Array.isArray(p) ? p : [p],
        M = O.length > 0,
        L = { padding: _, boundary: O.filter(qr), altBoundary: M },
        {
          refs: W,
          floatingStyles: k,
          placement: H,
          isPositioned: A,
          middlewareData: j,
        } = ys({
          strategy: "fixed",
          placement: T,
          whileElementsMounted: Re(
            (...De) => as(...De, { animationFrame: y === Vn.Always }),
            "whileElementsMounted",
          ),
          elements: { reference: g.anchor },
          middleware: [
            Ss({ mainAxis: i + I, alignmentAxis: c }),
            u &&
              xs({
                mainAxis: !0,
                crossAxis: !1,
                ...(d === Wn.Partial ? { limiter: bs() } : {}),
                ...L,
              }),
            u && Cs({ ...L }),
            Es({
              ...L,
              apply: Re(
                ({
                  elements: De,
                  rects: We,
                  availableWidth: Je,
                  availableHeight: Io,
                }) => {
                  const { width: To, height: _o } = We.reference,
                    st = De.floating.style;
                  (st.setProperty("--radix-popper-available-width", `${Je}px`),
                    st.setProperty(
                      "--radix-popper-available-height",
                      `${Io}px`,
                    ),
                    st.setProperty("--radix-popper-anchor-width", `${To}px`),
                    st.setProperty("--radix-popper-anchor-height", `${_o}px`));
                },
                "apply",
              ),
            }),
            C && Rs({ element: C, padding: l }),
            ks({ arrowWidth: R, arrowHeight: I }),
            v &&
              Ps(
                M
                  ? { strategy: "referenceHidden", ...L }
                  : {
                      strategy: "referenceHidden",
                      padding: L.padding,
                      altBoundary: L.altBoundary,
                    },
              ),
          ],
        }),
        N = g.setPlacementState;
      Q(
        () => (
          N(H),
          () => {
            N(void 0);
          }
        ),
        [H, N],
      );
      const [V, q] = Tt(H),
        oe = he(h);
      Q(() => {
        A && (oe == null || oe());
      }, [A, oe]);
      const Ne = (we = j.arrow) == null ? void 0 : we.x,
        ue = (D = j.arrow) == null ? void 0 : D.y,
        ee = ((K = j.arrow) == null ? void 0 : K.centerOffset) !== 0,
        [ie, ye] = a.useState();
      return (
        Q(() => {
          x && ye(window.getComputedStyle(x).zIndex);
        }, [x]),
        E.jsx("div", {
          ref: W.setFloating,
          "data-radix-popper-content-wrapper": "",
          style: {
            ...k,
            transform: A ? k.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: ie,
            "--radix-popper-transform-origin": [
              (z = j.transformOrigin) == null ? void 0 : z.x,
              (B = j.transformOrigin) == null ? void 0 : B.y,
            ].join(" "),
            ...((($ = j.hide) == null ? void 0 : $.referenceHidden) && {
              visibility: "hidden",
              pointerEvents: "none",
            }),
          },
          dir: t.dir,
          children: E.jsx(Ms, {
            scope: r,
            placedSide: V,
            placedAlign: q,
            onArrowChange: b,
            arrowX: Ne,
            arrowY: ue,
            shouldHideArrow: ee,
            children: E.jsx(re.div, {
              "data-side": V,
              "data-align": q,
              ...m,
              ref: w,
              style: {
                ...m.style,
                animation: A
                  ? (U = m.style) == null
                    ? void 0
                    : U.animation
                  : "none",
              },
            }),
          }),
        })
      );
    }, "PopperContent"),
  );
function qr(e) {
  return e !== null;
}
Re(qr, "isNotNull");
var ks = Re(
  (e) => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
      var m, g, x;
      const { placement: n, rects: r, middlewareData: o } = t,
        s = ((m = o.arrow) == null ? void 0 : m.centerOffset) !== 0,
        c = s ? 0 : e.arrowWidth,
        l = s ? 0 : e.arrowHeight,
        [u, p] = Tt(n),
        f = { start: "0%", center: "50%", end: "100%" }[p],
        d = (((g = o.arrow) == null ? void 0 : g.x) ?? 0) + c / 2,
        v = (((x = o.arrow) == null ? void 0 : x.y) ?? 0) + l / 2;
      let y = "",
        h = "";
      return (
        u === "bottom"
          ? ((y = s ? f : `${d}px`), (h = `${-l}px`))
          : u === "top"
            ? ((y = s ? f : `${d}px`), (h = `${r.floating.height + l}px`))
            : u === "right"
              ? ((y = `${-l}px`), (h = s ? f : `${v}px`))
              : u === "left" &&
                ((y = `${r.floating.width + l}px`), (h = s ? f : `${v}px`)),
        { data: { x: y, y: h } }
      );
    },
  }),
  "transformOrigin",
);
function Tt(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
Re(Tt, "getSideAndAlignFromPlacement");
var js = Object.defineProperty,
  Fs = (e, t) => js(e, "name", { value: t, configurable: !0 }),
  Bs = a.forwardRef(
    Fs(function (t, n) {
      var l;
      const { container: r, ...o } = t,
        [i, s] = a.useState(!1);
      Q(() => s(!0), []);
      const c =
        r ||
        (i &&
          ((l = globalThis == null ? void 0 : globalThis.document) == null
            ? void 0
            : l.body));
      return c ? nt.createPortal(E.jsx(re.div, { ...o, ref: n }), c) : null;
    }, "Portal"),
  ),
  $s = Object.defineProperty,
  Ee = (e, t) => $s(e, "name", { value: t, configurable: !0 });
function Zr(e, t) {
  return a.useReducer((n, r) => t[n][r] ?? n, e);
}
Ee(Zr, "useStateMachine");
var Ws = Ee((e) => {
  const { present: t, children: n } = e,
    r = Qr(t),
    o =
      typeof n == "function" ? n({ present: r.isPresent }) : a.Children.only(n),
    i = Jr(r.ref, eo(o));
  return typeof n == "function" || r.isPresent
    ? a.cloneElement(o, { ref: i })
    : null;
}, "Presence");
function Qr(e) {
  const [t, n] = a.useState(),
    r = a.useRef(null),
    o = a.useRef(e),
    i = a.useRef("none"),
    s = a.useRef(void 0),
    c = e ? "mounted" : "unmounted",
    [l, u] = Zr(c, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    a.useEffect(() => {
      l === "mounted"
        ? ((i.current = s.current ?? ze(r.current)), (s.current = void 0))
        : (i.current = "none");
    }, [l]),
    Q(() => {
      const p = r.current,
        f = o.current;
      if (f !== e) {
        const v = i.current,
          y = ze(p);
        (e
          ? ((s.current = y), u("MOUNT"))
          : y === "none" || (p == null ? void 0 : p.display) === "none"
            ? u("UNMOUNT")
            : u(f && v !== y ? "ANIMATION_OUT" : "UNMOUNT"),
          (o.current = e));
      }
    }, [e, u]),
    Q(() => {
      if (t) {
        let p;
        const f = t.ownerDocument.defaultView ?? window,
          d = Ee((y) => {
            const m = ze(r.current).includes(CSS.escape(y.animationName));
            if (y.target === t && m && (u("ANIMATION_END"), !o.current)) {
              const g = t.style.animationFillMode;
              ((t.style.animationFillMode = "forwards"),
                (p = f.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = g);
                })));
            }
          }, "handleAnimationEnd"),
          v = Ee((y) => {
            y.target === t && (i.current = ze(r.current));
          }, "handleAnimationStart");
        return (
          t.addEventListener("animationstart", v),
          t.addEventListener("animationcancel", d),
          t.addEventListener("animationend", d),
          () => {
            (f.clearTimeout(p),
              t.removeEventListener("animationstart", v),
              t.removeEventListener("animationcancel", d),
              t.removeEventListener("animationend", d));
          }
        );
      } else u("ANIMATION_END");
    }, [t, u]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(l),
      ref: a.useCallback((p) => {
        if (p) {
          const f = getComputedStyle(p);
          ((r.current = f), (s.current = ze(f)));
        } else r.current = null;
        n(p);
      }, []),
    }
  );
}
Ee(Qr, "usePresence");
function en(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
Ee(en, "setRef");
function Jr(...e) {
  const t = a.useRef(e);
  return (
    (t.current = e),
    a.useCallback((n) => {
      const r = t.current;
      let o = !1;
      const i = r.map((s) => {
        const c = en(s, n);
        return (!o && typeof c == "function" && (o = !0), c);
      });
      if (o)
        return () => {
          for (let s = 0; s < i.length; s++) {
            const c = i[s];
            typeof c == "function" ? c() : en(r[s], null);
          }
        };
    }, [])
  );
}
Ee(Jr, "useStableComposedRefs");
function ze(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Ee(ze, "getAnimationName");
function eo(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
Ee(eo, "getElementRef");
var Vs = Object.defineProperty,
  Us = (e, t) => Vs(e, "name", { value: t, configurable: !0 }),
  Un = Ge[" useEffectEvent ".trim().toString()],
  Hn = Ge[" useInsertionEffect ".trim().toString()];
function to(e) {
  if (typeof Un == "function") return Un(e);
  const t = a.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return (
    typeof Hn == "function"
      ? Hn(() => {
          t.current = e;
        })
      : Q(() => {
          t.current = e;
        }),
    a.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      [],
    )
  );
}
Us(to, "useEffectEvent");
var Hs = Object.defineProperty,
  ot = (e, t) => Hs(e, "name", { value: t, configurable: !0 }),
  zs = Ge[" useInsertionEffect ".trim().toString()] || Q;
function tn({
  prop: e,
  defaultProp: t,
  onChange: n = ot(() => {}, "onChange"),
  caller: r,
}) {
  const [o, i, s] = no({ defaultProp: t, onChange: n }),
    c = e !== void 0,
    l = c ? e : o,
    u = a.useCallback(
      (p) => {
        var f;
        if (c) {
          const d = ro(p) ? p(e) : p;
          d !== e && ((f = s.current) == null || f.call(s, d));
        } else i(p);
      },
      [c, e, i, s],
    );
  return [l, u];
}
ot(tn, "useControllableState");
function no({ defaultProp: e, onChange: t }) {
  const [n, r] = a.useState(e),
    o = a.useRef(n),
    i = a.useRef(t);
  return (
    zs(() => {
      i.current = t;
    }, [t]),
    a.useEffect(() => {
      var s;
      o.current !== n &&
        ((s = i.current) == null || s.call(i, n), (o.current = n));
    }, [n, o]),
    [n, r, i]
  );
}
ot(no, "useUncontrolledState");
function ro(e) {
  return typeof e == "function";
}
ot(ro, "isFunction");
var zn = Symbol("RADIX:SYNC_STATE");
function Ks(e, t, n, r) {
  const { prop: o, defaultProp: i, onChange: s, caller: c } = t,
    l = o !== void 0,
    u = to(s),
    p = [{ ...n, state: i }];
  r && p.push(r);
  const [f, d] = a.useReducer(
      (m, g) => {
        if (g.type === zn) return { ...m, state: g.state };
        const x = e(m, g);
        return (l && !Object.is(x.state, m.state) && u(x.state), x);
      },
      ...p,
    ),
    v = f.state,
    y = a.useRef(v);
  a.useEffect(() => {
    y.current !== v && ((y.current = v), l || u(v));
  }, [v, y, l]);
  const h = a.useMemo(() => (o !== void 0 ? { ...f, state: o } : f), [f, o]);
  return (
    a.useEffect(() => {
      l && !Object.is(o, f.state) && d({ type: zn, state: o });
    }, [o, f.state, l]),
    [h, d]
  );
}
ot(Ks, "useControllableStateReducer");
var Ys = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal",
  }),
  Xs = function (e) {
    if (typeof document > "u") return null;
    var t = Array.isArray(e) ? e[0] : e;
    return t.ownerDocument.body;
  },
  Ve = new WeakMap(),
  ut = new WeakMap(),
  ft = {},
  $t = 0,
  oo = function (e) {
    return e && (e.host || oo(e.parentNode));
  },
  Gs = function (e, t) {
    return t
      .map(function (n) {
        if (e.contains(n)) return n;
        var r = oo(n);
        return r && e.contains(r)
          ? r
          : (console.error(
              "aria-hidden",
              n,
              "in not contained inside",
              e,
              ". Doing nothing",
            ),
            null);
      })
      .filter(function (n) {
        return !!n;
      });
  },
  qs = function (e, t, n, r) {
    var o = Gs(t, Array.isArray(e) ? e : [e]);
    ft[n] || (ft[n] = new WeakMap());
    var i = ft[n],
      s = [],
      c = new Set(),
      l = new Set(o),
      u = function (f) {
        !f || c.has(f) || (c.add(f), u(f.parentNode));
      };
    o.forEach(u);
    var p = function (f) {
      !f ||
        l.has(f) ||
        Array.prototype.forEach.call(f.children, function (d) {
          if (c.has(d)) p(d);
          else
            try {
              var v = d.getAttribute(r),
                y = v !== null && v !== "false",
                h = (Ve.get(d) || 0) + 1,
                m = (i.get(d) || 0) + 1;
              (Ve.set(d, h),
                i.set(d, m),
                s.push(d),
                h === 1 && y && ut.set(d, !0),
                m === 1 && d.setAttribute(n, "true"),
                y || d.setAttribute(r, "true"));
            } catch (g) {
              console.error("aria-hidden: cannot operate on ", d, g);
            }
        });
    };
    return (
      p(t),
      c.clear(),
      $t++,
      function () {
        (s.forEach(function (f) {
          var d = Ve.get(f) - 1,
            v = i.get(f) - 1;
          (Ve.set(f, d),
            i.set(f, v),
            d || (ut.has(f) || f.removeAttribute(r), ut.delete(f)),
            v || f.removeAttribute(n));
        }),
          $t--,
          $t ||
            ((Ve = new WeakMap()),
            (Ve = new WeakMap()),
            (ut = new WeakMap()),
            (ft = {})));
      }
    );
  },
  Zs = function (e, t, n) {
    n === void 0 && (n = "data-aria-hidden");
    var r = Array.from(Array.isArray(e) ? e : [e]),
      o = Xs(e);
    return o
      ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))),
        qs(r, o, n, "aria-hidden"))
      : function () {
          return null;
        };
  },
  pe = function () {
    return (
      (pe =
        Object.assign ||
        function (t) {
          for (var n, r = 1, o = arguments.length; r < o; r++) {
            n = arguments[r];
            for (var i in n)
              Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i]);
          }
          return t;
        }),
      pe.apply(this, arguments)
    );
  };
function io(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) &&
      t.indexOf(r) < 0 &&
      (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, r[o]) &&
        (n[r[o]] = e[r[o]]);
  return n;
}
function Qs(e, t, n) {
  if (n || arguments.length === 2)
    for (var r = 0, o = t.length, i; r < o; r++)
      (i || !(r in t)) &&
        (i || (i = Array.prototype.slice.call(t, 0, r)), (i[r] = t[r]));
  return e.concat(i || Array.prototype.slice.call(t));
}
var yt = "right-scroll-bar-position",
  wt = "width-before-scroll-bar",
  Js = "with-scroll-bars-hidden",
  ec = "--removed-body-scroll-bar-size";
function Wt(e, t) {
  return (typeof e == "function" ? e(t) : e && (e.current = t), e);
}
function tc(e, t) {
  var n = a.useState(function () {
    return {
      value: e,
      callback: t,
      facade: {
        get current() {
          return n.value;
        },
        set current(r) {
          var o = n.value;
          o !== r && ((n.value = r), n.callback(r, o));
        },
      },
    };
  })[0];
  return ((n.callback = t), n.facade);
}
var nc = typeof window < "u" ? a.useLayoutEffect : a.useEffect,
  Kn = new WeakMap();
function rc(e, t) {
  var n = tc(null, function (r) {
    return e.forEach(function (o) {
      return Wt(o, r);
    });
  });
  return (
    nc(
      function () {
        var r = Kn.get(n);
        if (r) {
          var o = new Set(r),
            i = new Set(e),
            s = n.current;
          (o.forEach(function (c) {
            i.has(c) || Wt(c, null);
          }),
            i.forEach(function (c) {
              o.has(c) || Wt(c, s);
            }));
        }
        Kn.set(n, e);
      },
      [e],
    ),
    n
  );
}
function oc(e) {
  return e;
}
function ic(e, t) {
  t === void 0 && (t = oc);
  var n = [],
    r = !1,
    o = {
      read: function () {
        if (r)
          throw new Error(
            "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
          );
        return n.length ? n[n.length - 1] : e;
      },
      useMedium: function (i) {
        var s = t(i, r);
        return (
          n.push(s),
          function () {
            n = n.filter(function (c) {
              return c !== s;
            });
          }
        );
      },
      assignSyncMedium: function (i) {
        for (r = !0; n.length;) {
          var s = n;
          ((n = []), s.forEach(i));
        }
        n = {
          push: function (c) {
            return i(c);
          },
          filter: function () {
            return n;
          },
        };
      },
      assignMedium: function (i) {
        r = !0;
        var s = [];
        if (n.length) {
          var c = n;
          ((n = []), c.forEach(i), (s = n));
        }
        var l = function () {
            var p = s;
            ((s = []), p.forEach(i));
          },
          u = function () {
            return Promise.resolve().then(l);
          };
        (u(),
          (n = {
            push: function (p) {
              (s.push(p), u());
            },
            filter: function (p) {
              return ((s = s.filter(p)), n);
            },
          }));
      },
    };
  return o;
}
function sc(e) {
  e === void 0 && (e = {});
  var t = ic(null);
  return ((t.options = pe({ async: !0, ssr: !1 }, e)), t);
}
var so = function (e) {
  var t = e.sideCar,
    n = io(e, ["sideCar"]);
  if (!t)
    throw new Error(
      "Sidecar: please provide `sideCar` property to import the right car",
    );
  var r = t.read();
  if (!r) throw new Error("Sidecar medium not found");
  return a.createElement(r, pe({}, n));
};
so.isSideCarExport = !0;
function cc(e, t) {
  return (e.useMedium(t), so);
}
var co = sc(),
  Vt = function () {},
  _t = a.forwardRef(function (e, t) {
    var n = a.useRef(null),
      r = a.useState({
        onScrollCapture: Vt,
        onWheelCapture: Vt,
        onTouchMoveCapture: Vt,
      }),
      o = r[0],
      i = r[1],
      s = e.forwardProps,
      c = e.children,
      l = e.className,
      u = e.removeScrollBar,
      p = e.enabled,
      f = e.shards,
      d = e.sideCar,
      v = e.noRelative,
      y = e.noIsolation,
      h = e.inert,
      m = e.allowPinchZoom,
      g = e.as,
      x = g === void 0 ? "div" : g,
      S = e.gapMode,
      w = io(e, [
        "forwardProps",
        "children",
        "className",
        "removeScrollBar",
        "enabled",
        "shards",
        "sideCar",
        "noRelative",
        "noIsolation",
        "inert",
        "allowPinchZoom",
        "as",
        "gapMode",
      ]),
      C = d,
      b = rc([n, t]),
      P = pe(pe({}, w), o);
    return a.createElement(
      a.Fragment,
      null,
      p &&
        a.createElement(C, {
          sideCar: co,
          removeScrollBar: u,
          shards: f,
          noRelative: v,
          noIsolation: y,
          inert: h,
          setCallbacks: i,
          allowPinchZoom: !!m,
          lockRef: n,
          gapMode: S,
        }),
      s
        ? a.cloneElement(a.Children.only(c), pe(pe({}, P), { ref: b }))
        : a.createElement(x, pe({}, P, { className: l, ref: b }), c),
    );
  });
_t.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 };
_t.classNames = { fullWidth: wt, zeroRight: yt };
var ac = function () {
  if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
function lc() {
  if (!document) return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = ac();
  return (t && e.setAttribute("nonce", t), e);
}
function uc(e, t) {
  e.styleSheet
    ? (e.styleSheet.cssText = t)
    : e.appendChild(document.createTextNode(t));
}
function fc(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var dc = function () {
    var e = 0,
      t = null;
    return {
      add: function (n) {
        (e == 0 && (t = lc()) && (uc(t, n), fc(t)), e++);
      },
      remove: function () {
        (e--,
          !e && t && (t.parentNode && t.parentNode.removeChild(t), (t = null)));
      },
    };
  },
  pc = function () {
    var e = dc();
    return function (t, n) {
      a.useEffect(
        function () {
          return (
            e.add(t),
            function () {
              e.remove();
            }
          );
        },
        [t && n],
      );
    };
  },
  ao = function () {
    var e = pc(),
      t = function (n) {
        var r = n.styles,
          o = n.dynamic;
        return (e(r, o), null);
      };
    return t;
  },
  mc = { left: 0, top: 0, right: 0, gap: 0 },
  Ut = function (e) {
    return parseInt(e || "", 10) || 0;
  },
  hc = function (e) {
    var t = window.getComputedStyle(document.body),
      n = t[e === "padding" ? "paddingLeft" : "marginLeft"],
      r = t[e === "padding" ? "paddingTop" : "marginTop"],
      o = t[e === "padding" ? "paddingRight" : "marginRight"];
    return [Ut(n), Ut(r), Ut(o)];
  },
  vc = function (e) {
    if ((e === void 0 && (e = "margin"), typeof window > "u")) return mc;
    var t = hc(e),
      n = document.documentElement.clientWidth,
      r = window.innerWidth;
    return {
      left: t[0],
      top: t[1],
      right: t[2],
      gap: Math.max(0, r - n + t[2] - t[0]),
    };
  },
  gc = ao(),
  Ye = "data-scroll-locked",
  yc = function (e, t, n, r) {
    var o = e.left,
      i = e.top,
      s = e.right,
      c = e.gap;
    return (
      n === void 0 && (n = "margin"),
      `
  .`
        .concat(
          Js,
          ` {
   overflow: hidden `,
        )
        .concat(
          r,
          `;
   padding-right: `,
        )
        .concat(c, "px ")
        .concat(
          r,
          `;
  }
  body[`,
        )
        .concat(
          Ye,
          `] {
    overflow: hidden `,
        )
        .concat(
          r,
          `;
    overscroll-behavior: contain;
    `,
        )
        .concat(
          [
            t && "position: relative ".concat(r, ";"),
            n === "margin" &&
              `
    padding-left: `
                .concat(
                  o,
                  `px;
    padding-top: `,
                )
                .concat(
                  i,
                  `px;
    padding-right: `,
                )
                .concat(
                  s,
                  `px;
    margin-left:0;
    margin-top:0;
    margin-right: `,
                )
                .concat(c, "px ")
                .concat(
                  r,
                  `;
    `,
                ),
            n === "padding" &&
              "padding-right: ".concat(c, "px ").concat(r, ";"),
          ]
            .filter(Boolean)
            .join(""),
          `
  }
  
  .`,
        )
        .concat(
          yt,
          ` {
    right: `,
        )
        .concat(c, "px ")
        .concat(
          r,
          `;
  }
  
  .`,
        )
        .concat(
          wt,
          ` {
    margin-right: `,
        )
        .concat(c, "px ")
        .concat(
          r,
          `;
  }
  
  .`,
        )
        .concat(yt, " .")
        .concat(
          yt,
          ` {
    right: 0 `,
        )
        .concat(
          r,
          `;
  }
  
  .`,
        )
        .concat(wt, " .")
        .concat(
          wt,
          ` {
    margin-right: 0 `,
        )
        .concat(
          r,
          `;
  }
  
  body[`,
        )
        .concat(
          Ye,
          `] {
    `,
        )
        .concat(ec, ": ")
        .concat(
          c,
          `px;
  }
`,
        )
    );
  },
  Yn = function () {
    var e = parseInt(document.body.getAttribute(Ye) || "0", 10);
    return isFinite(e) ? e : 0;
  },
  wc = function () {
    a.useEffect(function () {
      return (
        document.body.setAttribute(Ye, (Yn() + 1).toString()),
        function () {
          var e = Yn() - 1;
          e <= 0
            ? document.body.removeAttribute(Ye)
            : document.body.setAttribute(Ye, e.toString());
        }
      );
    }, []);
  },
  Sc = function (e) {
    var t = e.noRelative,
      n = e.noImportant,
      r = e.gapMode,
      o = r === void 0 ? "margin" : r;
    wc();
    var i = a.useMemo(
      function () {
        return vc(o);
      },
      [o],
    );
    return a.createElement(gc, { styles: yc(i, !t, o, n ? "" : "!important") });
  },
  nn = !1;
if (typeof window < "u")
  try {
    var dt = Object.defineProperty({}, "passive", {
      get: function () {
        return ((nn = !0), !0);
      },
    });
    (window.addEventListener("test", dt, dt),
      window.removeEventListener("test", dt, dt));
  } catch {
    nn = !1;
  }
var Ue = nn ? { passive: !1 } : !1,
  xc = function (e) {
    return e.tagName === "TEXTAREA";
  },
  lo = function (e, t) {
    if (!(e instanceof Element)) return !1;
    var n = window.getComputedStyle(e);
    return (
      n[t] !== "hidden" &&
      !(n.overflowY === n.overflowX && !xc(e) && n[t] === "visible")
    );
  },
  bc = function (e) {
    return lo(e, "overflowY");
  },
  Cc = function (e) {
    return lo(e, "overflowX");
  },
  Xn = function (e, t) {
    var n = t.ownerDocument,
      r = t;
    do {
      typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
      var o = uo(e, r);
      if (o) {
        var i = fo(e, r),
          s = i[1],
          c = i[2];
        if (s > c) return !0;
      }
      r = r.parentNode;
    } while (r && r !== n.body);
    return !1;
  },
  Ec = function (e) {
    var t = e.scrollTop,
      n = e.scrollHeight,
      r = e.clientHeight;
    return [t, n, r];
  },
  Pc = function (e) {
    var t = e.scrollLeft,
      n = e.scrollWidth,
      r = e.clientWidth;
    return [t, n, r];
  },
  uo = function (e, t) {
    return e === "v" ? bc(t) : Cc(t);
  },
  fo = function (e, t) {
    return e === "v" ? Ec(t) : Pc(t);
  },
  Rc = function (e, t) {
    return e === "h" && t === "rtl" ? -1 : 1;
  },
  Oc = function (e, t, n, r, o) {
    var i = Rc(e, window.getComputedStyle(t).direction),
      s = i * r,
      c = n.target,
      l = t.contains(c),
      u = !1,
      p = s > 0,
      f = 0,
      d = 0;
    do {
      if (!c) break;
      var v = fo(e, c),
        y = v[0],
        h = v[1],
        m = v[2],
        g = h - m - i * y;
      (y || g) && uo(e, c) && ((f += g), (d += y));
      var x = c.parentNode;
      c = x && x.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? x.host : x;
    } while ((!l && c !== document.body) || (l && (t.contains(c) || t === c)));
    return (((p && Math.abs(f) < 1) || (!p && Math.abs(d) < 1)) && (u = !0), u);
  },
  pt = function (e) {
    return "changedTouches" in e
      ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
      : [0, 0];
  },
  Gn = function (e) {
    return [e.deltaX, e.deltaY];
  },
  qn = function (e) {
    return e && "current" in e ? e.current : e;
  },
  Ac = function (e, t) {
    return e[0] === t[0] && e[1] === t[1];
  },
  Ic = function (e) {
    return `
  .block-interactivity-`
      .concat(
        e,
        ` {pointer-events: none;}
  .allow-interactivity-`,
      )
      .concat(
        e,
        ` {pointer-events: all;}
`,
      );
  },
  Tc = 0,
  He = [];
function _c(e) {
  var t = a.useRef([]),
    n = a.useRef([0, 0]),
    r = a.useRef(),
    o = a.useState(Tc++)[0],
    i = a.useState(ao)[0],
    s = a.useRef(e);
  (a.useEffect(
    function () {
      s.current = e;
    },
    [e],
  ),
    a.useEffect(
      function () {
        if (e.inert) {
          document.body.classList.add("block-interactivity-".concat(o));
          var h = Qs([e.lockRef.current], (e.shards || []).map(qn), !0).filter(
            Boolean,
          );
          return (
            h.forEach(function (m) {
              return m.classList.add("allow-interactivity-".concat(o));
            }),
            function () {
              (document.body.classList.remove("block-interactivity-".concat(o)),
                h.forEach(function (m) {
                  return m.classList.remove("allow-interactivity-".concat(o));
                }));
            }
          );
        }
      },
      [e.inert, e.lockRef.current, e.shards],
    ));
  var c = a.useCallback(function (h, m) {
      if (
        ("touches" in h && h.touches.length === 2) ||
        (h.type === "wheel" && h.ctrlKey)
      )
        return !s.current.allowPinchZoom;
      var g = pt(h),
        x = n.current,
        S = "deltaX" in h ? h.deltaX : x[0] - g[0],
        w = "deltaY" in h ? h.deltaY : x[1] - g[1],
        C,
        b = h.target,
        P = Math.abs(S) > Math.abs(w) ? "h" : "v";
      if ("touches" in h && P === "h" && b.type === "range") return !1;
      var R = window.getSelection(),
        I = R && R.anchorNode,
        T = I ? I === b || I.contains(b) : !1;
      if (T) return !1;
      var _ = Xn(P, b);
      if (!_) return !0;
      if ((_ ? (C = P) : ((C = P === "v" ? "h" : "v"), (_ = Xn(P, b))), !_))
        return !1;
      if (
        (!r.current && "changedTouches" in h && (S || w) && (r.current = C), !C)
      )
        return !0;
      var O = r.current || C;
      return Oc(O, m, h, O === "h" ? S : w);
    }, []),
    l = a.useCallback(function (h) {
      var m = h;
      if (!(!He.length || He[He.length - 1] !== i)) {
        var g = "deltaY" in m ? Gn(m) : pt(m),
          x = t.current.filter(function (C) {
            return (
              C.name === m.type &&
              (C.target === m.target || m.target === C.shadowParent) &&
              Ac(C.delta, g)
            );
          })[0];
        if (x && x.should) {
          m.cancelable && m.preventDefault();
          return;
        }
        if (!x) {
          var S = (s.current.shards || [])
              .map(qn)
              .filter(Boolean)
              .filter(function (C) {
                return C.contains(m.target);
              }),
            w = S.length > 0 ? c(m, S[0]) : !s.current.noIsolation;
          w && m.cancelable && m.preventDefault();
        }
      }
    }, []),
    u = a.useCallback(function (h, m, g, x) {
      var S = { name: h, delta: m, target: g, should: x, shadowParent: Nc(g) };
      (t.current.push(S),
        setTimeout(function () {
          t.current = t.current.filter(function (w) {
            return w !== S;
          });
        }, 1));
    }, []),
    p = a.useCallback(function (h) {
      ((n.current = pt(h)), (r.current = void 0));
    }, []),
    f = a.useCallback(function (h) {
      u(h.type, Gn(h), h.target, c(h, e.lockRef.current));
    }, []),
    d = a.useCallback(function (h) {
      u(h.type, pt(h), h.target, c(h, e.lockRef.current));
    }, []);
  a.useEffect(function () {
    return (
      He.push(i),
      e.setCallbacks({
        onScrollCapture: f,
        onWheelCapture: f,
        onTouchMoveCapture: d,
      }),
      document.addEventListener("wheel", l, Ue),
      document.addEventListener("touchmove", l, Ue),
      document.addEventListener("touchstart", p, Ue),
      function () {
        ((He = He.filter(function (h) {
          return h !== i;
        })),
          document.removeEventListener("wheel", l, Ue),
          document.removeEventListener("touchmove", l, Ue),
          document.removeEventListener("touchstart", p, Ue));
      }
    );
  }, []);
  var v = e.removeScrollBar,
    y = e.inert;
  return a.createElement(
    a.Fragment,
    null,
    y ? a.createElement(i, { styles: Ic(o) }) : null,
    v
      ? a.createElement(Sc, { noRelative: e.noRelative, gapMode: e.gapMode })
      : null,
  );
}
function Nc(e) {
  for (var t = null; e !== null;)
    (e instanceof ShadowRoot && ((t = e.host), (e = e.host)),
      (e = e.parentNode));
  return t;
}
const Dc = cc(co, _c);
var po = a.forwardRef(function (e, t) {
  return a.createElement(_t, pe({}, e, { ref: t, sideCar: Dc }));
});
po.classNames = _t.classNames;
var Mc = Object.defineProperty,
  F = (e, t) => Mc(e, "name", { value: t, configurable: !0 }),
  Zn = { ItemAligned: "item-aligned", Popper: "popper" },
  Lc = { RTL: "rtl" },
  kc = [" ", "Enter", "ArrowUp", "ArrowDown"],
  jc = [" ", "Enter"],
  Xe = "Select",
  [Nt, Dt, Fc] = hr(Xe),
  [Be, ba] = rt(Xe, [Fc, Yr]),
  wn = Yr(),
  [Bc, _e] = Be(Xe),
  [$c, Wc] = Be(Xe);
function mo(e) {
  const {
      __scopeSelect: t,
      children: n,
      open: r,
      defaultOpen: o,
      onOpenChange: i,
      value: s,
      defaultValue: c,
      onValueChange: l,
      dir: u,
      name: p,
      autoComplete: f,
      disabled: d,
      required: v,
      form: y,
      internal_do_not_use_render: h,
    } = e,
    m = wn(t),
    [g, x] = a.useState(null),
    [S, w] = a.useState(null),
    [C, b] = a.useState(!1),
    P = xr(u),
    [R, I] = tn({ prop: r, defaultProp: o ?? !1, onChange: i, caller: Xe }),
    [T, _] = tn({ prop: s, defaultProp: c, onChange: l, caller: Xe }),
    O = a.useRef(null),
    M = a.useRef(!1),
    [L, W] = a.useState(null),
    k = F((ee) => {
      (W({ value: ee, hasConsumerStoppedPropagation: M.current }), _(ee));
    }, "handleUserSelect"),
    H = a.useRef(T);
  a.useEffect(() => {
    const ee = y
      ? g == null
        ? void 0
        : g.ownerDocument.getElementById(y)
      : g == null
        ? void 0
        : g.form;
    if (ee instanceof HTMLFormElement) {
      const ie = F(() => _(H.current), "reset");
      return (
        ee.addEventListener("reset", ie),
        () => ee.removeEventListener("reset", ie)
      );
    }
  }, [y, g, _]);
  const A = g ? !!y || !!g.closest("form") : !0,
    [j, N] = a.useState(new Set()),
    V = dn(),
    q = Array.from(j)
      .map((ee) => ee.props.value)
      .join(";"),
    oe = a.useCallback((ee) => {
      N((ie) => new Set(ie).add(ee));
    }, []),
    Ne = a.useCallback((ee) => {
      N((ie) => {
        const ye = new Set(ie);
        return (ye.delete(ee), ye);
      });
    }, []),
    ue = {
      required: v,
      trigger: g,
      onTriggerChange: x,
      valueNode: S,
      onValueNodeChange: w,
      valueNodeHasChildren: C,
      onValueNodeHasChildrenChange: b,
      contentId: V,
      value: T,
      onValueChange: _,
      hasConsumerStoppedPropagationRef: M,
      userSelection: L,
      onUserSelect: k,
      open: R,
      onOpenChange: I,
      dir: P,
      triggerPointerDownPosRef: O,
      disabled: d,
      name: p,
      autoComplete: f,
      form: y,
      nativeOptions: j,
      nativeSelectKey: q,
      isFormControl: A,
    };
  return E.jsx(_s, {
    ...m,
    children: E.jsx(Bc, {
      scope: t,
      ...ue,
      children: E.jsx(Nt.Provider, {
        scope: t,
        children: E.jsx($c, {
          scope: t,
          onNativeOptionAdd: oe,
          onNativeOptionRemove: Ne,
          children: Po(h) ? h(ue) : n,
        }),
      }),
    }),
  });
}
F(mo, "SelectProvider");
var Vc = F((e) => {
    const { __scopeSelect: t, children: n, ...r } = e;
    return E.jsx(mo, {
      __scopeSelect: t,
      ...r,
      internal_do_not_use_render: ({ isFormControl: o }) =>
        E.jsxs(E.Fragment, {
          children: [n, o ? E.jsx(fa, { __scopeSelect: t }) : null],
        }),
    });
  }, "Select"),
  Uc = "SelectTrigger",
  ho = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, disabled: o = !1, ...i } = t,
        s = wn(r),
        c = _e(Uc, r),
        l = c.disabled || o,
        u = G(n, c.onTriggerChange),
        p = Dt(r),
        f = a.useRef("touch"),
        [d, v, y] = xn((m) => {
          const g = p().filter((w) => !w.disabled),
            x = g.find((w) => w.value === c.value),
            S = bn(g, m, x);
          S !== void 0 && c.onUserSelect(S.value);
        }),
        h = F((m) => {
          (l || (c.onOpenChange(!0), y()),
            m &&
              (c.triggerPointerDownPosRef.current = {
                x: Math.round(m.pageX),
                y: Math.round(m.pageY),
              }));
        }, "handleOpen");
      return E.jsx(Ds, {
        asChild: !0,
        ...s,
        children: E.jsx(re.button, {
          type: "button",
          role: "combobox",
          "aria-controls": c.open ? c.contentId : void 0,
          "aria-expanded": c.open,
          "aria-required": c.required,
          "aria-autocomplete": "none",
          dir: c.dir,
          "data-state": c.open ? "open" : "closed",
          disabled: l,
          "data-disabled": l ? "" : void 0,
          "data-placeholder": it(c.value) ? "" : void 0,
          ...i,
          ref: u,
          onClick: X(i.onClick, (m) => {
            (m.currentTarget.focus(), f.current !== "mouse" && h(m));
          }),
          onPointerDown: X(i.onPointerDown, (m) => {
            f.current = m.pointerType;
            const g = m.target;
            (g.hasPointerCapture(m.pointerId) &&
              g.releasePointerCapture(m.pointerId),
              m.button === 0 &&
                m.ctrlKey === !1 &&
                m.pointerType === "mouse" &&
                (h(m), m.preventDefault()));
          }),
          onKeyDown: X(i.onKeyDown, (m) => {
            const g = d.current !== "";
            (!(m.ctrlKey || m.altKey || m.metaKey) &&
              m.key.length === 1 &&
              ((c.hasConsumerStoppedPropagationRef.current =
                m.isPropagationStopped()),
              v(m.key)),
              !(g && m.key === " ") &&
                kc.includes(m.key) &&
                (h(), m.preventDefault()));
          }),
        }),
      });
    }, "SelectTrigger"),
  ),
  Hc = "SelectValue",
  zc = a.forwardRef(
    F(function (t, n) {
      const {
          __scopeSelect: r,
          className: o,
          style: i,
          children: s,
          placeholder: c = "",
          ...l
        } = t,
        u = _e(Hc, r),
        { onValueNodeHasChildrenChange: p } = u,
        f = s !== void 0,
        d = G(n, u.onValueNodeChange);
      Q(() => {
        p(f);
      }, [p, f]);
      const v = it(u.value);
      return E.jsx(re.span, {
        ...l,
        asChild: v ? !1 : l.asChild,
        ref: d,
        style: { pointerEvents: "none" },
        children: E.jsx(
          a.Fragment,
          { children: v ? c : s },
          v ? "placeholder" : "value",
        ),
      });
    }, "SelectValue"),
  ),
  Kc = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, children: o, ...i } = t;
      return E.jsx(re.span, {
        "aria-hidden": !0,
        ...i,
        ref: n,
        children: o || "▼",
      });
    }, "SelectIcon"),
  ),
  Yc = "SelectPortal",
  [Xc, Gc] = Be(Yc, { forceMount: void 0 }),
  qc = F((e) => {
    const { __scopeSelect: t, forceMount: n, ...r } = e;
    return E.jsx(Xc, {
      scope: e.__scopeSelect,
      forceMount: n,
      children: E.jsx(Bs, { asChild: !0, ...r }),
    });
  }, "SelectPortal"),
  Fe = "SelectContent",
  vo = a.forwardRef(
    F(function (t, n) {
      const r = Gc(Fe, t.__scopeSelect),
        { forceMount: o = r.forceMount, ...i } = t,
        s = _e(Fe, t.__scopeSelect),
        [c, l] = a.useState();
      return (
        Q(() => {
          l(new DocumentFragment());
        }, []),
        E.jsx(Ws, {
          present: o || s.open,
          children: ({ present: u }) =>
            u ? E.jsx(Jc, { ...i, ref: n }) : E.jsx(Zc, { ...i, fragment: c }),
        })
      );
    }, "SelectContent"),
  ),
  Zc = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, children: o, fragment: i } = t;
      return i
        ? nt.createPortal(
            E.jsx(go, {
              scope: r,
              children: E.jsx(Nt.Slot, {
                scope: r,
                children: E.jsx("div", { ref: n, children: o }),
              }),
            }),
            i,
          )
        : null;
    }, "SelectContentFragment"),
  ),
  fe = 10,
  [go, $e] = Be(Fe),
  Qc = Le("SelectContent.RemoveScroll"),
  Jc = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r } = t,
        {
          position: o = Zn.ItemAligned,
          onCloseAutoFocus: i,
          onEscapeKeyDown: s,
          onPointerDownOutside: c,
          side: l,
          sideOffset: u,
          align: p,
          alignOffset: f,
          arrowPadding: d,
          collisionBoundary: v,
          collisionPadding: y,
          sticky: h,
          hideWhenDetached: m,
          avoidCollisions: g,
          ...x
        } = t,
        S = _e(Fe, r),
        [w, C] = a.useState(null),
        [b, P] = a.useState(null),
        R = G(n, C),
        [I, T] = a.useState(null),
        [_, O] = a.useState(null),
        M = Dt(r),
        [L, W] = a.useState(!1),
        k = a.useRef(!1),
        H = a.useRef(!1),
        A = a.useRef(!1);
      (a.useEffect(() => {
        if (w) return Zs(w);
      }, [w]),
        un());
      const j = a.useCallback(
          (D) => {
            const [K, ...z] = M().map((U) => U.ref.current),
              [B] = z.slice(-1),
              $ = document.activeElement;
            for (const U of D)
              if (
                U === $ ||
                (U == null || U.scrollIntoView({ block: "nearest" }),
                U === K && b && (b.scrollTop = 0),
                U === B && b && (b.scrollTop = b.scrollHeight),
                U == null || U.focus(),
                document.activeElement !== $)
              )
                return;
          },
          [M, b],
        ),
        N = a.useCallback(() => j([I, w]), [j, I, w]);
      a.useEffect(() => {
        L && N();
      }, [L, N]);
      const { onOpenChange: V, triggerPointerDownPosRef: q } = S;
      (a.useEffect(() => {
        if (w) {
          let D = { x: 0, y: 0 };
          const K = F((B) => {
              var $, U;
              D = {
                x: Math.abs(
                  Math.round(B.pageX) -
                    ((($ = q.current) == null ? void 0 : $.x) ?? 0),
                ),
                y: Math.abs(
                  Math.round(B.pageY) -
                    (((U = q.current) == null ? void 0 : U.y) ?? 0),
                ),
              };
            }, "handlePointerMove"),
            z = F((B) => {
              (D.x <= 10 && D.y <= 10
                ? B.preventDefault()
                : B.composedPath().includes(w) || V(!1),
                document.removeEventListener("pointermove", K),
                (q.current = null));
            }, "handlePointerUp");
          return (
            q.current !== null &&
              (document.addEventListener("pointermove", K),
              document.addEventListener("pointerup", z, {
                capture: !0,
                once: !0,
              })),
            () => {
              (document.removeEventListener("pointermove", K),
                document.removeEventListener("pointerup", z, { capture: !0 }));
            }
          );
        }
      }, [w, V, q]),
        a.useEffect(() => {
          const D = F(() => V(!1), "close");
          return (
            window.addEventListener("blur", D),
            window.addEventListener("resize", D),
            () => {
              (window.removeEventListener("blur", D),
                window.removeEventListener("resize", D));
            }
          );
        }, [V]));
      const [oe, Ne] = xn((D) => {
          const K = M().filter(($) => !$.disabled),
            z = K.find(($) => $.ref.current === document.activeElement),
            B = bn(K, D, z);
          B &&
            setTimeout(() => {
              var $;
              return ($ = B.ref.current) == null ? void 0 : $.focus();
            });
        }),
        ue = a.useCallback(
          (D, K, z) => {
            const B = !H.current;
            B && (H.current = !0);
            const $ = !k.current && !z;
            (S.value !== void 0 && S.value === K) || $
              ? (T(D), $ && (k.current = !0))
              : B && T(D);
          },
          [S.value],
        ),
        ee = a.useCallback(() => (w == null ? void 0 : w.focus()), [w]),
        ie = a.useCallback(
          (D, K, z) => {
            if (!D) return;
            const B = !A.current;
            B && (A.current = !0);
            const $ = !k.current && !z;
            ((S.value !== void 0 && S.value === K) || $ || B) && O(D);
          },
          [S.value],
        ),
        ye = o === Zn.Popper ? Qn : ea,
        we =
          ye === Qn
            ? {
                side: l,
                sideOffset: u,
                align: p,
                alignOffset: f,
                arrowPadding: d,
                collisionBoundary: v,
                collisionPadding: y,
                sticky: h,
                hideWhenDetached: m,
                avoidCollisions: g,
              }
            : {};
      return E.jsx(go, {
        scope: r,
        content: w,
        viewport: b,
        onViewportChange: P,
        itemRefCallback: ue,
        selectedItem: I,
        onItemLeave: ee,
        itemTextRefCallback: ie,
        focusSelectedItem: N,
        selectedItemText: _,
        position: o,
        isPositioned: L,
        searchRef: oe,
        children: E.jsx(po, {
          as: Qc,
          allowPinchZoom: !0,
          children: E.jsx(mi, {
            asChild: !0,
            trapped: S.open,
            onMountAutoFocus: (D) => {
              D.preventDefault();
            },
            onUnmountAutoFocus: X(i, (D) => {
              var K;
              ((K = S.trigger) == null || K.focus({ preventScroll: !0 }),
                D.preventDefault());
            }),
            children: E.jsx(ai, {
              asChild: !0,
              disableOutsidePointerEvents: !0,
              onEscapeKeyDown: s,
              onPointerDownOutside: c,
              onFocusOutside: (D) => D.preventDefault(),
              onDismiss: () => S.onOpenChange(!1),
              children: E.jsx(ye, {
                role: "listbox",
                id: S.contentId,
                "data-state": S.open ? "open" : "closed",
                dir: S.dir,
                onContextMenu: (D) => D.preventDefault(),
                ...x,
                ...we,
                onPlaced: () => W(!0),
                ref: R,
                style: {
                  display: "flex",
                  flexDirection: "column",
                  outline: "none",
                  ...x.style,
                },
                onKeyDown: X(x.onKeyDown, (D) => {
                  const K = D.ctrlKey || D.altKey || D.metaKey;
                  if (
                    (D.key === "Tab" && D.preventDefault(),
                    !K && D.key.length === 1 && Ne(D.key),
                    ["ArrowUp", "ArrowDown", "Home", "End"].includes(D.key))
                  ) {
                    let B = M()
                      .filter(($) => !$.disabled)
                      .map(($) => $.ref.current);
                    if (
                      (["ArrowUp", "End"].includes(D.key) &&
                        (B = B.slice().reverse()),
                      ["ArrowUp", "ArrowDown"].includes(D.key))
                    ) {
                      const $ = D.target,
                        U = B.indexOf($);
                      B = B.slice(U + 1);
                    }
                    (setTimeout(() => j(B)), D.preventDefault());
                  }
                }),
              }),
            }),
          }),
        }),
      });
    }, "SelectContentImpl"),
  ),
  ea = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, onPlaced: o, ...i } = t,
        s = _e(Fe, r),
        c = $e(Fe, r),
        [l, u] = a.useState(null),
        [p, f] = a.useState(null),
        d = G(n, f),
        v = Dt(r),
        y = a.useRef(!1),
        h = a.useRef(!0),
        {
          viewport: m,
          selectedItem: g,
          selectedItemText: x,
          focusSelectedItem: S,
        } = c,
        w = a.useCallback(() => {
          if (s.trigger && s.valueNode && l && p && m && g && x) {
            const R = s.trigger.getBoundingClientRect(),
              I = p.getBoundingClientRect(),
              T = s.valueNode.getBoundingClientRect(),
              _ = x.getBoundingClientRect();
            if (s.dir !== Lc.RTL) {
              const z = _.left - I.left,
                B = T.left - z,
                $ = R.left - B,
                U = R.width + $,
                De = Math.max(U, I.width),
                We = window.innerWidth - fe,
                Je = Ht(B, [fe, Math.max(fe, We - De)]);
              ((l.style.minWidth = U + "px"), (l.style.left = Je + "px"));
            } else {
              const z = I.right - _.right,
                B = window.innerWidth - T.right - z,
                $ = window.innerWidth - R.right - B,
                U = R.width + $,
                De = Math.max(U, I.width),
                We = window.innerWidth - fe,
                Je = Ht(B, [fe, Math.max(fe, We - De)]);
              ((l.style.minWidth = U + "px"), (l.style.right = Je + "px"));
            }
            const O = v(),
              M = window.innerHeight - fe * 2,
              L = m.scrollHeight,
              W = window.getComputedStyle(p),
              k = parseInt(W.borderTopWidth, 10),
              H = parseInt(W.paddingTop, 10),
              A = parseInt(W.borderBottomWidth, 10),
              j = parseInt(W.paddingBottom, 10),
              N = k + H + L + j + A,
              V = Math.min(g.offsetHeight * 5, N),
              q = window.getComputedStyle(m),
              oe = parseInt(q.paddingTop, 10),
              Ne = parseInt(q.paddingBottom, 10),
              ue = R.top + R.height / 2 - fe,
              ee = M - ue,
              ie = g.offsetHeight / 2,
              ye = g.offsetTop + ie,
              we = k + H + ye,
              D = N - we;
            if (we <= ue) {
              const z = O.length > 0 && g === O[O.length - 1].ref.current;
              l.style.bottom = "0px";
              const B = p.clientHeight - m.offsetTop - m.offsetHeight,
                $ = Math.max(ee, ie + (z ? Ne : 0) + B + A),
                U = we + $;
              l.style.height = U + "px";
            } else {
              const z = O.length > 0 && g === O[0].ref.current;
              l.style.top = "0px";
              const $ = Math.max(ue, k + m.offsetTop + (z ? oe : 0) + ie) + D;
              ((l.style.height = $ + "px"),
                (m.scrollTop = we - ue + m.offsetTop));
            }
            ((l.style.margin = `${fe}px 0`),
              (l.style.minHeight = V + "px"),
              (l.style.maxHeight = M + "px"),
              o == null || o(),
              requestAnimationFrame(() => (y.current = !0)));
          }
        }, [v, s.trigger, s.valueNode, l, p, m, g, x, s.dir, o]);
      Q(() => w(), [w]);
      const [C, b] = a.useState();
      Q(() => {
        p && b(window.getComputedStyle(p).zIndex);
      }, [p]);
      const P = a.useCallback(
        (R) => {
          R && h.current === !0 && (w(), S == null || S(), (h.current = !1));
        },
        [w, S],
      );
      return E.jsx(ta, {
        scope: r,
        contentWrapper: l,
        shouldExpandOnScrollRef: y,
        onScrollButtonChange: P,
        children: E.jsx("div", {
          ref: u,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: C,
          },
          children: E.jsx(re.div, {
            ...i,
            ref: d,
            style: { boxSizing: "border-box", maxHeight: "100%", ...i.style },
          }),
        }),
      });
    }, "SelectItemAlignedPosition"),
  ),
  Qn = a.forwardRef(
    F(function (t, n) {
      const {
          __scopeSelect: r,
          align: o = "start",
          collisionPadding: i = fe,
          ...s
        } = t,
        c = wn(r);
      return E.jsx(Ls, {
        ...c,
        ...s,
        ref: n,
        align: o,
        collisionPadding: i,
        style: {
          boxSizing: "border-box",
          ...s.style,
          "--radix-select-content-transform-origin":
            "var(--radix-popper-transform-origin)",
          "--radix-select-content-available-width":
            "var(--radix-popper-available-width)",
          "--radix-select-content-available-height":
            "var(--radix-popper-available-height)",
          "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-select-trigger-height": "var(--radix-popper-anchor-height)",
        },
      });
    }, "SelectPopperPosition"),
  ),
  [ta, Sn] = Be(Fe, {}),
  Jn = "SelectViewport",
  na = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, nonce: o, ...i } = t,
        s = $e(Jn, r),
        c = Sn(Jn, r),
        l = G(n, s.onViewportChange),
        u = a.useRef(0);
      return E.jsxs(E.Fragment, {
        children: [
          E.jsx("style", {
            dangerouslySetInnerHTML: {
              __html:
                "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}",
            },
            nonce: o,
          }),
          E.jsx(Nt.Slot, {
            scope: r,
            children: E.jsx(re.div, {
              "data-radix-select-viewport": "",
              role: "presentation",
              ...i,
              ref: l,
              style: {
                position: "relative",
                flex: 1,
                overflow: "hidden auto",
                ...i.style,
              },
              onScroll: X(i.onScroll, (p) => {
                const f = p.currentTarget,
                  { contentWrapper: d, shouldExpandOnScrollRef: v } = c;
                if (v != null && v.current && d) {
                  const y = Math.abs(u.current - f.scrollTop);
                  if (y > 0) {
                    const h = window.innerHeight - fe * 2,
                      m = parseFloat(d.style.minHeight),
                      g = parseFloat(d.style.height),
                      x = Math.max(m, g);
                    if (x < h) {
                      const S = x + y,
                        w = Math.min(h, S),
                        C = S - w;
                      ((d.style.height = w + "px"),
                        d.style.bottom === "0px" &&
                          ((f.scrollTop = C > 0 ? C : 0),
                          (d.style.justifyContent = "flex-end")));
                    }
                  }
                }
                u.current = f.scrollTop;
              }),
            }),
          }),
        ],
      });
    }, "SelectViewport"),
  ),
  ra = "SelectGroup",
  [Ca, oa] = Be(ra),
  ia = "SelectLabel",
  yo = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, ...o } = t,
        i = oa(ia, r);
      return E.jsx(re.div, { id: i.id, ...o, ref: n });
    }, "SelectLabel"),
  ),
  rn = "SelectItem",
  [sa, wo] = Be(rn),
  So = a.forwardRef(
    F(function (t, n) {
      const {
          __scopeSelect: r,
          value: o,
          disabled: i = !1,
          textValue: s,
          ...c
        } = t,
        l = _e(rn, r),
        u = $e(rn, r),
        p = l.value === o,
        [f, d] = a.useState(s ?? ""),
        [v, y] = a.useState(!1),
        h = he((w) => {
          var C;
          return (C = u.itemRefCallback) == null ? void 0 : C.call(u, w, o, i);
        }),
        m = G(n, h),
        g = dn(),
        x = a.useRef("touch");
      function S(w) {
        ((l.hasConsumerStoppedPropagationRef.current =
          w.isPropagationStopped()),
          l.onUserSelect(o),
          l.onOpenChange(!1));
      }
      return (
        F(S, "handleSelect"),
        E.jsx(sa, {
          scope: r,
          value: o,
          disabled: i,
          textId: g,
          isSelected: p,
          onItemTextChange: a.useCallback((w) => {
            d((C) => C || ((w == null ? void 0 : w.textContent) ?? "").trim());
          }, []),
          children: E.jsx(Nt.ItemSlot, {
            scope: r,
            value: o,
            disabled: i,
            textValue: f,
            children: E.jsx(re.div, {
              role: "option",
              "aria-labelledby": g,
              "data-highlighted": v ? "" : void 0,
              "aria-selected": p && v,
              "data-state": p ? "checked" : "unchecked",
              "aria-disabled": i || void 0,
              "data-disabled": i ? "" : void 0,
              tabIndex: i ? void 0 : -1,
              ...c,
              ref: m,
              onFocus: X(c.onFocus, () => y(!0)),
              onBlur: X(c.onBlur, () => y(!1)),
              onClick: X(c.onClick, (w) => {
                i || (x.current !== "mouse" && S(w));
              }),
              onPointerUp: X(c.onPointerUp, (w) => {
                i || (x.current === "mouse" && S(w));
              }),
              onPointerDown: X(c.onPointerDown, (w) => {
                x.current = w.pointerType;
              }),
              onPointerMove: X(c.onPointerMove, (w) => {
                var C;
                ((x.current = w.pointerType),
                  i
                    ? (C = u.onItemLeave) == null || C.call(u)
                    : x.current === "mouse" &&
                      w.currentTarget.focus({ preventScroll: !0 }));
              }),
              onPointerLeave: X(c.onPointerLeave, (w) => {
                var C;
                w.currentTarget === document.activeElement &&
                  ((C = u.onItemLeave) == null || C.call(u));
              }),
              onKeyDown: X(c.onKeyDown, (w) => {
                var b;
                i ||
                  w.target !== w.currentTarget ||
                  (((b = u.searchRef) == null ? void 0 : b.current) !== "" &&
                    w.key === " ") ||
                  (jc.includes(w.key) && S(w),
                  w.key === " " && w.preventDefault());
              }),
            }),
          }),
        })
      );
    }, "SelectItem"),
  ),
  mt = "SelectItemText",
  ca = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, className: o, style: i, ...s } = t,
        c = _e(mt, r),
        l = $e(mt, r),
        u = wo(mt, r),
        p = Wc(mt, r),
        [f, d] = a.useState(null),
        v = he((S) => {
          var w;
          return (w = l.itemTextRefCallback) == null
            ? void 0
            : w.call(l, S, u.value, u.disabled);
        }),
        y = G(n, d, u.onItemTextChange, v),
        h = f == null ? void 0 : f.textContent,
        m = a.useMemo(
          () =>
            E.jsx(
              "option",
              { value: u.value, disabled: u.disabled, children: h },
              u.value,
            ),
          [u.disabled, u.value, h],
        ),
        { onNativeOptionAdd: g, onNativeOptionRemove: x } = p;
      return (
        Q(() => (g(m), () => x(m)), [g, x, m]),
        E.jsxs(E.Fragment, {
          children: [
            E.jsx(re.span, { id: u.textId, ...s, ref: y }),
            u.isSelected &&
            c.valueNode &&
            !c.valueNodeHasChildren &&
            !it(c.value)
              ? nt.createPortal(s.children, c.valueNode)
              : null,
          ],
        })
      );
    }, "SelectItemText"),
  ),
  aa = "SelectItemIndicator",
  la = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, ...o } = t;
      return wo(aa, r).isSelected
        ? E.jsx(re.span, { "aria-hidden": !0, ...o, ref: n })
        : null;
    }, "SelectItemIndicator"),
  ),
  er = "SelectScrollUpButton",
  xo = a.forwardRef(
    F(function (t, n) {
      const r = $e(er, t.__scopeSelect),
        o = Sn(er, t.__scopeSelect),
        [i, s] = a.useState(!1),
        c = G(n, o.onScrollButtonChange);
      return (
        Q(() => {
          if (r.viewport && r.isPositioned) {
            let l = function () {
              const p = u.scrollTop > 0;
              s(p);
            };
            F(l, "handleScroll");
            const u = r.viewport;
            return (
              l(),
              u.addEventListener("scroll", l),
              () => u.removeEventListener("scroll", l)
            );
          }
        }, [r.viewport, r.isPositioned]),
        i
          ? E.jsx(Co, {
              ...t,
              ref: c,
              onAutoScroll: () => {
                const { viewport: l, selectedItem: u } = r;
                l && u && (l.scrollTop = l.scrollTop - u.offsetHeight);
              },
            })
          : null
      );
    }, "SelectScrollUpButton"),
  ),
  tr = "SelectScrollDownButton",
  bo = a.forwardRef(
    F(function (t, n) {
      const r = $e(tr, t.__scopeSelect),
        o = Sn(tr, t.__scopeSelect),
        [i, s] = a.useState(!1),
        c = G(n, o.onScrollButtonChange);
      return (
        Q(() => {
          if (r.viewport && r.isPositioned) {
            let l = function () {
              const p = u.scrollHeight - u.clientHeight,
                f = Math.ceil(u.scrollTop) < p;
              s(f);
            };
            F(l, "handleScroll");
            const u = r.viewport;
            return (
              l(),
              u.addEventListener("scroll", l),
              () => u.removeEventListener("scroll", l)
            );
          }
        }, [r.viewport, r.isPositioned]),
        i
          ? E.jsx(Co, {
              ...t,
              ref: c,
              onAutoScroll: () => {
                const { viewport: l, selectedItem: u } = r;
                l && u && (l.scrollTop = l.scrollTop + u.offsetHeight);
              },
            })
          : null
      );
    }, "SelectScrollDownButton"),
  ),
  Co = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, onAutoScroll: o, ...i } = t,
        s = $e("SelectScrollButton", r),
        c = a.useRef(null),
        l = Dt(r),
        u = a.useCallback(() => {
          c.current !== null &&
            (window.clearInterval(c.current), (c.current = null));
        }, []);
      return (
        a.useEffect(() => () => u(), [u]),
        Q(() => {
          var f;
          const p = l().find((d) => d.ref.current === document.activeElement);
          (f = p == null ? void 0 : p.ref.current) == null ||
            f.scrollIntoView({ block: "nearest" });
        }, [l]),
        E.jsx(re.div, {
          "aria-hidden": !0,
          ...i,
          ref: n,
          style: { flexShrink: 0, ...i.style },
          onPointerDown: X(i.onPointerDown, () => {
            c.current === null && (c.current = window.setInterval(o, 50));
          }),
          onPointerMove: X(i.onPointerMove, () => {
            var p;
            ((p = s.onItemLeave) == null || p.call(s),
              c.current === null && (c.current = window.setInterval(o, 50)));
          }),
          onPointerLeave: X(i.onPointerLeave, () => {
            u();
          }),
        })
      );
    }, "SelectScrollButtonImpl"),
  ),
  Eo = a.forwardRef(
    F(function (t, n) {
      const { __scopeSelect: r, ...o } = t;
      return E.jsx(re.div, { "aria-hidden": !0, ...o, ref: n });
    }, "SelectSeparator"),
  ),
  ua = "SelectBubbleInput",
  fa = a.forwardRef(
    F(function ({ __scopeSelect: t, ...n }, r) {
      const o = _e(ua, t),
        {
          value: i,
          onValueChange: s,
          required: c,
          disabled: l,
          name: u,
          autoComplete: p,
          form: f,
          userSelection: d,
        } = o,
        { nativeOptions: v, nativeSelectKey: y } = o,
        h = a.useRef(null),
        m = G(r, h),
        g = i ?? "",
        x = a.useRef(g),
        S = a.useRef(d),
        w = a.useRef(!1),
        C = Array.from(v).some((b) => (b.props.value ?? "") === "");
      return (
        a.useEffect(() => {
          const b = h.current;
          if (!b) return;
          const P = window.HTMLSelectElement.prototype,
            I = Object.getOwnPropertyDescriptor(P, "value").set,
            T = d !== null && d !== S.current;
          S.current = d;
          const _ = x.current !== g;
          x.current = g;
          const O = T && _;
          if (
            T &&
            !_ &&
            d.value !== g &&
            !d.hasConsumerStoppedPropagation &&
            I
          ) {
            w.current = !0;
            try {
              (I.call(b, d.value),
                b.dispatchEvent(new Event("change", { bubbles: !0 })));
            } finally {
              ((w.current = !1), I.call(b, g));
            }
            return;
          }
          const M = O && !d.hasConsumerStoppedPropagation;
          if (_ && I) {
            const L = new Event("change", { bubbles: M });
            (I.call(b, g), b.dispatchEvent(L));
          }
        }, [g, d]),
        E.jsxs(
          re.select,
          {
            "aria-hidden": !0,
            required: c,
            tabIndex: -1,
            name: u,
            autoComplete: p,
            disabled: l,
            form: f,
            onChange: (b) => {
              w.current || s(b.target.value);
            },
            ...n,
            style: { ...Ys, ...n.style },
            ref: m,
            defaultValue: g,
            children: [
              it(i) && !C ? E.jsx("option", { value: "" }) : null,
              Array.from(v),
            ],
          },
          y,
        )
      );
    }, "SelectBubbleInput"),
  );
function Po(e) {
  return typeof e == "function";
}
F(Po, "isFunction");
function it(e) {
  return e === "" || e === void 0;
}
F(it, "shouldShowPlaceholder");
function xn(e) {
  const t = he(e),
    n = a.useRef(""),
    r = a.useRef(0),
    o = a.useCallback(
      (s) => {
        const c = n.current + s;
        t(c);
        function l(u) {
          ((n.current = u),
            window.clearTimeout(r.current),
            u !== "" && (r.current = window.setTimeout(() => l(""), 1e3)));
        }
        (F(l, "updateSearch"), l(c));
      },
      [t],
    ),
    i = a.useCallback(() => {
      ((n.current = ""), window.clearTimeout(r.current));
    }, []);
  return (
    a.useEffect(() => () => window.clearTimeout(r.current), []),
    [n, o, i]
  );
}
F(xn, "useTypeaheadSearch");
function bn(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t,
    i = n ? e.indexOf(n) : -1;
  let s = Ro(e, Math.max(i, 0));
  o.length === 1 && (s = s.filter((u) => u !== n));
  const l = s.find((u) =>
    u.textValue.toLowerCase().startsWith(o.toLowerCase()),
  );
  return l !== n ? l : void 0;
}
F(bn, "findNextItem");
function Ro(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
F(Ro, "wrapArray");
const Ea = Vc,
  Pa = zc,
  da = a.forwardRef(({ className: e, children: t, error: n, ...r }, o) =>
    E.jsxs(ho, {
      ref: o,
      className: Oe(
        "flex h-10 w-full items-center justify-between rounded-lg border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
        n && "border-destructive focus:ring-destructive",
        e,
      ),
      ...r,
      children: [
        t,
        E.jsx(Kc, {
          asChild: !0,
          children: E.jsx(nr, { className: "h-4 w-4 opacity-50" }),
        }),
      ],
    }),
  );
da.displayName = ho.displayName;
const Oo = a.forwardRef(({ className: e, ...t }, n) =>
  E.jsx(xo, {
    ref: n,
    className: Oe("flex cursor-default items-center justify-center py-1", e),
    ...t,
    children: E.jsx(Mo, { className: "h-4 w-4" }),
  }),
);
Oo.displayName = xo.displayName;
const Ao = a.forwardRef(({ className: e, ...t }, n) =>
  E.jsx(bo, {
    ref: n,
    className: Oe("flex cursor-default items-center justify-center py-1", e),
    ...t,
    children: E.jsx(nr, { className: "h-4 w-4" }),
  }),
);
Ao.displayName = bo.displayName;
const pa = a.forwardRef(
  ({ className: e, children: t, position: n = "popper", ...r }, o) =>
    E.jsx(qc, {
      children: E.jsxs(vo, {
        ref: o,
        className: Oe(
          "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          n === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          e,
        ),
        position: n,
        ...r,
        children: [
          E.jsx(Oo, {}),
          E.jsx(na, {
            className: Oe(
              "p-1",
              n === "popper" &&
                "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
            ),
            children: t,
          }),
          E.jsx(Ao, {}),
        ],
      }),
    }),
);
pa.displayName = vo.displayName;
const ma = a.forwardRef(({ className: e, ...t }, n) =>
  E.jsx(yo, {
    ref: n,
    className: Oe("py-1.5 pl-8 pr-2 text-sm font-semibold", e),
    ...t,
  }),
);
ma.displayName = yo.displayName;
const ha = a.forwardRef(({ className: e, children: t, disabled: n, ...r }, o) =>
  E.jsxs(So, {
    ref: o,
    className: Oe(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      e,
    ),
    disabled: n,
    ...r,
    children: [
      E.jsx("span", {
        className:
          "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
        children: E.jsx(la, { children: E.jsx(Do, { className: "h-4 w-4" }) }),
      }),
      E.jsx(ca, { children: t }),
    ],
  }),
);
ha.displayName = So.displayName;
const va = a.forwardRef(({ className: e, ...t }, n) =>
  E.jsx(Eo, { ref: n, className: Oe("-mx-1 my-1 h-px bg-muted", e), ...t }),
);
va.displayName = Eo.displayName;
export {
  re as P,
  Ea as S,
  da as a,
  Pa as b,
  pa as c,
  ha as d,
  rt as e,
  Hr as f,
  X as g,
  tn as h,
  G as u,
};
