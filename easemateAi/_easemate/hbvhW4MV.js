import {q as j} from "./CbDave5S.js";
import {i as J} from "./C991jsUV.js";
import {d as Q, af as U, J as Y, r as y, j as G, o as K, l as X, w as Z, V as m, Q as l, F as I, P as tt, Y as et, u as i, $ as b, S as st, a5 as rt, n as M} from "./Dk59UGQQ.js";
const it = {
    key: 1
}
  , ot = ["type", "media", "sizes", "data-srcset"]
  , at = ["alt", "decoding", "loading", "fetchpriority", "data-src", "data-srcset", "data-sizes"]
  , nt = ["alt", "decoding", "loading", "fetchpriority", "data-src", "data-srcset", "data-sizes"]
  , lt = Q({
    inheritAttrs: !1,
    __name: "index",
    props: {
        src: {},
        alt: {},
        srcset: {},
        sizes: {},
        fetchpriority: {},
        sources: {},
        rootMargin: {
            default: "0px"
        },
        threshold: {
            default: .1
        },
        decoding: {
            default: "async"
        },
        loading: {
            default: "lazy"
        },
        showLoading: {
            type: Boolean,
            default: !0
        }
    },
    setup($, {expose: E}) {
        const {...w} = U()
          , o = $
          , {src: A, alt: z, srcset: L, sizes: _, sources: v, decoding: x, loading: k} = Y(o)
          , n = y(null);
        let d = null;
        const f = y(!0)
          , p = y(!1)
          , B = G( () => o.showLoading && f.value);
        function O(e) {
            const t = e.getAttribute("data-src");
            t && (e.src = t,
            e.removeAttribute("data-src"));
            const s = e.getAttribute("data-srcset");
            s && (e.srcset = s,
            e.removeAttribute("data-srcset"));
            const a = e.getAttribute("data-sizes");
            a && (e.sizes = a,
            e.removeAttribute("data-sizes"))
        }
        function T(e) {
            e.querySelectorAll("source[data-srcset]").forEach(t => {
                const s = t.getAttribute("data-srcset");
                s && (t.srcset = s,
                t.removeAttribute("data-srcset"))
            }
            )
        }
        async function h() {
            var s;
            if (!n.value || p.value)
                return;
            f.value = !0;
            const e = n.value
              , t = ((s = e.parentElement) == null ? void 0 : s.tagName.toLowerCase()) === "picture" ? e.parentElement : null;
            t && T(t),
            O(e),
            p.value = !0;
            try {
                typeof e.decode == "function" && await e.decode()
            } catch {}
        }
        function q(e) {
            const t = e.trim().split(/\s+/).map(s => {
                const a = s.match(/^(-?\d*\.?\d+)/);
                if (!a)
                    return 0;
                const c = parseFloat(a[1]);
                return J(c) ? 0 : c
            }
            );
            return t.length === 1 ? {
                top: t[0],
                right: t[0],
                bottom: t[0],
                left: t[0]
            } : t.length === 2 ? {
                top: t[0],
                right: t[1],
                bottom: t[0],
                left: t[1]
            } : t.length === 4 ? {
                top: t[0],
                right: t[1],
                bottom: t[2],
                left: t[3]
            } : {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0
            }
        }
        function F(e, t="0px") {
            if (typeof window > "u")
                return !1;
            const s = e.getBoundingClientRect()
              , a = window.innerHeight || document.documentElement.clientHeight
              , c = window.innerWidth || document.documentElement.clientWidth
              , u = q(t)
              , r = -u.top
              , g = -u.left
              , W = a + u.bottom
              , D = c + u.right;
            return s.bottom >= r && s.right >= g && s.top <= W && s.left <= D
        }
        function N() {
            typeof document > "u" || !document.hidden && n.value && !p.value && F(n.value, o.rootMargin) && h()
        }
        function S() {
            if (!n.value)
                return;
            const e = n.value;
            if (!e || !e.parentNode || typeof window > "u")
                return;
            const t = o.rootMargin ?? "0px"
              , s = o.threshold ?? .1;
            if (!("IntersectionObserver"in window)) {
                h();
                return
            }
            d = new IntersectionObserver(a => {
                a.forEach(c => {
                    c.isIntersecting && !p.value && (h(),
                    d && n.value && d.unobserve(n.value))
                }
                )
            }
            ,{
                rootMargin: t,
                threshold: s
            }),
            d.observe(e)
        }
        function R() {
            d && n.value && (d.unobserve(n.value),
            d.disconnect()),
            d = null
        }
        function H() {
            typeof document < "u" && document.addEventListener("visibilitychange", N)
        }
        function P() {
            typeof document < "u" && document.removeEventListener("visibilitychange", N)
        }
        K( () => {
            S(),
            H()
        }
        ),
        X( () => {
            R(),
            P()
        }
        ),
        Z( () => [o.src, o.srcset, o.sizes, o.sources], () => {
            var e;
            if (R(),
            n.value) {
                const t = n.value;
                o.src && (t.removeAttribute("src"),
                t.setAttribute("data-src", o.src)),
                o.srcset && (t.removeAttribute("srcset"),
                t.setAttribute("data-srcset", o.srcset)),
                o.sizes && (t.removeAttribute("sizes"),
                t.setAttribute("data-sizes", o.sizes));
                const s = ((e = t.parentElement) == null ? void 0 : e.tagName.toLowerCase()) === "picture" ? t.parentElement : null;
                s && Array.from(s.querySelectorAll("source")).forEach( (c, u) => {
                    var g;
                    const r = (g = o.sources) == null ? void 0 : g[u];
                    r != null && r.srcset && (c.removeAttribute("srcset"),
                    c.setAttribute("data-srcset", r.srcset)),
                    r != null && r.sizes && c.setAttribute("sizes", r.sizes),
                    r != null && r.type && c.setAttribute("type", r.type),
                    r != null && r.media && c.setAttribute("media", r.media)
                }
                )
            }
            f.value = !0,
            p.value = !1,
            S()
        }
        , {
            deep: !0
        }),
        E({
            load: () => void h()
        });
        async function V() {
            await M(),
            f.value = !1
        }
        async function C() {
            await M(),
            f.value = !1
        }
        return (e, t) => {
            const s = j;
            return l(),
            m(I, null, [i(B) ? (l(),
            tt(s, b({
                key: 0,
                width: w.width,
                height: w.height
            }, e.$attrs), null, 16, ["width", "height"])) : et("", !0), i(v) && i(v).length ? (l(),
            m("picture", it, [(l(!0),
            m(I, null, rt(i(v), (a, c) => (l(),
            m("source", {
                key: c,
                type: a.type,
                media: a.media,
                sizes: a.sizes,
                "data-srcset": a.srcset
            }, null, 8, ot))), 128)), st("img", b({
                ref_key: "imgRef",
                ref: n,
                alt: i(z),
                decoding: i(x),
                loading: i(k),
                fetchpriority: e.fetchpriority,
                src: "data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'></svg>",
                "data-src": i(A),
                "data-srcset": i(L),
                "data-sizes": i(_)
            }, e.$attrs, {
                onLoad: V,
                onError: C
            }), null, 16, at)])) : (l(),
            m("img", b({
                key: 2,
                ref_key: "imgRef",
                ref: n,
                alt: i(z),
                decoding: i(x),
                loading: i(k),
                fetchpriority: e.fetchpriority,
                src: "data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'></svg>",
                "data-src": i(A),
                "data-srcset": i(L),
                "data-sizes": i(_)
            }, e.$attrs, {
                onLoad: V,
                onError: C,
                class: i(B) ? "!w-0 !h-0 !opacity-0 !max-w-0" : ""
            }), null, 16, nt))], 64)
        }
    }
});
export {lt as _};
