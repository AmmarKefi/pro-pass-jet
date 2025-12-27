import {p as t, _ as M} from "./CbDave5S.js";
import {d as v, ad as b, j as g, w as S, o as N, f as k, V as p, Q as d, S as m, a9 as A, u as f, F as y, a5 as w, a6 as G, P as B, U} from "./Dk59UGQQ.js";
import {u as C} from "./DFo4DfSd.js";
import {h as O} from "./DyinbPIL.js";
const D = {
    class: "flex flex-col gap-1 w-full"
}
  , F = {
    class: "text-[14px] font-normal text-[#1D1C20]"
}
  , L = {
    class: "flex gap-4 items-center justify-start"
}
  , T = ["onClick"]
  , $ = {
    class: "text-[14px] font-normal text-[#434250] mb-[2px]"
}
  , j = v({
    __name: "ImageAspectRatios",
    props: {
        disabled: {
            type: Boolean,
            default: !1
        },
        is4oImage: {
            type: Boolean,
            default: !1
        }
    },
    emits: ["ratioSelected"],
    setup(u, {emit: h}) {
        const R = u
          , I = h
          , {t: x} = b()
          , e = C()
          , E = new Map([[t.FOUR_O_IMAGE, e.image_4o_AspectRatios], [t.NANO_BANANA, e.nano_banana_AspectRatios], [t.SEEDREAM_4, e.nano_banana_AspectRatios], [t.SEEDREAM_REAL, e.kling_o1_image_AspectRatios], [t.HUNYUAN_3_0, e.image_4o_AspectRatios], [t.KLING_O1_IMAGE, e.kling_o1_image_AspectRatios], [t.GPT_1_5_IMAGE, e.image_4o_AspectRatios]])
          , _ = new Map([[t.FOUR_O_IMAGE, "select_4o_RatioId"], [t.NANO_BANANA, "select_nano_banana_RatioId"], [t.SEEDREAM_4, "select_nano_banana_RatioId"], [t.SEEDREAM_REAL, "select_nano_banana_RatioId"], [t.HUNYUAN_3_0, "select_4o_RatioId"]])
          , o = g( () => E.get(e.selectModelId) || e.imageAspectRatios)
          , i = g( () => {
            if (_.has(e.selectModelId)) {
                const a = _.get(e.selectModelId);
                return e[a]
            }
            return e.selectRatioId
        }
        );
        function n(a) {
            var l;
            if (!R.disabled) {
                if (_.has(e.selectModelId)) {
                    const c = _.get(e.selectModelId);
                    e[c] = a
                } else
                    e.selectRatioId = a;
                I("ratioSelected", ((l = o.value.find(c => c.id === a)) == null ? void 0 : l.ratio) || "")
            }
        }
        S(o, a => {
            !a.find(l => l.id === i.value) && a.length > 0 ? n(a[0].id) : n(i.value)
        }
        , {
            immediate: !0
        });
        let r = null;
        return N( () => {
            r = setTimeout( () => {
                o.value.length > 0 && (i.value ? n(i.value) : n(o.value[0].id))
            }
            , 300)
        }
        ),
        k( () => {
            r && (clearTimeout(r),
            r = null)
        }
        ),
        (a, l) => {
            const c = M;
            return d(),
            p("div", D, [m("span", F, A(f(x)("videoGenerate.ui.outputAspectRatios")), 1), m("div", L, [(d(!0),
            p(y, null, w(f(o), s => (d(),
            p("div", {
                key: s.id,
                class: G(["ratios-item flex flex-col items-center justify-between w-[70px] h-[60px]", {
                    selected: f(i) === s.id,
                    "cursor-pointer": !u.disabled,
                    disabled: u.disabled
                }]),
                onClick: z => n(s.id)
            }, [s.imgSrc ? (d(),
            B(c, {
                key: 0,
                src: s.imgSrc,
                width: String(s.iwidth),
                height: String(s.iheight)
            }, null, 8, ["src", "width", "height"])) : (d(),
            p("div", {
                key: 1,
                class: "item-bkg bg-[#918FA1] rounded-[3px] flex mt-1",
                style: U({
                    width: `${s.iwidth}px`,
                    height: `${s.iheight}px`
                })
            }, null, 4)), m("div", $, A(s.ratio), 1)], 10, T))), 128))])])
        }
    }
})
  , K = O(j, [["__scopeId", "data-v-56b68e50"]]);
export {K as I};
