import {_ as Q} from "./hbvhW4MV.js";
import {h as P, aO as J} from "./DyinbPIL.js";
import {U as d, n as X, m as Z, _ as ee} from "./CbDave5S.js";
import {d as R, ad as B, r as p, j as E, V as m, Q as s, S as n, U as Y, P as H, Y as U, u as a, R as te, c as w, a6 as ae, n as le, a9 as k, F as oe, a5 as se, D as ne} from "./Dk59UGQQ.js";
import {S as ie, U as re, b as de} from "./C991jsUV.js";
import {I as ue} from "./CdcFCCjS.js";
import {u as ce} from "./rfSYd69G.js";
const pe = {
    class: "relative w-full nano-image-uploader"
}
  , me = {
    class: "img-style-container flex flex-col"
}
  , fe = {
    class: "flex flex-row items-stretch gap-4 h-full"
}
  , _e = {
    class: "image-style-uploader relative"
}
  , ge = {
    class: "uploader-inner"
}
  , he = {
    key: 0,
    class: "flex flex-col items-center justify-center h-full"
}
  , ve = {
    key: 1,
    class: "flex flex-col items-center justify-center h-full"
}
  , xe = R({
    __name: "Uploader",
    props: {
        funType: {
            default: ""
        },
        disabled: {
            type: Boolean,
            default: !1
        },
        width: {
            default: "210px"
        },
        height: {
            default: "190px"
        }
    },
    emits: ["uploaded"],
    setup(S, {expose: D, emit: i}) {
        const f = S
          , e = i
          , {t: g} = B({
            useScope: "local",
            inheritLocale: !0
        })
          , h = p("")
          , b = p(!1)
          , r = p(null)
          , u = p(!1)
          , l = p(0)
          , c = p(d.STATE_READY)
          , T = p("")
          , v = X()
          , {readFileMd5: C} = Z();
        E( () => {
            var t;
            return (t = r.value) == null ? void 0 : t.url
        }
        );
        const x = E( () => u.value);
        E( () => l.value);
        const _ = E( () => c.value);
        function F(t) {
            return t === "image/png" || t === "image/jpeg" || t === "image/jpg"
        }
        function G(t, o) {
            return t.size > 10485760 ? (de.error(g("fluxImageGenerator.ui.fileSizeError")),
            !1) : (F(t.type) && (l.value = 0),
            !0)
        }
        async function O(t) {
            try {
                if (t.file) {
                    const o = t.file
                      , y = o.type.toLowerCase();
                    if (h.value = y,
                    T.value = o.name,
                    F(y)) {
                        u.value = !0,
                        c.value = d.STATE_UPLOADING;
                        const I = await v.getS3Key(o.name)
                          , A = await C(o)
                          , L = await v.getUploadUrl(I, A);
                        if (!L) {
                            u.value = !1,
                            c.value = d.STATE_READY;
                            return
                        }
                        const {upload_url: j, download_url: M, action: W, session_id: q} = L;
                        if (j)
                            try {
                                const $ = {
                                    url: j,
                                    file: o,
                                    onUploadProgress: N => {
                                        let z = N;
                                        N >= 99 && (z = 99),
                                        l.value = z
                                    }
                                }
                                  , {status: K} = await v.put($);
                                K === 200 && (r.value = {
                                    key: I,
                                    session_id: q,
                                    action: W,
                                    value: A,
                                    origin_file_name: o.name,
                                    url: M,
                                    file_size: o.size,
                                    format: o.type.split("/")[1] || ""
                                },
                                l.value = 100,
                                c.value = d.STATE_UPLOAD_SUCCESS,
                                r.value && e("uploaded", {
                                    ...r.value
                                }),
                                le( () => {
                                    V()
                                }
                                ))
                            } catch {
                                c.value = d.STATE_READY
                            }
                        u.value = !1
                    }
                }
            } catch {
                u.value = !1,
                c.value = d.STATE_READY
            }
        }
        function V() {
            r.value = null,
            h.value = "",
            b.value = !1,
            u.value = !1,
            l.value = 0,
            c.value = d.STATE_READY,
            T.value = ""
        }
        return D({
            uploadFile: r
        }),
        (t, o) => {
            const y = ee
              , I = ie
              , A = re;
            return s(),
            m("div", pe, [n("div", {
                class: "img-style-container-wrapper",
                style: Y({
                    width: f.width,
                    height: f.height
                })
            }, [n("div", me, [n("div", fe, [n("div", _e, [a(r) ? U("", !0) : (s(),
            H(A, {
                key: 0,
                class: ae(["image-upload-dragger w-full", {
                    "is-disabled": f.disabled
                }]),
                disabled: f.disabled || a(x) || a(b),
                accept: ".png,.jpg,.jpeg",
                name: "file",
                "support-server-render": "",
                "max-count": 1,
                "show-upload-list": !1,
                "before-upload": G,
                "custom-request": O,
                "aria-disabled": f.disabled ? "true" : "false"
            }, {
                default: te( () => [n("div", ge, [a(_) === a(d).STATE_READY ? (s(),
                m("div", he, [w(y, {
                    src: "/nanoBanana/icon_upload_nor.svg",
                    width: "42",
                    height: "42",
                    alt: "video-generator"
                })])) : a(_) === a(d).STATE_UPLOADING ? (s(),
                m("div", ve, [w(I)])) : U("", !0)])]),
                _: 1
            }, 8, ["class", "disabled", "aria-disabled"]))])])])], 4)])
        }
    }
})
  , ye = P(xe, [["__scopeId", "data-v-2c38395f"]])
  , Ue = {
    class: "flex flex-col items-start gap-4 w-full rounded-lg"
}
  , we = {
    class: "flex flex-row items-center justify-between w-full"
}
  , Se = {
    class: "text-sm text-[#1D1C20]"
}
  , be = {
    class: "text-sm text-[#1D1C20]"
}
  , Te = {
    key: 0,
    class: "w-full max-h-[400px] overflow-y-auto overflow-x-hidden"
}
  , Ie = {
    class: "flex flex-wrap gap-2 items-start content-start"
}
  , Ae = {
    class: "absolute bottom-2 left-2 w-7 h-7 flex items-center justify-center bg-white rounded-lg text-black font-normal"
}
  , Ee = {
    key: "nano-image-uploader",
    class: "rounded-lg flex items-center justify-center flex-shrink-0"
}
  , ke = R({
    __name: "UploadFrame",
    props: {
        uploaderHeight: {
            type: String,
            default: "220px"
        },
        gridCols: {
            type: Number,
            default: 2
        },
        itemWidth: {
            type: String,
            default: "100px"
        },
        itemHeight: {
            type: String,
            default: "100px"
        },
        maxUploadedImgs: {
            type: Number,
            default: 5
        }
    },
    setup(S, {expose: D}) {
        const i = S
          , {t: f} = B()
          , e = p([])
          , g = ce();
        function h(l) {
            e.value.push(l),
            g.mulitUploadFiles = e.value
        }
        function b(l) {
            e.value.splice(l, 1),
            g.mulitUploadFiles = e.value
        }
        function r() {
            e.value = [],
            g.mulitUploadFiles = e.value
        }
        function u(l) {
            e.value = l
        }
        return D({
            uploadedFiles: e,
            setUploadedFiles: u,
            clearUploadedFiles: r
        }),
        (l, c) => {
            const T = Q
              , v = J
              , C = ye;
            return s(),
            m("div", Ue, [n("div", we, [n("span", Se, k(a(f)("nanoBanana.ui.uploadLimit", {
                count: i.maxUploadedImgs
            })), 1), n("span", be, k(a(e).length) + " / " + k(i.maxUploadedImgs), 1)]), a(e).length > 0 ? (s(),
            m("div", Te, [n("div", Ie, [(s(!0),
            m(oe, null, se(a(e), (x, _) => (s(),
            m("div", {
                key: x.value + _,
                class: "uploaded-item relative group rounded-lg overflow-hidden justify-center items-center flex-shrink-0",
                style: Y({
                    width: i.itemWidth,
                    height: i.itemHeight
                })
            }, [w(T, {
                src: x.url,
                alt: x.origin_file_name,
                class: "object-cover w-full h-full rounded-lg"
            }, null, 8, ["src", "alt"]), n("div", Ae, k(_ + 1), 1), w(v, {
                class: "minus-btn absolute top-1 right-1 cursor-pointer z-10 icon-tip opacity-0 group-hover:opacity-100 transition-opacity",
                onClick: ne(F => b(_), ["stop"])
            }, null, 8, ["onClick"])], 4))), 128)), a(e).length < S.maxUploadedImgs ? (s(),
            m("div", Ee, [w(C, {
                onUploaded: h,
                width: i.itemWidth,
                height: i.itemHeight
            }, null, 8, ["width", "height"])])) : U("", !0)])])) : U("", !0), a(e).length === 0 ? (s(),
            H(ue, {
                key: 1,
                "container-height": i.uploaderHeight,
                "is-support-multi-upload": !0,
                onUploaded: h
            }, null, 8, ["container-height"])) : U("", !0)])
        }
    }
})
  , ze = P(ke, [["__scopeId", "data-v-9a422b12"]]);
export {ze as N};
