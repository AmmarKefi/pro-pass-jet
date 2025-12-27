import {b as N, h as F} from "./DyinbPIL.js";
import {d as V, aw as R, r as g, j as l, ag as E, P, Q as n, R as p, V as f, Y as j, u as s, U as m, a6 as y, S as d, c as w, a9 as _, F as $, a5 as z, I as D} from "./Dk59UGQQ.js";
import {_ as U} from "./C991jsUV.js";
/* empty css        */
const W = {
    class: "value-popover-container"
}
  , M = ["onClick"]
  , O = {
    class: "text-sm truncate"
}
  , Q = V({
    __name: "ValueSelectCommbox",
    props: {
        showBorder: {
            type: Boolean,
            default: !0
        },
        currentSelectId: {
            type: String,
            default: "1"
        },
        valueList: {
            type: Array,
            default: () => [{
                id: "1",
                showName: ""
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
        currentItemStyle: {
            type: Object,
            default: () => ({})
        },
        bgColor: {
            type: String,
            default: "#FFFFFF"
        },
        borderRadius: {
            type: String,
            default: "12px"
        }
    },
    emits: ["curselectedChange"],
    setup(o, {emit: x}) {
        R(t => ({
            "49854a66": o.bgColor
        }));
        const e = o
          , S = x
          , i = g(!1)
          , c = g()
          , C = l( () => c.value ? `${c.value.offsetWidth}px` : "auto")
          , r = l({
            get: () => !e.disabled && i.value,
            set: t => {
                e.disabled || (i.value = t)
            }
        })
          , u = l( () => h.value.find(t => t.id === e.currentSelectId) || {
            id: "Auto",
            showName: "Auto"
        });
        function B(t) {
            e.disabled || e.disabledList.includes(t.id) || (i.value = !1,
            S("curselectedChange", t.id))
        }
        function A(t) {
            return t.showName
        }
        const h = l( () => e.valueList.length === 0 ? [{
            id: "1",
            showName: ""
        }] : e.valueList);
        return (t, v) => {
            const L = E("PerfectScrollbar")
              , k = N
              , I = U;
            return n(),
            P(I, {
                open: s(r),
                "onUpdate:open": v[0] || (v[0] = a => D(r) ? r.value = a : null),
                "overlay-class-name": "value-select-popover",
                arrow: !1,
                color: "#2E2E2E",
                trigger: "hover",
                "overlay-inner-style": {
                    padding: 0
                },
                placement: "bottomLeft"
            }, {
                content: p( () => [d("div", {
                    class: "rounded-md border-[#ABABAB] border-[1px] shadow-sm",
                    style: m({
                        width: s(C)
                    })
                }, [w(L, {
                    class: "max-h-60 bg-white rounded-md",
                    options: {
                        wheelPropagation: !1,
                        swipeEasing: !0,
                        suppressScrollX: !0,
                        maxScrollbarLength: 100
                    }
                }, {
                    default: p( () => [d("div", W, [(n(!0),
                    f($, null, z(s(h), a => {
                        var b;
                        return n(),
                        f("div", {
                            key: a.id,
                            class: y(["value-item flex items-center gap-2 cursor-pointer rounded-md", {
                                current: a.id === ((b = s(u)) == null ? void 0 : b.id),
                                disabled: o.disabledList.includes(a.id)
                            }]),
                            onClick: X => B(a)
                        }, [d("span", O, _(a.showName), 1)], 10, M)
                    }
                    ), 128))])]),
                    _: 1
                })], 4)]),
                default: p( () => [s(u) ? (n(),
                f("div", {
                    key: 0,
                    ref_key: "selectActiveRef",
                    ref: c,
                    class: y(["value-select-active px-3 flex items-center gap-2 cursor-pointer justify-between", [{
                        active: s(r),
                        "with-border": o.showBorder,
                        disabled: o.disabled
                    }]]),
                    style: m({
                        width: e.width,
                        height: e.height,
                        backgroundColor: e.bgColor,
                        borderRadius: e.borderRadius
                    })
                }, [d("span", {
                    class: "text-base text-ellipsis overflow-hidden whitespace-nowrap",
                    style: m(e.currentItemStyle)
                }, _(A(s(u))), 5), w(k, {
                    class: "value-expand-arrow"
                })], 6)) : j("", !0)]),
                _: 1
            }, 8, ["open"])
        }
    }
})
  , J = F(Q, [["__scopeId", "data-v-ea8ebca2"]]);
export {J as V};
