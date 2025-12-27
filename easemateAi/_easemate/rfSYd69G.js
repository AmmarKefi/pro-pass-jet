import {ac as ge, ad as ve, r as e, j as r, ae as he} from "./Dk59UGQQ.js";
import {e as Ie, a as ye, p as a, f as b, R as S} from "./CbDave5S.js";
const x = "/model/ico_flux.svg"
  , K = "/model/ico_model_chatgpt.svg"
  , Ae = "/model/ico_model_midjourney.svg"
  , Q = "/model/ico_model_gemini.svg"
  , fe = "/model/hunyuan.svg"
  , D = "/model/ico_down16.svg"
  , Ue = "/model/ico_model_keling.svg"
  , Me = ge("app-ghibli", () => {
    const {t: o} = ve()
      , G = Ie()
      , P = ye()
      , h = e("")
      , E = e("")
      , J = e("Ghibli")
      , q = e(!0)
      , I = e([])
      , V = t => {
        const i = I.value.indexOf(t);
        i > -1 ? I.value.splice(i, 1) : I.value.push(t)
    }
      , W = r( () => [{
        id: a.FOUR_O_IMAGE,
        name: "GPT-4o",
        icon: K,
        details: o("ghibli.models.gpt4o.details")
    }, {
        id: a.GPT_1_5_IMAGE,
        name: "GPT image 1.5",
        icon: K,
        details: o("ghibli.models.gpt15Image.details")
    }, {
        id: a.NANO_BANANA,
        name: "Nano Banana",
        icon: Q,
        details: o("ghibli.models.nanoBanana.details")
    }, {
        id: a.NANO_BANANA_V2,
        name: "Nano Banana Pro",
        icon: Q,
        details: o("ghibli.models.nanoBanana.details")
    }, {
        id: a.FLUX_IMAGE,
        name: "FLUX Kontext Pro",
        icon: x,
        details: o("ghibli.models.fluxPro.details")
    }, {
        id: a.FLUX_IMAGE_MAX,
        name: "FLUX Kontext Max",
        icon: x,
        details: o("ghibli.models.fluxMax.details")
    }, {
        id: a.FLUX_2_PRO_IMAGE,
        name: "FLUX 2 Pro",
        icon: x,
        details: o("ghibli.models.flux2Pro.details")
    }, {
        id: a.FLUX_2_FlEX_IMAGE,
        name: "FLUX 2 Flex",
        icon: x,
        details: o("ghibli.models.flux2Flex.details")
    }, {
        id: a.WAN25_IMAGE,
        name: "Wan 2.5 image",
        icon: D,
        details: o("ghibli.models.wan25image.details")
    }, {
        id: a.QWEN_IMAGE_V1,
        name: "Qwen image",
        icon: D,
        details: o("ghibli.models.qianwenImage.details")
    }, {
        id: a.MIDJOURNEY_IMAGE_RELAX,
        name: "Midjourney",
        icon: Ae,
        details: o("ghibli.models.midjourneyRelax.details")
    }, {
        id: a.HUNYUAN_3_0,
        name: "Hunyuan Image 3",
        icon: fe,
        details: o("ghibli.models.hunyuan.details")
    }, {
        id: a.KLING_O1_IMAGE,
        name: "Kling O1 Image",
        icon: Ue,
        details: o("ghibli.models.klingO1Image.details")
    }].map(i => ({
        ...i,
        pinned: I.value.includes(i.id)
    })).sort( (i, s) => i.pinned === s.pinned ? 0 : i.pinned ? -1 : 1))
      , Y = r( () => [{
        id: "Taro, Camera, iPhone (for everyone)",
        text: o("ghibli.accessories.everyone")
    }, {
        id: "Basketball, Toy, book (for kids)",
        text: o("ghibli.accessories.kids")
    }, {
        id: "Lighting, Bag, Camera (for gentleman)",
        text: o("ghibli.accessories.gentleman")
    }, {
        id: "Necklace, Ladies bag, Ladies hat (for lady) ",
        text: o("ghibli.accessories.lady")
    }, {
        id: "Custom input",
        text: o("ghibli.accessories.custom")
    }])
      , $ = r( () => [{
        id: "Always Happy",
        text: o("ghibli.themes.happy")
    }, {
        id: "Clever girl",
        text: o("ghibli.themes.clever")
    }, {
        id: "Champion",
        text: o("ghibli.themes.champion")
    }, {
        id: "Confidence",
        text: o("ghibli.themes.confidence")
    }, {
        id: "Custom input",
        text: o("ghibli.themes.custom")
    }])
      , C = e("Always Happy")
      , k = e("Taro, Camera, iPhone (for everyone)")
      , l = e(a.FOUR_O_IMAGE)
      , Z = r( () => l.value === a.NANO_BANANA || l.value === a.NANO_BANANA_V2)
      , _ = e(!1)
      , T = e(!1)
      , F = e(!1)
      , X = e(null)
      , m = e(0)
      , g = e(null)
      , y = e(null)
      , p = e("")
      , u = e(null)
      , L = e([])
      , B = e([])
      , ee = e(null)
      , A = e(0)
      , f = e(0)
      , oe = e(!0)
      , te = r( () => G.canUploadUniversalImage)
      , R = e(null)
      , w = e("")
      , ae = e("jpeg")
      , j = r( () => G.canUploadUniversalImage)
      , z = r( () => P.isLoggedIn)
      , ie = r( () => z.value ? !1 : !j.value)
      , ne = r( () => !j.value && !P.isLoggedIn)
      , N = () => {
        m.value++,
        p.value = `${m.value}s`,
        g.value = setTimeout( () => {
            N()
        }
        , 1e3)
    }
      , H = async () => {
        var t;
        clearTimeout(g.value),
        g.value = null,
        clearTimeout(y.value),
        y.value = null,
        m.value = 0,
        p.value = "",
        X.value && await ((t = X.value) == null ? void 0 : t.close())
    }
      , M = () => {
        _.value = !1,
        clearTimeout(y.value),
        y.value = null,
        m.value = 0,
        p.value = "",
        F.value = !0,
        g.value && (clearTimeout(g.value),
        g.value = null)
    }
      , O = async () => {
        try {
            if (h.value) {
                const {code: t, data: i} = await b().async.imageResultQuery({
                    taskId: h.value,
                    task_type: E.value
                });
                if (t === S.SUCCESS) {
                    const {status: s, url: c, msg: d} = i;
                    s === "SUCCESS" ? (T.value = !0,
                    M(),
                    R.value = {
                        url: c
                    },
                    await G.checkUserPermission()) : s === "RUNNING" ? (_.value = !0,
                    y.value = setTimeout(async () => {
                        await O()
                    }
                    , 3e3)) : (w.value = d,
                    M())
                } else
                    M()
            }
        } catch {
            M()
        }
    }
      , se = async (t, i) => {
        l.value === a.FOUR_O_IMAGE ? A.value += 1 : f.value += 1;
        const s = i === "action_figure_style" ? {
            id: 401,
            operation: "ACTION_FIGURE_STYLE"
        } : i === "pet-to-human" ? {
            id: 402,
            operation: "PET_TO_HUMAN"
        } : {
            id: 400,
            operation: "IMAGE_GENERATION"
        }
          , c = {
            model_id: l.value,
            operation_info: s,
            object_info: [{
                img_info: {
                    s3_name: t.s3_name,
                    s3_url: t.s3_url,
                    size: t.size,
                    origin_name: t.origin_name
                }
            }],
            parameters: ""
        };
        c.parameters = JSON.stringify({
            accessory: k.value,
            theme_text: C.value
        }),
        _.value = !0,
        m.value = 0,
        p.value = "",
        N();
        const {code: d, data: v} = await b().async.imageConvert(c);
        d === S.SUCCESS && (h.value = v.taskId,
        E.value = v.task_type,
        await O())
    }
      , le = () => {
        _.value = !1,
        T.value = !1,
        F.value = !1,
        R.value = null,
        w.value = "",
        u.value = null,
        L.value = [],
        B.value = [],
        H()
    }
      , re = t => {
        k.value = t
    }
      , ue = t => {
        C.value = t
    }
      , ce = t => {
        l.value === a.FOUR_O_IMAGE ? A.value += 1 : f.value += 1;
        const i = {
            id: 400,
            operation: "IMAGE_GENERATION"
        }
          , s = new Map([["pet-to-human", {
            id: 402,
            operation: "PET_TO_HUMAN"
        }], ["photo_to_instagram", {
            id: 403,
            operation: "photo_to_instagram"
        }], ["photo_to_x", {
            id: 404,
            operation: "photo_to_x"
        }], ["photo_to_facebook", {
            id: 405,
            operation: "photo_to_facebook"
        }], ["photo_to_disney", {
            id: 406,
            operation: "photo_to_disney"
        }], ["photo_to_pixar", {
            id: 407,
            operation: "photo_to_pixar"
        }], ["photo_to_cartoon", {
            id: 408,
            operation: "photo_to_cartoon"
        }], ["photo_to_watercolor", {
            id: 409,
            operation: "photo_to_watercolor"
        }], ["photo_to_oilpainting", {
            id: 410,
            operation: "photo_to_oilpainting"
        }], ["photo_to_illustration", {
            id: 411,
            operation: "photo_to_illustration"
        }], ["photo_to_simpson", {
            id: 412,
            operation: "photo_to_simpson"
        }], ["photo_to_lego", {
            id: 413,
            operation: "photo_to_lego"
        }], ["photo_to_cyberpunk", {
            id: 414,
            operation: "photo_to_cyberpunk"
        }], ["photo_to_clay", {
            id: 415,
            operation: "photo_to_clay"
        }], ["action_figure_style", {
            id: 416,
            operation: "action_figure_style"
        }], ["photo_to_3d", {
            id: 417,
            operation: "photo_to_3d"
        }], ["photo_to_pixel", {
            id: 418,
            operation: "photo_to_pixel"
        }]]);
        if (s.has(t)) {
            const {id: c, operation: d} = s.get(t);
            i.id = c,
            i.operation = d
        }
        return i
    }
      , de = async (t, i, s) => {
        l.value === a.FOUR_O_IMAGE ? A.value += 1 : f.value += 1;
        const c = ce(t)
          , d = {
            model_id: l.value,
            operation_info: c,
            object_info: [{
                img_info: {
                    s3_name: u.value ? u.value.key : "",
                    s3_url: u.value ? u.value.url : "",
                    size: u.value ? u.value.file_size : 0,
                    origin_name: u.value ? u.value.origin_file_name : ""
                }
            }],
            parameters: JSON.stringify({
                prompt: i,
                aspectRatio: s
            })
        };
        _.value = !0,
        m.value = 0,
        p.value = "",
        N();
        const {code: v, data: U} = await b().async.imageConvert(d);
        v === S.SUCCESS && (h.value = U.taskId,
        E.value = U.task_type,
        await O())
    }
      , _e = async (t, i) => {
        l.value === a.FOUR_O_IMAGE ? A.value += 1 : f.value += 1;
        const s = {
            id: 419,
            operation: "IMAGE_GENERATION"
        }
          , c = L.value.map(n => ({
            img_info: {
                s3_name: (n == null ? void 0 : n.key) || "",
                s3_url: (n == null ? void 0 : n.url) || "",
                size: (n == null ? void 0 : n.file_size) || 0,
                origin_name: (n == null ? void 0 : n.origin_file_name) || "",
                ...n && (n != null && n.maskData) ? {
                    mask_data: n.maskData
                } : {}
            }
        }))
          , d = {
            model_id: l.value,
            operation_info: s,
            object_info: c,
            parameters: JSON.stringify({
                prompt: t,
                file_type: ae.value,
                aspectRatio: i,
                quality: "2K"
            })
        };
        _.value = !0,
        m.value = 0,
        p.value = "",
        N();
        const {code: v, data: U} = await b().async.imageConvert(d);
        v === S.SUCCESS && (h.value = U.taskId,
        E.value = U.task_type,
        await O())
    }
      , me = r( () => l.value === a.FOUR_O_IMAGE ? A.value.toString() : f.value.toString())
      , pe = r( () => l.value === a.FOUR_O_IMAGE ? o("gpt4o") : o("Gemini"));
    return {
        isConverting: _,
        isConverted: T,
        isConverComplete: F,
        cancel: H,
        progressInfo: p,
        imageResult: R,
        errorMsg: w,
        reset: le,
        selectModelId: l,
        pictureModels: W,
        outLinmit: ie,
        convertImage: se,
        outLimitNotLogin: ne,
        selectedAccessor: k,
        accessorList: Y,
        setSelectAccessory: re,
        themeList: $,
        selectedTheme: C,
        setSelectTheme: ue,
        moreImgUploadFile: u,
        moreImageConvert: de,
        moreImgTempUploadFile: ee,
        usedImes: me,
        usedMode: pe,
        selectImageStyle: J,
        geminiCanUse: te,
        isLogIn: z,
        moreStyleReferenceImage: q,
        moreStyleGeneratorImageMode: oe,
        moreImgUploadFiles: L,
        isMultiImageModel: Z,
        moreMultiImageConvert: _e,
        mulitUploadFiles: B,
        togglePinModel: V,
        pinnedModelIds: I
    }
}
, {
    persist: {
        storage: he.localStorage(),
        pick: ["pinnedModelIds"]
    }
});
export {Me as u};
