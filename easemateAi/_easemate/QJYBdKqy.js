import {_ as w} from "./CbDave5S.js";
import {d as h, ad as b, j as g, V as a, Q as s, S as i, a9 as n, u as r, F as p, a5 as c, c as l} from "./Dk59UGQQ.js";
/* empty css        */
import {h as T} from "./DyinbPIL.js";
const V = {
    class: "popover-content"
}
  , G = {
    class: "popover-title"
}
  , f = {
    class: "popover-body"
}
  , k = {
    class: "popover-section"
}
  , x = {
    class: "text-[#1CBD20]"
}
  , S = {
    class: "image-examples"
}
  , E = {
    class: "popover-section"
}
  , F = {
    class: "text-[#E14E4E]"
}
  , y = {
    class: "image-examples"
}
  , I = h({
    __name: "ImageUploadTip",
    props: {
        funcType: {
            type: String,
            default: ""
        }
    },
    setup(_) {
        const {t: e} = b()
          , v = _
          , m = {
            hugVideoGenerator: {
                recommendationTips: [e("hugVideoGenerator.ui.recommendationTip1"), e("hugVideoGenerator.ui.recommendationTip2")],
                avoidTips: [e("hugVideoGenerator.ui.avoidTip1"), e("hugVideoGenerator.ui.avoidTip2"), e("hugVideoGenerator.ui.avoidTip3")],
                goodExamples: ["/hugVideoGenerator/hug-1.webp", "/hugVideoGenerator/hug-2.webp"],
                badExamples: ["/kissVideoGenerator/Frame_104.webp", "/kissVideoGenerator/Frame_105.webp"]
            },
            kissVideoGenerator: {
                recommendationTips: [e("kissVideoGenerator.ui.recommendationTip1"), e("kissVideoGenerator.ui.recommendationTip2")],
                avoidTips: [e("kissVideoGenerator.ui.avoidTip1"), e("kissVideoGenerator.ui.avoidTip2"), e("kissVideoGenerator.ui.avoidTip3")],
                goodExamples: ["/kissVideoGenerator/Frame_107.webp", "/kissVideoGenerator/Frame_106.webp"],
                badExamples: ["/kissVideoGenerator/Frame_104.webp", "/kissVideoGenerator/Frame_105.webp"]
            },
            faceSwap: {
                recommendationTips: [e("faceSwap.ui.chooseImageWithDistinctFeatures"), e("faceSwap.ui.makeSureFaceFrontFacing"), e("faceSwap.ui.includeOnlyOneIndividual")],
                avoidTips: [e("faceSwap.ui.avoidSideProfiles"), e("faceSwap.ui.avoidObscuredFeatures"), e("faceSwap.ui.avoidLowQualityImages")],
                goodExamples: ["/faceSwap/Frame_107.webp", "/faceSwap/Frame_106.webp"],
                badExamples: ["/faceSwap/Frame_108.webp", "/faceSwap/Frame_109.webp"]
            },
            muscleVideoGenerator: {
                recommendationTips: [e("muscle.ui.recommendationTip1"), e("muscle.ui.recommendationTip2")],
                avoidTips: [e("muscle.ui.avoidTip1"), e("muscle.ui.avoidTip2")],
                goodExamples: ["/muscleVideoGenerator/Recommendation1.webp", "/muscleVideoGenerator/Recommendation2.webp"],
                badExamples: ["/muscleVideoGenerator/Avoid-2.webp", "/muscleVideoGenerator/Avoid-1.webp"]
            },
            bikini: {
                recommendationTips: [e("muscle.ui.recommendationTip1"), e("muscle.ui.recommendationTip2")],
                avoidTips: [e("muscle.ui.avoidTip1"), e("muscle.ui.avoidTip2")],
                goodExamples: ["/bikini/bikiniExample1.webp", "/bikini/bikiniExample2.webp"],
                badExamples: ["/muscleVideoGenerator/Avoid-2.webp", "/muscleVideoGenerator/Avoid-1.webp"]
            }
        }
          , d = g( () => m[v.funcType] || m.kissVideoGenerator);
        return (C, B) => {
            const u = w;
            return s(),
            a("div", V, [i("h3", G, n(r(e)("faceSwap.ui.howToChooseRightImage")), 1), i("div", f, [i("div", k, [i("h4", x, n(r(e)("faceSwap.ui.recommendation")), 1), i("ul", null, [(s(!0),
            a(p, null, c(r(d).recommendationTips, o => (s(),
            a("li", {
                key: o
            }, n(o), 1))), 128))]), i("div", S, [(s(!0),
            a(p, null, c(r(d).goodExamples, (o, t) => (s(),
            a("div", {
                key: t,
                class: "image-container"
            }, [l(u, {
                src: o,
                width: "82",
                height: "100",
                alt: `Good example ${t + 1}`
            }, null, 8, ["src", "alt"])]))), 128))])]), i("div", E, [i("h4", F, n(r(e)("faceSwap.ui.avoid")), 1), i("ul", null, [(s(!0),
            a(p, null, c(r(d).avoidTips, o => (s(),
            a("li", {
                key: o
            }, n(o), 1))), 128))]), i("div", y, [(s(!0),
            a(p, null, c(r(d).badExamples, (o, t) => (s(),
            a("div", {
                key: t,
                class: "image-container"
            }, [l(u, {
                src: o,
                width: "82",
                height: "100",
                alt: `Bad example ${t + 1}`
            }, null, 8, ["src", "alt"])]))), 128))])])])])
        }
    }
})
  , R = T(I, [["__scopeId", "data-v-5bec227b"]]);
export {R as I};
