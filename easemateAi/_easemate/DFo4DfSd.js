import {ac as Se, r as c, j as y} from "./Dk59UGQQ.js";
import {e as Ge, a as ke, p as s, h as pe, A as De, j as se, R as p, g as Ue, f as L, r as W} from "./CbDave5S.js";
import {u as Ce} from "./rfSYd69G.js";
const We = Se("image-Generator", () => {
    const H = Ge()
      , {fetchSSE: oe} = pe()
      , ne = ke()
      , I = c("")
      , V = c(1)
      , $ = c(1)
      , X = c(1)
      , h = c("jpeg")
      , w = c(s.FOUR_O_IMAGE)
      , Z = c("medium")
      , F = y( () => w.value === s.GPT_1_5_IMAGE)
      , z = c(s.BACKGROUND_REMOVER)
      , P = [{
        id: 1,
        ratio: "16:9",
        iwidth: 30,
        iheight: 17
    }, {
        id: 4,
        ratio: "9:16",
        iwidth: 17,
        iheight: 30
    }, {
        id: 3,
        ratio: "1:1",
        iwidth: 20,
        iheight: 20
    }, {
        id: 2,
        ratio: "4:3",
        iwidth: 24,
        iheight: 18
    }, {
        id: 5,
        ratio: "3:4",
        iwidth: 18,
        iheight: 24
    }]
      , q = [{
        id: 1,
        ratio: "3:2",
        iwidth: 24,
        iheight: 16
    }, {
        id: 2,
        ratio: "2:3",
        iwidth: 16,
        iheight: 24
    }, {
        id: 3,
        ratio: "1:1",
        iwidth: 20,
        iheight: 20
    }]
      , D = [{
        id: 1,
        ratio: "Auto",
        iwidth: 30,
        iheight: 30,
        imgSrc: "/autoRatio.png"
    }, {
        id: 2,
        ratio: "16:9",
        iwidth: 30,
        iheight: 17
    }, {
        id: 5,
        ratio: "9:16",
        iwidth: 17,
        iheight: 30
    }, {
        id: 4,
        ratio: "1:1",
        iwidth: 20,
        iheight: 20
    }, {
        id: 3,
        ratio: "4:3",
        iwidth: 24,
        iheight: 18
    }, {
        id: 6,
        ratio: "3:4",
        iwidth: 18,
        iheight: 24
    }]
      , ee = [{
        id: 1,
        ratio: "16:9",
        iwidth: 30,
        iheight: 17
    }, {
        id: 2,
        ratio: "9:16",
        iwidth: 17,
        iheight: 30
    }, {
        id: 3,
        ratio: "1:1",
        iwidth: 20,
        iheight: 20
    }, {
        id: 4,
        ratio: "3:2",
        iwidth: 24,
        iheight: 16
    }, {
        id: 5,
        ratio: "2:3",
        iwidth: 16,
        iheight: 24
    }, {
        id: 6,
        ratio: "4:3",
        iwidth: 24,
        iheight: 18
    }, {
        id: 7,
        ratio: "3:4",
        iwidth: 18,
        iheight: 24
    }]
      , ue = [{
        id: 1,
        ratio: "16:9",
        iwidth: 30,
        iheight: 17
    }, {
        id: 2,
        ratio: "9:16",
        iwidth: 17,
        iheight: 30
    }, {
        id: 3,
        ratio: "1:1",
        iwidth: 20,
        iheight: 20
    }]
      , ce = [{
        id: "1K",
        showName: "1K"
    }, {
        id: "2K",
        showName: "2K"
    }, {
        id: "4K",
        showName: "4K"
    }]
      , le = [{
        id: "1K",
        showName: "1K"
    }, {
        id: "2K",
        showName: "2K"
    }]
      , me = new Map([[s.NANO_BANANA_V2, [{
        id: "png",
        showName: "PNG"
    }, {
        id: "jpg",
        showName: "JPG"
    }]], [s.BACKGROUND_REMOVER, [{
        id: "png",
        showName: "PNG"
    }]], [s.IMAGE_TRANSLATE_MODEL, [{
        id: "jpg",
        showName: "JPG"
    }]], [s.QWEN_IMAGE_V1, [{
        id: "png",
        showName: "PNG"
    }, {
        id: "jpeg",
        showName: "JPEG"
    }, {
        id: "webp",
        showName: "WEBP"
    }]], [s.WAN25_IMAGE, [{
        id: "png",
        showName: "PNG"
    }]], [s.HUNYUAN_3_0, [{
        id: "png",
        showName: "PNG"
    }]], [s.SEEDREAM_4, [{
        id: "png",
        showName: "PNG"
    }]], [s.NANO_BANANA, [{
        id: "jpeg",
        showName: "JPEG"
    }, {
        id: "png",
        showName: "PNG"
    }]], [s.MIDJOURNEY_IMAGE_RELAX, [{
        id: "png",
        showName: "PNG"
    }]], [s.FLUX_IMAGE_MAX, [{
        id: "png",
        showName: "PNG"
    }, {
        id: "jpeg",
        showName: "JPEG"
    }]], [s.FLUX_2_PRO_IMAGE, [{
        id: "jpeg",
        showName: "JPEG"
    }, {
        id: "png",
        showName: "PNG"
    }]], [s.FLUX_IMAGE, [{
        id: "jpeg",
        showName: "JPEG"
    }, {
        id: "png",
        showName: "PNG"
    }]], [s.FOUR_O_IMAGE, [{
        id: "png",
        showName: "PNG"
    }]]])
      , de = [{
        id: "png",
        showName: "PNG"
    }]
      , j = c("1K")
      , T = c(!1)
      , te = c(!1)
      , Q = c(!1)
      , U = c(0)
      , R = c(null)
      , ae = c(null)
      , K = c("")
      , S = c("")
      , G = c("")
      , C = c("")
      , ve = new Map([[s.FOUR_O_IMAGE, q], [s.NANO_BANANA, D], [s.SEEDREAM_4, D], [s.QWEN_IMAGE_V1, D], [s.SEEDREAM_REAL, D], [s.HUNYUAN_3_0, q], [s.WAN25_IMAGE, P], [s.QWEN_IMAGE_V1, P], [s.KLING_O1_IMAGE, ee]])
      , ie = y( () => ne.isLoggedIn)
      , ge = y( () => !ie)
      , _e = y( () => H.canUploadUniversalImage)
      , k = c(!1)
      , b = c("")
      , Y = c("image")
      , he = () => {
        b.value = "",
        k.value = !1,
        Y.value = "image"
    }
      , fe = async (e, a) => {
        try {
            k.value = !0,
            b.value = "",
            Y.value = a;
            const t = {
                operation_info: {
                    id: 122,
                    operation: "IMAGE_PROMPT_ENHANCE"
                },
                model_id: 4,
                object_info: [{
                    text_info: {
                        text: e
                    }
                }]
            };
            await oe(De.taskNoSession, {
                body: t,
                onMessage: n => {
                    if (n.data) {
                        const {data: l} = n
                          , g = se(l);
                        if (g) {
                            const {code: d, data: m} = g;
                            if (d === p.SUCCESS) {
                                const u = se(m);
                                if (u) {
                                    const {answer: i} = u || {
                                        answer: ""
                                    };
                                    b.value += i
                                }
                            }
                        }
                    }
                }
                ,
                onError: () => {
                    k.value = !1
                }
                ,
                onClose: () => {
                    k.value = !1
                }
            })
        } catch {
            k.value = !1
        }
    }
      , M = () => {
        U.value++,
        K.value = `${U.value}s`,
        R.value = setTimeout( () => {
            M()
        }
        , 1e3)
    }
      , Ee = () => {
        U.value = 0,
        T.value = !1,
        clearInterval(ae.value),
        ae.value = null,
        K.value = "",
        Q.value = !0,
        R.value && (clearTimeout(R.value),
        R.value = null)
    }
      , Ne = e => {
        var t, n;
        const a = e ? (t = q.find(l => l.id === $.value)) == null ? void 0 : t.ratio : (n = P.find(l => l.id === V.value)) == null ? void 0 : n.ratio;
        return a || "16:9"
    }
      , re = async () => {
        clearTimeout(R.value),
        R.value = null,
        U.value = 0,
        K.value = "",
        Ee()
    }
      , o = c([])
      , E = c(10);
    let Ie = 0;
    const f = y( () => o.value.filter(e => e.status === "UPLOADING" || e.status === "RUNNING"))
      , we = y( () => o.value.filter(e => e.status === "SUCCESS"))
      , Ae = y( () => o.value.filter(e => e.status === "FAILED"))
      , ye = y( () => f.value.length > 0)
      , O = e => {
        const a = {
            ...e,
            id: `task_${++Ie}_${Date.now()}`,
            createTime: Ue("YYYY-MM-DD HH:mm:ss")
        };
        return o.value.unshift(a),
        a.id
    }
      , r = (e, a) => {
        const t = o.value.findIndex(n => n.id === e);
        t !== -1 && (o.value[t] = {
            ...o.value[t],
            ...a
        })
    }
      , Te = e => {
        const a = o.value.find(t => t.id === e);
        a != null && a.queryTimer && clearInterval(a.queryTimer),
        a != null && a.timeoutRef && clearTimeout(a.timeoutRef),
        o.value = o.value.filter(t => t.id !== e)
    }
      , B = e => {
        if (!o.value.find(n => n.id === e))
            return;
        const t = () => {
            const n = o.value.find(l => l.id === e);
            if (n && (n.status === "UPLOADING" || n.status === "RUNNING")) {
                const l = Math.floor((Date.now() - n.startTime) / 1e3);
                r(e, {
                    progress: `${l}s`
                });
                const g = setTimeout(t, 1e3);
                r(e, {
                    timeoutRef: g
                })
            }
        }
        ;
        t()
    }
      , J = async e => {
        try {
            const {code: a, data: t} = await L().async.imageResultQuery({
                taskId: e.taskId,
                task_type: e.task_type
            });
            if (a === p.SUCCESS) {
                const {status: n, url: l, msg: g} = t;
                n === "SUCCESS" ? (r(e.id, {
                    status: "SUCCESS",
                    result: l
                }),
                e.queryTimer && (clearInterval(e.queryTimer),
                r(e.id, {
                    queryTimer: void 0
                })),
                e.timeoutRef && (clearTimeout(e.timeoutRef),
                r(e.id, {
                    timeoutRef: null
                })),
                await H.checkUserPermission()) : n === "RUNNING" ? r(e.id, {
                    status: "RUNNING"
                }) : (r(e.id, {
                    status: "FAILED",
                    error: g || "Generation failed"
                }),
                e.queryTimer && (clearInterval(e.queryTimer),
                r(e.id, {
                    queryTimer: void 0
                })),
                e.timeoutRef && (clearTimeout(e.timeoutRef),
                r(e.id, {
                    timeoutRef: null
                })))
            } else
                r(e.id, {
                    status: "FAILED",
                    error: "Query failed"
                }),
                e.queryTimer && (clearInterval(e.queryTimer),
                r(e.id, {
                    queryTimer: void 0
                })),
                e.timeoutRef && (clearTimeout(e.timeoutRef),
                r(e.id, {
                    timeoutRef: null
                }))
        } catch {
            r(e.id, {
                status: "FAILED",
                error: "Network error"
            }),
            e.queryTimer && (clearInterval(e.queryTimer),
            r(e.id, {
                queryTimer: void 0
            })),
            e.timeoutRef && (clearTimeout(e.timeoutRef),
            r(e.id, {
                timeoutRef: null
            }))
        }
    }
    ;
    return {
        isConverting: T,
        isConverted: te,
        isConverComplete: Q,
        cancel: re,
        progressInfo: K,
        imageResult: S,
        errorMsg: G,
        reset: () => {
            o.value.forEach(e => {
                e.queryTimer && clearInterval(e.queryTimer),
                e.timeoutRef && clearTimeout(e.timeoutRef)
            }
            ),
            o.value = [],
            T.value = !1,
            te.value = !1,
            Q.value = !1,
            S.value = "",
            G.value = "",
            U.value = 0,
            re(),
            V.value = 1,
            $.value = 1,
            X.value = 1,
            h.value = "jpeg",
            w.value = s.FOUR_O_IMAGE,
            C.value = ""
        }
        ,
        generatorImage: async (e, a, t, n, l=!1, g="en") => {
            if (f.value.length >= E.value)
                throw new Error(`已达到最大并发任务数限制 (${E.value})`);
            const d = {
                id: 419,
                operation: "IMAGE_GENERATION"
            };
            let m = w.value;
            l && (m = s.IMAGE_TRANSLATE_MODEL,
            d.id = 420,
            d.operation = "IMAGE_TRANSLATE");
            const u = {
                model_id: m,
                operation_info: d,
                object_info: [{
                    img_info: {
                        s3_name: a && (t == null ? void 0 : t.key) || "",
                        s3_url: a && (t == null ? void 0 : t.url) || "",
                        size: a && (t == null ? void 0 : t.file_size) || 0,
                        origin_name: a && (t == null ? void 0 : t.origin_file_name) || "",
                        ...a && (t != null && t.maskData) ? {
                            mask_data: t.maskData
                        } : {}
                    }
                }],
                parameters: JSON.stringify({
                    prompt: e,
                    file_type: h.value,
                    aspectRatio: n,
                    ...l && {
                        dst_lang: g
                    }
                })
            }
              , i = O({
                taskId: "",
                task_type: "",
                prompt: e,
                status: "UPLOADING",
                startTime: Date.now(),
                timeoutRef: null,
                modelId: w.value,
                aspectRatio: n,
                outputFileType: h.value,
                sourceImages: a && t ? [t.url] : [],
                createTime: new Date().toLocaleString(),
                uploadFiles: a && t ? [t] : []
            });
            f.value.length === 1 && (T.value = !0,
            G.value = "",
            o.value.find(v => v.status === "SUCCESS") || (S.value = "")),
            B(i);
            try {
                const {code: v, data: _} = await L().async.imageConvert(u);
                if (v === p.SUCCESS) {
                    if (r(i, {
                        taskId: _.taskId,
                        task_type: _.task_type,
                        status: "RUNNING"
                    }),
                    I.value || (I.value = _.taskId,
                    C.value = _.task_type,
                    M()),
                    o.value.find(A => A.id === i)) {
                        const A = W( () => {
                            const x = o.value.find(Re => Re.id === i);
                            x && J(x)
                        }
                        , 3e3);
                        r(i, {
                            queryTimer: A
                        })
                    }
                    return i
                } else
                    throw r(i, {
                        status: "FAILED",
                        error: "Failed to start generation"
                    }),
                    new Error("Failed to start image generation")
            } catch (v) {
                throw r(i, {
                    status: "FAILED",
                    error: "Failed to start generation"
                }),
                v
            }
        }
        ,
        imageAspectRatios: P,
        image_4o_AspectRatios: q,
        nano_banana_AspectRatios: D,
        kling_o1_image_AspectRatios: ee,
        selectRatioId: V,
        select_4o_RatioId: $,
        select_nano_banana_RatioId: X,
        getSelectRatios: Ne,
        isLogin: ie,
        isoutLimit: ge,
        outputFileType: h,
        freeUseTimes: _e,
        selectModelId: w,
        generatorMultiImage: async (e, a, t, n, l=!1) => {
            if (!a || a.length === 0)
                throw new Error("At least one image is required");
            if (f.value.length >= E.value)
                throw new Error(`The maximum concurrent task limit has been reached. (${E.value})`);
            const g = {
                id: 419,
                operation: "IMAGE_GENERATION"
            }
              , d = a.map(i => ({
                img_info: {
                    s3_name: (i == null ? void 0 : i.key) || "",
                    s3_url: (i == null ? void 0 : i.url) || "",
                    size: (i == null ? void 0 : i.file_size) || 0,
                    origin_name: (i == null ? void 0 : i.origin_file_name) || "",
                    ...i && (i != null && i.maskData) ? {
                        mask_data: i.maskData
                    } : {}
                }
            }))
              , m = {
                model_id: n,
                operation_info: g,
                object_info: d,
                parameters: JSON.stringify({
                    prompt: e,
                    file_type: h.value,
                    aspectRatio: t,
                    ...l && {
                        quality: j.value
                    }
                })
            }
              , u = O({
                taskId: "",
                task_type: "",
                prompt: e,
                status: "UPLOADING",
                startTime: Date.now(),
                timeoutRef: null,
                modelId: w.value,
                aspectRatio: t,
                outputFileType: h.value,
                sourceImages: a.map(i => i.url),
                createTime: new Date().toLocaleString(),
                uploadFiles: a,
                quality: F ? Z.value : void 0,
                resolutionRatio: l ? j.value : void 0
            });
            f.value.length === 1 && (T.value = !0,
            G.value = "",
            o.value.find(i => i.status === "SUCCESS") || (S.value = "")),
            B(u);
            try {
                const {code: i, data: v} = await L().async.imageConvert(m);
                if (i === p.SUCCESS) {
                    if (r(u, {
                        taskId: v.taskId,
                        task_type: v.task_type,
                        status: "RUNNING"
                    }),
                    I.value || (I.value = v.taskId,
                    C.value = v.task_type,
                    M()),
                    o.value.find(N => N.id === u)) {
                        const N = W( () => {
                            const A = o.value.find(x => x.id === u);
                            A && J(A)
                        }
                        , 3e3);
                        r(u, {
                            queryTimer: N
                        })
                    }
                    return u
                } else
                    throw r(u, {
                        status: "FAILED",
                        error: "Failed to start generation"
                    }),
                    new Error("Failed to start image generation")
            } catch (i) {
                throw r(u, {
                    status: "FAILED",
                    error: "Failed to start image generation"
                }),
                i
            }
        }
        ,
        getUploadFiles: e => {
            const a = o.value.find(t => t.id === e);
            return (a == null ? void 0 : a.uploadFiles) || []
        }
        ,
        imageTasks: o,
        runningTasks: f,
        completedTasks: we,
        failedTasks: Ae,
        hasActiveTasks: ye,
        maxConcurrentTasks: E,
        addTask: O,
        updateTask: r,
        removeTask: Te,
        getModelName: e => {
            var t;
            return e === s.SEEDREAM_4 || e === s.SEEDREAM_REAL ? "Seedream 4.0" : e === s.BACKGROUND_REMOVER ? "Background Remover" : e === s.WATERMARK_REMOVER ? "Watermark Remover" : e === s.IMAGE_FACE_SWAP ? "Face Swap" : ((t = Ce().pictureModels.find(n => n.id === e)) == null ? void 0 : t.name) || "Unknown"
        }
        ,
        promptEnhance: fe,
        clearPromptEnhance: he,
        isPromptEnhancing: k,
        promptEnhanceResult: b,
        enhanceType: Y,
        ratiosMap: ve,
        backgroundRemoverModelId: z,
        generatorBackgroundRemove: async (e, a, t, n) => {
            if (f.value.length >= E.value)
                throw new Error(`已达到最大并发任务数限制 (${E.value})`);
            const l = {
                id: 419,
                operation: "IMAGE_GENERATION"
            }
              , d = {
                model_id: z.value,
                operation_info: l,
                object_info: [{
                    img_info: {
                        s3_name: a && (t == null ? void 0 : t.key) || "",
                        s3_url: a && (t == null ? void 0 : t.url) || "",
                        size: a && (t == null ? void 0 : t.file_size) || 0,
                        origin_name: a && (t == null ? void 0 : t.origin_file_name) || "",
                        ...a && (t != null && t.maskData) ? {
                            mask_data: t.maskData
                        } : {}
                    }
                }],
                parameters: JSON.stringify({
                    prompt: e,
                    file_type: h.value,
                    aspectRatio: n
                })
            }
              , m = O({
                taskId: "",
                task_type: "",
                prompt: e,
                status: "UPLOADING",
                startTime: Date.now(),
                timeoutRef: null,
                modelId: z.value,
                aspectRatio: n,
                outputFileType: h.value,
                sourceImages: a && t ? [t.url] : [],
                createTime: new Date().toLocaleString(),
                uploadFiles: a && t ? [t] : []
            });
            f.value.length === 1 && (T.value = !0,
            G.value = "",
            o.value.find(u => u.status === "SUCCESS") || (S.value = "")),
            B(m);
            try {
                const {code: u, data: i} = await L().async.imageConvert(d);
                if (u === p.SUCCESS) {
                    if (r(m, {
                        taskId: i.taskId,
                        task_type: i.task_type,
                        status: "RUNNING"
                    }),
                    I.value || (I.value = i.taskId,
                    C.value = i.task_type,
                    M()),
                    o.value.find(_ => _.id === m)) {
                        const _ = W( () => {
                            const N = o.value.find(A => A.id === m);
                            N && J(N)
                        }
                        , 3e3);
                        r(m, {
                            queryTimer: _
                        })
                    }
                    return m
                } else
                    throw r(m, {
                        status: "FAILED",
                        error: "Failed to start generation"
                    }),
                    new Error("Failed to start image generation")
            } catch (u) {
                throw r(m, {
                    status: "FAILED",
                    error: "Failed to start generation"
                }),
                u
            }
        }
        ,
        generatorText2Image: async (e, a, t, n) => {
            if (f.value.length >= E.value)
                throw new Error(`已达到最大并发任务数限制 (${E.value})`);
            const l = {
                id: 419,
                operation: "IMAGE_GENERATION"
            };
            w.value;
            const g = {
                model_id: n,
                operation_info: l,
                object_info: [{
                    img_info: {
                        s3_name: "",
                        s3_url: "",
                        size: 0,
                        origin_name: ""
                    }
                }],
                parameters: JSON.stringify({
                    prompt: e,
                    file_type: h.value,
                    aspectRatio: a,
                    ...t && {
                        quality: j.value
                    }
                })
            }
              , d = O({
                taskId: "",
                task_type: "",
                prompt: e,
                status: "UPLOADING",
                startTime: Date.now(),
                timeoutRef: null,
                modelId: w.value,
                aspectRatio: a,
                outputFileType: h.value,
                sourceImages: [],
                createTime: new Date().toLocaleString(),
                uploadFiles: []
            });
            f.value.length === 1 && (T.value = !0,
            G.value = "",
            o.value.find(m => m.status === "SUCCESS") || (S.value = "")),
            B(d);
            try {
                const {code: m, data: u} = await L().async.imageConvert(g);
                if (m === p.SUCCESS) {
                    if (r(d, {
                        taskId: u.taskId,
                        task_type: u.task_type,
                        status: "RUNNING"
                    }),
                    I.value || (I.value = u.taskId,
                    C.value = u.task_type,
                    M()),
                    o.value.find(v => v.id === d)) {
                        const v = W( () => {
                            const _ = o.value.find(N => N.id === d);
                            _ && J(_)
                        }
                        , 3e3);
                        r(d, {
                            queryTimer: v
                        })
                    }
                    return d
                } else
                    throw r(d, {
                        status: "FAILED",
                        error: "Failed to start generation"
                    }),
                    new Error("Failed to start image generation")
            } catch (m) {
                throw r(d, {
                    status: "FAILED",
                    error: "Failed to start generation"
                }),
                m
            }
        }
        ,
        aSpectResolutionRatio: ce,
        resolutionRatio_klingO1: le,
        selectResolutionRatioId: j,
        imageFormartMap: me,
        imageFormartDefalutList: de,
        kling_o1_video_editor_AspectRatios: ue,
        getTaskInfoById: e => o.value.find(t => t.id === e) || null,
        selectqualityId: Z,
        supportQuality: F
    }
}
);
export {We as u};
