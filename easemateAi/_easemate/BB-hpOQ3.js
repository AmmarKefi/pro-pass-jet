import {S as r} from "./C991jsUV.js";
import {d, P as s, Q as a, R as l, a4 as t, aa as p, S as i, $ as f} from "./Dk59UGQQ.js";
const y = d({
    inheritAttrs: !1,
    __name: "index",
    props: {
        showskeleton: {
            type: Boolean,
            default: !1
        },
        delay: {
            default: 10
        },
        wrapperClassName: {},
        loadingSize: {
            default: "default"
        }
    },
    setup(u) {
        return (e, n) => {
            const o = r;
            return a(),
            s(p, null, {
                fallback: l( () => [t(e.$slots, "fallback", {}, () => [i("div", f({
                    class: ["w-full flex items-center justify-center min-h-10", e.showskeleton ? "p-8" : ""]
                }, e.$attrs), [e.showskeleton ? (a(),
                s(o, {
                    key: 0,
                    size: "large"
                }, {
                    default: l( () => n[0] || (n[0] = [i("div", {
                        class: "min-h-80 w-full"
                    }, " ", -1)])),
                    _: 1,
                    __: [0]
                })) : (a(),
                s(o, {
                    key: 1,
                    size: e.loadingSize,
                    delay: e.delay,
                    spinning: ""
                }, null, 8, ["size", "delay"]))], 16)])]),
                default: l( () => [t(e.$slots, "default")]),
                _: 3
            })
        }
    }
});
export {y as _};
