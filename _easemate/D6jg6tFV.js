import {_ as V} from "./CbDave5S.js";
import {b as W} from "./DyinbPIL.js";
import {d as $, r as x, j as m, ag as R, P as k, Q as a, R as v, V as l, Y as g, u as s, U as S, a6 as b, S as r, c as i, a9 as _, F as z, a5 as j, I as D, D as F} from "./Dk59UGQQ.js";
import {_ as M} from "./C991jsUV.js";
const U = {
    class: "value-popover-container p-2 bg-white"
}
  , Q = ["onClick"]
  , X = {
    class: "flex flex-col"
}
  , Y = {
    class: "text-sm"
}
  , q = {
    key: 0,
    class: "text-[11px] text-gray-500"
}
  , G = ["onClick"]
  , H = {
    key: 1,
    class: "w-4 h-4 opacity-0 group-hover:opacity-100 relative group/pin"
}
  , J = {
    class: "flex items-center gap-2"
}
  , K = {
    class: "text-sm font-normal text-ellipsis overflow-hidden whitespace-nowrap text-show-name laptop:font-normal"
}
  , te = $({
    __name: "IconValueCombox",
    props: {
        showBorder: {
            type: Boolean,
            default: !0
        },
        currentSelectId: {
            type: Number,
            default: 1
        },
        valueList: {
            type: Array,
            default: () => [{
                id: 1,
                showName: "1tem1",
                icon: "",
                details: ""
            }]
        },
        width: {
            type: String,
            default: "100%"
        },
        height: {
            type: String,
            default: "48px"
        },
        disabled: {
            type: Boolean,
            default: !1
        },
        disabledList: {
            type: Array,
            default: () => []
        },
        popWidth: {
            type: String,
            default: ""
        },
        supportPin: {
            type: Boolean,
            default: !1
        }
    },
    emits: ["curselectedChange", "pin"],
    setup(n, {emit: C}) {
        const t = n
          , w = C
          , h = x(!1)
          , f = x()
          , B = m( () => t.popWidth !== "" ? t.popWidth : f.value ? `${f.value.offsetWidth}px` : "auto")
          , d = m({
            get: () => !t.disabled && h.value,
            set: o => {
                t.disabled || (h.value = o)
            }
        })
          , c = m( () => {
            var o;
            return (o = t.valueList) == null ? void 0 : o.find(u => u.id === t.currentSelectId)
        }
        );
        function L(o) {
            w("pin", o.id)
        }
        function N(o) {
            t.disabled || t.disabledList.includes(o.id) || (h.value = !1,
            w("curselectedChange", o.id))
        }
        return (o, u) => {
            const p = V
              , A = R("PerfectScrollbar")
              , P = W
              , I = M;
            return a(),
            k(I, {
                open: s(d),
                "onUpdate:open": u[0] || (u[0] = e => D(d) ? d.value = e : null),
                "overlay-class-name": "value-select-popover",
                arrow: !1,
                color: "#2E2E2E",
                trigger: "hover",
                "overlay-inner-style": {
                    padding: 0
                },
                placement: "bottomLeft"
            }, {
                content: v( () => [r("div", {
                    class: "rounded-md border-[#ABABAB] border-[1px] shadow-sm",
                    style: S({
                        width: s(B)
                    })
                }, [i(A, {
                    class: "max-h-60 bg-white rounded-md",
                    options: {
                        wheelPropagation: !1,
                        swipeEasing: !0,
                        suppressScrollX: !0,
                        maxScrollbarLength: 100
                    }
                }, {
                    default: v( () => [r("div", U, [(a(!0),
                    l(z, null, j(t.valueList, e => {
                        var y;
                        return a(),
                        l("div", {
                            key: e.id,
                            class: b(["value-item group flex items-center gap-2 cursor-pointer rounded-md my-0.5 pr-7 pl-1 h-12 transition-all duration-200 ease-in-out hover:bg-[#f0f1f5]", {
                                "bg-[#f0f1f5] [background-image:url(/_image/ico_gou12_black.svg)] bg-no-repeat [background-position:calc(100%-6px)_center]": e.id === ((y = s(c)) == null ? void 0 : y.id),
                                "disabled opacity-50 cursor-not-allowed hover:!bg-transparent": n.disabledList.includes(e.id)
                            }]),
                            onClick: E => N(e)
                        }, [i(p, {
                            src: e.icon,
                            alt: e.showName,
                            width: "20",
                            height: "20"
                        }, null, 8, ["src", "alt"]), r("div", X, [r("span", Y, _(e.showName), 1), e.details ? (a(),
                        l("span", q, _(e.details), 1)) : g("", !0)]), t.supportPin ? (a(),
                        l("div", {
                            key: 0,
                            class: "ml-auto flex items-center self-center z-10",
                            onClick: F(E => L(e), ["stop"])
                        }, [e.pinned ? (a(),
                        k(p, {
                            key: 0,
                            src: "/model/tools_pin_sel.svg",
                            class: "w-4 h-4"
                        })) : (a(),
                        l("div", H, [i(p, {
                            src: "/model/tools_pin_nor.svg",
                            class: "absolute inset-0 w-4 h-4 group-hover/pin:hidden"
                        }), i(p, {
                            src: "/model/tools_pin_hov.svg",
                            class: "absolute inset-0 w-4 h-4 hidden group-hover/pin:block"
                        })]))], 8, G)) : g("", !0)], 10, Q)
                    }
                    ), 128))])]),
                    _: 1
                })], 4)]),
                default: v( () => [s(c) ? (a(),
                l("div", {
                    key: 0,
                    ref_key: "selectActiveRef",
                    ref: f,
                    class: b(["value-select-active group flex items-center gap-2 justify-between cursor-pointer bg-white w-full px-3 rounded-xl transition-all duration-200 ease-in-out", [{
                        "active bg-[#eef0f5]": s(d),
                        "with-border border-[0.5px] border-[#e5d6ff]": n.showBorder,
                        "disabled opacity-50 cursor-not-allowed hover:bg-white": n.disabled,
                        "hover:bg-[#eef0f5]": !n.disabled
                    }]]),
                    style: S({
                        width: t.width,
                        height: t.height
                    })
                }, [r("div", J, [i(p, {
                    src: s(c).icon,
                    alt: s(c).showName,
                    width: "20",
                    height: "20"
                }, null, 8, ["src", "alt"]), r("span", K, _(s(c).showName), 1)]), i(P, {
                    class: b(["value-expand-arrow transition-all duration-200 ease-in-out", {
                        "group-hover:rotate-180": !n.disabled,
                        "rotate-180": s(d) && !n.disabled
                    }])
                }, null, 8, ["class"])], 6)) : g("", !0)]),
                _: 1
            }, 8, ["open"])
        }
    }
});
export {te as _};
