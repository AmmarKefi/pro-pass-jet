import {u as a} from "./CbDave5S.js";
import {a2 as d, a3 as l, w as v, j as i} from "./Dk59UGQQ.js";
const n = () => {
    const e = d("device-info");
    e.value || (e.value = window.__INITIAL_DEVICE__ || {
        isMobile: void 0,
        isTablet: void 0,
        isDesktop: void 0,
        deviceType: void 0
    });
    {
        const t = l("(max-width: 1366px)");
        v(t, () => {
            const s = a(window.innerWidth);
            if (e.value.deviceType !== s.deviceType) {
                e.value = s;
                const o = document.documentElement;
                o.classList.remove("is-mobile", "is-desktop"),
                o.classList.add(s.isMobile ? "is-mobile" : "is-desktop")
            }
        }
        , {
            immediate: !1
        })
    }
    return {
        isMobile: i( () => e.value.isMobile),
        isTablet: i( () => e.value.isTablet),
        isDesktop: i( () => e.value.isDesktop),
        deviceType: i( () => e.value.deviceType)
    }
}
;
export {n as u};
