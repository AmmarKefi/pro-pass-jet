import {a as d} from "./DyinbPIL.js";
import {d as p, j as s, V as _, Q as l, q as u, B as f, u as g, S as e, c as h, a9 as t} from "./Dk59UGQQ.js";
import {a as x} from "./CbDave5S.js";
const v = {
    class: "flex items-center justify-center h-6"
}
  , S = {
    class: "flex items-center justify-center gap-2"
}
  , B = {
    class: "text-sm font-normal text-[#434250] mr-1"
}
  , j = {
    class: "text-sm font-normal text-[#1D1C20]"
}
  , L = p({
    __name: "index",
    props: {
        credits: {}
    },
    setup(o) {
        const n = x()
          , r = s( () => n.isLoggedIn)
          , a = o
          , c = s( () => !!r.value);
        return (i, y) => {
            const m = d;
            return l(),
            _("div", v, [u(e("div", S, [h(m), e("p", null, [e("span", B, t(i.$t("pricing.creditsRequired")), 1), e("span", j, t(a.credits), 1)])], 512), [[f, g(c)]])])
        }
    }
});
export {L as _};
