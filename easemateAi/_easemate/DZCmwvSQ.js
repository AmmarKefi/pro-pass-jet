const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["./entry.BF0IX4Ah.css"]))) => i.map(i => d[i]);
import {d as B, a7 as L, i as O, V as z, Q as e, c as t, S as s, a8 as R, u as i, R as o, a9 as m, P as a, Z as S, _ as N} from "./Dk59UGQQ.js";
import {a as P, b as U, _ as A} from "./CbDave5S.js";
import {U as H} from "./C2d7sm6R.js";
import {C as I, a as V, B as $} from "./C991jsUV.js";
import {b as j, M as w} from "./CAzJCNrT.js";
const D = S( () => N( () => import("./SFWcG-jm.js"), __vite__mapDeps([0]), import.meta.url).then(n => n.default || n))
  , T = {
    class: "flex justify-between py-4 px-3 bg-[#E9DEF5]"
}
  , F = {
    class: "flex"
}
  , G = {
    class: "text-base"
}
  , J = B({
    __name: "MobileHeader",
    props: {
        isMobileMenuOpen: {
            type: Boolean,
            default: !1
        }
    },
    emits: ["toggle-menu"],
    setup(n, {emit: u}) {
        const p = u
          , d = P()
          , {getUser: f} = L(d)
          , {getHomeRoutePath: g} = U()
          , y = O(H)
          , h = () => {
            p("toggle-menu")
        }
        ;
        return (c, l) => {
            const b = A
              , v = R
              , x = D
              , r = $
              , k = V
              , C = I
              , E = j
              , M = w;
            return e(),
            z("div", T, [t(v, {
                to: i(g),
                class: "flex items-center text-gray-222 hover:text-gray-222"
            }, {
                default: o( () => [t(b, {
                    class: "mr-2",
                    src: "/ico_logo24.svg",
                    width: "24",
                    height: "24",
                    alt: "EaseMate AI",
                    "enable-lazy-load": !1,
                    fetchpriority: "high",
                    preload: ""
                }), s("strong", null, m(c.$t("header.brand")), 1)]),
                _: 1
            }, 8, ["to"]), s("div", F, [t(C, {
                theme: {
                    components: {
                        Button: {
                            lineWidth: 0,
                            controlHeight: 36,
                            colorLink: "#9C41E0",
                            colorLinkHover: "#9C41E0",
                            colorLinkActive: "#9C41E0"
                        }
                    }
                }
            }, {
                default: o( () => [t(k, {
                    size: 16
                }, {
                    default: o( () => [i(f) ? (e(),
                    a(x, {
                        key: 0
                    })) : (e(),
                    a(r, {
                        key: 1,
                        class: "flex items-center justify-center rounded-lg hover:bg-system-color-button-hover active:bg-system-color-button-active",
                        type: "link",
                        onClick: l[0] || (l[0] = K => {
                            var _;
                            return (_ = i(y)) == null ? void 0 : _()
                        }
                        )
                    }, {
                        default: o( () => [s("span", G, m(c.$t("header.buttons.login")), 1)]),
                        _: 1
                    }))]),
                    _: 1
                })]),
                _: 1
            }), s("div", {
                class: "mobile-menu-button ml-4 mb-1",
                onClick: h
            }, [t(r, {
                type: "text"
            }, {
                icon: o( () => [n.isMobileMenuOpen ? (e(),
                a(E, {
                    key: 0,
                    style: {
                        "font-size": "18px"
                    }
                })) : (e(),
                a(M, {
                    key: 1,
                    style: {
                        "font-size": "18px"
                    }
                }))]),
                _: 1
            })])])])
        }
    }
});
export {J as _};
