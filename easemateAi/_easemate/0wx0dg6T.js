function eo(f) {
    return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f
}
function Do(f) {
    if (Object.prototype.hasOwnProperty.call(f, "__esModule"))
        return f;
    var i = f.default;
    if (typeof i == "function") {
        var p = function u() {
            return this instanceof u ? Reflect.construct(i, arguments, this.constructor) : i.apply(this, arguments)
        };
        p.prototype = i.prototype
    } else
        p = {};
    return Object.defineProperty(p, "__esModule", {
        value: !0
    }),
    Object.keys(f).forEach(function(u) {
        var h = Object.getOwnPropertyDescriptor(f, u);
        Object.defineProperty(p, u, h.get ? h : {
            enumerable: !0,
            get: function() {
                return f[u]
            }
        })
    }),
    p
}
/*! @license DOMPurify 3.3.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.3.1/LICENSE */
const {entries: Wn, setPrototypeOf: Mn, isFrozen: to, getPrototypeOf: no, getOwnPropertyDescriptor: oo} = Object;
let {freeze: q, seal: oe, create: mn} = Object
  , {apply: pn, construct: dn} = typeof Reflect < "u" && Reflect;
q || (q = function(i) {
    return i
}
);
oe || (oe = function(i) {
    return i
}
);
pn || (pn = function(i, p) {
    for (var u = arguments.length, h = new Array(u > 2 ? u - 2 : 0), A = 2; A < u; A++)
        h[A - 2] = arguments[A];
    return i.apply(p, h)
}
);
dn || (dn = function(i) {
    for (var p = arguments.length, u = new Array(p > 1 ? p - 1 : 0), h = 1; h < p; h++)
        u[h - 1] = arguments[h];
    return new i(...u)
}
);
const Ft = $(Array.prototype.forEach)
  , io = $(Array.prototype.lastIndexOf)
  , wn = $(Array.prototype.pop)
  , Rt = $(Array.prototype.push)
  , ro = $(Array.prototype.splice)
  , zt = $(String.prototype.toLowerCase)
  , on = $(String.prototype.toString)
  , rn = $(String.prototype.match)
  , Ot = $(String.prototype.replace)
  , ao = $(String.prototype.indexOf)
  , so = $(String.prototype.trim)
  , re = $(Object.prototype.hasOwnProperty)
  , V = $(RegExp.prototype.test)
  , yt = lo(TypeError);
function $(f) {
    return function(i) {
        i instanceof RegExp && (i.lastIndex = 0);
        for (var p = arguments.length, u = new Array(p > 1 ? p - 1 : 0), h = 1; h < p; h++)
            u[h - 1] = arguments[h];
        return pn(f, i, u)
    }
}
function lo(f) {
    return function() {
        for (var i = arguments.length, p = new Array(i), u = 0; u < i; u++)
            p[u] = arguments[u];
        return dn(f, p)
    }
}
function _(f, i) {
    let p = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : zt;
    Mn && Mn(f, null);
    let u = i.length;
    for (; u--; ) {
        let h = i[u];
        if (typeof h == "string") {
            const A = p(h);
            A !== h && (to(i) || (i[u] = A),
            h = A)
        }
        f[h] = !0
    }
    return f
}
function co(f) {
    for (let i = 0; i < f.length; i++)
        re(f, i) || (f[i] = null);
    return f
}
function pe(f) {
    const i = mn(null);
    for (const [p,u] of Wn(f))
        re(f, p) && (Array.isArray(u) ? i[p] = co(u) : u && typeof u == "object" && u.constructor === Object ? i[p] = pe(u) : i[p] = u);
    return i
}
function Dt(f, i) {
    for (; f !== null; ) {
        const u = oo(f, i);
        if (u) {
            if (u.get)
                return $(u.get);
            if (typeof u.value == "function")
                return $(u.value)
        }
        f = no(f)
    }
    function p() {
        return null
    }
    return p
}
const xn = q(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"])
  , an = q(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "enterkeyhint", "exportparts", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "inputmode", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "part", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"])
  , sn = q(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"])
  , fo = q(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"])
  , ln = q(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"])
  , uo = q(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"])
  , Pn = q(["#text"])
  , vn = q(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"])
  , cn = q(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"])
  , kn = q(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"])
  , Ht = q(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"])
  , mo = oe(/\{\{[\w\W]*|[\w\W]*\}\}/gm)
  , po = oe(/<%[\w\W]*|[\w\W]*%>/gm)
  , To = oe(/\$\{[\w\W]*/gm)
  , Eo = oe(/^data-[\-\w.\u00B7-\uFFFF]+$/)
  , _o = oe(/^aria-[\-\w]+$/)
  , Bn = oe(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i)
  , go = oe(/^(?:\w+script|data):/i)
  , ho = oe(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g)
  , Yn = oe(/^html$/i)
  , Ao = oe(/^[a-z][.\w]*(-[.\w]+)+$/i);
var Un = Object.freeze({
    __proto__: null,
    ARIA_ATTR: _o,
    ATTR_WHITESPACE: ho,
    CUSTOM_ELEMENT: Ao,
    DATA_ATTR: Eo,
    DOCTYPE_NAME: Yn,
    ERB_EXPR: po,
    IS_ALLOWED_URI: Bn,
    IS_SCRIPT_OR_DATA: go,
    MUSTACHE_EXPR: mo,
    TMPLIT_EXPR: To
});
const bt = {
    element: 1,
    text: 3,
    progressingInstruction: 7,
    comment: 8,
    document: 9
}
  , So = function() {
    return typeof window > "u" ? null : window
}
  , Ro = function(i, p) {
    if (typeof i != "object" || typeof i.createPolicy != "function")
        return null;
    let u = null;
    const h = "data-tt-policy-suffix";
    p && p.hasAttribute(h) && (u = p.getAttribute(h));
    const A = "dompurify" + (u ? "#" + u : "");
    try {
        return i.createPolicy(A, {
            createHTML(k) {
                return k
            },
            createScriptURL(k) {
                return k
            }
        })
    } catch {
        return null
    }
}
  , Fn = function() {
    return {
        afterSanitizeAttributes: [],
        afterSanitizeElements: [],
        afterSanitizeShadowDOM: [],
        beforeSanitizeAttributes: [],
        beforeSanitizeElements: [],
        beforeSanitizeShadowDOM: [],
        uponSanitizeAttribute: [],
        uponSanitizeElement: [],
        uponSanitizeShadowNode: []
    }
};
function jn() {
    let f = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : So();
    const i = a => jn(a);
    if (i.version = "3.3.1",
    i.removed = [],
    !f || !f.document || f.document.nodeType !== bt.document || !f.Element)
        return i.isSupported = !1,
        i;
    let {document: p} = f;
    const u = p
      , h = u.currentScript
      , {DocumentFragment: A, HTMLTemplateElement: k, Node: Ne, Element: He, NodeFilter: de, NamedNodeMap: ze=f.NamedNodeMap || f.MozNamedAttrMap, HTMLFormElement: Gt, DOMParser: Lt, trustedTypes: ae} = f
      , Ie = He.prototype
      , Ge = Dt(Ie, "cloneNode")
      , rt = Dt(Ie, "remove")
      , at = Dt(Ie, "nextSibling")
      , Ce = Dt(Ie, "childNodes")
      , We = Dt(Ie, "parentNode");
    if (typeof k == "function") {
        const a = p.createElement("template");
        a.content && a.content.ownerDocument && (p = a.content.ownerDocument)
    }
    let z, G = "";
    const {implementation: U, createNodeIterator: Me, createDocumentFragment: W, getElementsByTagName: Wt} = p
      , {importNode: d} = u;
    let B = Fn();
    i.isSupported = typeof Wn == "function" && typeof We == "function" && U && U.createHTMLDocument !== void 0;
    const {MUSTACHE_EXPR: K, ERB_EXPR: Te, TMPLIT_EXPR: Be, DATA_ATTR: st, ARIA_ATTR: lt, IS_SCRIPT_OR_DATA: Bt, ATTR_WHITESPACE: Ye, CUSTOM_ELEMENT: Yt} = Un;
    let {IS_ALLOWED_URI: ct} = Un
      , C = null;
    const je = _({}, [...xn, ...an, ...sn, ...ln, ...Pn]);
    let x = null;
    const we = _({}, [...vn, ...cn, ...kn, ...Ht]);
    let b = Object.seal(mn(null, {
        tagNameCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        },
        attributeNameCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        },
        allowCustomizedBuiltInElements: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: !1
        }
    }))
      , xe = null
      , ft = null;
    const ye = Object.seal(mn(null, {
        tagCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        },
        attributeCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        }
    }));
    let Nt = !0
      , Xe = !0
      , It = !1
      , Ct = !0
      , Ee = !1
      , Ve = !0
      , se = !1
      , _e = !1
      , ut = !1
      , De = !1
      , Pe = !1
      , ve = !1
      , Mt = !0
      , T = !1;
    const l = "user-content-";
    let E = !0
      , m = !1
      , g = {}
      , O = null;
    const le = _({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
    let qe = null;
    const mt = _({}, ["audio", "video", "img", "source", "image", "track"]);
    let ge = null;
    const wt = _({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"])
      , $e = "http://www.w3.org/1998/Math/MathML"
      , Ke = "http://www.w3.org/2000/svg"
      , Z = "http://www.w3.org/1999/xhtml";
    let ee = Z
      , pt = !1
      , dt = null;
    const jt = _({}, [$e, Ke, Z], on);
    let Ze = _({}, ["mi", "mo", "mn", "ms", "mtext"])
      , he = _({}, ["annotation-xml"]);
    const Y = _({}, ["title", "style", "font", "a", "script"]);
    let ie = null;
    const Tt = ["application/xhtml+xml", "text/html"]
      , Xt = "text/html";
    let M = null
      , be = null;
    const Vt = p.createElement("form")
      , H = function(e) {
        return e instanceof RegExp || e instanceof Function
    }
      , ke = function() {
        let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        if (!(be && be === e)) {
            if ((!e || typeof e != "object") && (e = {}),
            e = pe(e),
            ie = Tt.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? Xt : e.PARSER_MEDIA_TYPE,
            M = ie === "application/xhtml+xml" ? on : zt,
            C = re(e, "ALLOWED_TAGS") ? _({}, e.ALLOWED_TAGS, M) : je,
            x = re(e, "ALLOWED_ATTR") ? _({}, e.ALLOWED_ATTR, M) : we,
            dt = re(e, "ALLOWED_NAMESPACES") ? _({}, e.ALLOWED_NAMESPACES, on) : jt,
            ge = re(e, "ADD_URI_SAFE_ATTR") ? _(pe(wt), e.ADD_URI_SAFE_ATTR, M) : wt,
            qe = re(e, "ADD_DATA_URI_TAGS") ? _(pe(mt), e.ADD_DATA_URI_TAGS, M) : mt,
            O = re(e, "FORBID_CONTENTS") ? _({}, e.FORBID_CONTENTS, M) : le,
            xe = re(e, "FORBID_TAGS") ? _({}, e.FORBID_TAGS, M) : pe({}),
            ft = re(e, "FORBID_ATTR") ? _({}, e.FORBID_ATTR, M) : pe({}),
            g = re(e, "USE_PROFILES") ? e.USE_PROFILES : !1,
            Nt = e.ALLOW_ARIA_ATTR !== !1,
            Xe = e.ALLOW_DATA_ATTR !== !1,
            It = e.ALLOW_UNKNOWN_PROTOCOLS || !1,
            Ct = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1,
            Ee = e.SAFE_FOR_TEMPLATES || !1,
            Ve = e.SAFE_FOR_XML !== !1,
            se = e.WHOLE_DOCUMENT || !1,
            De = e.RETURN_DOM || !1,
            Pe = e.RETURN_DOM_FRAGMENT || !1,
            ve = e.RETURN_TRUSTED_TYPE || !1,
            ut = e.FORCE_BODY || !1,
            Mt = e.SANITIZE_DOM !== !1,
            T = e.SANITIZE_NAMED_PROPS || !1,
            E = e.KEEP_CONTENT !== !1,
            m = e.IN_PLACE || !1,
            ct = e.ALLOWED_URI_REGEXP || Bn,
            ee = e.NAMESPACE || Z,
            Ze = e.MATHML_TEXT_INTEGRATION_POINTS || Ze,
            he = e.HTML_INTEGRATION_POINTS || he,
            b = e.CUSTOM_ELEMENT_HANDLING || {},
            e.CUSTOM_ELEMENT_HANDLING && H(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (b.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck),
            e.CUSTOM_ELEMENT_HANDLING && H(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (b.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),
            e.CUSTOM_ELEMENT_HANDLING && typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (b.allowCustomizedBuiltInElements = e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),
            Ee && (Xe = !1),
            Pe && (De = !0),
            g && (C = _({}, Pn),
            x = [],
            g.html === !0 && (_(C, xn),
            _(x, vn)),
            g.svg === !0 && (_(C, an),
            _(x, cn),
            _(x, Ht)),
            g.svgFilters === !0 && (_(C, sn),
            _(x, cn),
            _(x, Ht)),
            g.mathMl === !0 && (_(C, ln),
            _(x, kn),
            _(x, Ht))),
            e.ADD_TAGS && (typeof e.ADD_TAGS == "function" ? ye.tagCheck = e.ADD_TAGS : (C === je && (C = pe(C)),
            _(C, e.ADD_TAGS, M))),
            e.ADD_ATTR && (typeof e.ADD_ATTR == "function" ? ye.attributeCheck = e.ADD_ATTR : (x === we && (x = pe(x)),
            _(x, e.ADD_ATTR, M))),
            e.ADD_URI_SAFE_ATTR && _(ge, e.ADD_URI_SAFE_ATTR, M),
            e.FORBID_CONTENTS && (O === le && (O = pe(O)),
            _(O, e.FORBID_CONTENTS, M)),
            e.ADD_FORBID_CONTENTS && (O === le && (O = pe(O)),
            _(O, e.ADD_FORBID_CONTENTS, M)),
            E && (C["#text"] = !0),
            se && _(C, ["html", "head", "body"]),
            C.table && (_(C, ["tbody"]),
            delete xe.tbody),
            e.TRUSTED_TYPES_POLICY) {
                if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function")
                    throw yt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function")
                    throw yt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                z = e.TRUSTED_TYPES_POLICY,
                G = z.createHTML("")
            } else
                z === void 0 && (z = Ro(ae, h)),
                z !== null && typeof G == "string" && (G = z.createHTML(""));
            q && q(e),
            be = e
        }
    }
      , Je = _({}, [...an, ...sn, ...fo])
      , Qe = _({}, [...ln, ...uo])
      , qt = function(e) {
        let n = We(e);
        (!n || !n.tagName) && (n = {
            namespaceURI: ee,
            tagName: "template"
        });
        const r = zt(e.tagName)
          , S = zt(n.tagName);
        return dt[e.namespaceURI] ? e.namespaceURI === Ke ? n.namespaceURI === Z ? r === "svg" : n.namespaceURI === $e ? r === "svg" && (S === "annotation-xml" || Ze[S]) : !!Je[r] : e.namespaceURI === $e ? n.namespaceURI === Z ? r === "math" : n.namespaceURI === Ke ? r === "math" && he[S] : !!Qe[r] : e.namespaceURI === Z ? n.namespaceURI === Ke && !he[S] || n.namespaceURI === $e && !Ze[S] ? !1 : !Qe[r] && (Y[r] || !Je[r]) : !!(ie === "application/xhtml+xml" && dt[e.namespaceURI]) : !1
    }
      , te = function(e) {
        Rt(i.removed, {
            element: e
        });
        try {
            We(e).removeChild(e)
        } catch {
            rt(e)
        }
    }
      , Ae = function(e, n) {
        try {
            Rt(i.removed, {
                attribute: n.getAttributeNode(e),
                from: n
            })
        } catch {
            Rt(i.removed, {
                attribute: null,
                from: n
            })
        }
        if (n.removeAttribute(e),
        e === "is")
            if (De || Pe)
                try {
                    te(n)
                } catch {}
            else
                try {
                    n.setAttribute(e, "")
                } catch {}
    }
      , Et = function(e) {
        let n = null
          , r = null;
        if (ut)
            e = "<remove></remove>" + e;
        else {
            const R = rn(e, /^[\r\n\t ]+/);
            r = R && R[0]
        }
        ie === "application/xhtml+xml" && ee === Z && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
        const S = z ? z.createHTML(e) : e;
        if (ee === Z)
            try {
                n = new Lt().parseFromString(S, ie)
            } catch {}
        if (!n || !n.documentElement) {
            n = U.createDocument(ee, "template", null);
            try {
                n.documentElement.innerHTML = pt ? G : S
            } catch {}
        }
        const L = n.body || n.documentElement;
        return e && r && L.insertBefore(p.createTextNode(r), L.childNodes[0] || null),
        ee === Z ? Wt.call(n, se ? "html" : "body")[0] : se ? n.documentElement : L
    }
      , xt = function(e) {
        return Me.call(e.ownerDocument || e, e, de.SHOW_ELEMENT | de.SHOW_COMMENT | de.SHOW_TEXT | de.SHOW_PROCESSING_INSTRUCTION | de.SHOW_CDATA_SECTION, null)
    }
      , et = function(e) {
        return e instanceof Gt && (typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || !(e.attributes instanceof ze) || typeof e.removeAttribute != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function")
    }
      , w = function(e) {
        return typeof Ne == "function" && e instanceof Ne
    };
    function ne(a, e, n) {
        Ft(a, r => {
            r.call(i, e, n, be)
        }
        )
    }
    const P = function(e) {
        let n = null;
        if (ne(B.beforeSanitizeElements, e, null),
        et(e))
            return te(e),
            !0;
        const r = M(e.nodeName);
        if (ne(B.uponSanitizeElement, e, {
            tagName: r,
            allowedTags: C
        }),
        Ve && e.hasChildNodes() && !w(e.firstElementChild) && V(/<[/\w!]/g, e.innerHTML) && V(/<[/\w!]/g, e.textContent) || e.nodeType === bt.progressingInstruction || Ve && e.nodeType === bt.comment && V(/<[/\w]/g, e.data))
            return te(e),
            !0;
        if (!(ye.tagCheck instanceof Function && ye.tagCheck(r)) && (!C[r] || xe[r])) {
            if (!xe[r] && y(r) && (b.tagNameCheck instanceof RegExp && V(b.tagNameCheck, r) || b.tagNameCheck instanceof Function && b.tagNameCheck(r)))
                return !1;
            if (E && !O[r]) {
                const S = We(e) || e.parentNode
                  , L = Ce(e) || e.childNodes;
                if (L && S) {
                    const R = L.length;
                    for (let N = R - 1; N >= 0; --N) {
                        const Q = Ge(L[N], !0);
                        Q.__removalCount = (e.__removalCount || 0) + 1,
                        S.insertBefore(Q, at(e))
                    }
                }
            }
            return te(e),
            !0
        }
        return e instanceof He && !qt(e) || (r === "noscript" || r === "noembed" || r === "noframes") && V(/<\/no(script|embed|frames)/i, e.innerHTML) ? (te(e),
        !0) : (Ee && e.nodeType === bt.text && (n = e.textContent,
        Ft([K, Te, Be], S => {
            n = Ot(n, S, " ")
        }
        ),
        e.textContent !== n && (Rt(i.removed, {
            element: e.cloneNode()
        }),
        e.textContent = n)),
        ne(B.afterSanitizeElements, e, null),
        !1)
    }
      , _t = function(e, n, r) {
        if (Mt && (n === "id" || n === "name") && (r in p || r in Vt))
            return !1;
        if (!(Xe && !ft[n] && V(st, n))) {
            if (!(Nt && V(lt, n))) {
                if (!(ye.attributeCheck instanceof Function && ye.attributeCheck(n, e))) {
                    if (!x[n] || ft[n]) {
                        if (!(y(e) && (b.tagNameCheck instanceof RegExp && V(b.tagNameCheck, e) || b.tagNameCheck instanceof Function && b.tagNameCheck(e)) && (b.attributeNameCheck instanceof RegExp && V(b.attributeNameCheck, n) || b.attributeNameCheck instanceof Function && b.attributeNameCheck(n, e)) || n === "is" && b.allowCustomizedBuiltInElements && (b.tagNameCheck instanceof RegExp && V(b.tagNameCheck, r) || b.tagNameCheck instanceof Function && b.tagNameCheck(r))))
                            return !1
                    } else if (!ge[n]) {
                        if (!V(ct, Ot(r, Ye, ""))) {
                            if (!((n === "src" || n === "xlink:href" || n === "href") && e !== "script" && ao(r, "data:") === 0 && qe[e])) {
                                if (!(It && !V(Bt, Ot(r, Ye, "")))) {
                                    if (r)
                                        return !1
                                }
                            }
                        }
                    }
                }
            }
        }
        return !0
    }
      , y = function(e) {
        return e !== "annotation-xml" && rn(e, Yt)
    }
      , Le = function(e) {
        ne(B.beforeSanitizeAttributes, e, null);
        const {attributes: n} = e;
        if (!n || et(e))
            return;
        const r = {
            attrName: "",
            attrValue: "",
            keepAttr: !0,
            allowedAttributes: x,
            forceKeepAttr: void 0
        };
        let S = n.length;
        for (; S--; ) {
            const L = n[S]
              , {name: R, namespaceURI: N, value: Q} = L
              , ce = M(R)
              , fe = Q;
            let I = R === "value" ? fe : so(fe);
            if (r.attrName = ce,
            r.attrValue = I,
            r.keepAttr = !0,
            r.forceKeepAttr = void 0,
            ne(B.uponSanitizeAttribute, e, r),
            I = r.attrValue,
            T && (ce === "id" || ce === "name") && (Ae(R, e),
            I = l + I),
            Ve && V(/((--!?|])>)|<\/(style|title|textarea)/i, I)) {
                Ae(R, e);
                continue
            }
            if (ce === "attributename" && rn(I, "href")) {
                Ae(R, e);
                continue
            }
            if (r.forceKeepAttr)
                continue;
            if (!r.keepAttr) {
                Ae(R, e);
                continue
            }
            if (!Ct && V(/\/>/i, I)) {
                Ae(R, e);
                continue
            }
            Ee && Ft([K, Te, Be], ht => {
                I = Ot(I, ht, " ")
            }
            );
            const Ue = M(e.nodeName);
            if (!_t(Ue, ce, I)) {
                Ae(R, e);
                continue
            }
            if (z && typeof ae == "object" && typeof ae.getAttributeType == "function" && !N)
                switch (ae.getAttributeType(Ue, ce)) {
                case "TrustedHTML":
                    {
                        I = z.createHTML(I);
                        break
                    }
                case "TrustedScriptURL":
                    {
                        I = z.createScriptURL(I);
                        break
                    }
                }
            if (I !== fe)
                try {
                    N ? e.setAttributeNS(N, R, I) : e.setAttribute(R, I),
                    et(e) ? te(e) : wn(i.removed)
                } catch {
                    Ae(R, e)
                }
        }
        ne(B.afterSanitizeAttributes, e, null)
    }
      , gt = function a(e) {
        let n = null;
        const r = xt(e);
        for (ne(B.beforeSanitizeShadowDOM, e, null); n = r.nextNode(); )
            ne(B.uponSanitizeShadowNode, n, null),
            P(n),
            Le(n),
            n.content instanceof A && a(n.content);
        ne(B.afterSanitizeShadowDOM, e, null)
    };
    return i.sanitize = function(a) {
        let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
          , n = null
          , r = null
          , S = null
          , L = null;
        if (pt = !a,
        pt && (a = "<!-->"),
        typeof a != "string" && !w(a))
            if (typeof a.toString == "function") {
                if (a = a.toString(),
                typeof a != "string")
                    throw yt("dirty is not a string, aborting")
            } else
                throw yt("toString is not a function");
        if (!i.isSupported)
            return a;
        if (_e || ke(e),
        i.removed = [],
        typeof a == "string" && (m = !1),
        m) {
            if (a.nodeName) {
                const Q = M(a.nodeName);
                if (!C[Q] || xe[Q])
                    throw yt("root node is forbidden and cannot be sanitized in-place")
            }
        } else if (a instanceof Ne)
            n = Et("<!---->"),
            r = n.ownerDocument.importNode(a, !0),
            r.nodeType === bt.element && r.nodeName === "BODY" || r.nodeName === "HTML" ? n = r : n.appendChild(r);
        else {
            if (!De && !Ee && !se && a.indexOf("<") === -1)
                return z && ve ? z.createHTML(a) : a;
            if (n = Et(a),
            !n)
                return De ? null : ve ? G : ""
        }
        n && ut && te(n.firstChild);
        const R = xt(m ? a : n);
        for (; S = R.nextNode(); )
            P(S),
            Le(S),
            S.content instanceof A && gt(S.content);
        if (m)
            return a;
        if (De) {
            if (Pe)
                for (L = W.call(n.ownerDocument); n.firstChild; )
                    L.appendChild(n.firstChild);
            else
                L = n;
            return (x.shadowroot || x.shadowrootmode) && (L = d.call(u, L, !0)),
            L
        }
        let N = se ? n.outerHTML : n.innerHTML;
        return se && C["!doctype"] && n.ownerDocument && n.ownerDocument.doctype && n.ownerDocument.doctype.name && V(Yn, n.ownerDocument.doctype.name) && (N = "<!DOCTYPE " + n.ownerDocument.doctype.name + `>
` + N),
        Ee && Ft([K, Te, Be], Q => {
            N = Ot(N, Q, " ")
        }
        ),
        z && ve ? z.createHTML(N) : N
    }
    ,
    i.setConfig = function() {
        let a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        ke(a),
        _e = !0
    }
    ,
    i.clearConfig = function() {
        be = null,
        _e = !1
    }
    ,
    i.isValidAttribute = function(a, e, n) {
        be || ke({});
        const r = M(a)
          , S = M(e);
        return _t(r, S, n)
    }
    ,
    i.addHook = function(a, e) {
        typeof e == "function" && Rt(B[a], e)
    }
    ,
    i.removeHook = function(a, e) {
        if (e !== void 0) {
            const n = io(B[a], e);
            return n === -1 ? void 0 : ro(B[a], n, 1)[0]
        }
        return wn(B[a])
    }
    ,
    i.removeHooks = function(a) {
        B[a] = []
    }
    ,
    i.removeAllHooks = function() {
        B = Fn()
    }
    ,
    i
}
var bo = jn();
/*! @license DOMPurify 3.3.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.3.1/LICENSE */
var fn, Hn;
function zn() {
    if (Hn)
        return fn;
    Hn = 1;
    const {entries: f, setPrototypeOf: i, isFrozen: p, getPrototypeOf: u, getOwnPropertyDescriptor: h} = Object;
    let {freeze: A, seal: k, create: Ne} = Object
      , {apply: He, construct: de} = typeof Reflect < "u" && Reflect;
    A || (A = function(l) {
        return l
    }
    ),
    k || (k = function(l) {
        return l
    }
    ),
    He || (He = function(l, E) {
        for (var m = arguments.length, g = new Array(m > 2 ? m - 2 : 0), O = 2; O < m; O++)
            g[O - 2] = arguments[O];
        return l.apply(E, g)
    }
    ),
    de || (de = function(l) {
        for (var E = arguments.length, m = new Array(E > 1 ? E - 1 : 0), g = 1; g < E; g++)
            m[g - 1] = arguments[g];
        return new l(...m)
    }
    );
    const ze = W(Array.prototype.forEach)
      , Gt = W(Array.prototype.lastIndexOf)
      , Lt = W(Array.prototype.pop)
      , ae = W(Array.prototype.push)
      , Ie = W(Array.prototype.splice)
      , Ge = W(String.prototype.toLowerCase)
      , rt = W(String.prototype.toString)
      , at = W(String.prototype.match)
      , Ce = W(String.prototype.replace)
      , We = W(String.prototype.indexOf)
      , z = W(String.prototype.trim)
      , G = W(Object.prototype.hasOwnProperty)
      , U = W(RegExp.prototype.test)
      , Me = Wt(TypeError);
    function W(T) {
        return function(l) {
            l instanceof RegExp && (l.lastIndex = 0);
            for (var E = arguments.length, m = new Array(E > 1 ? E - 1 : 0), g = 1; g < E; g++)
                m[g - 1] = arguments[g];
            return He(T, l, m)
        }
    }
    function Wt(T) {
        return function() {
            for (var l = arguments.length, E = new Array(l), m = 0; m < l; m++)
                E[m] = arguments[m];
            return de(T, E)
        }
    }
    function d(T, l) {
        let E = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ge;
        i && i(T, null);
        let m = l.length;
        for (; m--; ) {
            let g = l[m];
            if (typeof g == "string") {
                const O = E(g);
                O !== g && (p(l) || (l[m] = O),
                g = O)
            }
            T[g] = !0
        }
        return T
    }
    function B(T) {
        for (let l = 0; l < T.length; l++)
            G(T, l) || (T[l] = null);
        return T
    }
    function K(T) {
        const l = Ne(null);
        for (const [E,m] of f(T))
            G(T, E) && (Array.isArray(m) ? l[E] = B(m) : m && typeof m == "object" && m.constructor === Object ? l[E] = K(m) : l[E] = m);
        return l
    }
    function Te(T, l) {
        for (; T !== null; ) {
            const m = h(T, l);
            if (m) {
                if (m.get)
                    return W(m.get);
                if (typeof m.value == "function")
                    return W(m.value)
            }
            T = u(T)
        }
        function E() {
            return null
        }
        return E
    }
    const Be = A(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"])
      , st = A(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "enterkeyhint", "exportparts", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "inputmode", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "part", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"])
      , lt = A(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"])
      , Bt = A(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"])
      , Ye = A(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"])
      , Yt = A(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"])
      , ct = A(["#text"])
      , C = A(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"])
      , je = A(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"])
      , x = A(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"])
      , we = A(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"])
      , b = k(/\{\{[\w\W]*|[\w\W]*\}\}/gm)
      , xe = k(/<%[\w\W]*|[\w\W]*%>/gm)
      , ft = k(/\$\{[\w\W]*/gm)
      , ye = k(/^data-[\-\w.\u00B7-\uFFFF]+$/)
      , Nt = k(/^aria-[\-\w]+$/)
      , Xe = k(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i)
      , It = k(/^(?:\w+script|data):/i)
      , Ct = k(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g)
      , Ee = k(/^html$/i)
      , Ve = k(/^[a-z][.\w]*(-[.\w]+)+$/i);
    var se = Object.freeze({
        __proto__: null,
        ARIA_ATTR: Nt,
        ATTR_WHITESPACE: Ct,
        CUSTOM_ELEMENT: Ve,
        DATA_ATTR: ye,
        DOCTYPE_NAME: Ee,
        ERB_EXPR: xe,
        IS_ALLOWED_URI: Xe,
        IS_SCRIPT_OR_DATA: It,
        MUSTACHE_EXPR: b,
        TMPLIT_EXPR: ft
    });
    const _e = {
        element: 1,
        text: 3,
        progressingInstruction: 7,
        comment: 8,
        document: 9
    }
      , ut = function() {
        return typeof window > "u" ? null : window
    }
      , De = function(l, E) {
        if (typeof l != "object" || typeof l.createPolicy != "function")
            return null;
        let m = null;
        const g = "data-tt-policy-suffix";
        E && E.hasAttribute(g) && (m = E.getAttribute(g));
        const O = "dompurify" + (m ? "#" + m : "");
        try {
            return l.createPolicy(O, {
                createHTML(le) {
                    return le
                },
                createScriptURL(le) {
                    return le
                }
            })
        } catch {
            return null
        }
    }
      , Pe = function() {
        return {
            afterSanitizeAttributes: [],
            afterSanitizeElements: [],
            afterSanitizeShadowDOM: [],
            beforeSanitizeAttributes: [],
            beforeSanitizeElements: [],
            beforeSanitizeShadowDOM: [],
            uponSanitizeAttribute: [],
            uponSanitizeElement: [],
            uponSanitizeShadowNode: []
        }
    };
    function ve() {
        let T = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ut();
        const l = c => ve(c);
        if (l.version = "3.3.1",
        l.removed = [],
        !T || !T.document || T.document.nodeType !== _e.document || !T.Element)
            return l.isSupported = !1,
            l;
        let {document: E} = T;
        const m = E
          , g = m.currentScript
          , {DocumentFragment: O, HTMLTemplateElement: le, Node: qe, Element: mt, NodeFilter: ge, NamedNodeMap: wt=T.NamedNodeMap || T.MozNamedAttrMap, HTMLFormElement: $e, DOMParser: Ke, trustedTypes: Z} = T
          , ee = mt.prototype
          , pt = Te(ee, "cloneNode")
          , dt = Te(ee, "remove")
          , jt = Te(ee, "nextSibling")
          , Ze = Te(ee, "childNodes")
          , he = Te(ee, "parentNode");
        if (typeof le == "function") {
            const c = E.createElement("template");
            c.content && c.content.ownerDocument && (E = c.content.ownerDocument)
        }
        let Y, ie = "";
        const {implementation: Tt, createNodeIterator: Xt, createDocumentFragment: M, getElementsByTagName: be} = E
          , {importNode: Vt} = m;
        let H = Pe();
        l.isSupported = typeof f == "function" && typeof he == "function" && Tt && Tt.createHTMLDocument !== void 0;
        const {MUSTACHE_EXPR: ke, ERB_EXPR: Je, TMPLIT_EXPR: Qe, DATA_ATTR: qt, ARIA_ATTR: te, IS_SCRIPT_OR_DATA: Ae, ATTR_WHITESPACE: Et, CUSTOM_ELEMENT: xt} = se;
        let {IS_ALLOWED_URI: et} = se
          , w = null;
        const ne = d({}, [...Be, ...st, ...lt, ...Ye, ...ct]);
        let P = null;
        const _t = d({}, [...C, ...je, ...x, ...we]);
        let y = Object.seal(Ne(null, {
            tagNameCheck: {
                writable: !0,
                configurable: !1,
                enumerable: !0,
                value: null
            },
            attributeNameCheck: {
                writable: !0,
                configurable: !1,
                enumerable: !0,
                value: null
            },
            allowCustomizedBuiltInElements: {
                writable: !0,
                configurable: !1,
                enumerable: !0,
                value: !1
            }
        }))
          , Le = null
          , gt = null;
        const a = Object.seal(Ne(null, {
            tagCheck: {
                writable: !0,
                configurable: !1,
                enumerable: !0,
                value: null
            },
            attributeCheck: {
                writable: !0,
                configurable: !1,
                enumerable: !0,
                value: null
            }
        }));
        let e = !0
          , n = !0
          , r = !1
          , S = !0
          , L = !1
          , R = !0
          , N = !1
          , Q = !1
          , ce = !1
          , fe = !1
          , I = !1
          , Ue = !1
          , ht = !0
          , Tn = !1;
        const Xn = "user-content-";
        let $t = !0
          , At = !1
          , tt = {}
          , ue = null;
        const Kt = d({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
        let En = null;
        const _n = d({}, ["audio", "video", "img", "source", "image", "track"]);
        let Zt = null;
        const gn = d({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"])
          , Pt = "http://www.w3.org/1998/Math/MathML"
          , vt = "http://www.w3.org/2000/svg"
          , Se = "http://www.w3.org/1999/xhtml";
        let nt = Se
          , Jt = !1
          , Qt = null;
        const Vn = d({}, [Pt, vt, Se], rt);
        let kt = d({}, ["mi", "mo", "mn", "ms", "mtext"])
          , Ut = d({}, ["annotation-xml"]);
        const qn = d({}, ["title", "style", "font", "a", "script"]);
        let St = null;
        const $n = ["application/xhtml+xml", "text/html"]
          , Kn = "text/html";
        let F = null
          , ot = null;
        const Zn = E.createElement("form")
          , hn = function(t) {
            return t instanceof RegExp || t instanceof Function
        }
          , en = function() {
            let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
            if (!(ot && ot === t)) {
                if ((!t || typeof t != "object") && (t = {}),
                t = K(t),
                St = $n.indexOf(t.PARSER_MEDIA_TYPE) === -1 ? Kn : t.PARSER_MEDIA_TYPE,
                F = St === "application/xhtml+xml" ? rt : Ge,
                w = G(t, "ALLOWED_TAGS") ? d({}, t.ALLOWED_TAGS, F) : ne,
                P = G(t, "ALLOWED_ATTR") ? d({}, t.ALLOWED_ATTR, F) : _t,
                Qt = G(t, "ALLOWED_NAMESPACES") ? d({}, t.ALLOWED_NAMESPACES, rt) : Vn,
                Zt = G(t, "ADD_URI_SAFE_ATTR") ? d(K(gn), t.ADD_URI_SAFE_ATTR, F) : gn,
                En = G(t, "ADD_DATA_URI_TAGS") ? d(K(_n), t.ADD_DATA_URI_TAGS, F) : _n,
                ue = G(t, "FORBID_CONTENTS") ? d({}, t.FORBID_CONTENTS, F) : Kt,
                Le = G(t, "FORBID_TAGS") ? d({}, t.FORBID_TAGS, F) : K({}),
                gt = G(t, "FORBID_ATTR") ? d({}, t.FORBID_ATTR, F) : K({}),
                tt = G(t, "USE_PROFILES") ? t.USE_PROFILES : !1,
                e = t.ALLOW_ARIA_ATTR !== !1,
                n = t.ALLOW_DATA_ATTR !== !1,
                r = t.ALLOW_UNKNOWN_PROTOCOLS || !1,
                S = t.ALLOW_SELF_CLOSE_IN_ATTR !== !1,
                L = t.SAFE_FOR_TEMPLATES || !1,
                R = t.SAFE_FOR_XML !== !1,
                N = t.WHOLE_DOCUMENT || !1,
                fe = t.RETURN_DOM || !1,
                I = t.RETURN_DOM_FRAGMENT || !1,
                Ue = t.RETURN_TRUSTED_TYPE || !1,
                ce = t.FORCE_BODY || !1,
                ht = t.SANITIZE_DOM !== !1,
                Tn = t.SANITIZE_NAMED_PROPS || !1,
                $t = t.KEEP_CONTENT !== !1,
                At = t.IN_PLACE || !1,
                et = t.ALLOWED_URI_REGEXP || Xe,
                nt = t.NAMESPACE || Se,
                kt = t.MATHML_TEXT_INTEGRATION_POINTS || kt,
                Ut = t.HTML_INTEGRATION_POINTS || Ut,
                y = t.CUSTOM_ELEMENT_HANDLING || {},
                t.CUSTOM_ELEMENT_HANDLING && hn(t.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (y.tagNameCheck = t.CUSTOM_ELEMENT_HANDLING.tagNameCheck),
                t.CUSTOM_ELEMENT_HANDLING && hn(t.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (y.attributeNameCheck = t.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),
                t.CUSTOM_ELEMENT_HANDLING && typeof t.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (y.allowCustomizedBuiltInElements = t.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),
                L && (n = !1),
                I && (fe = !0),
                tt && (w = d({}, ct),
                P = [],
                tt.html === !0 && (d(w, Be),
                d(P, C)),
                tt.svg === !0 && (d(w, st),
                d(P, je),
                d(P, we)),
                tt.svgFilters === !0 && (d(w, lt),
                d(P, je),
                d(P, we)),
                tt.mathMl === !0 && (d(w, Ye),
                d(P, x),
                d(P, we))),
                t.ADD_TAGS && (typeof t.ADD_TAGS == "function" ? a.tagCheck = t.ADD_TAGS : (w === ne && (w = K(w)),
                d(w, t.ADD_TAGS, F))),
                t.ADD_ATTR && (typeof t.ADD_ATTR == "function" ? a.attributeCheck = t.ADD_ATTR : (P === _t && (P = K(P)),
                d(P, t.ADD_ATTR, F))),
                t.ADD_URI_SAFE_ATTR && d(Zt, t.ADD_URI_SAFE_ATTR, F),
                t.FORBID_CONTENTS && (ue === Kt && (ue = K(ue)),
                d(ue, t.FORBID_CONTENTS, F)),
                t.ADD_FORBID_CONTENTS && (ue === Kt && (ue = K(ue)),
                d(ue, t.ADD_FORBID_CONTENTS, F)),
                $t && (w["#text"] = !0),
                N && d(w, ["html", "head", "body"]),
                w.table && (d(w, ["tbody"]),
                delete Le.tbody),
                t.TRUSTED_TYPES_POLICY) {
                    if (typeof t.TRUSTED_TYPES_POLICY.createHTML != "function")
                        throw Me('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                    if (typeof t.TRUSTED_TYPES_POLICY.createScriptURL != "function")
                        throw Me('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                    Y = t.TRUSTED_TYPES_POLICY,
                    ie = Y.createHTML("")
                } else
                    Y === void 0 && (Y = De(Z, g)),
                    Y !== null && typeof ie == "string" && (ie = Y.createHTML(""));
                A && A(t),
                ot = t
            }
        }
          , An = d({}, [...st, ...lt, ...Bt])
          , Sn = d({}, [...Ye, ...Yt])
          , Jn = function(t) {
            let o = he(t);
            (!o || !o.tagName) && (o = {
                namespaceURI: nt,
                tagName: "template"
            });
            const s = Ge(t.tagName)
              , D = Ge(o.tagName);
            return Qt[t.namespaceURI] ? t.namespaceURI === vt ? o.namespaceURI === Se ? s === "svg" : o.namespaceURI === Pt ? s === "svg" && (D === "annotation-xml" || kt[D]) : !!An[s] : t.namespaceURI === Pt ? o.namespaceURI === Se ? s === "math" : o.namespaceURI === vt ? s === "math" && Ut[D] : !!Sn[s] : t.namespaceURI === Se ? o.namespaceURI === vt && !Ut[D] || o.namespaceURI === Pt && !kt[D] ? !1 : !Sn[s] && (qn[s] || !An[s]) : !!(St === "application/xhtml+xml" && Qt[t.namespaceURI]) : !1
        }
          , me = function(t) {
            ae(l.removed, {
                element: t
            });
            try {
                he(t).removeChild(t)
            } catch {
                dt(t)
            }
        }
          , Fe = function(t, o) {
            try {
                ae(l.removed, {
                    attribute: o.getAttributeNode(t),
                    from: o
                })
            } catch {
                ae(l.removed, {
                    attribute: null,
                    from: o
                })
            }
            if (o.removeAttribute(t),
            t === "is")
                if (fe || I)
                    try {
                        me(o)
                    } catch {}
                else
                    try {
                        o.setAttribute(t, "")
                    } catch {}
        }
          , Rn = function(t) {
            let o = null
              , s = null;
            if (ce)
                t = "<remove></remove>" + t;
            else {
                const v = at(t, /^[\r\n\t ]+/);
                s = v && v[0]
            }
            St === "application/xhtml+xml" && nt === Se && (t = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + t + "</body></html>");
            const D = Y ? Y.createHTML(t) : t;
            if (nt === Se)
                try {
                    o = new Ke().parseFromString(D, St)
                } catch {}
            if (!o || !o.documentElement) {
                o = Tt.createDocument(nt, "template", null);
                try {
                    o.documentElement.innerHTML = Jt ? ie : D
                } catch {}
            }
            const X = o.body || o.documentElement;
            return t && s && X.insertBefore(E.createTextNode(s), X.childNodes[0] || null),
            nt === Se ? be.call(o, N ? "html" : "body")[0] : N ? o.documentElement : X
        }
          , On = function(t) {
            return Xt.call(t.ownerDocument || t, t, ge.SHOW_ELEMENT | ge.SHOW_COMMENT | ge.SHOW_TEXT | ge.SHOW_PROCESSING_INSTRUCTION | ge.SHOW_CDATA_SECTION, null)
        }
          , tn = function(t) {
            return t instanceof $e && (typeof t.nodeName != "string" || typeof t.textContent != "string" || typeof t.removeChild != "function" || !(t.attributes instanceof wt) || typeof t.removeAttribute != "function" || typeof t.setAttribute != "function" || typeof t.namespaceURI != "string" || typeof t.insertBefore != "function" || typeof t.hasChildNodes != "function")
        }
          , yn = function(t) {
            return typeof qe == "function" && t instanceof qe
        };
        function Re(c, t, o) {
            ze(c, s => {
                s.call(l, t, o, ot)
            }
            )
        }
        const Dn = function(t) {
            let o = null;
            if (Re(H.beforeSanitizeElements, t, null),
            tn(t))
                return me(t),
                !0;
            const s = F(t.nodeName);
            if (Re(H.uponSanitizeElement, t, {
                tagName: s,
                allowedTags: w
            }),
            R && t.hasChildNodes() && !yn(t.firstElementChild) && U(/<[/\w!]/g, t.innerHTML) && U(/<[/\w!]/g, t.textContent) || t.nodeType === _e.progressingInstruction || R && t.nodeType === _e.comment && U(/<[/\w]/g, t.data))
                return me(t),
                !0;
            if (!(a.tagCheck instanceof Function && a.tagCheck(s)) && (!w[s] || Le[s])) {
                if (!Le[s] && Ln(s) && (y.tagNameCheck instanceof RegExp && U(y.tagNameCheck, s) || y.tagNameCheck instanceof Function && y.tagNameCheck(s)))
                    return !1;
                if ($t && !ue[s]) {
                    const D = he(t) || t.parentNode
                      , X = Ze(t) || t.childNodes;
                    if (X && D) {
                        const v = X.length;
                        for (let J = v - 1; J >= 0; --J) {
                            const Oe = pt(X[J], !0);
                            Oe.__removalCount = (t.__removalCount || 0) + 1,
                            D.insertBefore(Oe, jt(t))
                        }
                    }
                }
                return me(t),
                !0
            }
            return t instanceof mt && !Jn(t) || (s === "noscript" || s === "noembed" || s === "noframes") && U(/<\/no(script|embed|frames)/i, t.innerHTML) ? (me(t),
            !0) : (L && t.nodeType === _e.text && (o = t.textContent,
            ze([ke, Je, Qe], D => {
                o = Ce(o, D, " ")
            }
            ),
            t.textContent !== o && (ae(l.removed, {
                element: t.cloneNode()
            }),
            t.textContent = o)),
            Re(H.afterSanitizeElements, t, null),
            !1)
        }
          , bn = function(t, o, s) {
            if (ht && (o === "id" || o === "name") && (s in E || s in Zn))
                return !1;
            if (!(n && !gt[o] && U(qt, o))) {
                if (!(e && U(te, o))) {
                    if (!(a.attributeCheck instanceof Function && a.attributeCheck(o, t))) {
                        if (!P[o] || gt[o]) {
                            if (!(Ln(t) && (y.tagNameCheck instanceof RegExp && U(y.tagNameCheck, t) || y.tagNameCheck instanceof Function && y.tagNameCheck(t)) && (y.attributeNameCheck instanceof RegExp && U(y.attributeNameCheck, o) || y.attributeNameCheck instanceof Function && y.attributeNameCheck(o, t)) || o === "is" && y.allowCustomizedBuiltInElements && (y.tagNameCheck instanceof RegExp && U(y.tagNameCheck, s) || y.tagNameCheck instanceof Function && y.tagNameCheck(s))))
                                return !1
                        } else if (!Zt[o]) {
                            if (!U(et, Ce(s, Et, ""))) {
                                if (!((o === "src" || o === "xlink:href" || o === "href") && t !== "script" && We(s, "data:") === 0 && En[t])) {
                                    if (!(r && !U(Ae, Ce(s, Et, "")))) {
                                        if (s)
                                            return !1
                                    }
                                }
                            }
                        }
                    }
                }
            }
            return !0
        }
          , Ln = function(t) {
            return t !== "annotation-xml" && at(t, xt)
        }
          , Nn = function(t) {
            Re(H.beforeSanitizeAttributes, t, null);
            const {attributes: o} = t;
            if (!o || tn(t))
                return;
            const s = {
                attrName: "",
                attrValue: "",
                keepAttr: !0,
                allowedAttributes: P,
                forceKeepAttr: void 0
            };
            let D = o.length;
            for (; D--; ) {
                const X = o[D]
                  , {name: v, namespaceURI: J, value: Oe} = X
                  , it = F(v)
                  , nn = Oe;
                let j = v === "value" ? nn : z(nn);
                if (s.attrName = it,
                s.attrValue = j,
                s.keepAttr = !0,
                s.forceKeepAttr = void 0,
                Re(H.uponSanitizeAttribute, t, s),
                j = s.attrValue,
                Tn && (it === "id" || it === "name") && (Fe(v, t),
                j = Xn + j),
                R && U(/((--!?|])>)|<\/(style|title|textarea)/i, j)) {
                    Fe(v, t);
                    continue
                }
                if (it === "attributename" && at(j, "href")) {
                    Fe(v, t);
                    continue
                }
                if (s.forceKeepAttr)
                    continue;
                if (!s.keepAttr) {
                    Fe(v, t);
                    continue
                }
                if (!S && U(/\/>/i, j)) {
                    Fe(v, t);
                    continue
                }
                L && ze([ke, Je, Qe], Cn => {
                    j = Ce(j, Cn, " ")
                }
                );
                const In = F(t.nodeName);
                if (!bn(In, it, j)) {
                    Fe(v, t);
                    continue
                }
                if (Y && typeof Z == "object" && typeof Z.getAttributeType == "function" && !J)
                    switch (Z.getAttributeType(In, it)) {
                    case "TrustedHTML":
                        {
                            j = Y.createHTML(j);
                            break
                        }
                    case "TrustedScriptURL":
                        {
                            j = Y.createScriptURL(j);
                            break
                        }
                    }
                if (j !== nn)
                    try {
                        J ? t.setAttributeNS(J, v, j) : t.setAttribute(v, j),
                        tn(t) ? me(t) : Lt(l.removed)
                    } catch {
                        Fe(v, t)
                    }
            }
            Re(H.afterSanitizeAttributes, t, null)
        }
          , Qn = function c(t) {
            let o = null;
            const s = On(t);
            for (Re(H.beforeSanitizeShadowDOM, t, null); o = s.nextNode(); )
                Re(H.uponSanitizeShadowNode, o, null),
                Dn(o),
                Nn(o),
                o.content instanceof O && c(o.content);
            Re(H.afterSanitizeShadowDOM, t, null)
        };
        return l.sanitize = function(c) {
            let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
              , o = null
              , s = null
              , D = null
              , X = null;
            if (Jt = !c,
            Jt && (c = "<!-->"),
            typeof c != "string" && !yn(c))
                if (typeof c.toString == "function") {
                    if (c = c.toString(),
                    typeof c != "string")
                        throw Me("dirty is not a string, aborting")
                } else
                    throw Me("toString is not a function");
            if (!l.isSupported)
                return c;
            if (Q || en(t),
            l.removed = [],
            typeof c == "string" && (At = !1),
            At) {
                if (c.nodeName) {
                    const Oe = F(c.nodeName);
                    if (!w[Oe] || Le[Oe])
                        throw Me("root node is forbidden and cannot be sanitized in-place")
                }
            } else if (c instanceof qe)
                o = Rn("<!---->"),
                s = o.ownerDocument.importNode(c, !0),
                s.nodeType === _e.element && s.nodeName === "BODY" || s.nodeName === "HTML" ? o = s : o.appendChild(s);
            else {
                if (!fe && !L && !N && c.indexOf("<") === -1)
                    return Y && Ue ? Y.createHTML(c) : c;
                if (o = Rn(c),
                !o)
                    return fe ? null : Ue ? ie : ""
            }
            o && ce && me(o.firstChild);
            const v = On(At ? c : o);
            for (; D = v.nextNode(); )
                Dn(D),
                Nn(D),
                D.content instanceof O && Qn(D.content);
            if (At)
                return c;
            if (fe) {
                if (I)
                    for (X = M.call(o.ownerDocument); o.firstChild; )
                        X.appendChild(o.firstChild);
                else
                    X = o;
                return (P.shadowroot || P.shadowrootmode) && (X = Vt.call(m, X, !0)),
                X
            }
            let J = N ? o.outerHTML : o.innerHTML;
            return N && w["!doctype"] && o.ownerDocument && o.ownerDocument.doctype && o.ownerDocument.doctype.name && U(Ee, o.ownerDocument.doctype.name) && (J = "<!DOCTYPE " + o.ownerDocument.doctype.name + `>
` + J),
            L && ze([ke, Je, Qe], Oe => {
                J = Ce(J, Oe, " ")
            }
            ),
            Y && Ue ? Y.createHTML(J) : J
        }
        ,
        l.setConfig = function() {
            let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
            en(c),
            Q = !0
        }
        ,
        l.clearConfig = function() {
            ot = null,
            Q = !1
        }
        ,
        l.isValidAttribute = function(c, t, o) {
            ot || en({});
            const s = F(c)
              , D = F(t);
            return bn(s, D, o)
        }
        ,
        l.addHook = function(c, t) {
            typeof t == "function" && ae(H[c], t)
        }
        ,
        l.removeHook = function(c, t) {
            if (t !== void 0) {
                const o = Gt(H[c], t);
                return o === -1 ? void 0 : Ie(H[c], o, 1)[0]
            }
            return Lt(H[c])
        }
        ,
        l.removeHooks = function(c) {
            H[c] = []
        }
        ,
        l.removeAllHooks = function() {
            H = Pe()
        }
        ,
        l
    }
    var Mt = ve();
    return fn = Mt,
    fn
}
var un, Gn;
function Oo() {
    return Gn || (Gn = 1,
    un = window.DOMPurify || (window.DOMPurify = zn().default || zn())),
    un
}
var yo = Oo();
const Lo = eo(yo);
export {Lo as D, Do as a, eo as g, bo as p};
