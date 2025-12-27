import {ac as _t, ad as gt, r as p, j as ie, ae as yt} from "./Dk59UGQQ.js";
import {e as pt, V as r, h as St, A as Et, j as Te, R as M, f as K, p as Ot} from "./CbDave5S.js";
import {u as ht} from "./D6Yqg9Yr.js";
const ce = "/model/ico_model_hailuo.svg"
  , H = "/model/ico_model_keling.svg"
  , It = "/model/ico_model_midjourney.svg"
  , Me = "/model/ico_model_runway.svg"
  , de = "/model/ico_model_seedance.svg"
  , ke = "/model/ico_model_veo3.svg"
  , oe = "/model/wanxiang.svg"
  , kt = "/modeicon/favicon-pixverse.svg"
  , Pe = "/model/ico_model_sora.svg"
  , Rt = "/model/grok.svg"
  , Nt = "/model/ico_model_christmas.svg"
  , {fetchSSE: At} = St()
  , Ct = _t("video-Generator", () => {
    const F = pt()
      , {t: g} = gt()
      , G = p("")
      , q = p(1)
      , Re = [{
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
      , Ne = [{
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
    }]
      , Ae = [{
        id: 1,
        ratio: "16:9",
        iwidth: 30,
        iheight: 17
    }, {
        id: 4,
        ratio: "9:16",
        iwidth: 17,
        iheight: 30
    }]
      , je = ie( () => [{
        id: r.WAVESPEED_VIDEO_UPSCALER,
        name: "Runway",
        icon: Me,
        details: g("videoGenerate.ui.runwayDetails")
    }])
      , ze = ie( () => [{
        id: r.CHRISTMAS_FILTER,
        name: "Christmas Filter",
        icon: Nt,
        details: g("videoGenerate.ui.christmasFilterDetails"),
        pinned: B.value.includes(r.CHRISTMAS_FILTER)
    }])
      , ve = ie( () => [{
        id: r.RUNWAY,
        name: "Runway",
        icon: Me,
        details: g("videoGenerate.ui.runwayDetails")
    }, {
        id: r.VEO3_FAST,
        name: "Veo 3 fast",
        icon: ke,
        details: g("videoGenerate.ui.veo3FastDetails")
    }, {
        id: r.VEO3,
        name: "Veo 3",
        icon: ke,
        details: g("videoGenerate.ui.veo3Details")
    }, {
        id: r.VEO31,
        name: "Veo 3.1",
        icon: ke,
        details: g("videoGenerate.ui.veo31Details")
    }, {
        id: r.SEEDANCE_PRO_FAST,
        name: "Seedance Pro fast",
        icon: de,
        details: g("videoGenerate.ui.seedanceProFastDetails")
    }, {
        id: r.SEEDANCE_LITE,
        name: "Seedance Lite",
        icon: de,
        details: g("videoGenerate.ui.seedanceLiteDetails")
    }, {
        id: r.SEEDANCE_PRO,
        name: "Seedance Pro",
        icon: de,
        details: g("videoGenerate.ui.seedanceProDetails")
    }, {
        id: r.SEEDANCE_1_5_PRO,
        name: "Seedance 1.5 Pro",
        icon: de,
        details: g("videoGenerate.ui.seedance15ProDetails")
    }, {
        id: r.KLING_STANDARD,
        name: "Kling Standard",
        icon: H,
        details: g("videoGenerate.ui.klingStandardDetails")
    }, {
        id: r.KLING_PRO,
        name: "Kling Pro",
        icon: H,
        details: g("videoGenerate.ui.klingProDetails")
    }, {
        id: r.KING_MASTER,
        name: "Kling Master",
        icon: H,
        details: g("videoGenerate.ui.klingMasterDetails")
    }, {
        id: r.WAN_2_2_VIDEO,
        name: "Wan 2.2",
        icon: oe,
        details: g("videoGenerate.ui.wan2_2VideoDetails")
    }, {
        id: r.WAN_2_5_VIDEO,
        name: "Wan 2.5",
        icon: oe,
        details: g("videoGenerate.ui.wan2_5VideoDetails")
    }, {
        id: r.WAN_2_5_VIDEO_FAST,
        name: "Wan 2.5 fast",
        icon: oe,
        details: g("videoGenerate.ui.wan2_5VideoFastDetails")
    }, {
        id: r.WAN_2_6_VIDEO,
        name: "Wan 2.6",
        icon: oe,
        details: g("videoGenerate.ui.wan2_6VideoDetails")
    }, {
        id: r.MIDJOURNEY,
        name: "Midjourney",
        icon: It,
        details: g("videoGenerate.ui.midjourneyDetails")
    }, {
        id: r.HAI_LUO_STANDARD,
        name: "Hailuo 02 Standard",
        icon: ce,
        details: g("videoGenerate.ui.hailuoStandardDetails")
    }, {
        id: r.HAI_LUO_PRO,
        name: "Hailuo 02 Pro",
        icon: ce,
        details: g("videoGenerate.ui.hailuoProDetails")
    }, {
        id: r.HAILUO_2_3,
        name: "Hailuo 2.3 Standard",
        icon: ce,
        details: g("videoGenerate.ui.hailuo23StandardDetails")
    }, {
        id: r.HAILUO_2_3_PRO,
        name: "Hailuo 2.3 Pro",
        icon: ce,
        details: g("videoGenerate.ui.hailuo23ProDetails")
    }, {
        id: r.KLING_V16_STANDARD,
        name: "Kling 1.6 Standard",
        icon: H,
        details: g("videoGenerate.ui.klingV16StandardDetails")
    }, {
        id: r.KLING_V16_PRO,
        name: "Kling 1.6 Pro",
        icon: H,
        details: g("videoGenerate.ui.klingV16ProDetails")
    }, {
        id: r.KLING_2_5_Turbo_PRO,
        name: "Kling 2.5 Turbo Pro",
        icon: H,
        details: g("videoGenerate.ui.kling25TurboProDetails")
    }, {
        id: r.KLING_26_PRO,
        name: "Kling 2.6",
        icon: H,
        details: g("videoGenerate.ui.kling26ProDetails")
    }, {
        id: r.KLING_O1,
        name: "Kling O1",
        icon: H,
        details: g("videoGenerate.ui.klingO1Details")
    }, {
        id: r.PIXVERSE_V5,
        name: "Pixverse V5",
        icon: kt,
        details: g("videoGenerate.ui.pixverseV5Details")
    }, {
        id: r.WAN_2_2_ANIMATE,
        name: "wan 2.2 animate",
        icon: oe,
        details: ""
    }, {
        id: r.SORA_2,
        name: "Sora 2",
        icon: Pe,
        details: g("videoGenerate.ui.sora2VideoDetails")
    }, {
        id: r.SORA_2_PRO,
        name: "Sora 2 Pro",
        icon: Pe,
        details: g("videoGenerate.ui.sora2ProVideoDetails")
    }, {
        id: r.GROK,
        name: "Grok",
        icon: Rt,
        details: g("videoGenerate.ui.grokVideoDetails")
    }, {
        id: r.KLING_26_PRO_MOTION_CONTROL,
        name: "Kling motion control",
        icon: H,
        details: g("videoGenerate.ui.kling26ProMotionControlDetails")
    }].map(e => ({
        ...e,
        pinned: B.value.includes(e.id)
    })).sort( (e, a) => e.pinned === a.pinned ? 0 : e.pinned ? -1 : 1))
      , B = p([])
      , Le = t => {
        const e = B.value.indexOf(t);
        e > -1 ? B.value.splice(e, 1) : B.value.push(t)
    }
      , P = p(r.RUNWAY)
      , De = [{
        id: "Animate",
        showName: "Animate"
    }, {
        id: "Replace",
        showName: "Replace"
    }]
      , me = p(De[0].id)
      , X = (t, e, a, n) => {
        const i = F.advancedCredit.find(o => o.name === t && o.resolution === e && o.duration === a && (n ? o.effects === n : !0));
        return i ? i.id : 10004
    }
      , Ke = (t, e, a) => {
        const n = J(t)
          , i = F.advancedCredit.find(o => o.name === n && o.resolution === e && o.duration === a || o.name === n && o.duration === a);
        return i ? (i.extra_image ?? 0) >= 1 : !1
    }
      , C = p(!1)
      , le = p(!1)
      , se = p(!1)
      , w = p(0)
      , Z = p(null)
      , fe = p(null)
      , _e = p(60)
      , W = p(0)
      , T = p("")
      , A = p(null)
      , v = p(null)
      , ee = p(null)
      , k = p(null)
      , b = p(null)
      , U = p("")
      , j = p("")
      , z = p("")
      , te = p(!1)
      , re = p("")
      , ge = p("image")
      , x = () => {
        w.value++,
        T.value = `${w.value}s`,
        Z.value = setTimeout( () => {
            x()
        }
        , 1e3)
    }
      , O = () => {
        w.value = 0,
        C.value = !1,
        fe.value && (clearTimeout(fe.value),
        fe.value = null),
        T.value = "",
        se.value = !0,
        Z.value && (clearTimeout(Z.value),
        Z.value = null),
        W.value = 0
    }
      , Ge = [r.WAN_2_2_VIDEO_EDIT, r.VIDEO_WATERMARK_REMOVER, r.WAVESPEED_VIDEO_UPSCALER, r.CHRISTMAS_FILTER]
      , be = [r.KING_MASTER, r.KLING_2_5_Turbo_PRO, r.KLING_26_PRO, r.KLING_O1, r.KLING_O1_VIDEO_EDITOR, r.KLING_O1_VIDEO_EDITOR_FAST]
      , Ve = [r.WAN_2_2_VIDEO, r.VEO3, r.VEO31, r.VEO3_FAST, r.SORA_2, r.SORA_2_PRO, r.WAN_2_6_VIDEO]
      , ae = () => {
        var a;
        return Ge.includes(P.value) ? "Auto" : ((a = (be.includes(P.value) ? Ne : Ve.includes(P.value) ? Ae : Re).find(n => n.id === q.value)) == null ? void 0 : a.ratio) || "16:9"
    }
      , We = t => {
        const e = F.advancedCredit.filter(n => n.name === t);
        return [...new Set(e.map(n => n.resolution))].filter(n => n !== "0p")
    }
      , Fe = (t, e) => {
        const a = F.advancedCredit.filter(i => i.name === t && i.resolution === e);
        return [...new Set(a.map(i => i.duration))].filter(i => i !== "0s")
    }
      , J = t => {
        if (t === r.CHRISTMAS_FILTER)
            return "Christmas Filter";
        if (t === r.WAN_2_2_VIDEO_EDIT)
            return "Wan 2.2 video edit";
        if (t === r.VIDEO_WATERMARK_REMOVER)
            return "video watermark remover";
        if (t === r.WAVESPEED_VIDEO_UPSCALER)
            return "Video Upscaler";
        const e = ve.value.find(a => a.id === t);
        return e ? e.name : "Runway"
    }
      , xe = (t, e, a) => {
        const n = J(t)
          , i = F.advancedCredit.find(o => o.name === n && o.resolution === e && o.duration === a);
        return i ? i.credit : 0
    }
      , Je = (t, e, a, n) => {
        const i = J(t)
          , o = F.advancedCredit.find(l => l.name === i && l.resolution === e && l.duration === a && l.effects === n);
        return o ? o.credit : 0
    }
      , Ue = (t, e, a) => {
        const n = J(a)
          , i = F.advancedCredit.find(o => o.name === n && o.resolution === t && o.duration === e);
        return i ? i.credit : 0
    }
      , He = (t, e, a) => {
        const n = F.advancedCredit.find(i => i.name === t && i.resolution === e && i.duration === a);
        return n ? n.credit : 0
    }
      , Qe = t => {
        const e = F.advancedCredit.find(a => a.id === t);
        if (e) {
            const a = e.name
              , n = ve.value.find(i => i.name === a);
            if (n)
                return n.id
        }
        return r.RUNWAY
    }
      , s = p({})
      , ye = ie( () => Object.values(s.value).filter(t => ["uploading", "running"].includes(t.status)).length)
      , Ye = ie( () => ye.value > 0)
      , Y = (t, e) => {
        const {taskType: a, prompt: n, imgMode: i, selectedQuality: o, selectedDuration: l, selectedMode: m="", imgInfos: u=null, sourceVideoinfo: c=null, selectedFile: y=null, previewImageUrl: d="", _talkingAvatar_uploadImage: E, _talkingAvatar_uploadAudio: _} = e
          , f = {
            id: t,
            type: a,
            prompt: n,
            imgMode: i,
            status: "uploading",
            progress: "",
            result: "",
            error: "",
            startTime: Date.now(),
            retries: 0,
            timeoutRef: null,
            sourceImgs: [],
            souceUploadFiles: i && (u != null && u.length) ? u : [],
            modelId: P.value,
            resolution: o,
            duration: l,
            mode: m,
            ratioId: q.value,
            ratioString: ae(),
            sourceVideo: c || null,
            selectedFile: y,
            previewImageUrl: d,
            _talkingAvatar_uploadImage: E,
            _talkingAvatar_uploadAudio: _
        };
        return s.value = {
            [t]: f,
            ...s.value
        },
        f
    }
      , $e = t => s.value[t] || null
      , pe = (t, e, a, n, i, o, l, m, u, c) => {
        const y = {
            id: t,
            type: e,
            prompt: a,
            imgMode: n,
            status: "uploading",
            progress: "",
            result: "",
            error: "",
            startTime: Date.now(),
            retries: 0,
            timeoutRef: null,
            sourceImgs: [],
            souceUploadFiles: n && (l != null && l.length) ? l : [],
            modelId: P.value,
            resolution: i,
            duration: o,
            ratioId: q.value,
            ratioString: g("videoGenerate.ui.auto"),
            sourceVideo: m || null,
            character_orientation: u,
            keep_original_audio: c
        };
        return s.value = {
            [t]: y,
            ...s.value
        },
        y
    }
      , Ce = (t, e) => {
        const {taskType: a, prompt: n, imgMode: i, imgInfos: o, selectedDuration: l, sourceVideoinfo: m, selectedQuality: u} = e
          , c = {
            id: t,
            type: a,
            prompt: n,
            imgMode: i,
            status: "uploading",
            progress: "",
            result: "",
            error: "",
            startTime: Date.now(),
            retries: 0,
            timeoutRef: null,
            sourceImgs: [],
            souceUploadFiles: o || [],
            modelId: P.value,
            resolution: u,
            duration: l,
            ratioId: q.value,
            ratioString: ae(),
            sourceVideo: m || null
        };
        return s.value = {
            [t]: c,
            ...s.value
        },
        c
    }
      , Be = t => {
        const e = s.value[t];
        e != null && e.timeoutRef && clearTimeout(e.timeoutRef),
        delete s.value[t]
    }
      , N = (t, e, a) => {
        s.value[t] && (s.value[t] = {
            ...s.value[t],
            status: e,
            ...a
        },
        e === "success" && (a != null && a.result) && t === G.value && (j.value = a.result,
        le.value = !0,
        se.value = !0))
    }
      , Xe = async (t, e) => {
        try {
            const {code: a, data: n, message: i} = await K().async.videoGenerateQuery({
                taskId: t,
                task_type: e
            });
            return {
                code: a,
                data: n,
                message: i
            }
        } catch (a) {
            throw a
        }
    }
      , L = async t => {
        const e = s.value[t];
        if (!e || e.status !== "running" || e.retries >= _e.value) {
            e && e.retries >= _e.value && !e.result && N(t, "failed", {
                error: "Task timed out after maximum attempts"
            });
            return
        }
        try {
            const {code: a, data: n} = await Xe(e.id, e.type);
            if (a === M.SUCCESS) {
                const {status: i, url: o, msg: l} = n;
                if (i === "SUCCESS") {
                    N(t, "success", {
                        result: o
                    }),
                    t === G.value && (le.value = !0,
                    O(),
                    j.value = o),
                    F.checkUserPermission();
                    return
                } else if (i === "RUNNING") {
                    const m = Math.floor((Date.now() - e.startTime) / 1e3);
                    N(t, "running", {
                        progress: `${m}s`
                    }),
                    t === G.value && (T.value = `${m}s`);
                    const y = Math.min(3e3 * Math.pow(1.2, Math.min(e.retries, 10)), 1e4);
                    e.retries++,
                    e.timeoutRef = setTimeout( () => L(t), y)
                } else
                    N(t, "failed", {
                        error: l || "Task failed"
                    }),
                    t === G.value && (z.value = l || "Task failed",
                    O())
            } else
                e.retries++,
                e.timeoutRef = setTimeout( () => L(t), 3e3)
        } catch {
            e.retries++,
            e.retries < _e.value ? e.timeoutRef = setTimeout( () => L(t), 3e3) : (N(t, "failed", {
                error: "Task query failed after multiple attempts"
            }),
            t === G.value && (z.value = "Task query failed after multiple attempts",
            O()))
        }
    }
      , Ze = async (t, e) => {
        try {
            const a = ht();
            return await a.setScreenShotPic(t) ? new Promise(i => {
                a.handlePicUpLoad(o => {
                    e && (o.maskData = e),
                    i(o)
                }
                )
            }
            ) : null
        } catch {
            return null
        }
    }
      , qe = () => {
        re.value = "",
        te.value = !1,
        ge.value = "image"
    }
      , et = async (t, e) => {
        te.value = !0,
        re.value = "",
        ge.value = e;
        let a = {};
        a = {
            operation_info: {
                id: 123,
                operation: "VIDEO_PROMPT_ENHANCE"
            },
            model_id: 4,
            object_info: [{
                text_info: {
                    text: t
                }
            }]
        },
        await At(Et.taskNoSession, {
            body: a,
            onMessage: n => {
                if (n.data) {
                    const {data: i} = n
                      , o = Te(i);
                    if (o) {
                        const {code: l, data: m} = o;
                        if (l === M.SUCCESS) {
                            const u = Te(m);
                            if (u) {
                                const {answer: c} = u || {
                                    answer: ""
                                };
                                re.value += c
                            }
                        }
                    }
                }
            }
            ,
            onError: () => {
                te.value = !1
            }
            ,
            onClose: () => {
                te.value = !1
            }
        })
    }
      , Se = async ({prompt: t, imgMode: e, duration: a, quality: n, mode: i="", isMultiFrame: o=!1, specificUploadImage: l, selectedFile: m=null, previewImageUrl: u="", effects: c="", template_id: y=""}) => {
        try {
            const d = J(P.value)
              , E = X(d, n, a, c)
              , _ = {
                id: 600,
                operation: "VIDEO_GENERATION"
            };
            let f = [];
            if (o && k.value && b.value)
                f = [{
                    img_info: {
                        s3_name: k.value.key,
                        s3_url: k.value.url,
                        size: k.value.file_size,
                        origin_name: k.value.origin_file_name
                    }
                }, {
                    img_info: {
                        s3_name: b.value.key,
                        s3_url: b.value.url,
                        size: b.value.file_size,
                        origin_name: b.value.origin_file_name
                    }
                }];
            else if (e) {
                const S = l || A.value
                  , h = (S == null ? void 0 : S.url) || "";
                f = [{
                    img_info: {
                        s3_name: (S == null ? void 0 : S.key) || "",
                        s3_url: h,
                        size: (S == null ? void 0 : S.file_size) || 0,
                        origin_name: (S == null ? void 0 : S.origin_file_name) || ""
                    }
                }]
            } else
                f = [{
                    img_info: {
                        s3_name: "",
                        s3_url: "",
                        size: 0,
                        origin_name: ""
                    }
                }];
            const I = {
                model_id: E,
                operation_info: _,
                object_info: f,
                parameters: ""
            };
            I.parameters = JSON.stringify({
                prompt: t,
                duration: a,
                quality: n,
                mode: i,
                aspectRatio: ae(),
                template_id: y
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: R, data: V} = await K().async.videoGenerate(I);
            if (R === M.SUCCESS) {
                const {taskId: S, task_type: h} = V;
                Object.keys(s.value).length === 0 && (G.value = S,
                U.value = h);
                let D = null
                  , Q = "";
                o && k.value ? (D = k.value,
                Q = k.value.url) : e && (D = l || A.value,
                Q = (D == null ? void 0 : D.url) || "");
                let he = null;
                o && k.value && b.value ? he = [k.value, b.value] : e && D && (he = [D]);
                const Ie = Y(S, {
                    taskType: h,
                    prompt: t,
                    imgMode: e,
                    selectedQuality: n,
                    selectedDuration: a,
                    selectedMode: i,
                    imgInfos: he,
                    selectedFile: m,
                    previewImageUrl: u
                });
                return o && k.value && b.value ? Ie.sourceImgs = [k.value.url, b.value.url] : e && Q && ($.value.length > 0 ? (Ie.sourceImgs = [$.value],
                $.value = "") : Ie.sourceImgs = [Q]),
                N(S, "running"),
                L(S),
                S
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , tt = async (t, e, a, n) => {
        var i, o, l, m;
        try {
            const u = J(P.value)
              , c = X(u, e, "0s")
              , y = {
                id: 600,
                operation: "VIDEO_GENERATION"
            };
            if (A.value == null || v.value == null)
                return null;
            const d = A.value
              , E = (d == null ? void 0 : d.url) || ""
              , _ = (d == null ? void 0 : d.key) || ""
              , f = {
                model_id: c,
                operation_info: y,
                object_info: [{
                    img_info: {
                        s3_name: _,
                        s3_url: E,
                        size: (d == null ? void 0 : d.file_size) || 0,
                        origin_name: (d == null ? void 0 : d.origin_file_name) || ""
                    }
                }, {
                    img_info: {
                        s3_name: ((i = v.value) == null ? void 0 : i.key) || "",
                        s3_url: ((o = v.value) == null ? void 0 : o.url) || "",
                        size: ((l = v.value) == null ? void 0 : l.file_size) || 0,
                        origin_name: ((m = v.value) == null ? void 0 : m.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "video",
                            duration: t
                        })
                    }
                }],
                parameters: ""
            };
            f.parameters = JSON.stringify({
                prompt: n,
                duration: t,
                quality: e,
                mode: me.value,
                credit: a
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: I, data: R} = await K().async.videoGenerate(f);
            if (I === M.SUCCESS) {
                const {taskId: V, task_type: S} = R;
                Object.keys(s.value).length === 0 && (G.value = V,
                U.value = S);
                const h = Y(V, {
                    taskType: S,
                    prompt: n,
                    imgMode: !0,
                    selectedQuality: e,
                    selectedDuration: t,
                    selectedMode: "",
                    imgInfos: [d],
                    sourceVideoinfo: v.value
                });
                return E && (h.sourceImgs = [E]),
                N(V, "running"),
                L(V),
                V
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , at = async (t, e, a, n) => {
        var i, o, l, m;
        try {
            const u = J(r.WAN_2_2_VIDEO_EDIT)
              , c = X(u, e, "0s")
              , y = {
                id: 600,
                operation: "VIDEO_GENERATION"
            };
            if (v.value == null)
                return null;
            const d = {
                model_id: c,
                operation_info: y,
                object_info: [{
                    img_info: {
                        s3_name: ((i = v.value) == null ? void 0 : i.key) || "",
                        s3_url: ((o = v.value) == null ? void 0 : o.url) || "",
                        size: ((l = v.value) == null ? void 0 : l.file_size) || 0,
                        origin_name: ((m = v.value) == null ? void 0 : m.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "video",
                            duration: t
                        })
                    }
                }],
                parameters: ""
            };
            d.parameters = JSON.stringify({
                prompt: n,
                duration: t,
                quality: e,
                mode: me.value,
                credit: a
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: E, data: _} = await K().async.videoGenerate(d);
            if (E === M.SUCCESS) {
                const {taskId: f, task_type: I} = _;
                Object.keys(s.value).length === 0 && (G.value = f,
                U.value = I);
                const R = Y(f, {
                    taskType: I,
                    prompt: n,
                    imgMode: !0,
                    selectedQuality: e,
                    selectedDuration: t,
                    selectedMode: "",
                    imgInfos: [],
                    sourceVideoinfo: v.value
                });
                return N(f, "running"),
                L(f),
                f
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , nt = async (t, e) => {
        var a, n, i, o;
        try {
            const l = r.VIDEO_WATERMARK_REMOVER
              , m = {
                id: 600,
                operation: "VIDEO_GENERATION"
            };
            if (v.value == null)
                return null;
            const u = {
                model_id: l,
                operation_info: m,
                object_info: [{
                    img_info: {
                        s3_name: ((a = v.value) == null ? void 0 : a.key) || "",
                        s3_url: ((n = v.value) == null ? void 0 : n.url) || "",
                        size: ((i = v.value) == null ? void 0 : i.file_size) || 0,
                        origin_name: ((o = v.value) == null ? void 0 : o.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "video",
                            duration: t
                        })
                    }
                }],
                parameters: ""
            };
            u.parameters = JSON.stringify({
                duration: t,
                credit: e
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: c, data: y} = await K().async.videoGenerate(u);
            if (c === M.SUCCESS) {
                const {taskId: d, task_type: E} = y;
                Object.keys(s.value).length === 0 && (G.value = d,
                U.value = E);
                const _ = Y(d, {
                    taskType: E,
                    prompt: "",
                    imgMode: !0,
                    selectedQuality: "Auto",
                    selectedDuration: t,
                    selectedMode: "",
                    imgInfos: [],
                    sourceVideoinfo: v.value
                });
                return N(d, "running"),
                L(d),
                d
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , it = async (t, e, a) => {
        var n, i, o, l;
        try {
            const m = J(P.value)
              , u = X(m, t, "0s")
              , c = {
                id: 600,
                operation: "VIDEO_GENERATION"
            };
            if (v.value == null)
                return null;
            const y = {
                model_id: u,
                operation_info: c,
                object_info: [{
                    img_info: {
                        s3_name: ((n = v.value) == null ? void 0 : n.key) || "",
                        s3_url: ((i = v.value) == null ? void 0 : i.url) || "",
                        size: ((o = v.value) == null ? void 0 : o.file_size) || 0,
                        origin_name: ((l = v.value) == null ? void 0 : l.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "video",
                            duration: e
                        })
                    }
                }],
                parameters: ""
            };
            y.parameters = JSON.stringify({
                duration: e,
                credit: a
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: d, data: E} = await K().async.videoGenerate(y);
            if (d === M.SUCCESS) {
                const {taskId: _, task_type: f} = E;
                Object.keys(s.value).length === 0 && (G.value = _,
                U.value = f);
                const I = Y(_, {
                    taskType: f,
                    prompt: "",
                    imgMode: !0,
                    selectedQuality: t,
                    selectedDuration: e,
                    selectedMode: "",
                    imgInfos: [],
                    sourceVideoinfo: v.value
                });
                return N(_, "running"),
                L(_),
                _
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , ot = async (t, e) => {
        var a, n, i, o;
        try {
            const l = "Face swap video"
              , m = {
                id: 600,
                operation: "VIDEO_GENERATION"
            };
            if (A.value == null || v.value == null)
                return null;
            const u = A.value
              , c = (u == null ? void 0 : u.url) || ""
              , y = (u == null ? void 0 : u.key) || ""
              , d = {
                model_id: 10085,
                operation_info: m,
                object_info: [{
                    img_info: {
                        s3_name: y,
                        s3_url: c,
                        size: (u == null ? void 0 : u.file_size) || 0,
                        origin_name: (u == null ? void 0 : u.origin_file_name) || ""
                    }
                }, {
                    img_info: {
                        s3_name: ((a = v.value) == null ? void 0 : a.key) || "",
                        s3_url: ((n = v.value) == null ? void 0 : n.url) || "",
                        size: ((i = v.value) == null ? void 0 : i.file_size) || 0,
                        origin_name: ((o = v.value) == null ? void 0 : o.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "video",
                            duration: t
                        })
                    }
                }],
                parameters: ""
            };
            d.parameters = JSON.stringify({
                duration: t,
                credit: e
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: E, data: _} = await K().async.videoGenerate(d);
            if (E === M.SUCCESS) {
                const {taskId: f, task_type: I} = _;
                Object.keys(s.value).length === 0 && (G.value = f,
                U.value = I);
                const R = pe(f, I, "", !0, "", t, [u], v.value);
                return c && (R.sourceImgs = [c]),
                N(f, "running"),
                L(f),
                f
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , lt = async (t, e, a, n, i, o) => {
        var l, m, u, c;
        try {
            const y = J(P.value)
              , d = X(y, e, "0s")
              , E = {
                id: 600,
                operation: "VIDEO_GENERATION"
            };
            if (A.value == null || v.value == null)
                return null;
            const _ = A.value
              , f = (_ == null ? void 0 : _.url) || ""
              , I = (_ == null ? void 0 : _.key) || ""
              , R = {
                model_id: d,
                operation_info: E,
                object_info: [{
                    img_info: {
                        s3_name: I,
                        s3_url: f,
                        size: (_ == null ? void 0 : _.file_size) || 0,
                        origin_name: (_ == null ? void 0 : _.origin_file_name) || ""
                    }
                }, {
                    img_info: {
                        s3_name: ((l = v.value) == null ? void 0 : l.key) || "",
                        s3_url: ((m = v.value) == null ? void 0 : m.url) || "",
                        size: ((u = v.value) == null ? void 0 : u.file_size) || 0,
                        origin_name: ((c = v.value) == null ? void 0 : c.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "video",
                            duration: n
                        })
                    }
                }],
                parameters: ""
            };
            R.parameters = JSON.stringify({
                prompt: a,
                duration: n,
                credit: t,
                character_orientation: i,
                keep_original_sound: o
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: V, data: S} = await K().async.videoGenerate(R);
            if (V === M.SUCCESS) {
                const {taskId: h, task_type: D} = S;
                Object.keys(s.value).length === 0 && (G.value = h,
                U.value = D);
                const Q = pe(h, D, a, !0, "", n, [_], v.value, i, o === "true");
                return f && (Q.sourceImgs = [f]),
                N(h, "running"),
                L(h),
                h
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , st = async t => {
        try {
            const {imageUploadFiles: e, videoUploadFile: a, duration: n, credit: i, prompt: o} = t
              , l = {
                model_id: P.value,
                operation_info: {
                    id: 600,
                    operation: "VIDEO_GENERATION"
                },
                object_info: [{
                    img_info: {
                        s3_name: (a == null ? void 0 : a.key) || "",
                        s3_url: (a == null ? void 0 : a.url) || "",
                        size: (a == null ? void 0 : a.file_size) || 0,
                        origin_name: (a == null ? void 0 : a.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "video",
                            duration: n
                        })
                    }
                }],
                parameters: ""
            };
            e.length > 0 && e.forEach(c => {
                l.object_info.push({
                    img_info: {
                        s3_name: (c == null ? void 0 : c.key) || "",
                        s3_url: (c == null ? void 0 : c.url) || "",
                        size: (c == null ? void 0 : c.file_size) || 0,
                        origin_name: (c == null ? void 0 : c.origin_file_name) || "",
                        infoAboutImg: ""
                    }
                })
            }
            ),
            l.parameters = JSON.stringify({
                duration: n,
                credit: i,
                aspectRatio: ae(),
                prompt: o
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: m, data: u} = await K().async.videoGenerate(l);
            if (m === M.SUCCESS) {
                const {taskId: c, task_type: y} = u;
                Object.keys(s.value).length === 0 && (G.value = c,
                U.value = y);
                const d = Ce(c, {
                    taskType: y,
                    prompt: o,
                    imgMode: !0,
                    selectedQuality: g("videoGenerate.ui.auto"),
                    imgInfos: e,
                    selectedDuration: n,
                    sourceVideoinfo: a
                });
                return e.length > 0 && (d.sourceImgs = e.map(E => E.url)),
                N(c, "running"),
                L(c),
                c
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , rt = async t => {
        var u, c, y, d, E, _, f, I;
        const {model_id: e, prompt: a, quality: n, duration: i, credit: o, _talkingAvatar_uploadImage: l, _talkingAvatar_uploadAudio: m} = t;
        try {
            const R = {
                model_id: e,
                operation_info: {
                    id: 600,
                    operation: "VIDEO_GENERATION"
                },
                object_info: [{
                    img_info: {
                        s3_name: ((u = A.value) == null ? void 0 : u.key) || "",
                        s3_url: ((c = A.value) == null ? void 0 : c.url) || "",
                        size: ((y = A.value) == null ? void 0 : y.file_size) || 0,
                        origin_name: ((d = A.value) == null ? void 0 : d.origin_file_name) || ""
                    }
                }, {
                    img_info: {
                        s3_name: ((E = ee.value) == null ? void 0 : E.key) || "",
                        s3_url: ((_ = ee.value) == null ? void 0 : _.url) || "",
                        size: ((f = ee.value) == null ? void 0 : f.file_size) || 0,
                        origin_name: ((I = ee.value) == null ? void 0 : I.origin_file_name) || "",
                        infoAboutImg: JSON.stringify({
                            type: "audio",
                            duration: i
                        })
                    }
                }],
                parameters: ""
            };
            R.parameters = JSON.stringify({
                prompt: a,
                credit: o
            }),
            Object.keys(s.value).length === 0 && (w.value = 0,
            T.value = "",
            C.value = !0,
            j.value = "",
            z.value = "",
            W.value = 0,
            x());
            const {code: V, data: S} = await K().async.videoGenerate(R);
            if (V === M.SUCCESS) {
                const {taskId: h, task_type: D} = S;
                Object.keys(s.value).length === 0 && (G.value = h,
                U.value = D);
                const Q = Y(h, {
                    taskType: D,
                    prompt: a,
                    imgMode: !0,
                    selectedQuality: n,
                    selectedDuration: i,
                    _talkingAvatar_uploadImage: l,
                    _talkingAvatar_uploadAudio: m
                });
                return l != null && l.url && (Q.sourceImgs = [l == null ? void 0 : l.url]),
                N(h, "running"),
                L(h),
                h
            }
            return Object.keys(s.value).length === 0 && O(),
            null
        } catch {
            return Object.keys(s.value).length === 0 && O(),
            null
        }
    }
      , we = t => {
        const e = s.value[t];
        e != null && e.timeoutRef && clearTimeout(e.timeoutRef),
        (e == null ? void 0 : e.status) === "uploading" ? N(t, "failed", {
            error: "Upload canceled by user",
            progress: "Canceled"
        }) : N(t, "failed", {
            error: "Task canceled by user",
            progress: "Canceled"
        }),
        t === G.value && Ee(),
        ye.value === 0 && (C.value = !1)
    }
      , ut = () => {
        Object.keys(s.value).forEach(t => {
            const e = s.value[t];
            ["uploading", "running"].includes(e.status) && we(t)
        }
        )
    }
      , Ee = async () => {
        clearTimeout(Z.value),
        Z.value = null,
        w.value = 0,
        T.value = "",
        O()
    }
      , ct = () => {
        Object.keys(s.value).forEach(t => {
            const e = s.value[t];
            e.timeoutRef && clearTimeout(e.timeoutRef)
        }
        ),
        s.value = {},
        C.value = !1,
        le.value = !1,
        se.value = !1,
        j.value = "",
        z.value = "",
        A.value = null,
        v.value = null,
        W.value = 0,
        Ee()
    }
      , dt = (t="") => {
        t === "start-frame" ? k.value = null : t === "end-frame" ? b.value = null : (A.value = null,
        v.value = null)
    }
      , vt = t => {
        const e = s.value[t];
        return (e == null ? void 0 : e.ratioId) || 1
    }
      , mt = t => {
        const e = s.value[t];
        return (e == null ? void 0 : e.souceUploadFiles) || []
    }
      , ft = t => {
        const e = s.value[t];
        return (e == null ? void 0 : e.sourceVideo) || null
    }
      , ne = p(!1)
      , $ = p("")
      , Oe = p("")
      , ue = async t => {
        const n = {
            model_id: Ot.FOUR_O_IMAGE,
            operation_info: {
                id: 400,
                operation: "IMAGE_GENERATION"
            },
            object_info: [{
                img_info: {
                    s3_name: t.key,
                    s3_url: t.url,
                    size: t.file_size,
                    origin_name: t.origin_file_name
                }
            }],
            parameters: JSON.stringify({
                accessory: "Taro, Camera, iPhone (for everyone)",
                theme_text: "Always Happy"
            })
        }
          , {code: i, data: o} = await K().async.imageConvert(n);
        if (i !== M.SUCCESS)
            throw new Error("Failed to start Ghibli image generation");
        const {taskId: l, task_type: m} = o;
        let u = 0;
        const c = 30
          , y = 3e3;
        return {
            url: await new Promise( (_, f) => {
                const I = async () => {
                    if (u >= c) {
                        f(new Error("Ghibli image generation timed out after maximum attempts"));
                        return
                    }
                    u++;
                    try {
                        const R = await K().async.imageResultQuery({
                            taskId: l,
                            task_type: m
                        });
                        if (R.code === M.SUCCESS) {
                            const {status: V, url: S, msg: h} = R.data;
                            if (V === "SUCCESS") {
                                _(S);
                                return
                            } else if (V === "FAILED") {
                                f(new Error(h || "Ghibli image generation failed"));
                                return
                            }
                            const D = Math.min(y * Math.pow(1.2, u), 1e4);
                            setTimeout(I, D)
                        } else
                            f(new Error("Failed to check Ghibli image generation status"))
                    } catch (R) {
                        f(R)
                    }
                }
                ;
                I()
            }
            ),
            key: "",
            file_size: 1024,
            origin_file_name: "ghibli_image.png"
        }
    }
    ;
    return {
        isConverting: C,
        isConverted: le,
        isConverComplete: se,
        cancel: Ee,
        reset: ct,
        videoModels: ve,
        selectModelId: P,
        getCreditId: X,
        generatorVideo: Se,
        promptEnhance: et,
        clearPromptEnhance: qe,
        isPromptEnhancing: te,
        promptEnhanceResult: re,
        enhanceType: ge,
        uploadImage: A,
        startFrameUpload: k,
        endFrameUpload: b,
        videoAspectRatios: Re,
        KlingvideoAspectRatios: Ne,
        Want2vvideoAspectRatios: Ae,
        selectRatioId: q,
        getSelectRatios: ae,
        getSupportedResolutions: We,
        getSupportedDurations: Fe,
        getCreditCost: xe,
        getIsSupportMultiFrame: Ke,
        allTasks: s,
        activeTaskCount: ye,
        hasActiveTasks: Ye,
        addTask: Y,
        removeTask: Be,
        updateTaskStatus: N,
        cancelTask: we,
        cancelAllTasks: ut,
        clearPreUpload: dt,
        getTaskRationId: vt,
        uploadImageToS3: Ze,
        getUploadImage: mt,
        ModeList: De,
        wanSelectMode: me,
        uploadVideo: v,
        getWanModelCreditCost: Ue,
        wanAnimateGeneratorVideo: tt,
        getUploadVideo: ft,
        ghibliVideoGenerator: async (t, e, a, n, i=!1, o) => {
            try {
                if ($.value = "",
                Oe.value = "",
                ne.value = !0,
                i && k.value && b.value) {
                    const l = k.value
                      , m = b.value;
                    $.value = l.url;
                    const [u,c] = await Promise.all([ue(l), ue(m)]);
                    k.value = u,
                    b.value = c;
                    try {
                        return await Se({
                            prompt: t,
                            imgMode: !0,
                            duration: a,
                            quality: n,
                            mode: "",
                            isMultiFrame: !0
                        })
                    } finally {
                        k.value = l,
                        b.value = m,
                        ne.value = !1
                    }
                } else if (e) {
                    const l = o || A.value;
                    if (!l)
                        throw new Error("No image provided for Ghibli transformation");
                    $.value = l.url;
                    const m = await ue(l)
                      , u = await Se({
                        prompt: t,
                        imgMode: !0,
                        duration: a,
                        quality: n,
                        mode: "",
                        isMultiFrame: !1,
                        specificUploadImage: m
                    });
                    return ne.value = !1,
                    u
                } else
                    throw new Error("Invalid mode: imgMode must be true or isMultiFrame must be true")
            } catch (l) {
                return Oe.value = l instanceof Error ? l.message : "Unknown error occurred during Ghibli video generation",
                ne.value = !1,
                null
            }
        }
        ,
        convertImageToGhibli: ue,
        isGeneratingGhibliImage: ne,
        ghibliImageUrl: $,
        ghibliImageError: Oe,
        faceSwapGeneratorVideo: ot,
        getEspeciallyCreditCost: He,
        addFaceSwapTask: pe,
        getModelIdFromCreditId: Qe,
        wanEditGeneratorVideo: at,
        getModelName: J,
        uploadAudio: ee,
        talkingAvatarGeneratorVideo: rt,
        videoWaterMarkRemoveGenerator: nt,
        videoNormalGenerator: it,
        videoEnhancerModels: je,
        videoChristmasModels: ze,
        geteffectsCreditCost: Je,
        addKlingO1VideoEditorTask: Ce,
        autoRatioModels: Ge,
        klingRatioModels: be,
        want2vRatioModels: Ve,
        klingO1VideoEditorGenerator: st,
        togglePinModel: Le,
        pinnedModelIds: B,
        especialVideoGeneratorVideo: lt,
        getTaskById: $e
    }
}
, {
    persist: {
        storage: yt.localStorage(),
        pick: ["pinnedModelIds"]
    }
});
export {Ct as u};
