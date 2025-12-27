import {d as C, ad as N, r as _, j as l, w as T, V as L, Q as g, c as m, S as f, u as n, I as z, R as v, P as K, Y as M, H as R, a9 as y} from "./Dk59UGQQ.js";
import {u as j} from "./DFo4DfSd.js";
import {u as A} from "./BaLuL2DC.js";
import {f as D, _ as O, B as U} from "./C991jsUV.js";
import {L as H} from "./CAzJCNrT.js";
/* empty css        */
import {h as Q} from "./DyinbPIL.js";
const Y = {
    class: "prompt-container"
}
  , Z = {
    class: "flex justify-end w-full px-2"
}
  , q = {
    class: "text-xs"
}
  , F = {
    class: "btn-content"
}
  , J = C({
    __name: "PromptEnhanceArea",
    props: {
        modelValue: {
            type: String,
            default: ""
        },
        enhanceMode: {
            type: String,
            default: "image"
        },
        useVideoStore: {
            type: Boolean,
            default: !1
        },
        rows: {
            type: Number,
            default: 7
        },
        disabled: {
            type: Boolean,
            default: !1
        },
        placeholder: {
            type: String,
            default: ""
        },
        popoverClass: {
            type: String,
            default: "prompt-enhance-popover"
        }
    },
    emits: ["update:modelValue"],
    setup(r, {emit: b}) {
        const a = r
          , x = b
          , {t: p} = N()
          , V = j()
          , E = A()
          , c = _(null)
          , d = _(!1)
          , t = l({
            get: () => a.modelValue,
            set: e => x("update:modelValue", e)
        })
          , s = l( () => a.useVideoStore ? E : V);
        function S() {
            var e;
            t.value.trim() && (c.value = t.value,
            d.value = !0,
            (e = s.value) == null || e.promptEnhance(t.value, a.enhanceMode))
        }
        T( () => {
            var e;
            return (e = s.value) == null ? void 0 : e.isPromptEnhancing
        }
        , e => {
            if (!e) {
                const o = s.value;
                if (!o)
                    return;
                const u = o.promptEnhanceResult;
                if (!u)
                    return;
                o.enhanceType === a.enhanceMode && (t.value = u,
                o.clearPromptEnhance())
            }
        }
        );
        function w(e) {
            (e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "Z") && d.value && c.value !== null && (e.preventDefault(),
            t.value = c.value,
            d.value = !1,
            c.value = null)
        }
        const B = l( () => p("fluxImageGenerator.ui.promptEnhance"))
          , P = l( () => a.useVideoStore ? p("videoGenerate.ui.promptEnhanceTip") : p("fluxImageGenerator.ui.promptEnhanceTooltip"))
          , h = l( () => {
            const e = s.value;
            return !t.value.trim() || ((e == null ? void 0 : e.isPromptEnhancing) ?? !1) || a.disabled
        }
        );
        return (e, o) => {
            const u = D
              , k = H
              , G = U
              , I = O;
            return g(),
            L("div", Y, [m(u, {
                value: n(t),
                "onUpdate:value": o[0] || (o[0] = i => z(t) ? t.value = i : null),
                class: "w-full p-4 pt-2 textarea-scrollbar",
                bordered: !1,
                placeholder: r.placeholder,
                rows: a.rows,
                style: {
                    resize: "none",
                    "min-height": "40px"
                },
                disabled: r.disabled,
                onKeydown: w
            }, null, 8, ["value", "placeholder", "rows", "disabled"]), f("div", Z, [m(I, {
                trigger: "hover",
                placement: "bottomLeft",
                "overlay-class-name": r.popoverClass,
                open: n(h) ? !1 : void 0
            }, {
                content: v( () => [f("span", q, y(n(P)), 1)]),
                default: v( () => [m(G, {
                    size: "small",
                    class: "prompt-enhance-btn",
                    disabled: n(h),
                    onClick: S
                }, {
                    default: v( () => {
                        var i;
                        return [f("span", F, [(i = n(s)) != null && i.isPromptEnhancing ? (g(),
                        K(k, {
                            key: 0,
                            class: "mr-1"
                        })) : M("", !0), R(" " + y(n(B)), 1)])]
                    }
                    ),
                    _: 1
                }, 8, ["disabled"])]),
                _: 1
            }, 8, ["overlay-class-name", "open"])])])
        }
    }
})
  , ne = Q(J, [["__scopeId", "data-v-d26eb341"]]);
export {ne as P};
