const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["./entry.BF0IX4Ah.css"]))) => i.map(i => d[i]);
import {d as C, s as m, r as D, W as E, w as x, o as H, f as L, V as t, Q as e, c as w, u as o, F as k, P as f, X as p, Y as g, _ as u} from "./Dk59UGQQ.js";
import {c as P} from "./D7IUZ7JG.js";
import {u as S} from "./DKZ8yKY1.js";
import {S as V} from "./N2H4ap96.js";
const O = P("components/Common/SeoHeader.vue", () => u( () => import("./Cf7RrWYq.js"), __vite__mapDeps([0]), import.meta.url).then(r => r.default || r))
  , R = {
    class: "common-page-header w-full"
}
  , T = {
    key: 0,
    class: "h-24 w-full"
}
  , A = {
    key: 1,
    class: "header-placeholder w-full flex items-center justify-center"
}
  , B = {
    key: 0,
    class: "h-[68px] w-full flex flex-col"
}
  , I = {
    key: 1,
    class: "header-placeholder w-full flex items-center justify-center"
}
  , Q = C({
    __name: "Header",
    setup(r) {
        const n = m(null)
          , i = m(null)
          , s = m(null)
          , l = D(!1)
          , {isMobile: c} = S()
          , _ = E(document.body);
        async function v() {
            n.value || (n.value = (await u(async () => {
                const {default: a} = await import("./DndIoU_J.js");
                return {
                    default: a
                }
            }
            , __vite__mapDeps([0]), import.meta.url)).default,
            i.value = (await u(async () => {
                const {default: a} = await import("./DNpqMgEv.js");
                return {
                    default: a
                }
            }
            , __vite__mapDeps([0]), import.meta.url)).default)
        }
        async function y() {
            s.value || (s.value = (await u(async () => {
                const {default: a} = await import("./DWrzsSS1.js");
                return {
                    default: a
                }
            }
            , __vite__mapDeps([0]), import.meta.url)).default)
        }
        function M() {
            l.value = !l.value,
            _.value = l.value
        }
        function h() {
            l.value = !1,
            _.value = !1
        }
        return x(c, (a, d) => {
            a && !d ? v() : !a && d && (y(),
            h())
        }
        ),
        H(async () => {
            c.value ? await v() : await y()
        }
        ),
        L( () => {
            _.value = !1
        }
        ),
        (a, d) => {
            const b = O;
            return e(),
            t("div", R, [w(o(V)), o(c) ? (e(),
            t(k, {
                key: 1
            }, [o(n) ? (e(),
            t("div", B, [(e(),
            f(p(o(n)), {
                "is-mobile-menu-open": o(l),
                onToggleMenu: M
            }, null, 40, ["is-mobile-menu-open"])), o(i) ? (e(),
            f(p(o(i)), {
                key: 0,
                "is-open": o(l),
                onCloseMenu: h
            }, null, 40, ["is-open"])) : g("", !0)])) : (e(),
            t("div", I, " "))], 64)) : (e(),
            t(k, {
                key: 0
            }, [o(s) ? (e(),
            t("div", T, [(e(),
            f(p(o(s))))])) : (e(),
            t("div", A, " "))], 64)), w(b, {
                "hydrate-never": ""
            })])
        }
    }
});
export {Q as _};
