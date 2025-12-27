import {b as r, e as i, a, d as c, i as u, k as d} from "./CbDave5S.js";
import {j as f, a7 as p} from "./Dk59UGQQ.js";
const x = () => {
    const {getRoutePath: e} = r()
      , s = i();
    return {
        showPresentCredit: f( () => {
            const t = e();
            return t.includes("invitation-landing") || t.includes("refer-friends") ? !1 : s.isPresentCredit
        }
        )
    }
}
  , C = async () => {
    const e = a()
      , {isLoggedIn: s} = p(e)
      , {getCookie: n} = c()
      , {getRoutePath: t} = r();
    if (s.value) {
        if (t().includes("invitation-landing"))
            return !1;
        const o = n("checkin_time");
        return o ? u(d(o)) ? !1 : !await e.checkTokenExpired() : !await e.checkTokenExpired()
    }
    return !1
}
;
export {C as a, x as u};
