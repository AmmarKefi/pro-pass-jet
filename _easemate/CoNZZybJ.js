const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["./entry.BF0IX4Ah.css", "./index.B4Vtmy_e.css"]))) => i.map(i => d[i]);
import {d as S, ad as F, aA as N, o as K, w as U, P as _, Q as a, R as n, c as o, V as Y, F as $, a5 as G, u as l, S as i, a4 as Q, ay as Z, Y as u, Z as c, _ as r, p as j, az as q} from "./Dk59UGQQ.js";
import {H as J, L as W, B as X, a as ee} from "./Bu-_wwut.js";
import {a as oe, b as M} from "./D7IUZ7JG.js";
import {_ as te} from "./BB-hpOQ3.js";
import {U as ne} from "./C2d7sm6R.js";
import {K as ae, M as le, N as re, P as _e} from "./CbDave5S.js";
import {u as se, a as de} from "./JuASkUOF.js";
import "./0wx0dg6T.js";
import "./C991jsUV.js";
import "./CAzJCNrT.js";
import "./DyinbPIL.js";
import "./BS8H-q6z.js";
const ue = oe("components/Common/AppFooter.vue", () => r( () => import("./D0wWrJx3.js"), __vite__mapDeps([0]), import.meta.url).then(e => e.default || e))
  , ce = M("components/Common/AppLoading.vue", () => r( () => import("./B6YMCtQm.js"), __vite__mapDeps([0]), import.meta.url).then(e => e.default || e))
  , me = c( () => r( () => import("./CI_NpR6g.js"), __vite__mapDeps([0, 1]), import.meta.url).then(e => e.default || e))
  , ie = c( () => r( () => import("./D5iq1S1R.js"), __vite__mapDeps([0]), import.meta.url).then(e => e.default || e))
  , pe = c( () => r( () => import("./BCf6ChUd.js"), __vite__mapDeps([0]), import.meta.url).then(e => e.default || e))
  , fe = M("components/Common/MobileScrollTop.vue", () => r( () => import("./BfbgDvea.js"), [], import.meta.url).then(e => e.default || e))
  , he = c( () => r( () => import("./3ngXVcSU.js"), __vite__mapDeps([0]), import.meta.url).then(e => e.default || e))
  , ye = {
    tabindex: "0",
    class: "relative h-fit w-full max-w-[100vw]"
}
  , Me = {
    class: "relative w-full"
}
  , Ce = {
    class: "relative"
}
  , ge = S({
    __name: "default",
    setup(e) {
        const {locale: C} = F()
          , p = N()
          , {accountModalRef: f, accountModalMounted: m} = ae()
          , {checkInModalRef: v, checkInModalMounted: h} = le()
          , {consumptionRecordModalRef: L, consumptionRecordModalMounted: R} = re()
          , {presentCreditModalRef: I, presentCreditModalMounted: y} = _e()
          , {showPresentCredit: k} = se()
          , A = q(t => {
            m.value ? f.value.openModal() : m.value = !0
        }
        , 150)
          , z = t => t === "ph" ? "fil" : t === "ph-PH" ? "fil-PH" : t;
        return j(ne, A),
        K(async () => {
            await de() && (h.value = !0)
        }
        ),
        U(k, t => {
            t && (y.value = !0)
        }
        , {
            immediate: !0,
            deep: !0
        }),
        (t, ve) => {
            const E = W
              , P = J
              , V = ue
              , w = ce
              , x = me
              , s = te
              , b = ie
              , g = pe
              , H = fe
              , O = he
              , T = Z
              , D = X
              , B = ee;
            return a(),
            _(B, {
                lang: l(C),
                dir: l(p).htmlAttrs.dir
            }, {
                default: n( () => [o(P, null, {
                    default: n( () => [(a(!0),
                    Y($, null, G(l(p).link, d => (a(),
                    _(E, {
                        key: d.hid,
                        id: d.hid,
                        rel: d.rel,
                        href: d.href,
                        hreflang: z(d.hreflang)
                    }, null, 8, ["id", "rel", "href", "hreflang"]))), 128))]),
                    _: 1
                }), o(D, null, {
                    default: n( () => [i("div", ye, [i("div", Me, [Q(t.$slots, "default")]), o(V, {
                        "hydrate-on-visible": ""
                    }), o(w, {
                        "hydrate-on-idle": ""
                    }), o(T, null, {
                        default: n( () => [i("div", Ce, [o(s, null, {
                            default: n( () => [l(m) ? (a(),
                            _(x, {
                                key: 0,
                                ref_key: "accountModalRef",
                                ref: f
                            }, null, 512)) : u("", !0)]),
                            _: 1
                        }), o(s, null, {
                            default: n( () => [l(h) ? (a(),
                            _(b, {
                                key: 0,
                                ref_key: "checkInModalRef",
                                ref: v
                            }, null, 512)) : u("", !0)]),
                            _: 1
                        }), o(s, null, {
                            default: n( () => [l(R) ? (a(),
                            _(g, {
                                key: 0,
                                ref_key: "consumptionRecordModalRef",
                                ref: L
                            }, null, 512)) : u("", !0)]),
                            _: 1
                        }), o(s, null, {
                            default: n( () => [o(H, {
                                "hydrate-on-idle": ""
                            })]),
                            _: 1
                        }), o(s, null, {
                            default: n( () => [l(y) ? (a(),
                            _(O, {
                                key: 0,
                                ref_key: "presentCreditModalRef",
                                ref: I
                            }, null, 512)) : u("", !0)]),
                            _: 1
                        })])]),
                        _: 1
                    })])]),
                    _: 3
                })]),
                _: 3
            }, 8, ["lang", "dir"])
        }
    }
});
export {ge as default};
