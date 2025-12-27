import {b as p, w as d, _ as m} from "./CbDave5S.js";
import {d as x, ad as _, r as u, V as f, Y as h, u as t, Q as b, S as e, c as v, a9 as a, H as g} from "./Dk59UGQQ.js";
import {h as B} from "./DyinbPIL.js";
const k = {
    key: 0,
    class: "sales-baner w-full h-[48px] flex items-center justify-center"
}
  , w = {
    class: "flex flex-row items-center gap-1"
}
  , N = {
    class: "text-[#2A2A2A] font-medium text-sm laptop:text-base"
}
  , y = {
    class: "text-[#2A2A2A] font-medium text-sm laptop:text-base"
}
  , A = x({
    __name: "index",
    setup(C) {
        const {navigateToPath: n} = p()
          , {clickSalesSaveNow: c} = d()
          , {t: s} = _()
          , r = () => {
            c(),
            n({
                path: "/pricing",
                query: {
                    user_scene: "basic"
                }
            }, !0)
        }
          , i = u(!1);
        return (S, o) => {
            const l = m;
            return t(i) ? h("", !0) : (b(),
            f("div", k, [e("div", w, [v(l, {
                class: "hidden laptop:block",
                src: "/Christmas/pic_christmas_tree.webp",
                width: "66px",
                height: "22px"
            }), e("span", N, a(t(s)("salesBanner.reason")), 1), o[0] || (o[0] = e("span", {
                class: "text-[#6200FF] font-bold relative inline-block text-sm laptop:text-xl"
            }, [e("span", {
                class: "absolute bottom-1 left-0 right-0 bg-[#FF692E] rounded-[4px] h-2 z-[-1]"
            }), g(" 40% ")], -1)), e("span", y, a(t(s)("salesBanner.discount")) + " !!!", 1), e("div", {
                class: "save-button ml-3 flex items-center py-[6px] rounded-3xl text-white font-medium text-sm cursor-pointer px-1 laptop:px-6",
                onClick: r
            }, a(t(s)("salesBanner.saveNow")), 1)])]))
        }
    }
})
  , T = B(A, [["__scopeId", "data-v-28edbdce"]]);
export {T as S};
