import {_} from "./CbDave5S.js";
import {d as f, aw as h, j as g, P as w, Q as a, R as s, V as c, F as x, a5 as C, c as i, u as t, S as d} from "./Dk59UGQQ.js";
import {Y as k, _ as y} from "./CAzJCNrT.js";
import {y as v} from "./C991jsUV.js";
import {h as I} from "./DyinbPIL.js";
import "./0wx0dg6T.js";
import "./BS8H-q6z.js";
const B = {
    class: "custom-slick-arrow",
    style: {
        left: "2px",
        "z-index": "1"
    }
}
  , V = {
    class: "custom-slick-arrow",
    style: {
        right: "2px"
    }
}
  , W = f({
    __name: "ImageCarousel",
    props: {
        images: {},
        initialSlide: {
            default: 0
        },
        imageWidth: {
            default: "550"
        },
        imageHeight: {
            default: "360"
        }
    },
    setup(m) {
        h(e => ({
            "5d7f405e": t(o)
        }));
        const r = m
          , o = g( () => r.imageWidth ? `${r.imageWidth}px` : "550px");
        return (e, S) => {
            const u = _
              , p = v;
            return a(),
            w(p, {
                autoplay: "",
                arrows: "",
                "initial-slide": e.initialSlide,
                dots: !1,
                class: "w-full h-full rounded-lg items-center justify-center"
            }, {
                prevArrow: s( () => [d("div", B, [i(t(y))])]),
                nextArrow: s( () => [d("div", V, [i(t(k))])]),
                default: s( () => [(a(!0),
                c(x, null, C(e.images, (l, n) => (a(),
                c("div", {
                    class: "w-full h-full",
                    key: n
                }, [i(u, {
                    width: t(o),
                    height: e.imageHeight,
                    src: l.src,
                    alt: l.alt || `Image ${n + 1}`
                }, null, 8, ["width", "height", "src", "alt"])]))), 128))]),
                _: 1
            }, 8, ["initial-slide"])
        }
    }
})
  , O = I(W, [["__scopeId", "data-v-16e39ded"]]);
export {O as default};
