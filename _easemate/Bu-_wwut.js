import {d as o, f as s, i as y, a as h, ao as b, p as v} from "./Dk59UGQQ.js";
const S = Symbol("head-component")
  , f = {
    body: {
        type: Boolean,
        default: void 0
    },
    tagPosition: {
        type: String
    }
}
  , c = r => {
    const t = Object.fromEntries(Object.entries(r).filter( ([e,n]) => n !== void 0));
    return typeof t.body < "u" && (t.tagPosition = t.body ? "bodyClose" : "head"),
    typeof t.renderPriority < "u" && (t.tagPriority = t.renderPriority),
    t
}
;
function a() {
    return y(S, m, !0)
}
function m() {
    const r = y(S, null);
    if (r)
        return r;
    const t = h({})
      , e = b(t)
      , n = {
        input: t,
        entry: e
    };
    return v(S, n),
    n
}
const l = {
    accesskey: String,
    autocapitalize: String,
    autofocus: {
        type: Boolean,
        default: void 0
    },
    class: {
        type: [String, Object, Array],
        default: void 0
    },
    contenteditable: {
        type: Boolean,
        default: void 0
    },
    contextmenu: String,
    dir: String,
    draggable: {
        type: Boolean,
        default: void 0
    },
    enterkeyhint: String,
    exportparts: String,
    hidden: {
        type: Boolean,
        default: void 0
    },
    id: String,
    inputmode: String,
    is: String,
    itemid: String,
    itemprop: String,
    itemref: String,
    itemscope: String,
    itemtype: String,
    lang: String,
    nonce: String,
    part: String,
    slot: String,
    spellcheck: {
        type: Boolean,
        default: void 0
    },
    style: {
        type: [String, Object, Array],
        default: void 0
    },
    tabindex: String,
    title: String,
    translate: String,
    renderPriority: [String, Number],
    tagPriority: {
        type: [String, Number]
    }
};
o({
    name: "NoScript",
    inheritAttrs: !1,
    props: {
        ...l,
        ...f,
        title: String
    },
    setup(r, {slots: t}) {
        const {input: e} = a();
        e.noscript || (e.noscript = []);
        const n = e.noscript.push({}) - 1;
        return s( () => e.noscript[n] = null),
        () => {
            var g;
            const i = c(r)
              , u = (g = t.default) == null ? void 0 : g.call(t)
              , d = u ? u.filter( ({children: p}) => p).map( ({children: p}) => p).join("") : "";
            return d && (i.innerHTML = d),
            e.noscript[n] = i,
            null
        }
    }
});
const A = o({
    name: "Link",
    inheritAttrs: !1,
    props: {
        ...l,
        ...f,
        as: String,
        crossorigin: String,
        disabled: Boolean,
        fetchpriority: String,
        href: String,
        hreflang: String,
        imagesizes: String,
        imagesrcset: String,
        integrity: String,
        media: String,
        prefetch: {
            type: Boolean,
            default: void 0
        },
        referrerpolicy: String,
        rel: String,
        sizes: String,
        title: String,
        type: String,
        methods: String,
        target: String
    },
    setup(r) {
        const {input: t} = a();
        t.link || (t.link = []);
        const e = t.link.push({}) - 1;
        return s( () => t.link[e] = null),
        () => (t.link[e] = c(r),
        null)
    }
});
o({
    name: "Base",
    inheritAttrs: !1,
    props: {
        ...l,
        href: String,
        target: String
    },
    setup(r) {
        const {input: t} = a();
        return s( () => t.base = null),
        () => (t.base = c(r),
        null)
    }
});
o({
    name: "Meta",
    inheritAttrs: !1,
    props: {
        ...l,
        charset: String,
        content: String,
        httpEquiv: String,
        name: String,
        property: String
    },
    setup(r) {
        const {input: t} = a();
        t.meta || (t.meta = []);
        const e = t.meta.push({}) - 1;
        return s( () => t.meta[e] = null),
        () => {
            const n = {
                "http-equiv": r.httpEquiv,
                ...c(r)
            };
            return "httpEquiv"in n && delete n.httpEquiv,
            t.meta[e] = n,
            null
        }
    }
});
o({
    name: "Style",
    inheritAttrs: !1,
    props: {
        ...l,
        ...f,
        type: String,
        media: String,
        nonce: String,
        title: String,
        scoped: {
            type: Boolean,
            default: void 0
        }
    },
    setup(r, {slots: t}) {
        const {input: e} = a();
        e.style || (e.style = []);
        const n = e.style.push({}) - 1;
        return s( () => e.style[n] = null),
        () => {
            var d, g, p;
            const i = c(r)
              , u = (p = (g = (d = t.default) == null ? void 0 : d.call(t)) == null ? void 0 : g[0]) == null ? void 0 : p.children;
            return u && (e.style[n] = i,
            i.textContent = u),
            null
        }
    }
});
const B = o({
    name: "Head",
    inheritAttrs: !1,
    setup: (r, t) => (m(),
    () => {
        var e, n;
        return (n = (e = t.slots).default) == null ? void 0 : n.call(e)
    }
    )
})
  , C = o({
    name: "Html",
    inheritAttrs: !1,
    props: {
        ...l,
        manifest: String,
        version: String,
        xmlns: String
    },
    setup(r, t) {
        const {input: e} = a();
        return s( () => e.htmlAttrs = null),
        () => {
            var n, i;
            return e.htmlAttrs = {
                ...r,
                ...t.attrs
            },
            (i = (n = t.slots).default) == null ? void 0 : i.call(n)
        }
    }
})
  , P = o({
    name: "Body",
    inheritAttrs: !1,
    props: l,
    setup(r, t) {
        const {input: e} = a();
        return s( () => e.bodyAttrs = null),
        () => {
            var n, i;
            return e.bodyAttrs = {
                ...r,
                ...t.attrs
            },
            (i = (n = t.slots).default) == null ? void 0 : i.call(n)
        }
    }
});
export {P as B, B as H, A as L, C as a};
