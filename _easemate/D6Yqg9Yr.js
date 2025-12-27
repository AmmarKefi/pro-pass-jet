import {ac as N, r as t} from "./Dk59UGQQ.js";
import {m as Y, n as z, U as l, R as M, o as T} from "./CbDave5S.js";
import {b as $} from "./C991jsUV.js";
const V = N("picture-upload", () => {
    const u = t(null)
      , c = t("")
      , n = t(!1)
      , f = t("");
    function d() {
        u.value = null,
        c.value = "",
        f.value = "",
        n.value = !1,
        v.value = 0,
        o.value = l.STATE_READY
    }
    const {readFileMd5: w} = Y()
      , i = t(null)
      , s = z()
      , p = t(!1)
      , v = t(0)
      , o = t(l.STATE_READY)
      , S = t("")
      , D = async (a, r) => {
        const e = r || u.value;
        if (!e)
            return;
        const m = await s.getS3Key((e == null ? void 0 : e.name) || "")
          , _ = await w(e)
          , y = await s.getUploadUrl(m, _);
        if (!y) {
            n.value = !1;
            return
        }
        const {upload_url: E, download_url: P, action: O, session_id: F} = y;
        if (n.value = !0,
        i.value = {
            key: m,
            session_id: F,
            action: O,
            value: _,
            origin_file_name: (e == null ? void 0 : e.name) || "",
            url: P,
            file_size: (e == null ? void 0 : e.size) || 0,
            format: (e == null ? void 0 : e.type.split("/")[1]) || ""
        },
        E) {
            try {
                p.value = !0,
                o.value = l.STATE_UPLOADING;
                const h = {
                    url: E,
                    file: e,
                    onUploadProgress: g => {
                        let A = g;
                        g >= 99 && (A = 99),
                        v.value = A
                    }
                }
                  , {status: I} = await s.put(h);
                I === M.SUCCESS && (f.value = P,
                a == null || a({
                    ...i.value
                }),
                p.value = !1,
                v.value = 100,
                o.value = l.STATE_UPLOAD_SUCCESS)
            } catch {
                o.value = l.STATE_READY
            }
            n.value = !1;
            return
        }
        $.error("File upload failed. Please check your connection and try again")
    }
    ;
    function R(a) {
        return a.type.startsWith("video/")
    }
    async function C(a) {
        try {
            if (a) {
                const r = a
                  , {name: e} = r;
                return S.value = e,
                u.value = a,
                n.value = !0,
                c.value = T(a),
                !0
            }
            return !1
        } catch {
            return !1
        }
    }
    async function L(a) {
        try {
            if (a) {
                const r = a
                  , {name: e} = r;
                return S.value = e,
                u.value = a,
                n.value = !0,
                c.value = T(a),
                !0
            }
            return !1
        } catch {
            return !1
        }
    }
    const U = () => {
        i.value = null
    }
    ;
    return {
        shotFileUrl: c,
        setScreenShotPic: L,
        setFile: C,
        isVideoFile: R,
        deleteScreenShotPic: d,
        handlePicUpLoad: D,
        cancelUpload: async () => {
            await (s == null ? void 0 : s.cancel()),
            d(),
            U()
        }
        ,
        isupLoading: n,
        picdownloadUrl: f,
        uploadProgress: v,
        pageState: o,
        fileName: S,
        uploadFileInfo: i,
        $reset: () => {
            d(),
            U()
        }
    }
}
);
export {V as u};
