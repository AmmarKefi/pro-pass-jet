import {d as l, Z as r, h, $ as c, a0 as m, a1 as u} from "./Dk59UGQQ.js";
function n(e, a) {
    return (b, o) => l({
        inheritAttrs: !1,
        props: e,
        emits: ["hydrated"],
        setup(d, t) {
            const s = r({
                loader: o
            })
              , i = r({
                hydrate: a(d),
                loader: () => Promise.resolve(s)
            })
              , y = () => {
                t.emit("hydrated")
            }
            ;
            return () => h(i, c(t.attrs, {
                onVnodeMounted: y
            }), t.slots)
        }
    })
}
const f = n({
    hydrateOnVisible: {
        type: [Object, Boolean],
        required: !1
    }
}, e => m(e.hydrateOnVisible === !0 ? void 0 : e.hydrateOnVisible))
  , v = n({
    hydrateOnIdle: {
        type: [Number, Boolean],
        required: !0
    }
}, e => e.hydrateOnIdle === 0 ? void 0 : u(e.hydrateOnIdle === !0 ? void 0 : e.hydrateOnIdle))
  , O = () => {}
  , C = n({
    hydrateNever: {
        type: Boolean,
        required: !0
    }
}, () => O);
export {f as a, v as b, C as c};
