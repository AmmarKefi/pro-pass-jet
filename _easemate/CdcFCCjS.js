import {k as ee, h as te} from "./DyinbPIL.js";
import {U as o, n as ae, m as le, _ as se} from "./CbDave5S.js";
import {_ as oe} from "./hbvhW4MV.js";
import {d as ne, ad as ie, r, j as x, V as d, Q as n, S as a, U as re, a6 as M, P as N, Y as p, u as e, R as k, c as f, a9 as _, D as ce, H as ue, n as de} from "./Dk59UGQQ.js";
import {e as pe, C as fe, B as _e, U as me, b as ge} from "./C991jsUV.js";
const he = {
    class: "relative w-full"
}
  , ve = {
    class: "img-style-container-wrapper"
}
  , xe = {
    class: "flex flex-row items-stretch gap-4 h-full"
}
  , ye = {
    class: "image-style-uploader relative"
}
  , Se = {
    class: "uploader-inner"
}
  , Ue = {
    key: 0,
    class: "flex flex-col items-center justify-center h-full box-border"
}
  , we = {
    class: "text-wrap w-[336px] text-[#918FA1] mt-4 mb-4 text-xs whitespace-pre-line"
}
  , Te = {
    key: 1,
    class: "flex flex-col items-center justify-center h-full"
}
  , Ae = {
    class: "flex flex-col justify-center items-center"
}
  , Ie = {
    class: "mb-5 px-20 text-base text-gray-222 cursor-default line-clamp-1 h-6 max-w-[340px]"
}
  , Ce = {
    class: "flex flex-col items-center justify-center w-60"
}
  , Ee = {
    class: "text-sm text-gray-666"
}
  , ke = {
    key: 2,
    class: "flex flex-col items-center justify-center h-full"
}
  , be = {
    class: "success-icon"
}
  , je = {
    key: 2,
    class: "relative h-full w-full"
}
  , De = {
    class: "relative flex flex-col items-center justify-center w-full h-full rounded-lg"
}
  , Fe = ne({
    __name: "ImageUploader",
    props: {
        funType: {},
        imgStyle: {},
        hideChooseFile: {
            type: Boolean,
            default: !1
        },
        isMultiImgStyle: {
            type: Boolean,
            default: !1
        },
        isSupportMultiUpload: {
            type: Boolean,
            default: !1
        },
        containerHeight: {
            default: "220px"
        }
    },
    emits: ["uploaded"],
    setup(G, {expose: H, emit: R}) {
        const m = G
          , Y = R
          , {t: g} = ie({
            useScope: "local",
            inheritLocale: !0
        })
          , b = r("")
          , I = r(!1)
          , l = r(null)
          , c = r(!1)
          , h = r(0)
          , i = r(o.STATE_READY)
          , C = r("")
          , u = ae()
          , {readFileMd5: V} = le()
          , j = x( () => {
            var t;
            return (t = l.value) == null ? void 0 : t.url
        }
        )
          , O = x( () => c.value)
          , D = x( () => h.value)
          , F = x( () => i.value)
          , $ = x( () => C.value);
        function L(t) {
            return t === "image/png" || t === "image/jpeg" || t === "image/jpg"
        }
        function q(t, s) {
            return t.size > 10485760 ? (ge.error(g("fluxImageGenerator.ui.fileSizeError")),
            !1) : (L(t.type) && (h.value = 0),
            !0)
        }
        async function K(t) {
            try {
                if (t.file) {
                    const s = t.file
                      , v = s.type.toLowerCase();
                    if (b.value = v,
                    C.value = s.name,
                    L(v)) {
                        c.value = !0,
                        i.value = o.STATE_UPLOADING;
                        const S = await u.getS3Key(s.name)
                          , U = await V(s)
                          , w = await u.getUploadUrl(S, U);
                        if (!w) {
                            c.value = !1,
                            i.value = o.STATE_READY;
                            return
                        }
                        const {upload_url: T, download_url: A, action: E, session_id: X} = w;
                        if (T)
                            try {
                                const z = {
                                    url: T,
                                    file: s,
                                    onUploadProgress: B => {
                                        let P = B;
                                        B >= 99 && (P = 99),
                                        h.value = P
                                    }
                                }
                                  , {status: Z} = await u.put(z);
                                Z === 200 && (l.value = {
                                    key: S,
                                    session_id: X,
                                    action: E,
                                    value: U,
                                    origin_file_name: s.name,
                                    url: A,
                                    file_size: s.size,
                                    format: s.type.split("/")[1] || ""
                                },
                                h.value = 100,
                                i.value = o.STATE_UPLOAD_SUCCESS,
                                m.isSupportMultiUpload && (l.value && Y("uploaded", {
                                    ...l.value
                                }),
                                de( () => {
                                    y()
                                }
                                )))
                            } catch {
                                i.value = o.STATE_READY
                            }
                        c.value = !1
                    }
                }
            } catch {
                c.value = !1,
                i.value = o.STATE_READY
            }
        }
        function Q() {
            u == null || u.cancel(),
            y()
        }
        function y() {
            l.value = null,
            b.value = "",
            I.value = !1,
            c.value = !1,
            h.value = 0,
            i.value = o.STATE_READY,
            C.value = ""
        }
        function W() {
            y()
        }
        function J(t) {
            l.value = t
        }
        return H({
            uploadFile: l,
            setUploadedFile: J,
            clearLocalUpload: W
        }),
        (t, s) => {
            const v = ee
              , S = se
              , U = pe
              , w = _e
              , T = fe
              , A = oe
              , E = me;
            return n(),
            d("div", he, [a("div", ve, [a("div", {
                class: M(["img-style-container flex flex-col", {
                    "multi-img-style": m.isMultiImgStyle
                }]),
                style: re({
                    height: m.containerHeight
                })
            }, [a("div", xe, [a("div", ye, [e(l) ? (n(),
            N(v, {
                key: 0,
                class: "absolute top-2 right-2 cursor-pointer z-10 icon-tip",
                onClick: y
            })) : p("", !0), e(l) ? p("", !0) : (n(),
            N(E, {
                key: 1,
                class: "image-upload-dragger w-full",
                disabled: e(O) || e(I),
                accept: ".png,.jpg,.jpeg",
                name: "file",
                "support-server-render": "",
                "max-count": 1,
                "show-upload-list": !1,
                "before-upload": q,
                "custom-request": K
            }, {
                default: k( () => [a("div", Se, [e(F) === e(o).STATE_READY ? (n(),
                d("div", Ue, [f(S, {
                    src: "/ghibli/ico_image_upload.svg",
                    width: "48",
                    height: "48",
                    alt: "video-generator"
                }), a("span", we, _(e(g)("fluxImageGenerator.ui.uploadHelp")), 1), !m.isMultiImgStyle && !m.hideChooseFile ? (n(),
                d("span", {
                    key: 0,
                    class: M(["choose-file flex items-center justify-center", {
                        disabled: e(I)
                    }])
                }, _(e(g)("fluxImageGenerator.ui.chooseFile")), 3)) : p("", !0)])) : e(F) === e(o).STATE_UPLOADING ? (n(),
                d("div", Te, [a("div", Ae, [a("p", Ie, _(e($)), 1), a("div", Ce, [a("p", Ee, _(e(g)("fluxImageGenerator.ui.uploading")) + "(" + _(e(D)) + "%) ", 1), f(U, {
                    "show-info": !1,
                    "stroke-color": {
                        "0%": "#CA8CFF",
                        "100%": "#A840FF"
                    },
                    percent: e(D)
                }, null, 8, ["percent"]), f(T, {
                    theme: {
                        components: {
                            Button: {
                                controlHeight: 36,
                                lineWidth: 1,
                                paddingContentHorizontal: 10
                            }
                        }
                    }
                }, {
                    default: k( () => [f(w, {
                        type: "primary",
                        ghost: "",
                        onClick: ce(Q, ["stop"])
                    }, {
                        default: k( () => [ue(_(e(g)("fluxImageGenerator.ui.cancel")), 1)]),
                        _: 1
                    })]),
                    _: 1
                })])])])) : p("", !0), e(l) !== null ? (n(),
                d("div", ke, [a("div", be, [f(A, {
                    src: e(j) || "",
                    width: "48",
                    height: "48",
                    alt: "video-generator"
                }, null, 8, ["src"])])])) : p("", !0)])]),
                _: 1
            }, 8, ["disabled"])), e(l) ? (n(),
            d("div", je, [a("div", De, [f(A, {
                class: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full max-h-full rounded-lg",
                src: e(j) || "",
                alt: "Uploaded Image"
            }, null, 8, ["src"])])])) : p("", !0)])])], 6)])])
        }
    }
})
  , Ne = te(Fe, [["__scopeId", "data-v-4c569d46"]]);
export {Ne as I};
