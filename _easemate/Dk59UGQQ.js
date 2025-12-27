var Lp = Object.defineProperty;
var Al = e => {
    throw TypeError(e)
}
;
var Ap = (e, t, n) => t in e ? Lp(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: n
}) : e[t] = n;
var yn = (e, t, n) => Ap(e, typeof t != "symbol" ? t + "" : t, n)
  , Rp = (e, t, n) => t.has(e) || Al("Cannot " + n);
var Wr = (e, t, n) => (Rp(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , Rl = (e, t, n) => t.has(e) ? Al("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
import {p as Op} from "./0wx0dg6T.js";
/**
* @vue/shared v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
function Pa(e) {
    const t = Object.create(null);
    for (const n of e.split(","))
        t[n] = 1;
    return n => n in t
}
const pe = {}
  , ur = []
  , Rt = () => {}
  , Cp = () => !1
  , To = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97)
  , Ia = e => e.startsWith("onUpdate:")
  , He = Object.assign
  , ka = (e, t) => {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
  , Pp = Object.prototype.hasOwnProperty
  , ye = (e, t) => Pp.call(e, t)
  , ee = Array.isArray
  , fr = e => Nr(e) === "[object Map]"
  , Wu = e => Nr(e) === "[object Set]"
  , Ol = e => Nr(e) === "[object Date]"
  , Ip = e => Nr(e) === "[object RegExp]"
  , oe = e => typeof e == "function"
  , Ae = e => typeof e == "string"
  , Ct = e => typeof e == "symbol"
  , Te = e => e !== null && typeof e == "object"
  , Bu = e => (Te(e) || oe(e)) && oe(e.then) && oe(e.catch)
  , Yu = Object.prototype.toString
  , Nr = e => Yu.call(e)
  , kp = e => Nr(e).slice(8, -1)
  , Ku = e => Nr(e) === "[object Object]"
  , Na = e => Ae(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e
  , dr = Pa(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted")
  , Cs = e => {
    const t = Object.create(null);
    return n => t[n] || (t[n] = e(n))
}
  , Np = /-(\w)/g
  , gt = Cs(e => e.replace(Np, (t, n) => n ? n.toUpperCase() : ""))
  , Dp = /\B([A-Z])/g
  , mn = Cs(e => e.replace(Dp, "-$1").toLowerCase())
  , Ps = Cs(e => e.charAt(0).toUpperCase() + e.slice(1))
  , ti = Cs(e => e ? `on${Ps(e)}` : "")
  , at = (e, t) => !Object.is(e, t)
  , hr = (e, ...t) => {
    for (let n = 0; n < e.length; n++)
        e[n](...t)
}
  , ki = (e, t, n, r=!1) => {
    Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !1,
        writable: r,
        value: n
    })
}
  , Ni = e => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t
}
  , Xu = e => {
    const t = Ae(e) ? Number(e) : NaN;
    return isNaN(t) ? e : t
}
;
let Cl;
const Is = () => Cl || (Cl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : {});
function ks(e) {
    if (ee(e)) {
        const t = {};
        for (let n = 0; n < e.length; n++) {
            const r = e[n]
              , o = Ae(r) ? Fp(r) : ks(r);
            if (o)
                for (const s in o)
                    t[s] = o[s]
        }
        return t
    } else if (Ae(e) || Te(e))
        return e
}
const xp = /;(?![^(]*\))/g
  , jp = /:([^]+)/
  , Mp = /\/\*[^]*?\*\//g;
function Fp(e) {
    const t = {};
    return e.replace(Mp, "").split(xp).forEach(n => {
        if (n) {
            const r = n.split(jp);
            r.length > 1 && (t[r[0].trim()] = r[1].trim())
        }
    }
    ),
    t
}
function Ns(e) {
    let t = "";
    if (Ae(e))
        t = e;
    else if (ee(e))
        for (let n = 0; n < e.length; n++) {
            const r = Ns(e[n]);
            r && (t += r + " ")
        }
    else if (Te(e))
        for (const n in e)
            e[n] && (t += n + " ");
    return t.trim()
}
function HT(e) {
    if (!e)
        return null;
    let {class: t, style: n} = e;
    return t && !Ae(t) && (e.class = Ns(t)),
    n && (e.style = ks(n)),
    e
}
const $p = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly"
  , Vp = Pa($p);
function Gu(e) {
    return !!e || e === ""
}
function Hp(e, t) {
    if (e.length !== t.length)
        return !1;
    let n = !0;
    for (let r = 0; n && r < e.length; r++)
        n = ts(e[r], t[r]);
    return n
}
function ts(e, t) {
    if (e === t)
        return !0;
    let n = Ol(e)
      , r = Ol(t);
    if (n || r)
        return n && r ? e.getTime() === t.getTime() : !1;
    if (n = Ct(e),
    r = Ct(t),
    n || r)
        return e === t;
    if (n = ee(e),
    r = ee(t),
    n || r)
        return n && r ? Hp(e, t) : !1;
    if (n = Te(e),
    r = Te(t),
    n || r) {
        if (!n || !r)
            return !1;
        const o = Object.keys(e).length
          , s = Object.keys(t).length;
        if (o !== s)
            return !1;
        for (const i in e) {
            const a = e.hasOwnProperty(i)
              , l = t.hasOwnProperty(i);
            if (a && !l || !a && l || !ts(e[i], t[i]))
                return !1
        }
    }
    return String(e) === String(t)
}
const qu = e => !!(e && e.__v_isRef === !0)
  , Up = e => Ae(e) ? e : e == null ? "" : ee(e) || Te(e) && (e.toString === Yu || !oe(e.toString)) ? qu(e) ? Up(e.value) : JSON.stringify(e, Ju, 2) : String(e)
  , Ju = (e, t) => qu(t) ? Ju(e, t.value) : fr(t) ? {
    [`Map(${t.size})`]: [...t.entries()].reduce( (n, [r,o], s) => (n[ni(r, s) + " =>"] = o,
    n), {})
} : Wu(t) ? {
    [`Set(${t.size})`]: [...t.values()].map(n => ni(n))
} : Ct(t) ? ni(t) : Te(t) && !ee(t) && !Ku(t) ? String(t) : t
  , ni = (e, t="") => {
    var n;
    return Ct(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
}
;
function Wp(e) {
    return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e)
}
/**
* @vue/reactivity v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let et;
class zu {
    constructor(t=!1) {
        this.detached = t,
        this._active = !0,
        this._on = 0,
        this.effects = [],
        this.cleanups = [],
        this._isPaused = !1,
        this.parent = et,
        !t && et && (this.index = (et.scopes || (et.scopes = [])).push(this) - 1)
    }
    get active() {
        return this._active
    }
    pause() {
        if (this._active) {
            this._isPaused = !0;
            let t, n;
            if (this.scopes)
                for (t = 0,
                n = this.scopes.length; t < n; t++)
                    this.scopes[t].pause();
            for (t = 0,
            n = this.effects.length; t < n; t++)
                this.effects[t].pause()
        }
    }
    resume() {
        if (this._active && this._isPaused) {
            this._isPaused = !1;
            let t, n;
            if (this.scopes)
                for (t = 0,
                n = this.scopes.length; t < n; t++)
                    this.scopes[t].resume();
            for (t = 0,
            n = this.effects.length; t < n; t++)
                this.effects[t].resume()
        }
    }
    run(t) {
        if (this._active) {
            const n = et;
            try {
                return et = this,
                t()
            } finally {
                et = n
            }
        }
    }
    on() {
        ++this._on === 1 && (this.prevScope = et,
        et = this)
    }
    off() {
        this._on > 0 && --this._on === 0 && (et = this.prevScope,
        this.prevScope = void 0)
    }
    stop(t) {
        if (this._active) {
            this._active = !1;
            let n, r;
            for (n = 0,
            r = this.effects.length; n < r; n++)
                this.effects[n].stop();
            for (this.effects.length = 0,
            n = 0,
            r = this.cleanups.length; n < r; n++)
                this.cleanups[n]();
            if (this.cleanups.length = 0,
            this.scopes) {
                for (n = 0,
                r = this.scopes.length; n < r; n++)
                    this.scopes[n].stop(!0);
                this.scopes.length = 0
            }
            if (!this.detached && this.parent && !t) {
                const o = this.parent.scopes.pop();
                o && o !== this && (this.parent.scopes[this.index] = o,
                o.index = this.index)
            }
            this.parent = void 0
        }
    }
}
function So(e) {
    return new zu(e)
}
function Jn() {
    return et
}
function br(e, t=!1) {
    et && et.cleanups.push(e)
}
let Le;
const ri = new WeakSet;
class Qu {
    constructor(t) {
        this.fn = t,
        this.deps = void 0,
        this.depsTail = void 0,
        this.flags = 5,
        this.next = void 0,
        this.cleanup = void 0,
        this.scheduler = void 0,
        et && et.active && et.effects.push(this)
    }
    pause() {
        this.flags |= 64
    }
    resume() {
        this.flags & 64 && (this.flags &= -65,
        ri.has(this) && (ri.delete(this),
        this.trigger()))
    }
    notify() {
        this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ef(this)
    }
    run() {
        if (!(this.flags & 1))
            return this.fn();
        this.flags |= 2,
        Pl(this),
        tf(this);
        const t = Le
          , n = Ot;
        Le = this,
        Ot = !0;
        try {
            return this.fn()
        } finally {
            nf(this),
            Le = t,
            Ot = n,
            this.flags &= -3
        }
    }
    stop() {
        if (this.flags & 1) {
            for (let t = this.deps; t; t = t.nextDep)
                ja(t);
            this.deps = this.depsTail = void 0,
            Pl(this),
            this.onStop && this.onStop(),
            this.flags &= -2
        }
    }
    trigger() {
        this.flags & 64 ? ri.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty()
    }
    runIfDirty() {
        Di(this) && this.run()
    }
    get dirty() {
        return Di(this)
    }
}
let Zu = 0, Zr, eo;
function ef(e, t=!1) {
    if (e.flags |= 8,
    t) {
        e.next = eo,
        eo = e;
        return
    }
    e.next = Zr,
    Zr = e
}
function Da() {
    Zu++
}
function xa() {
    if (--Zu > 0)
        return;
    if (eo) {
        let t = eo;
        for (eo = void 0; t; ) {
            const n = t.next;
            t.next = void 0,
            t.flags &= -9,
            t = n
        }
    }
    let e;
    for (; Zr; ) {
        let t = Zr;
        for (Zr = void 0; t; ) {
            const n = t.next;
            if (t.next = void 0,
            t.flags &= -9,
            t.flags & 1)
                try {
                    t.trigger()
                } catch (r) {
                    e || (e = r)
                }
            t = n
        }
    }
    if (e)
        throw e
}
function tf(e) {
    for (let t = e.deps; t; t = t.nextDep)
        t.version = -1,
        t.prevActiveLink = t.dep.activeLink,
        t.dep.activeLink = t
}
function nf(e) {
    let t, n = e.depsTail, r = n;
    for (; r; ) {
        const o = r.prevDep;
        r.version === -1 ? (r === n && (n = o),
        ja(r),
        Bp(r)) : t = r,
        r.dep.activeLink = r.prevActiveLink,
        r.prevActiveLink = void 0,
        r = o
    }
    e.deps = t,
    e.depsTail = n
}
function Di(e) {
    for (let t = e.deps; t; t = t.nextDep)
        if (t.dep.version !== t.version || t.dep.computed && (rf(t.dep.computed) || t.dep.version !== t.version))
            return !0;
    return !!e._dirty
}
function rf(e) {
    if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17,
    e.globalVersion === co) || (e.globalVersion = co,
    !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Di(e))))
        return;
    e.flags |= 2;
    const t = e.dep
      , n = Le
      , r = Ot;
    Le = e,
    Ot = !0;
    try {
        tf(e);
        const o = e.fn(e._value);
        (t.version === 0 || at(o, e._value)) && (e.flags |= 128,
        e._value = o,
        t.version++)
    } catch (o) {
        throw t.version++,
        o
    } finally {
        Le = n,
        Ot = r,
        nf(e),
        e.flags &= -3
    }
}
function ja(e, t=!1) {
    const {dep: n, prevSub: r, nextSub: o} = e;
    if (r && (r.nextSub = o,
    e.prevSub = void 0),
    o && (o.prevSub = r,
    e.nextSub = void 0),
    n.subs === e && (n.subs = r,
    !r && n.computed)) {
        n.computed.flags &= -5;
        for (let s = n.computed.deps; s; s = s.nextDep)
            ja(s, !0)
    }
    !t && !--n.sc && n.map && n.map.delete(n.key)
}
function Bp(e) {
    const {prevDep: t, nextDep: n} = e;
    t && (t.nextDep = n,
    e.prevDep = void 0),
    n && (n.prevDep = t,
    e.nextDep = void 0)
}
let Ot = !0;
const of = [];
function cn() {
    of.push(Ot),
    Ot = !1
}
function un() {
    const e = of.pop();
    Ot = e === void 0 ? !0 : e
}
function Pl(e) {
    const {cleanup: t} = e;
    if (e.cleanup = void 0,
    t) {
        const n = Le;
        Le = void 0;
        try {
            t()
        } finally {
            Le = n
        }
    }
}
let co = 0;
class Yp {
    constructor(t, n) {
        this.sub = t,
        this.dep = n,
        this.version = n.version,
        this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0
    }
}
class Ds {
    constructor(t) {
        this.computed = t,
        this.version = 0,
        this.activeLink = void 0,
        this.subs = void 0,
        this.map = void 0,
        this.key = void 0,
        this.sc = 0,
        this.__v_skip = !0
    }
    track(t) {
        if (!Le || !Ot || Le === this.computed)
            return;
        let n = this.activeLink;
        if (n === void 0 || n.sub !== Le)
            n = this.activeLink = new Yp(Le,this),
            Le.deps ? (n.prevDep = Le.depsTail,
            Le.depsTail.nextDep = n,
            Le.depsTail = n) : Le.deps = Le.depsTail = n,
            sf(n);
        else if (n.version === -1 && (n.version = this.version,
        n.nextDep)) {
            const r = n.nextDep;
            r.prevDep = n.prevDep,
            n.prevDep && (n.prevDep.nextDep = r),
            n.prevDep = Le.depsTail,
            n.nextDep = void 0,
            Le.depsTail.nextDep = n,
            Le.depsTail = n,
            Le.deps === n && (Le.deps = r)
        }
        return n
    }
    trigger(t) {
        this.version++,
        co++,
        this.notify(t)
    }
    notify(t) {
        Da();
        try {
            for (let n = this.subs; n; n = n.prevSub)
                n.sub.notify() && n.sub.dep.notify()
        } finally {
            xa()
        }
    }
}
function sf(e) {
    if (e.dep.sc++,
    e.sub.flags & 4) {
        const t = e.dep.computed;
        if (t && !e.dep.subs) {
            t.flags |= 20;
            for (let r = t.deps; r; r = r.nextDep)
                sf(r)
        }
        const n = e.dep.subs;
        n !== e && (e.prevSub = n,
        n && (n.nextSub = e)),
        e.dep.subs = e
    }
}
const ns = new WeakMap
  , Kn = Symbol("")
  , xi = Symbol("")
  , uo = Symbol("");
function tt(e, t, n) {
    if (Ot && Le) {
        let r = ns.get(e);
        r || ns.set(e, r = new Map);
        let o = r.get(n);
        o || (r.set(n, o = new Ds),
        o.map = r,
        o.key = n),
        o.track()
    }
}
function rn(e, t, n, r, o, s) {
    const i = ns.get(e);
    if (!i) {
        co++;
        return
    }
    const a = l => {
        l && l.trigger()
    }
    ;
    if (Da(),
    t === "clear")
        i.forEach(a);
    else {
        const l = ee(e)
          , c = l && Na(n);
        if (l && n === "length") {
            const u = Number(r);
            i.forEach( (f, d) => {
                (d === "length" || d === uo || !Ct(d) && d >= u) && a(f)
            }
            )
        } else
            switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)),
            c && a(i.get(uo)),
            t) {
            case "add":
                l ? c && a(i.get("length")) : (a(i.get(Kn)),
                fr(e) && a(i.get(xi)));
                break;
            case "delete":
                l || (a(i.get(Kn)),
                fr(e) && a(i.get(xi)));
                break;
            case "set":
                fr(e) && a(i.get(Kn));
                break
            }
    }
    xa()
}
function Kp(e, t) {
    const n = ns.get(e);
    return n && n.get(t)
}
function Zn(e) {
    const t = ce(e);
    return t === e ? t : (tt(t, "iterate", uo),
    Et(e) ? t : t.map(qe))
}
function xs(e) {
    return tt(e = ce(e), "iterate", uo),
    e
}
const Xp = {
    __proto__: null,
    [Symbol.iterator]() {
        return oi(this, Symbol.iterator, qe)
    },
    concat(...e) {
        return Zn(this).concat(...e.map(t => ee(t) ? Zn(t) : t))
    },
    entries() {
        return oi(this, "entries", e => (e[1] = qe(e[1]),
        e))
    },
    every(e, t) {
        return en(this, "every", e, t, void 0, arguments)
    },
    filter(e, t) {
        return en(this, "filter", e, t, n => n.map(qe), arguments)
    },
    find(e, t) {
        return en(this, "find", e, t, qe, arguments)
    },
    findIndex(e, t) {
        return en(this, "findIndex", e, t, void 0, arguments)
    },
    findLast(e, t) {
        return en(this, "findLast", e, t, qe, arguments)
    },
    findLastIndex(e, t) {
        return en(this, "findLastIndex", e, t, void 0, arguments)
    },
    forEach(e, t) {
        return en(this, "forEach", e, t, void 0, arguments)
    },
    includes(...e) {
        return si(this, "includes", e)
    },
    indexOf(...e) {
        return si(this, "indexOf", e)
    },
    join(e) {
        return Zn(this).join(e)
    },
    lastIndexOf(...e) {
        return si(this, "lastIndexOf", e)
    },
    map(e, t) {
        return en(this, "map", e, t, void 0, arguments)
    },
    pop() {
        return Br(this, "pop")
    },
    push(...e) {
        return Br(this, "push", e)
    },
    reduce(e, ...t) {
        return Il(this, "reduce", e, t)
    },
    reduceRight(e, ...t) {
        return Il(this, "reduceRight", e, t)
    },
    shift() {
        return Br(this, "shift")
    },
    some(e, t) {
        return en(this, "some", e, t, void 0, arguments)
    },
    splice(...e) {
        return Br(this, "splice", e)
    },
    toReversed() {
        return Zn(this).toReversed()
    },
    toSorted(e) {
        return Zn(this).toSorted(e)
    },
    toSpliced(...e) {
        return Zn(this).toSpliced(...e)
    },
    unshift(...e) {
        return Br(this, "unshift", e)
    },
    values() {
        return oi(this, "values", qe)
    }
};
function oi(e, t, n) {
    const r = xs(e)
      , o = r[t]();
    return r !== e && !Et(e) && (o._next = o.next,
    o.next = () => {
        const s = o._next();
        return s.value && (s.value = n(s.value)),
        s
    }
    ),
    o
}
const Gp = Array.prototype;
function en(e, t, n, r, o, s) {
    const i = xs(e)
      , a = i !== e && !Et(e)
      , l = i[t];
    if (l !== Gp[t]) {
        const f = l.apply(e, s);
        return a ? qe(f) : f
    }
    let c = n;
    i !== e && (a ? c = function(f, d) {
        return n.call(this, qe(f), d, e)
    }
    : n.length > 2 && (c = function(f, d) {
        return n.call(this, f, d, e)
    }
    ));
    const u = l.call(i, c, r);
    return a && o ? o(u) : u
}
function Il(e, t, n, r) {
    const o = xs(e);
    let s = n;
    return o !== e && (Et(e) ? n.length > 3 && (s = function(i, a, l) {
        return n.call(this, i, a, l, e)
    }
    ) : s = function(i, a, l) {
        return n.call(this, i, qe(a), l, e)
    }
    ),
    o[t](s, ...r)
}
function si(e, t, n) {
    const r = ce(e);
    tt(r, "iterate", uo);
    const o = r[t](...n);
    return (o === -1 || o === !1) && Fa(n[0]) ? (n[0] = ce(n[0]),
    r[t](...n)) : o
}
function Br(e, t, n=[]) {
    cn(),
    Da();
    const r = ce(e)[t].apply(e, n);
    return xa(),
    un(),
    r
}
const qp = Pa("__proto__,__v_isRef,__isVue")
  , af = new Set(Object.getOwnPropertyNames(Symbol).filter(e => e !== "arguments" && e !== "caller").map(e => Symbol[e]).filter(Ct));
function Jp(e) {
    Ct(e) || (e = String(e));
    const t = ce(this);
    return tt(t, "has", e),
    t.hasOwnProperty(e)
}
class lf {
    constructor(t=!1, n=!1) {
        this._isReadonly = t,
        this._isShallow = n
    }
    get(t, n, r) {
        if (n === "__v_skip")
            return t.__v_skip;
        const o = this._isReadonly
          , s = this._isShallow;
        if (n === "__v_isReactive")
            return !o;
        if (n === "__v_isReadonly")
            return o;
        if (n === "__v_isShallow")
            return s;
        if (n === "__v_raw")
            return r === (o ? s ? pf : hf : s ? df : ff).get(t) || Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
        const i = ee(t);
        if (!o) {
            let l;
            if (i && (l = Xp[n]))
                return l;
            if (n === "hasOwnProperty")
                return Jp
        }
        const a = Reflect.get(t, n, ge(t) ? t : r);
        return (Ct(n) ? af.has(n) : qp(n)) || (o || tt(t, "get", n),
        s) ? a : ge(a) ? i && Na(n) ? a : a.value : Te(a) ? o ? Ma(a) : wt(a) : a
    }
}
class cf extends lf {
    constructor(t=!1) {
        super(!1, t)
    }
    set(t, n, r, o) {
        let s = t[n];
        if (!this._isShallow) {
            const l = In(s);
            if (!Et(r) && !In(r) && (s = ce(s),
            r = ce(r)),
            !ee(t) && ge(s) && !ge(r))
                return l ? !1 : (s.value = r,
                !0)
        }
        const i = ee(t) && Na(n) ? Number(n) < t.length : ye(t, n)
          , a = Reflect.set(t, n, r, ge(t) ? t : o);
        return t === ce(o) && (i ? at(r, s) && rn(t, "set", n, r) : rn(t, "add", n, r)),
        a
    }
    deleteProperty(t, n) {
        const r = ye(t, n);
        t[n];
        const o = Reflect.deleteProperty(t, n);
        return o && r && rn(t, "delete", n, void 0),
        o
    }
    has(t, n) {
        const r = Reflect.has(t, n);
        return (!Ct(n) || !af.has(n)) && tt(t, "has", n),
        r
    }
    ownKeys(t) {
        return tt(t, "iterate", ee(t) ? "length" : Kn),
        Reflect.ownKeys(t)
    }
}
class uf extends lf {
    constructor(t=!1) {
        super(!0, t)
    }
    set(t, n) {
        return !0
    }
    deleteProperty(t, n) {
        return !0
    }
}
const zp = new cf
  , Qp = new uf
  , Zp = new cf(!0)
  , em = new uf(!0)
  , ji = e => e
  , Io = e => Reflect.getPrototypeOf(e);
function tm(e, t, n) {
    return function(...r) {
        const o = this.__v_raw
          , s = ce(o)
          , i = fr(s)
          , a = e === "entries" || e === Symbol.iterator && i
          , l = e === "keys" && i
          , c = o[e](...r)
          , u = n ? ji : t ? rs : qe;
        return !t && tt(s, "iterate", l ? xi : Kn),
        {
            next() {
                const {value: f, done: d} = c.next();
                return d ? {
                    value: f,
                    done: d
                } : {
                    value: a ? [u(f[0]), u(f[1])] : u(f),
                    done: d
                }
            },
            [Symbol.iterator]() {
                return this
            }
        }
    }
}
function ko(e) {
    return function(...t) {
        return e === "delete" ? !1 : e === "clear" ? void 0 : this
    }
}
function nm(e, t) {
    const n = {
        get(o) {
            const s = this.__v_raw
              , i = ce(s)
              , a = ce(o);
            e || (at(o, a) && tt(i, "get", o),
            tt(i, "get", a));
            const {has: l} = Io(i)
              , c = t ? ji : e ? rs : qe;
            if (l.call(i, o))
                return c(s.get(o));
            if (l.call(i, a))
                return c(s.get(a));
            s !== i && s.get(o)
        },
        get size() {
            const o = this.__v_raw;
            return !e && tt(ce(o), "iterate", Kn),
            Reflect.get(o, "size", o)
        },
        has(o) {
            const s = this.__v_raw
              , i = ce(s)
              , a = ce(o);
            return e || (at(o, a) && tt(i, "has", o),
            tt(i, "has", a)),
            o === a ? s.has(o) : s.has(o) || s.has(a)
        },
        forEach(o, s) {
            const i = this
              , a = i.__v_raw
              , l = ce(a)
              , c = t ? ji : e ? rs : qe;
            return !e && tt(l, "iterate", Kn),
            a.forEach( (u, f) => o.call(s, c(u), c(f), i))
        }
    };
    return He(n, e ? {
        add: ko("add"),
        set: ko("set"),
        delete: ko("delete"),
        clear: ko("clear")
    } : {
        add(o) {
            !t && !Et(o) && !In(o) && (o = ce(o));
            const s = ce(this);
            return Io(s).has.call(s, o) || (s.add(o),
            rn(s, "add", o, o)),
            this
        },
        set(o, s) {
            !t && !Et(s) && !In(s) && (s = ce(s));
            const i = ce(this)
              , {has: a, get: l} = Io(i);
            let c = a.call(i, o);
            c || (o = ce(o),
            c = a.call(i, o));
            const u = l.call(i, o);
            return i.set(o, s),
            c ? at(s, u) && rn(i, "set", o, s) : rn(i, "add", o, s),
            this
        },
        delete(o) {
            const s = ce(this)
              , {has: i, get: a} = Io(s);
            let l = i.call(s, o);
            l || (o = ce(o),
            l = i.call(s, o)),
            a && a.call(s, o);
            const c = s.delete(o);
            return l && rn(s, "delete", o, void 0),
            c
        },
        clear() {
            const o = ce(this)
              , s = o.size !== 0
              , i = o.clear();
            return s && rn(o, "clear", void 0, void 0),
            i
        }
    }),
    ["keys", "values", "entries", Symbol.iterator].forEach(o => {
        n[o] = tm(o, e, t)
    }
    ),
    n
}
function js(e, t) {
    const n = nm(e, t);
    return (r, o, s) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? r : Reflect.get(ye(n, o) && o in r ? n : r, o, s)
}
const rm = {
    get: js(!1, !1)
}
  , om = {
    get: js(!1, !0)
}
  , sm = {
    get: js(!0, !1)
}
  , im = {
    get: js(!0, !0)
}
  , ff = new WeakMap
  , df = new WeakMap
  , hf = new WeakMap
  , pf = new WeakMap;
function am(e) {
    switch (e) {
    case "Object":
    case "Array":
        return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
        return 2;
    default:
        return 0
    }
}
function lm(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : am(kp(e))
}
function wt(e) {
    return In(e) ? e : Ms(e, !1, zp, rm, ff)
}
function ir(e) {
    return Ms(e, !1, Zp, om, df)
}
function Ma(e) {
    return Ms(e, !0, Qp, sm, hf)
}
function mf(e) {
    return Ms(e, !0, em, im, pf)
}
function Ms(e, t, n, r, o) {
    if (!Te(e) || e.__v_raw && !(t && e.__v_isReactive))
        return e;
    const s = lm(e);
    if (s === 0)
        return e;
    const i = o.get(e);
    if (i)
        return i;
    const a = new Proxy(e,s === 2 ? r : n);
    return o.set(e, a),
    a
}
function Gt(e) {
    return In(e) ? Gt(e.__v_raw) : !!(e && e.__v_isReactive)
}
function In(e) {
    return !!(e && e.__v_isReadonly)
}
function Et(e) {
    return !!(e && e.__v_isShallow)
}
function Fa(e) {
    return e ? !!e.__v_raw : !1
}
function ce(e) {
    const t = e && e.__v_raw;
    return t ? ce(t) : e
}
function $a(e) {
    return !ye(e, "__v_skip") && Object.isExtensible(e) && ki(e, "__v_skip", !0),
    e
}
const qe = e => Te(e) ? wt(e) : e
  , rs = e => Te(e) ? Ma(e) : e;
function ge(e) {
    return e ? e.__v_isRef === !0 : !1
}
function De(e) {
    return gf(e, !1)
}
function ae(e) {
    return gf(e, !0)
}
function gf(e, t) {
    return ge(e) ? e : new cm(e,t)
}
class cm {
    constructor(t, n) {
        this.dep = new Ds,
        this.__v_isRef = !0,
        this.__v_isShallow = !1,
        this._rawValue = n ? t : ce(t),
        this._value = n ? t : qe(t),
        this.__v_isShallow = n
    }
    get value() {
        return this.dep.track(),
        this._value
    }
    set value(t) {
        const n = this._rawValue
          , r = this.__v_isShallow || Et(t) || In(t);
        t = r ? t : ce(t),
        at(t, n) && (this._rawValue = t,
        this._value = r ? t : qe(t),
        this.dep.trigger())
    }
}
function UT(e) {
    e.dep && e.dep.trigger()
}
function Oe(e) {
    return ge(e) ? e.value : e
}
function ie(e) {
    return oe(e) ? e() : Oe(e)
}
const um = {
    get: (e, t, n) => t === "__v_raw" ? e : Oe(Reflect.get(e, t, n)),
    set: (e, t, n, r) => {
        const o = e[t];
        return ge(o) && !ge(n) ? (o.value = n,
        !0) : Reflect.set(e, t, n, r)
    }
};
function _f(e) {
    return Gt(e) ? e : new Proxy(e,um)
}
class fm {
    constructor(t) {
        this.__v_isRef = !0,
        this._value = void 0;
        const n = this.dep = new Ds
          , {get: r, set: o} = t(n.track.bind(n), n.trigger.bind(n));
        this._get = r,
        this._set = o
    }
    get value() {
        return this._value = this._get()
    }
    set value(t) {
        this._set(t)
    }
}
function Va(e) {
    return new fm(e)
}
function dm(e) {
    const t = ee(e) ? new Array(e.length) : {};
    for (const n in e)
        t[n] = vf(e, n);
    return t
}
class hm {
    constructor(t, n, r) {
        this._object = t,
        this._key = n,
        this._defaultValue = r,
        this.__v_isRef = !0,
        this._value = void 0
    }
    get value() {
        const t = this._object[this._key];
        return this._value = t === void 0 ? this._defaultValue : t
    }
    set value(t) {
        this._object[this._key] = t
    }
    get dep() {
        return Kp(ce(this._object), this._key)
    }
}
class pm {
    constructor(t) {
        this._getter = t,
        this.__v_isRef = !0,
        this.__v_isReadonly = !0,
        this._value = void 0
    }
    get value() {
        return this._value = this._getter()
    }
}
function Fs(e, t, n) {
    return ge(e) ? e : oe(e) ? new pm(e) : Te(e) && arguments.length > 1 ? vf(e, t, n) : De(e)
}
function vf(e, t, n) {
    const r = e[t];
    return ge(r) ? r : new hm(e,t,n)
}
class mm {
    constructor(t, n, r) {
        this.fn = t,
        this.setter = n,
        this._value = void 0,
        this.dep = new Ds(this),
        this.__v_isRef = !0,
        this.deps = void 0,
        this.depsTail = void 0,
        this.flags = 16,
        this.globalVersion = co - 1,
        this.next = void 0,
        this.effect = this,
        this.__v_isReadonly = !n,
        this.isSSR = r
    }
    notify() {
        if (this.flags |= 16,
        !(this.flags & 8) && Le !== this)
            return ef(this, !0),
            !0
    }
    get value() {
        const t = this.dep.track();
        return rf(this),
        t && (t.version = this.dep.version),
        this._value
    }
    set value(t) {
        this.setter && this.setter(t)
    }
}
function gm(e, t, n=!1) {
    let r, o;
    return oe(e) ? r = e : (r = e.get,
    o = e.set),
    new mm(r,o,n)
}
const No = {}
  , os = new WeakMap;
let Un;
function _m(e, t=!1, n=Un) {
    if (n) {
        let r = os.get(n);
        r || os.set(n, r = []),
        r.push(e)
    }
}
function vm(e, t, n=pe) {
    const {immediate: r, deep: o, once: s, scheduler: i, augmentJob: a, call: l} = n
      , c = _ => o ? _ : Et(_) || o === !1 || o === 0 ? on(_, 1) : on(_);
    let u, f, d, h, g = !1, m = !1;
    if (ge(e) ? (f = () => e.value,
    g = Et(e)) : Gt(e) ? (f = () => c(e),
    g = !0) : ee(e) ? (m = !0,
    g = e.some(_ => Gt(_) || Et(_)),
    f = () => e.map(_ => {
        if (ge(_))
            return _.value;
        if (Gt(_))
            return c(_);
        if (oe(_))
            return l ? l(_, 2) : _()
    }
    )) : oe(e) ? t ? f = l ? () => l(e, 2) : e : f = () => {
        if (d) {
            cn();
            try {
                d()
            } finally {
                un()
            }
        }
        const _ = Un;
        Un = u;
        try {
            return l ? l(e, 3, [h]) : e(h)
        } finally {
            Un = _
        }
    }
    : f = Rt,
    t && o) {
        const _ = f
          , S = o === !0 ? 1 / 0 : o;
        f = () => on(_(), S)
    }
    const E = Jn()
      , v = () => {
        u.stop(),
        E && E.active && ka(E.effects, u)
    }
    ;
    if (s && t) {
        const _ = t;
        t = (...S) => {
            _(...S),
            v()
        }
    }
    let y = m ? new Array(e.length).fill(No) : No;
    const p = _ => {
        if (!(!(u.flags & 1) || !u.dirty && !_))
            if (t) {
                const S = u.run();
                if (o || g || (m ? S.some( (O, C) => at(O, y[C])) : at(S, y))) {
                    d && d();
                    const O = Un;
                    Un = u;
                    try {
                        const C = [S, y === No ? void 0 : m && y[0] === No ? [] : y, h];
                        y = S,
                        l ? l(t, 3, C) : t(...C)
                    } finally {
                        Un = O
                    }
                }
            } else
                u.run()
    }
    ;
    return a && a(p),
    u = new Qu(f),
    u.scheduler = i ? () => i(p, !1) : p,
    h = _ => _m(_, !1, u),
    d = u.onStop = () => {
        const _ = os.get(u);
        if (_) {
            if (l)
                l(_, 4);
            else
                for (const S of _)
                    S();
            os.delete(u)
        }
    }
    ,
    t ? r ? p(!0) : y = u.run() : i ? i(p.bind(null, !0), !0) : u.run(),
    v.pause = u.pause.bind(u),
    v.resume = u.resume.bind(u),
    v.stop = v,
    v
}
function on(e, t=1 / 0, n) {
    if (t <= 0 || !Te(e) || e.__v_skip || (n = n || new Set,
    n.has(e)))
        return e;
    if (n.add(e),
    t--,
    ge(e))
        on(e.value, t, n);
    else if (ee(e))
        for (let r = 0; r < e.length; r++)
            on(e[r], t, n);
    else if (Wu(e) || fr(e))
        e.forEach(r => {
            on(r, t, n)
        }
        );
    else if (Ku(e)) {
        for (const r in e)
            on(e[r], t, n);
        for (const r of Object.getOwnPropertySymbols(e))
            Object.prototype.propertyIsEnumerable.call(e, r) && on(e[r], t, n)
    }
    return e
}
/**
* @vue/runtime-core v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Lo(e, t, n, r) {
    try {
        return r ? e(...r) : e()
    } catch (o) {
        Dr(o, t, n)
    }
}
function Pt(e, t, n, r) {
    if (oe(e)) {
        const o = Lo(e, t, n, r);
        return o && Bu(o) && o.catch(s => {
            Dr(s, t, n)
        }
        ),
        o
    }
    if (ee(e)) {
        const o = [];
        for (let s = 0; s < e.length; s++)
            o.push(Pt(e[s], t, n, r));
        return o
    }
}
function Dr(e, t, n, r=!0) {
    const o = t ? t.vnode : null
      , {errorHandler: s, throwUnhandledErrorInProduction: i} = t && t.appContext.config || pe;
    if (t) {
        let a = t.parent;
        const l = t.proxy
          , c = `https://vuejs.org/error-reference/#runtime-${n}`;
        for (; a; ) {
            const u = a.ec;
            if (u) {
                for (let f = 0; f < u.length; f++)
                    if (u[f](e, l, c) === !1)
                        return
            }
            a = a.parent
        }
        if (s) {
            cn(),
            Lo(s, null, 10, [e, l, c]),
            un();
            return
        }
    }
    ym(e, n, o, r, i)
}
function ym(e, t, n, r=!0, o=!1) {
    if (o)
        throw e
}
const st = [];
let Bt = -1;
const pr = [];
let Tn = null
  , nr = 0;
const yf = Promise.resolve();
let ss = null;
function kn(e) {
    const t = ss || yf;
    return e ? t.then(this ? e.bind(this) : e) : t
}
function bm(e) {
    let t = Bt + 1
      , n = st.length;
    for (; t < n; ) {
        const r = t + n >>> 1
          , o = st[r]
          , s = fo(o);
        s < e || s === e && o.flags & 2 ? t = r + 1 : n = r
    }
    return t
}
function Ha(e) {
    if (!(e.flags & 1)) {
        const t = fo(e)
          , n = st[st.length - 1];
        !n || !(e.flags & 2) && t >= fo(n) ? st.push(e) : st.splice(bm(t), 0, e),
        e.flags |= 1,
        bf()
    }
}
function bf() {
    ss || (ss = yf.then(Ef))
}
function is(e) {
    ee(e) ? pr.push(...e) : Tn && e.id === -1 ? Tn.splice(nr + 1, 0, e) : e.flags & 1 || (pr.push(e),
    e.flags |= 1),
    bf()
}
function kl(e, t, n=Bt + 1) {
    for (; n < st.length; n++) {
        const r = st[n];
        if (r && r.flags & 2) {
            if (e && r.id !== e.uid)
                continue;
            st.splice(n, 1),
            n--,
            r.flags & 4 && (r.flags &= -2),
            r(),
            r.flags & 4 || (r.flags &= -2)
        }
    }
}
function as(e) {
    if (pr.length) {
        const t = [...new Set(pr)].sort( (n, r) => fo(n) - fo(r));
        if (pr.length = 0,
        Tn) {
            Tn.push(...t);
            return
        }
        for (Tn = t,
        nr = 0; nr < Tn.length; nr++) {
            const n = Tn[nr];
            n.flags & 4 && (n.flags &= -2),
            n.flags & 8 || n(),
            n.flags &= -2
        }
        Tn = null,
        nr = 0
    }
}
const fo = e => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ef(e) {
    try {
        for (Bt = 0; Bt < st.length; Bt++) {
            const t = st[Bt];
            t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2),
            Lo(t, t.i, t.i ? 15 : 14),
            t.flags & 4 || (t.flags &= -2))
        }
    } finally {
        for (; Bt < st.length; Bt++) {
            const t = st[Bt];
            t && (t.flags &= -2)
        }
        Bt = -1,
        st.length = 0,
        as(),
        ss = null,
        (st.length || pr.length) && Ef()
    }
}
let ze = null
  , wf = null;
function ls(e) {
    const t = ze;
    return ze = e,
    wf = e && e.type.__scopeId || null,
    t
}
function Tf(e, t=ze, n) {
    if (!t || e._n)
        return e;
    const r = (...o) => {
        r._d && Xl(-1);
        const s = ls(t);
        let i;
        try {
            i = e(...o)
        } finally {
            ls(s),
            r._d && Xl(1)
        }
        return i
    }
    ;
    return r._n = !0,
    r._c = !0,
    r._d = !0,
    r
}
function WT(e, t) {
    if (ze === null)
        return e;
    const n = Ws(ze)
      , r = e.dirs || (e.dirs = []);
    for (let o = 0; o < t.length; o++) {
        let[s,i,a,l=pe] = t[o];
        s && (oe(s) && (s = {
            mounted: s,
            updated: s
        }),
        s.deep && on(i),
        r.push({
            dir: s,
            instance: n,
            value: i,
            oldValue: void 0,
            arg: a,
            modifiers: l
        }))
    }
    return e
}
function Kt(e, t, n, r) {
    const o = e.dirs
      , s = t && t.dirs;
    for (let i = 0; i < o.length; i++) {
        const a = o[i];
        s && (a.oldValue = s[i].value);
        let l = a.dir[r];
        l && (cn(),
        Pt(l, n, 8, [e.el, a, e, t]),
        un())
    }
}
const Sf = Symbol("_vte")
  , Lf = e => e.__isTeleport
  , to = e => e && (e.disabled || e.disabled === "")
  , Nl = e => e && (e.defer || e.defer === "")
  , Dl = e => typeof SVGElement < "u" && e instanceof SVGElement
  , xl = e => typeof MathMLElement == "function" && e instanceof MathMLElement
  , Mi = (e, t) => {
    const n = e && e.to;
    return Ae(n) ? t ? t(n) : null : n
}
  , Af = {
    name: "Teleport",
    __isTeleport: !0,
    process(e, t, n, r, o, s, i, a, l, c) {
        const {mc: u, pc: f, pbc: d, o: {insert: h, querySelector: g, createText: m, createComment: E}} = c
          , v = to(t.props);
        let {shapeFlag: y, children: p, dynamicChildren: _} = t;
        if (e == null) {
            const S = t.el = m("")
              , O = t.anchor = m("");
            h(S, n, r),
            h(O, n, r);
            const C = (A, k) => {
                y & 16 && (o && o.isCE && (o.ce._teleportTarget = A),
                u(p, A, k, o, s, i, a, l))
            }
              , x = () => {
                const A = t.target = Mi(t.props, g)
                  , k = Rf(A, t, m, h);
                A && (i !== "svg" && Dl(A) ? i = "svg" : i !== "mathml" && xl(A) && (i = "mathml"),
                v || (C(A, k),
                Jo(t, !1)))
            }
            ;
            v && (C(n, O),
            Jo(t, !0)),
            Nl(t.props) ? (t.el.__isMounted = !1,
            Be( () => {
                x(),
                delete t.el.__isMounted
            }
            , s)) : x()
        } else {
            if (Nl(t.props) && e.el.__isMounted === !1) {
                Be( () => {
                    Af.process(e, t, n, r, o, s, i, a, l, c)
                }
                , s);
                return
            }
            t.el = e.el,
            t.targetStart = e.targetStart;
            const S = t.anchor = e.anchor
              , O = t.target = e.target
              , C = t.targetAnchor = e.targetAnchor
              , x = to(e.props)
              , A = x ? n : O
              , k = x ? S : C;
            if (i === "svg" || Dl(O) ? i = "svg" : (i === "mathml" || xl(O)) && (i = "mathml"),
            _ ? (d(e.dynamicChildren, _, A, o, s, i, a),
            qa(e, t, !0)) : l || f(e, t, A, k, o, s, i, a, !1),
            v)
                x ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Do(t, n, S, c, 1);
            else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
                const H = t.target = Mi(t.props, g);
                H && Do(t, H, null, c, 0)
            } else
                x && Do(t, O, C, c, 1);
            Jo(t, v)
        }
    },
    remove(e, t, n, {um: r, o: {remove: o}}, s) {
        const {shapeFlag: i, children: a, anchor: l, targetStart: c, targetAnchor: u, target: f, props: d} = e;
        if (f && (o(c),
        o(u)),
        s && o(l),
        i & 16) {
            const h = s || !to(d);
            for (let g = 0; g < a.length; g++) {
                const m = a[g];
                r(m, t, n, h, !!m.dynamicChildren)
            }
        }
    },
    move: Do,
    hydrate: Em
};
function Do(e, t, n, {o: {insert: r}, m: o}, s=2) {
    s === 0 && r(e.targetAnchor, t, n);
    const {el: i, anchor: a, shapeFlag: l, children: c, props: u} = e
      , f = s === 2;
    if (f && r(i, t, n),
    (!f || to(u)) && l & 16)
        for (let d = 0; d < c.length; d++)
            o(c[d], t, n, 2);
    f && r(a, t, n)
}
function Em(e, t, n, r, o, s, {o: {nextSibling: i, parentNode: a, querySelector: l, insert: c, createText: u}}, f) {
    const d = t.target = Mi(t.props, l);
    if (d) {
        const h = to(t.props)
          , g = d._lpa || d.firstChild;
        if (t.shapeFlag & 16)
            if (h)
                t.anchor = f(i(e), t, a(e), n, r, o, s),
                t.targetStart = g,
                t.targetAnchor = g && i(g);
            else {
                t.anchor = i(e);
                let m = g;
                for (; m; ) {
                    if (m && m.nodeType === 8) {
                        if (m.data === "teleport start anchor")
                            t.targetStart = m;
                        else if (m.data === "teleport anchor") {
                            t.targetAnchor = m,
                            d._lpa = t.targetAnchor && i(t.targetAnchor);
                            break
                        }
                    }
                    m = i(m)
                }
                t.targetAnchor || Rf(d, t, u, c),
                f(g && i(g), t, d, n, r, o, s)
            }
        Jo(t, h)
    }
    return t.anchor && i(t.anchor)
}
const BT = Af;
function Jo(e, t) {
    const n = e.ctx;
    if (n && n.ut) {
        let r, o;
        for (t ? (r = e.el,
        o = e.anchor) : (r = e.targetStart,
        o = e.targetAnchor); r && r !== o; )
            r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid),
            r = r.nextSibling;
        n.ut()
    }
}
function Rf(e, t, n, r) {
    const o = t.targetStart = n("")
      , s = t.targetAnchor = n("");
    return o[Sf] = s,
    e && (r(o, e),
    r(s, e)),
    s
}
const Sn = Symbol("_leaveCb")
  , xo = Symbol("_enterCb");
function Of() {
    const e = {
        isMounted: !1,
        isLeaving: !1,
        isUnmounting: !1,
        leavingVNodes: new Map
    };
    return Dt( () => {
        e.isMounted = !0
    }
    ),
    xr( () => {
        e.isUnmounting = !0
    }
    ),
    e
}
const yt = [Function, Array]
  , Cf = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    onBeforeEnter: yt,
    onEnter: yt,
    onAfterEnter: yt,
    onEnterCancelled: yt,
    onBeforeLeave: yt,
    onLeave: yt,
    onAfterLeave: yt,
    onLeaveCancelled: yt,
    onBeforeAppear: yt,
    onAppear: yt,
    onAfterAppear: yt,
    onAppearCancelled: yt
}
  , Pf = e => {
    const t = e.subTree;
    return t.component ? Pf(t.component) : t
}
  , wm = {
    name: "BaseTransition",
    props: Cf,
    setup(e, {slots: t}) {
        const n = Me()
          , r = Of();
        return () => {
            const o = t.default && Ua(t.default(), !0);
            if (!o || !o.length)
                return;
            const s = If(o)
              , i = ce(e)
              , {mode: a} = i;
            if (r.isLeaving)
                return ii(s);
            const l = jl(s);
            if (!l)
                return ii(s);
            let c = ho(l, i, r, n, f => c = f);
            l.type !== $e && Nn(l, c);
            let u = n.subTree && jl(n.subTree);
            if (u && u.type !== $e && !Lt(l, u) && Pf(n).type !== $e) {
                let f = ho(u, i, r, n);
                if (Nn(u, f),
                a === "out-in" && l.type !== $e)
                    return r.isLeaving = !0,
                    f.afterLeave = () => {
                        r.isLeaving = !1,
                        n.job.flags & 8 || n.update(),
                        delete f.afterLeave,
                        u = void 0
                    }
                    ,
                    ii(s);
                a === "in-out" && l.type !== $e ? f.delayLeave = (d, h, g) => {
                    const m = kf(r, u);
                    m[String(u.key)] = u,
                    d[Sn] = () => {
                        h(),
                        d[Sn] = void 0,
                        delete c.delayedLeave,
                        u = void 0
                    }
                    ,
                    c.delayedLeave = () => {
                        g(),
                        delete c.delayedLeave,
                        u = void 0
                    }
                }
                : u = void 0
            } else
                u && (u = void 0);
            return s
        }
    }
};
function If(e) {
    let t = e[0];
    if (e.length > 1) {
        for (const n of e)
            if (n.type !== $e) {
                t = n;
                break
            }
    }
    return t
}
const Tm = wm;
function kf(e, t) {
    const {leavingVNodes: n} = e;
    let r = n.get(t.type);
    return r || (r = Object.create(null),
    n.set(t.type, r)),
    r
}
function ho(e, t, n, r, o) {
    const {appear: s, mode: i, persisted: a=!1, onBeforeEnter: l, onEnter: c, onAfterEnter: u, onEnterCancelled: f, onBeforeLeave: d, onLeave: h, onAfterLeave: g, onLeaveCancelled: m, onBeforeAppear: E, onAppear: v, onAfterAppear: y, onAppearCancelled: p} = t
      , _ = String(e.key)
      , S = kf(n, e)
      , O = (A, k) => {
        A && Pt(A, r, 9, k)
    }
      , C = (A, k) => {
        const H = k[1];
        O(A, k),
        ee(A) ? A.every(j => j.length <= 1) && H() : A.length <= 1 && H()
    }
      , x = {
        mode: i,
        persisted: a,
        beforeEnter(A) {
            let k = l;
            if (!n.isMounted)
                if (s)
                    k = E || l;
                else
                    return;
            A[Sn] && A[Sn](!0);
            const H = S[_];
            H && Lt(e, H) && H.el[Sn] && H.el[Sn](),
            O(k, [A])
        },
        enter(A) {
            let k = c
              , H = u
              , j = f;
            if (!n.isMounted)
                if (s)
                    k = v || c,
                    H = y || u,
                    j = p || f;
                else
                    return;
            let Y = !1;
            const re = A[xo] = Q => {
                Y || (Y = !0,
                Q ? O(j, [A]) : O(H, [A]),
                x.delayedLeave && x.delayedLeave(),
                A[xo] = void 0)
            }
            ;
            k ? C(k, [A, re]) : re()
        },
        leave(A, k) {
            const H = String(e.key);
            if (A[xo] && A[xo](!0),
            n.isUnmounting)
                return k();
            O(d, [A]);
            let j = !1;
            const Y = A[Sn] = re => {
                j || (j = !0,
                k(),
                re ? O(m, [A]) : O(g, [A]),
                A[Sn] = void 0,
                S[H] === e && delete S[H])
            }
            ;
            S[H] = e,
            h ? C(h, [A, Y]) : Y()
        },
        clone(A) {
            const k = ho(A, t, n, r, o);
            return o && o(k),
            k
        }
    };
    return x
}
function ii(e) {
    if (Ao(e))
        return e = zt(e),
        e.children = null,
        e
}
function jl(e) {
    if (!Ao(e))
        return Lf(e.type) && e.children ? If(e.children) : e;
    if (e.component)
        return e.component.subTree;
    const {shapeFlag: t, children: n} = e;
    if (n) {
        if (t & 16)
            return n[0];
        if (t & 32 && oe(n.default))
            return n.default()
    }
}
function Nn(e, t) {
    e.shapeFlag & 6 && e.component ? (e.transition = t,
    Nn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent),
    e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t
}
function Ua(e, t=!1, n) {
    let r = []
      , o = 0;
    for (let s = 0; s < e.length; s++) {
        let i = e[s];
        const a = n == null ? i.key : String(n) + String(i.key != null ? i.key : s);
        i.type === Ye ? (i.patchFlag & 128 && o++,
        r = r.concat(Ua(i.children, t, a))) : (t || i.type !== $e) && r.push(a != null ? zt(i, {
            key: a
        }) : i)
    }
    if (o > 1)
        for (let s = 0; s < r.length; s++)
            r[s].patchFlag = -2;
    return r
}
/*! #__NO_SIDE_EFFECTS__ */
function gn(e, t) {
    return oe(e) ? He({
        name: e.name
    }, t, {
        setup: e
    }) : e
}
function YT() {
    const e = Me();
    return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : ""
}
function Wa(e) {
    e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0]
}
function KT(e) {
    const t = Me()
      , n = ae(null);
    if (t) {
        const o = t.refs === pe ? t.refs = {} : t.refs;
        Object.defineProperty(o, e, {
            enumerable: !0,
            get: () => n.value,
            set: s => n.value = s
        })
    }
    return n
}
function mr(e, t, n, r, o=!1) {
    if (ee(e)) {
        e.forEach( (g, m) => mr(g, t && (ee(t) ? t[m] : t), n, r, o));
        return
    }
    if (On(r) && !o) {
        r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && mr(e, t, n, r.component.subTree);
        return
    }
    const s = r.shapeFlag & 4 ? Ws(r.component) : r.el
      , i = o ? null : s
      , {i: a, r: l} = e
      , c = t && t.r
      , u = a.refs === pe ? a.refs = {} : a.refs
      , f = a.setupState
      , d = ce(f)
      , h = f === pe ? () => !1 : g => ye(d, g);
    if (c != null && c !== l && (Ae(c) ? (u[c] = null,
    h(c) && (f[c] = null)) : ge(c) && (c.value = null)),
    oe(l))
        Lo(l, a, 12, [i, u]);
    else {
        const g = Ae(l)
          , m = ge(l);
        if (g || m) {
            const E = () => {
                if (e.f) {
                    const v = g ? h(l) ? f[l] : u[l] : l.value;
                    o ? ee(v) && ka(v, s) : ee(v) ? v.includes(s) || v.push(s) : g ? (u[l] = [s],
                    h(l) && (f[l] = u[l])) : (l.value = [s],
                    e.k && (u[e.k] = l.value))
                } else
                    g ? (u[l] = i,
                    h(l) && (f[l] = i)) : m && (l.value = i,
                    e.k && (u[e.k] = i))
            }
            ;
            i ? (E.id = -1,
            Be(E, n)) : E()
        }
    }
}
let Ml = !1;
const er = () => {
    Ml || (Ml = !0)
}
  , Sm = e => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject"
  , Lm = e => e.namespaceURI.includes("MathML")
  , jo = e => {
    if (e.nodeType === 1) {
        if (Sm(e))
            return "svg";
        if (Lm(e))
            return "mathml"
    }
}
  , ar = e => e.nodeType === 8;
function Am(e) {
    const {mt: t, p: n, o: {patchProp: r, createText: o, nextSibling: s, parentNode: i, remove: a, insert: l, createComment: c}} = e
      , u = (p, _) => {
        if (!_.hasChildNodes()) {
            n(null, p, _),
            as(),
            _._vnode = p;
            return
        }
        f(_.firstChild, p, null, null, null),
        as(),
        _._vnode = p
    }
      , f = (p, _, S, O, C, x=!1) => {
        x = x || !!_.dynamicChildren;
        const A = ar(p) && p.data === "["
          , k = () => m(p, _, S, O, C, A)
          , {type: H, ref: j, shapeFlag: Y, patchFlag: re} = _;
        let Q = p.nodeType;
        _.el = p,
        re === -2 && (x = !1,
        _.dynamicChildren = null);
        let B = null;
        switch (H) {
        case Cn:
            Q !== 3 ? _.children === "" ? (l(_.el = o(""), i(p), p),
            B = p) : B = k() : (p.data !== _.children && (er(),
            p.data = _.children),
            B = s(p));
            break;
        case $e:
            y(p) ? (B = s(p),
            v(_.el = p.content.firstChild, p, S)) : Q !== 8 || A ? B = k() : B = s(p);
            break;
        case _r:
            if (A && (p = s(p),
            Q = p.nodeType),
            Q === 1 || Q === 3) {
                B = p;
                const z = !_.children.length;
                for (let q = 0; q < _.staticCount; q++)
                    z && (_.children += B.nodeType === 1 ? B.outerHTML : B.data),
                    q === _.staticCount - 1 && (_.anchor = B),
                    B = s(B);
                return A ? s(B) : B
            } else
                k();
            break;
        case Ye:
            A ? B = g(p, _, S, O, C, x) : B = k();
            break;
        default:
            if (Y & 1)
                (Q !== 1 || _.type.toLowerCase() !== p.tagName.toLowerCase()) && !y(p) ? B = k() : B = d(p, _, S, O, C, x);
            else if (Y & 6) {
                _.slotScopeIds = C;
                const z = i(p);
                if (A ? B = E(p) : ar(p) && p.data === "teleport start" ? B = E(p, p.data, "teleport end") : B = s(p),
                t(_, z, null, S, O, jo(z), x),
                On(_) && !_.type.__asyncResolved) {
                    let q;
                    A ? (q = Re(Ye),
                    q.anchor = B ? B.previousSibling : z.lastChild) : q = p.nodeType === 3 ? ud("") : Re("div"),
                    q.el = p,
                    _.component.subTree = q
                }
            } else
                Y & 64 ? Q !== 8 ? B = k() : B = _.type.hydrate(p, _, S, O, C, x, e, h) : Y & 128 && (B = _.type.hydrate(p, _, S, O, jo(i(p)), C, x, e, f))
        }
        return j != null && mr(j, null, O, _),
        B
    }
      , d = (p, _, S, O, C, x) => {
        x = x || !!_.dynamicChildren;
        const {type: A, props: k, patchFlag: H, shapeFlag: j, dirs: Y, transition: re} = _
          , Q = A === "input" || A === "option";
        if (Q || H !== -1) {
            Y && Kt(_, null, S, "created");
            let B = !1;
            if (y(p)) {
                B = Qf(null, re) && S && S.vnode.props && S.vnode.props.appear;
                const q = p.content.firstChild;
                if (B) {
                    const se = q.getAttribute("class");
                    se && (q.$cls = se),
                    re.beforeEnter(q)
                }
                v(q, p, S),
                _.el = p = q
            }
            if (j & 16 && !(k && (k.innerHTML || k.textContent))) {
                let q = h(p.firstChild, _, p, S, O, C, x);
                for (; q; ) {
                    Mo(p, 1) || er();
                    const se = q;
                    q = q.nextSibling,
                    a(se)
                }
            } else if (j & 8) {
                let q = _.children;
                q[0] === `
` && (p.tagName === "PRE" || p.tagName === "TEXTAREA") && (q = q.slice(1)),
                p.textContent !== q && (Mo(p, 0) || er(),
                p.textContent = _.children)
            }
            if (k) {
                if (Q || !x || H & 48) {
                    const q = p.tagName.includes("-");
                    for (const se in k)
                        (Q && (se.endsWith("value") || se === "indeterminate") || To(se) && !dr(se) || se[0] === "." || q) && r(p, se, null, k[se], void 0, S)
                } else if (k.onClick)
                    r(p, "onClick", null, k.onClick, void 0, S);
                else if (H & 4 && Gt(k.style))
                    for (const q in k.style)
                        k.style[q]
            }
            let z;
            (z = k && k.onVnodeBeforeMount) && it(z, S, _),
            Y && Kt(_, null, S, "beforeMount"),
            ((z = k && k.onVnodeMounted) || Y || B) && sd( () => {
                z && it(z, S, _),
                B && re.enter(p),
                Y && Kt(_, null, S, "mounted")
            }
            , O)
        }
        return p.nextSibling
    }
      , h = (p, _, S, O, C, x, A) => {
        A = A || !!_.dynamicChildren;
        const k = _.children
          , H = k.length;
        for (let j = 0; j < H; j++) {
            const Y = A ? k[j] : k[j] = ht(k[j])
              , re = Y.type === Cn;
            p ? (re && !A && j + 1 < H && ht(k[j + 1]).type === Cn && (l(o(p.data.slice(Y.children.length)), S, s(p)),
            p.data = Y.children),
            p = f(p, Y, O, C, x, A)) : re && !Y.children ? l(Y.el = o(""), S) : (Mo(S, 1) || er(),
            n(null, Y, S, null, O, C, jo(S), x))
        }
        return p
    }
      , g = (p, _, S, O, C, x) => {
        const {slotScopeIds: A} = _;
        A && (C = C ? C.concat(A) : A);
        const k = i(p)
          , H = h(s(p), _, k, S, O, C, x);
        return H && ar(H) && H.data === "]" ? s(_.anchor = H) : (er(),
        l(_.anchor = c("]"), k, H),
        H)
    }
      , m = (p, _, S, O, C, x) => {
        if (Mo(p.parentElement, 1) || er(),
        _.el = null,
        x) {
            const H = E(p);
            for (; ; ) {
                const j = s(p);
                if (j && j !== H)
                    a(j);
                else
                    break
            }
        }
        const A = s(p)
          , k = i(p);
        return a(p),
        n(null, _, k, A, S, O, jo(k), C),
        S && (S.vnode.el = _.el,
        Us(S, _.el)),
        A
    }
      , E = (p, _="[", S="]") => {
        let O = 0;
        for (; p; )
            if (p = s(p),
            p && ar(p) && (p.data === _ && O++,
            p.data === S)) {
                if (O === 0)
                    return s(p);
                O--
            }
        return p
    }
      , v = (p, _, S) => {
        const O = _.parentNode;
        O && O.replaceChild(p, _);
        let C = S;
        for (; C; )
            C.vnode.el === _ && (C.vnode.el = C.subTree.el = p),
            C = C.parent
    }
      , y = p => p.nodeType === 1 && p.tagName === "TEMPLATE";
    return [u, f]
}
const Fl = "data-allow-mismatch"
  , Rm = {
    0: "text",
    1: "children",
    2: "class",
    3: "style",
    4: "attribute"
};
function Mo(e, t) {
    if (t === 0 || t === 1)
        for (; e && !e.hasAttribute(Fl); )
            e = e.parentElement;
    const n = e && e.getAttribute(Fl);
    if (n == null)
        return !1;
    if (n === "")
        return !0;
    {
        const r = n.split(",");
        return t === 0 && r.includes("children") ? !0 : r.includes(Rm[t])
    }
}
const Om = Is().requestIdleCallback || (e => setTimeout(e, 1))
  , Cm = Is().cancelIdleCallback || (e => clearTimeout(e))
  , XT = (e=1e4) => t => {
    const n = Om(t, {
        timeout: e
    });
    return () => Cm(n)
}
;
function Pm(e) {
    const {top: t, left: n, bottom: r, right: o} = e.getBoundingClientRect()
      , {innerHeight: s, innerWidth: i} = window;
    return (t > 0 && t < s || r > 0 && r < s) && (n > 0 && n < i || o > 0 && o < i)
}
const GT = e => (t, n) => {
    const r = new IntersectionObserver(o => {
        for (const s of o)
            if (s.isIntersecting) {
                r.disconnect(),
                t();
                break
            }
    }
    ,e);
    return n(o => {
        if (o instanceof Element) {
            if (Pm(o))
                return t(),
                r.disconnect(),
                !1;
            r.observe(o)
        }
    }
    ),
    () => r.disconnect()
}
;
function Im(e, t) {
    if (ar(e) && e.data === "[") {
        let n = 1
          , r = e.nextSibling;
        for (; r; ) {
            if (r.nodeType === 1) {
                if (t(r) === !1)
                    break
            } else if (ar(r))
                if (r.data === "]") {
                    if (--n === 0)
                        break
                } else
                    r.data === "[" && n++;
            r = r.nextSibling
        }
    } else
        t(e)
}
const On = e => !!e.type.__asyncLoader;
/*! #__NO_SIDE_EFFECTS__ */
function qT(e) {
    oe(e) && (e = {
        loader: e
    });
    const {loader: t, loadingComponent: n, errorComponent: r, delay: o=200, hydrate: s, timeout: i, suspensible: a=!0, onError: l} = e;
    let c = null, u, f = 0;
    const d = () => (f++,
    c = null,
    h())
      , h = () => {
        let g;
        return c || (g = c = t().catch(m => {
            if (m = m instanceof Error ? m : new Error(String(m)),
            l)
                return new Promise( (E, v) => {
                    l(m, () => E(d()), () => v(m), f + 1)
                }
                );
            throw m
        }
        ).then(m => g !== c && c ? c : (m && (m.__esModule || m[Symbol.toStringTag] === "Module") && (m = m.default),
        u = m,
        m)))
    }
    ;
    return gn({
        name: "AsyncComponentWrapper",
        __asyncLoader: h,
        __asyncHydrate(g, m, E) {
            let v = !1;
            (m.bu || (m.bu = [])).push( () => v = !0);
            const y = () => {
                v || E()
            }
              , p = s ? () => {
                const _ = s(y, S => Im(g, S));
                _ && (m.bum || (m.bum = [])).push(_)
            }
            : y;
            u ? p() : h().then( () => !m.isUnmounted && p())
        },
        get __asyncResolved() {
            return u
        },
        setup() {
            const g = Je;
            if (Wa(g),
            u)
                return () => ai(u, g);
            const m = p => {
                c = null,
                Dr(p, g, 13, !r)
            }
            ;
            if (a && g.suspense || wr)
                return h().then(p => () => ai(p, g)).catch(p => (m(p),
                () => r ? Re(r, {
                    error: p
                }) : null));
            const E = De(!1)
              , v = De()
              , y = De(!!o);
            return o && setTimeout( () => {
                y.value = !1
            }
            , o),
            i != null && setTimeout( () => {
                if (!E.value && !v.value) {
                    const p = new Error(`Async component timed out after ${i}ms.`);
                    m(p),
                    v.value = p
                }
            }
            , i),
            h().then( () => {
                E.value = !0,
                g.parent && Ao(g.parent.vnode) && g.parent.update()
            }
            ).catch(p => {
                m(p),
                v.value = p
            }
            ),
            () => {
                if (E.value && u)
                    return ai(u, g);
                if (v.value && r)
                    return Re(r, {
                        error: v.value
                    });
                if (n && !y.value)
                    return Re(n)
            }
        }
    })
}
function ai(e, t) {
    const {ref: n, props: r, children: o, ce: s} = t.vnode
      , i = Re(e, r, o);
    return i.ref = n,
    i.ce = s,
    delete t.vnode.ce,
    i
}
const Ao = e => e.type.__isKeepAlive
  , km = {
    name: "KeepAlive",
    __isKeepAlive: !0,
    props: {
        include: [String, RegExp, Array],
        exclude: [String, RegExp, Array],
        max: [String, Number]
    },
    setup(e, {slots: t}) {
        const n = Me()
          , r = n.ctx;
        if (!r.renderer)
            return () => {
                const y = t.default && t.default();
                return y && y.length === 1 ? y[0] : y
            }
            ;
        const o = new Map
          , s = new Set;
        let i = null;
        const a = n.suspense
          , {renderer: {p: l, m: c, um: u, o: {createElement: f}}} = r
          , d = f("div");
        r.activate = (y, p, _, S, O) => {
            const C = y.component;
            c(y, p, _, 0, a),
            l(C.vnode, y, p, _, C, a, S, y.slotScopeIds, O),
            Be( () => {
                C.isDeactivated = !1,
                C.a && hr(C.a);
                const x = y.props && y.props.onVnodeMounted;
                x && it(x, C.parent, y)
            }
            , a)
        }
        ,
        r.deactivate = y => {
            const p = y.component;
            fs(p.m),
            fs(p.a),
            c(y, d, null, 1, a),
            Be( () => {
                p.da && hr(p.da);
                const _ = y.props && y.props.onVnodeUnmounted;
                _ && it(_, p.parent, y),
                p.isDeactivated = !0
            }
            , a)
        }
        ;
        function h(y) {
            li(y),
            u(y, n, a, !0)
        }
        function g(y) {
            o.forEach( (p, _) => {
                const S = Yi(p.type);
                S && !y(S) && m(_)
            }
            )
        }
        function m(y) {
            const p = o.get(y);
            p && (!i || !Lt(p, i)) ? h(p) : i && li(i),
            o.delete(y),
            s.delete(y)
        }
        me( () => [e.include, e.exclude], ([y,p]) => {
            y && g(_ => Jr(y, _)),
            p && g(_ => !Jr(p, _))
        }
        , {
            flush: "post",
            deep: !0
        });
        let E = null;
        const v = () => {
            E != null && (ds(n.subTree.type) ? Be( () => {
                o.set(E, Fo(n.subTree))
            }
            , n.subTree.suspense) : o.set(E, Fo(n.subTree)))
        }
        ;
        return Dt(v),
        Ba(v),
        xr( () => {
            o.forEach(y => {
                const {subTree: p, suspense: _} = n
                  , S = Fo(p);
                if (y.type === S.type && y.key === S.key) {
                    li(S);
                    const O = S.component.da;
                    O && Be(O, _);
                    return
                }
                h(y)
            }
            )
        }
        ),
        () => {
            if (E = null,
            !t.default)
                return i = null;
            const y = t.default()
              , p = y[0];
            if (y.length > 1)
                return i = null,
                y;
            if (!Gn(p) || !(p.shapeFlag & 4) && !(p.shapeFlag & 128))
                return i = null,
                p;
            let _ = Fo(p);
            if (_.type === $e)
                return i = null,
                _;
            const S = _.type
              , O = Yi(On(_) ? _.type.__asyncResolved || {} : S)
              , {include: C, exclude: x, max: A} = e;
            if (C && (!O || !Jr(C, O)) || x && O && Jr(x, O))
                return _.shapeFlag &= -257,
                i = _,
                p;
            const k = _.key == null ? S : _.key
              , H = o.get(k);
            return _.el && (_ = zt(_),
            p.shapeFlag & 128 && (p.ssContent = _)),
            E = k,
            H ? (_.el = H.el,
            _.component = H.component,
            _.transition && Nn(_, _.transition),
            _.shapeFlag |= 512,
            s.delete(k),
            s.add(k)) : (s.add(k),
            A && s.size > parseInt(A, 10) && m(s.values().next().value)),
            _.shapeFlag |= 256,
            i = _,
            ds(p.type) ? p : _
        }
    }
}
  , JT = km;
function Jr(e, t) {
    return ee(e) ? e.some(n => Jr(n, t)) : Ae(e) ? e.split(",").includes(t) : Ip(e) ? (e.lastIndex = 0,
    e.test(t)) : !1
}
function Nf(e, t) {
    xf(e, "a", t)
}
function Df(e, t) {
    xf(e, "da", t)
}
function xf(e, t, n=Je) {
    const r = e.__wdc || (e.__wdc = () => {
        let o = n;
        for (; o; ) {
            if (o.isDeactivated)
                return;
            o = o.parent
        }
        return e()
    }
    );
    if ($s(t, r, n),
    n) {
        let o = n.parent;
        for (; o && o.parent; )
            Ao(o.parent.vnode) && Nm(r, t, n, o),
            o = o.parent
    }
}
function Nm(e, t, n, r) {
    const o = $s(t, e, r, !0);
    Ro( () => {
        ka(r[t], o)
    }
    , n)
}
function li(e) {
    e.shapeFlag &= -257,
    e.shapeFlag &= -513
}
function Fo(e) {
    return e.shapeFlag & 128 ? e.ssContent : e
}
function $s(e, t, n=Je, r=!1) {
    if (n) {
        const o = n[e] || (n[e] = [])
          , s = t.__weh || (t.__weh = (...i) => {
            cn();
            const a = Oo(n)
              , l = Pt(t, n, e, i);
            return a(),
            un(),
            l
        }
        );
        return r ? o.unshift(s) : o.push(s),
        s
    }
}
const _n = e => (t, n=Je) => {
    (!wr || e === "sp") && $s(e, (...r) => t(...r), n)
}
  , Dm = _n("bm")
  , Dt = _n("m")
  , jf = _n("bu")
  , Ba = _n("u")
  , xr = _n("bum")
  , Ro = _n("um")
  , xm = _n("sp")
  , jm = _n("rtg")
  , Mm = _n("rtc");
function Fm(e, t=Je) {
    $s("ec", e, t)
}
const Ya = "components"
  , $m = "directives";
function $l(e, t) {
    return Ka(Ya, e, !0, t) || e
}
const Mf = Symbol.for("v-ndc");
function Vm(e) {
    return Ae(e) ? Ka(Ya, e, !1) || e : e || Mf
}
function zT(e) {
    return Ka($m, e)
}
function Ka(e, t, n=!0, r=!1) {
    const o = ze || Je;
    if (o) {
        const s = o.type;
        if (e === Ya) {
            const a = Yi(s, !1);
            if (a && (a === t || a === gt(t) || a === Ps(gt(t))))
                return s
        }
        const i = Vl(o[e] || s[e], t) || Vl(o.appContext[e], t);
        return !i && r ? s : i
    }
}
function Vl(e, t) {
    return e && (e[t] || e[gt(t)] || e[Ps(gt(t))])
}
function QT(e, t, n, r) {
    let o;
    const s = n
      , i = ee(e);
    if (i || Ae(e)) {
        const a = i && Gt(e);
        let l = !1
          , c = !1;
        a && (l = !Et(e),
        c = In(e),
        e = xs(e)),
        o = new Array(e.length);
        for (let u = 0, f = e.length; u < f; u++)
            o[u] = t(l ? c ? rs(qe(e[u])) : qe(e[u]) : e[u], u, void 0, s)
    } else if (typeof e == "number") {
        o = new Array(e);
        for (let a = 0; a < e; a++)
            o[a] = t(a + 1, a, void 0, s)
    } else if (Te(e))
        if (e[Symbol.iterator])
            o = Array.from(e, (a, l) => t(a, l, void 0, s));
        else {
            const a = Object.keys(e);
            o = new Array(a.length);
            for (let l = 0, c = a.length; l < c; l++) {
                const u = a[l];
                o[l] = t(e[u], u, l, s)
            }
        }
    else
        o = [];
    return o
}
function ZT(e, t) {
    for (let n = 0; n < t.length; n++) {
        const r = t[n];
        if (ee(r))
            for (let o = 0; o < r.length; o++)
                e[r[o].name] = r[o].fn;
        else
            r && (e[r.name] = r.key ? (...o) => {
                const s = r.fn(...o);
                return s && (s.key = r.key),
                s
            }
            : r.fn)
    }
    return e
}
function Hm(e, t, n={}, r, o) {
    if (ze.ce || ze.parent && On(ze.parent) && ze.parent.ce)
        return t !== "default" && (n.name = t),
        mo(),
        hs(Ye, null, [Re("slot", n, r && r())], 64);
    let s = e[t];
    s && s._c && (s._d = !1),
    mo();
    const i = s && Ff(s(n))
      , a = n.key || i && i.key
      , l = hs(Ye, {
        key: (a && !Ct(a) ? a : `_${t}`) + (!i && r ? "_fb" : "")
    }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
    return !o && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]),
    s && s._c && (s._d = !0),
    l
}
function Ff(e) {
    return e.some(t => Gn(t) ? !(t.type === $e || t.type === Ye && !Ff(t.children)) : !0) ? e : null
}
const Fi = e => e ? fd(e) ? Ws(e) : Fi(e.parent) : null
  , no = He(Object.create(null), {
    $: e => e,
    $el: e => e.vnode.el,
    $data: e => e.data,
    $props: e => e.props,
    $attrs: e => e.attrs,
    $slots: e => e.slots,
    $refs: e => e.refs,
    $parent: e => Fi(e.parent),
    $root: e => Fi(e.root),
    $host: e => e.ce,
    $emit: e => e.emit,
    $options: e => Hf(e),
    $forceUpdate: e => e.f || (e.f = () => {
        Ha(e.update)
    }
    ),
    $nextTick: e => e.n || (e.n = kn.bind(e.proxy)),
    $watch: e => lg.bind(e)
})
  , ci = (e, t) => e !== pe && !e.__isScriptSetup && ye(e, t)
  , Um = {
    get({_: e}, t) {
        if (t === "__v_skip")
            return !0;
        const {ctx: n, setupState: r, data: o, props: s, accessCache: i, type: a, appContext: l} = e;
        let c;
        if (t[0] !== "$") {
            const h = i[t];
            if (h !== void 0)
                switch (h) {
                case 1:
                    return r[t];
                case 2:
                    return o[t];
                case 4:
                    return n[t];
                case 3:
                    return s[t]
                }
            else {
                if (ci(r, t))
                    return i[t] = 1,
                    r[t];
                if (o !== pe && ye(o, t))
                    return i[t] = 2,
                    o[t];
                if ((c = e.propsOptions[0]) && ye(c, t))
                    return i[t] = 3,
                    s[t];
                if (n !== pe && ye(n, t))
                    return i[t] = 4,
                    n[t];
                $i && (i[t] = 0)
            }
        }
        const u = no[t];
        let f, d;
        if (u)
            return t === "$attrs" && tt(e.attrs, "get", ""),
            u(e);
        if ((f = a.__cssModules) && (f = f[t]))
            return f;
        if (n !== pe && ye(n, t))
            return i[t] = 4,
            n[t];
        if (d = l.config.globalProperties,
        ye(d, t))
            return d[t]
    },
    set({_: e}, t, n) {
        const {data: r, setupState: o, ctx: s} = e;
        return ci(o, t) ? (o[t] = n,
        !0) : r !== pe && ye(r, t) ? (r[t] = n,
        !0) : ye(e.props, t) || t[0] === "$" && t.slice(1)in e ? !1 : (s[t] = n,
        !0)
    },
    has({_: {data: e, setupState: t, accessCache: n, ctx: r, appContext: o, propsOptions: s}}, i) {
        let a;
        return !!n[i] || e !== pe && ye(e, i) || ci(t, i) || (a = s[0]) && ye(a, i) || ye(r, i) || ye(no, i) || ye(o.config.globalProperties, i)
    },
    defineProperty(e, t, n) {
        return n.get != null ? e._.accessCache[t] = 0 : ye(n, "value") && this.set(e, t, n.value, null),
        Reflect.defineProperty(e, t, n)
    }
};
function eS() {
    return $f().slots
}
function tS() {
    return $f().attrs
}
function $f(e) {
    const t = Me();
    return t.setupContext || (t.setupContext = hd(t))
}
function cs(e) {
    return ee(e) ? e.reduce( (t, n) => (t[n] = null,
    t), {}) : e
}
function nS(e, t) {
    return !e || !t ? e || t : ee(e) && ee(t) ? e.concat(t) : He({}, cs(e), cs(t))
}
let $i = !0;
function Wm(e) {
    const t = Hf(e)
      , n = e.proxy
      , r = e.ctx;
    $i = !1,
    t.beforeCreate && Hl(t.beforeCreate, e, "bc");
    const {data: o, computed: s, methods: i, watch: a, provide: l, inject: c, created: u, beforeMount: f, mounted: d, beforeUpdate: h, updated: g, activated: m, deactivated: E, beforeDestroy: v, beforeUnmount: y, destroyed: p, unmounted: _, render: S, renderTracked: O, renderTriggered: C, errorCaptured: x, serverPrefetch: A, expose: k, inheritAttrs: H, components: j, directives: Y, filters: re} = t;
    if (c && Bm(c, r, null),
    i)
        for (const z in i) {
            const q = i[z];
            oe(q) && (r[z] = q.bind(n))
        }
    if (o) {
        const z = o.call(n, n);
        Te(z) && (e.data = wt(z))
    }
    if ($i = !0,
    s)
        for (const z in s) {
            const q = s[z]
              , se = oe(q) ? q.bind(n, n) : oe(q.get) ? q.get.bind(n, n) : Rt
              , Ue = !oe(q) && oe(q.set) ? q.set.bind(n) : Rt
              , xe = ne({
                get: se,
                set: Ue
            });
            Object.defineProperty(r, z, {
                enumerable: !0,
                configurable: !0,
                get: () => xe.value,
                set: Ke => xe.value = Ke
            })
        }
    if (a)
        for (const z in a)
            Vf(a[z], r, n, z);
    if (l) {
        const z = oe(l) ? l.call(n) : l;
        Reflect.ownKeys(z).forEach(q => {
            ro(q, z[q])
        }
        )
    }
    u && Hl(u, e, "c");
    function B(z, q) {
        ee(q) ? q.forEach(se => z(se.bind(n))) : q && z(q.bind(n))
    }
    if (B(Dm, f),
    B(Dt, d),
    B(jf, h),
    B(Ba, g),
    B(Nf, m),
    B(Df, E),
    B(Fm, x),
    B(Mm, O),
    B(jm, C),
    B(xr, y),
    B(Ro, _),
    B(xm, A),
    ee(k))
        if (k.length) {
            const z = e.exposed || (e.exposed = {});
            k.forEach(q => {
                Object.defineProperty(z, q, {
                    get: () => n[q],
                    set: se => n[q] = se,
                    enumerable: !0
                })
            }
            )
        } else
            e.exposed || (e.exposed = {});
    S && e.render === Rt && (e.render = S),
    H != null && (e.inheritAttrs = H),
    j && (e.components = j),
    Y && (e.directives = Y),
    A && Wa(e)
}
function Bm(e, t, n=Rt) {
    ee(e) && (e = Vi(e));
    for (const r in e) {
        const o = e[r];
        let s;
        Te(o) ? "default"in o ? s = nt(o.from || r, o.default, !0) : s = nt(o.from || r) : s = nt(o),
        ge(s) ? Object.defineProperty(t, r, {
            enumerable: !0,
            configurable: !0,
            get: () => s.value,
            set: i => s.value = i
        }) : t[r] = s
    }
}
function Hl(e, t, n) {
    Pt(ee(e) ? e.map(r => r.bind(t.proxy)) : e.bind(t.proxy), t, n)
}
function Vf(e, t, n, r) {
    let o = r.includes(".") ? td(n, r) : () => n[r];
    if (Ae(e)) {
        const s = t[e];
        oe(s) && me(o, s)
    } else if (oe(e))
        me(o, e.bind(n));
    else if (Te(e))
        if (ee(e))
            e.forEach(s => Vf(s, t, n, r));
        else {
            const s = oe(e.handler) ? e.handler.bind(n) : t[e.handler];
            oe(s) && me(o, s, e)
        }
}
function Hf(e) {
    const t = e.type
      , {mixins: n, extends: r} = t
      , {mixins: o, optionsCache: s, config: {optionMergeStrategies: i}} = e.appContext
      , a = s.get(t);
    let l;
    return a ? l = a : !o.length && !n && !r ? l = t : (l = {},
    o.length && o.forEach(c => us(l, c, i, !0)),
    us(l, t, i)),
    Te(t) && s.set(t, l),
    l
}
function us(e, t, n, r=!1) {
    const {mixins: o, extends: s} = t;
    s && us(e, s, n, !0),
    o && o.forEach(i => us(e, i, n, !0));
    for (const i in t)
        if (!(r && i === "expose")) {
            const a = Ym[i] || n && n[i];
            e[i] = a ? a(e[i], t[i]) : t[i]
        }
    return e
}
const Ym = {
    data: Ul,
    props: Wl,
    emits: Wl,
    methods: zr,
    computed: zr,
    beforeCreate: rt,
    created: rt,
    beforeMount: rt,
    mounted: rt,
    beforeUpdate: rt,
    updated: rt,
    beforeDestroy: rt,
    beforeUnmount: rt,
    destroyed: rt,
    unmounted: rt,
    activated: rt,
    deactivated: rt,
    errorCaptured: rt,
    serverPrefetch: rt,
    components: zr,
    directives: zr,
    watch: Xm,
    provide: Ul,
    inject: Km
};
function Ul(e, t) {
    return t ? e ? function() {
        return He(oe(e) ? e.call(this, this) : e, oe(t) ? t.call(this, this) : t)
    }
    : t : e
}
function Km(e, t) {
    return zr(Vi(e), Vi(t))
}
function Vi(e) {
    if (ee(e)) {
        const t = {};
        for (let n = 0; n < e.length; n++)
            t[e[n]] = e[n];
        return t
    }
    return e
}
function rt(e, t) {
    return e ? [...new Set([].concat(e, t))] : t
}
function zr(e, t) {
    return e ? He(Object.create(null), e, t) : t
}
function Wl(e, t) {
    return e ? ee(e) && ee(t) ? [...new Set([...e, ...t])] : He(Object.create(null), cs(e), cs(t ?? {})) : t
}
function Xm(e, t) {
    if (!e)
        return t;
    if (!t)
        return e;
    const n = He(Object.create(null), e);
    for (const r in t)
        n[r] = rt(e[r], t[r]);
    return n
}
function Uf() {
    return {
        app: null,
        config: {
            isNativeTag: Cp,
            performance: !1,
            globalProperties: {},
            optionMergeStrategies: {},
            errorHandler: void 0,
            warnHandler: void 0,
            compilerOptions: {}
        },
        mixins: [],
        components: {},
        directives: {},
        provides: Object.create(null),
        optionsCache: new WeakMap,
        propsCache: new WeakMap,
        emitsCache: new WeakMap
    }
}
let Gm = 0;
function qm(e, t) {
    return function(r, o=null) {
        oe(r) || (r = He({}, r)),
        o != null && !Te(o) && (o = null);
        const s = Uf()
          , i = new WeakSet
          , a = [];
        let l = !1;
        const c = s.app = {
            _uid: Gm++,
            _component: r,
            _props: o,
            _container: null,
            _context: s,
            _instance: null,
            version: Ig,
            get config() {
                return s.config
            },
            set config(u) {},
            use(u, ...f) {
                return i.has(u) || (u && oe(u.install) ? (i.add(u),
                u.install(c, ...f)) : oe(u) && (i.add(u),
                u(c, ...f))),
                c
            },
            mixin(u) {
                return s.mixins.includes(u) || s.mixins.push(u),
                c
            },
            component(u, f) {
                return f ? (s.components[u] = f,
                c) : s.components[u]
            },
            directive(u, f) {
                return f ? (s.directives[u] = f,
                c) : s.directives[u]
            },
            mount(u, f, d) {
                if (!l) {
                    const h = c._ceVNode || Re(r, o);
                    return h.appContext = s,
                    d === !0 ? d = "svg" : d === !1 && (d = void 0),
                    f && t ? t(h, u) : e(h, u, d),
                    l = !0,
                    c._container = u,
                    u.__vue_app__ = c,
                    Ws(h.component)
                }
            },
            onUnmount(u) {
                a.push(u)
            },
            unmount() {
                l && (Pt(a, c._instance, 16),
                e(null, c._container),
                delete c._container.__vue_app__)
            },
            provide(u, f) {
                return s.provides[u] = f,
                c
            },
            runWithContext(u) {
                const f = Xn;
                Xn = c;
                try {
                    return u()
                } finally {
                    Xn = f
                }
            }
        };
        return c
    }
}
let Xn = null;
function ro(e, t) {
    if (Je) {
        let n = Je.provides;
        const r = Je.parent && Je.parent.provides;
        r === n && (n = Je.provides = Object.create(r)),
        n[e] = t
    }
}
function nt(e, t, n=!1) {
    const r = Me();
    if (r || Xn) {
        let o = Xn ? Xn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
        if (o && e in o)
            return o[e];
        if (arguments.length > 1)
            return n && oe(t) ? t.call(r && r.proxy) : t
    }
}
function zn() {
    return !!(Me() || Xn)
}
const Wf = {}
  , Bf = () => Object.create(Wf)
  , Yf = e => Object.getPrototypeOf(e) === Wf;
function Jm(e, t, n, r=!1) {
    const o = {}
      , s = Bf();
    e.propsDefaults = Object.create(null),
    Kf(e, t, o, s);
    for (const i in e.propsOptions[0])
        i in o || (o[i] = void 0);
    n ? e.props = r ? o : ir(o) : e.type.props ? e.props = o : e.props = s,
    e.attrs = s
}
function zm(e, t, n, r) {
    const {props: o, attrs: s, vnode: {patchFlag: i}} = e
      , a = ce(o)
      , [l] = e.propsOptions;
    let c = !1;
    if ((r || i > 0) && !(i & 16)) {
        if (i & 8) {
            const u = e.vnode.dynamicProps;
            for (let f = 0; f < u.length; f++) {
                let d = u[f];
                if (Hs(e.emitsOptions, d))
                    continue;
                const h = t[d];
                if (l)
                    if (ye(s, d))
                        h !== s[d] && (s[d] = h,
                        c = !0);
                    else {
                        const g = gt(d);
                        o[g] = Hi(l, a, g, h, e, !1)
                    }
                else
                    h !== s[d] && (s[d] = h,
                    c = !0)
            }
        }
    } else {
        Kf(e, t, o, s) && (c = !0);
        let u;
        for (const f in a)
            (!t || !ye(t, f) && ((u = mn(f)) === f || !ye(t, u))) && (l ? n && (n[f] !== void 0 || n[u] !== void 0) && (o[f] = Hi(l, a, f, void 0, e, !0)) : delete o[f]);
        if (s !== a)
            for (const f in s)
                (!t || !ye(t, f)) && (delete s[f],
                c = !0)
    }
    c && rn(e.attrs, "set", "")
}
function Kf(e, t, n, r) {
    const [o,s] = e.propsOptions;
    let i = !1, a;
    if (t)
        for (let l in t) {
            if (dr(l))
                continue;
            const c = t[l];
            let u;
            o && ye(o, u = gt(l)) ? !s || !s.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : Hs(e.emitsOptions, l) || (!(l in r) || c !== r[l]) && (r[l] = c,
            i = !0)
        }
    if (s) {
        const l = ce(n)
          , c = a || pe;
        for (let u = 0; u < s.length; u++) {
            const f = s[u];
            n[f] = Hi(o, l, f, c[f], e, !ye(c, f))
        }
    }
    return i
}
function Hi(e, t, n, r, o, s) {
    const i = e[n];
    if (i != null) {
        const a = ye(i, "default");
        if (a && r === void 0) {
            const l = i.default;
            if (i.type !== Function && !i.skipFactory && oe(l)) {
                const {propsDefaults: c} = o;
                if (n in c)
                    r = c[n];
                else {
                    const u = Oo(o);
                    r = c[n] = l.call(null, t),
                    u()
                }
            } else
                r = l;
            o.ce && o.ce._setProp(n, r)
        }
        i[0] && (s && !a ? r = !1 : i[1] && (r === "" || r === mn(n)) && (r = !0))
    }
    return r
}
const Qm = new WeakMap;
function Xf(e, t, n=!1) {
    const r = n ? Qm : t.propsCache
      , o = r.get(e);
    if (o)
        return o;
    const s = e.props
      , i = {}
      , a = [];
    let l = !1;
    if (!oe(e)) {
        const u = f => {
            l = !0;
            const [d,h] = Xf(f, t, !0);
            He(i, d),
            h && a.push(...h)
        }
        ;
        !n && t.mixins.length && t.mixins.forEach(u),
        e.extends && u(e.extends),
        e.mixins && e.mixins.forEach(u)
    }
    if (!s && !l)
        return Te(e) && r.set(e, ur),
        ur;
    if (ee(s))
        for (let u = 0; u < s.length; u++) {
            const f = gt(s[u]);
            Bl(f) && (i[f] = pe)
        }
    else if (s)
        for (const u in s) {
            const f = gt(u);
            if (Bl(f)) {
                const d = s[u]
                  , h = i[f] = ee(d) || oe(d) ? {
                    type: d
                } : He({}, d)
                  , g = h.type;
                let m = !1
                  , E = !0;
                if (ee(g))
                    for (let v = 0; v < g.length; ++v) {
                        const y = g[v]
                          , p = oe(y) && y.name;
                        if (p === "Boolean") {
                            m = !0;
                            break
                        } else
                            p === "String" && (E = !1)
                    }
                else
                    m = oe(g) && g.name === "Boolean";
                h[0] = m,
                h[1] = E,
                (m || ye(h, "default")) && a.push(f)
            }
        }
    const c = [i, a];
    return Te(e) && r.set(e, c),
    c
}
function Bl(e) {
    return e[0] !== "$" && !dr(e)
}
const Xa = e => e === "_" || e === "__" || e === "_ctx" || e === "$stable"
  , Ga = e => ee(e) ? e.map(ht) : [ht(e)]
  , Zm = (e, t, n) => {
    if (t._n)
        return t;
    const r = Tf( (...o) => Ga(t(...o)), n);
    return r._c = !1,
    r
}
  , Gf = (e, t, n) => {
    const r = e._ctx;
    for (const o in e) {
        if (Xa(o))
            continue;
        const s = e[o];
        if (oe(s))
            t[o] = Zm(o, s, r);
        else if (s != null) {
            const i = Ga(s);
            t[o] = () => i
        }
    }
}
  , qf = (e, t) => {
    const n = Ga(t);
    e.slots.default = () => n
}
  , Jf = (e, t, n) => {
    for (const r in t)
        (n || !Xa(r)) && (e[r] = t[r])
}
  , eg = (e, t, n) => {
    const r = e.slots = Bf();
    if (e.vnode.shapeFlag & 32) {
        const o = t.__;
        o && ki(r, "__", o, !0);
        const s = t._;
        s ? (Jf(r, t, n),
        n && ki(r, "_", s, !0)) : Gf(t, r)
    } else
        t && qf(e, t)
}
  , tg = (e, t, n) => {
    const {vnode: r, slots: o} = e;
    let s = !0
      , i = pe;
    if (r.shapeFlag & 32) {
        const a = t._;
        a ? n && a === 1 ? s = !1 : Jf(o, t, n) : (s = !t.$stable,
        Gf(t, o)),
        i = t
    } else
        t && (qf(e, t),
        i = {
            default: 1
        });
    if (s)
        for (const a in o)
            !Xa(a) && i[a] == null && delete o[a]
}
  , Be = sd;
function ng(e) {
    return zf(e)
}
function rg(e) {
    return zf(e, Am)
}
function zf(e, t) {
    const n = Is();
    n.__VUE__ = !0;
    const {insert: r, remove: o, patchProp: s, createElement: i, createText: a, createComment: l, setText: c, setElementText: u, parentNode: f, nextSibling: d, setScopeId: h=Rt, insertStaticContent: g} = e
      , m = (w, L, I, U=null, M=null, b=null, T=void 0, P=null, D=!!L.dynamicChildren) => {
        if (w === L)
            return;
        w && !Lt(w, L) && (U = V(w),
        Ke(w, M, b, !0),
        w = null),
        L.patchFlag === -2 && (D = !1,
        L.dynamicChildren = null);
        const {type: $, ref: W, shapeFlag: R} = L;
        switch ($) {
        case Cn:
            E(w, L, I, U);
            break;
        case $e:
            v(w, L, I, U);
            break;
        case _r:
            w == null && y(L, I, U, T);
            break;
        case Ye:
            j(w, L, I, U, M, b, T, P, D);
            break;
        default:
            R & 1 ? S(w, L, I, U, M, b, T, P, D) : R & 6 ? Y(w, L, I, U, M, b, T, P, D) : (R & 64 || R & 128) && $.process(w, L, I, U, M, b, T, P, D, Z)
        }
        W != null && M ? mr(W, w && w.ref, b, L || w, !L) : W == null && w && w.ref != null && mr(w.ref, null, b, w, !0)
    }
      , E = (w, L, I, U) => {
        if (w == null)
            r(L.el = a(L.children), I, U);
        else {
            const M = L.el = w.el;
            L.children !== w.children && c(M, L.children)
        }
    }
      , v = (w, L, I, U) => {
        w == null ? r(L.el = l(L.children || ""), I, U) : L.el = w.el
    }
      , y = (w, L, I, U) => {
        [w.el,w.anchor] = g(w.children, L, I, U, w.el, w.anchor)
    }
      , p = ({el: w, anchor: L}, I, U) => {
        let M;
        for (; w && w !== L; )
            M = d(w),
            r(w, I, U),
            w = M;
        r(L, I, U)
    }
      , _ = ({el: w, anchor: L}) => {
        let I;
        for (; w && w !== L; )
            I = d(w),
            o(w),
            w = I;
        o(L)
    }
      , S = (w, L, I, U, M, b, T, P, D) => {
        L.type === "svg" ? T = "svg" : L.type === "math" && (T = "mathml"),
        w == null ? O(L, I, U, M, b, T, P, D) : A(w, L, M, b, T, P, D)
    }
      , O = (w, L, I, U, M, b, T, P) => {
        let D, $;
        const {props: W, shapeFlag: R, transition: N, dirs: G} = w;
        if (D = w.el = i(w.type, b, W && W.is, W),
        R & 8 ? u(D, w.children) : R & 16 && x(w.children, D, null, U, M, ui(w, b), T, P),
        G && Kt(w, null, U, "created"),
        C(D, w, w.scopeId, T, U),
        W) {
            for (const ue in W)
                ue !== "value" && !dr(ue) && s(D, ue, null, W[ue], b, U);
            "value"in W && s(D, "value", null, W.value, b),
            ($ = W.onVnodeBeforeMount) && it($, U, w)
        }
        G && Kt(w, null, U, "beforeMount");
        const te = Qf(M, N);
        te && N.beforeEnter(D),
        r(D, L, I),
        (($ = W && W.onVnodeMounted) || te || G) && Be( () => {
            $ && it($, U, w),
            te && N.enter(D),
            G && Kt(w, null, U, "mounted")
        }
        , M)
    }
      , C = (w, L, I, U, M) => {
        if (I && h(w, I),
        U)
            for (let b = 0; b < U.length; b++)
                h(w, U[b]);
        if (M) {
            let b = M.subTree;
            if (L === b || ds(b.type) && (b.ssContent === L || b.ssFallback === L)) {
                const T = M.vnode;
                C(w, T, T.scopeId, T.slotScopeIds, M.parent)
            }
        }
    }
      , x = (w, L, I, U, M, b, T, P, D=0) => {
        for (let $ = D; $ < w.length; $++) {
            const W = w[$] = P ? Ln(w[$]) : ht(w[$]);
            m(null, W, L, I, U, M, b, T, P)
        }
    }
      , A = (w, L, I, U, M, b, T) => {
        const P = L.el = w.el;
        let {patchFlag: D, dynamicChildren: $, dirs: W} = L;
        D |= w.patchFlag & 16;
        const R = w.props || pe
          , N = L.props || pe;
        let G;
        if (I && $n(I, !1),
        (G = N.onVnodeBeforeUpdate) && it(G, I, L, w),
        W && Kt(L, w, I, "beforeUpdate"),
        I && $n(I, !0),
        (R.innerHTML && N.innerHTML == null || R.textContent && N.textContent == null) && u(P, ""),
        $ ? k(w.dynamicChildren, $, P, I, U, ui(L, M), b) : T || q(w, L, P, null, I, U, ui(L, M), b, !1),
        D > 0) {
            if (D & 16)
                H(P, R, N, I, M);
            else if (D & 2 && R.class !== N.class && s(P, "class", null, N.class, M),
            D & 4 && s(P, "style", R.style, N.style, M),
            D & 8) {
                const te = L.dynamicProps;
                for (let ue = 0; ue < te.length; ue++) {
                    const fe = te[ue]
                      , je = R[fe]
                      , Xe = N[fe];
                    (Xe !== je || fe === "value") && s(P, fe, je, Xe, M, I)
                }
            }
            D & 1 && w.children !== L.children && u(P, L.children)
        } else
            !T && $ == null && H(P, R, N, I, M);
        ((G = N.onVnodeUpdated) || W) && Be( () => {
            G && it(G, I, L, w),
            W && Kt(L, w, I, "updated")
        }
        , U)
    }
      , k = (w, L, I, U, M, b, T) => {
        for (let P = 0; P < L.length; P++) {
            const D = w[P]
              , $ = L[P]
              , W = D.el && (D.type === Ye || !Lt(D, $) || D.shapeFlag & 198) ? f(D.el) : I;
            m(D, $, W, null, U, M, b, T, !0)
        }
    }
      , H = (w, L, I, U, M) => {
        if (L !== I) {
            if (L !== pe)
                for (const b in L)
                    !dr(b) && !(b in I) && s(w, b, L[b], null, M, U);
            for (const b in I) {
                if (dr(b))
                    continue;
                const T = I[b]
                  , P = L[b];
                T !== P && b !== "value" && s(w, b, P, T, M, U)
            }
            "value"in I && s(w, "value", L.value, I.value, M)
        }
    }
      , j = (w, L, I, U, M, b, T, P, D) => {
        const $ = L.el = w ? w.el : a("")
          , W = L.anchor = w ? w.anchor : a("");
        let {patchFlag: R, dynamicChildren: N, slotScopeIds: G} = L;
        G && (P = P ? P.concat(G) : G),
        w == null ? (r($, I, U),
        r(W, I, U),
        x(L.children || [], I, W, M, b, T, P, D)) : R > 0 && R & 64 && N && w.dynamicChildren ? (k(w.dynamicChildren, N, I, M, b, T, P),
        (L.key != null || M && L === M.subTree) && qa(w, L, !0)) : q(w, L, I, W, M, b, T, P, D)
    }
      , Y = (w, L, I, U, M, b, T, P, D) => {
        L.slotScopeIds = P,
        w == null ? L.shapeFlag & 512 ? M.ctx.activate(L, I, U, T, D) : re(L, I, U, M, b, T, D) : Q(w, L, D)
    }
      , re = (w, L, I, U, M, b, T) => {
        const P = w.component = Ag(w, U, M);
        if (Ao(w) && (P.ctx.renderer = Z),
        Rg(P, !1, T),
        P.asyncDep) {
            if (M && M.registerDep(P, B, T),
            !w.el) {
                const D = P.subTree = Re($e);
                v(null, D, L, I),
                w.placeholder = D.el
            }
        } else
            B(P, w, L, I, M, b, T)
    }
      , Q = (w, L, I) => {
        const U = L.component = w.component;
        if (hg(w, L, I))
            if (U.asyncDep && !U.asyncResolved) {
                z(U, L, I);
                return
            } else
                U.next = L,
                U.update();
        else
            L.el = w.el,
            U.vnode = L
    }
      , B = (w, L, I, U, M, b, T) => {
        const P = () => {
            if (w.isMounted) {
                let {next: R, bu: N, u: G, parent: te, vnode: ue} = w;
                {
                    const ft = Zf(w);
                    if (ft) {
                        R && (R.el = ue.el,
                        z(w, R, T)),
                        ft.asyncDep.then( () => {
                            w.isUnmounted || P()
                        }
                        );
                        return
                    }
                }
                let fe = R, je;
                $n(w, !1),
                R ? (R.el = ue.el,
                z(w, R, T)) : R = ue,
                N && hr(N),
                (je = R.props && R.props.onVnodeBeforeUpdate) && it(je, te, R, ue),
                $n(w, !0);
                const Xe = fi(w)
                  , vt = w.subTree;
                w.subTree = Xe,
                m(vt, Xe, f(vt.el), V(vt), w, M, b),
                R.el = Xe.el,
                fe === null && Us(w, Xe.el),
                G && Be(G, M),
                (je = R.props && R.props.onVnodeUpdated) && Be( () => it(je, te, R, ue), M)
            } else {
                let R;
                const {el: N, props: G} = L
                  , {bm: te, m: ue, parent: fe, root: je, type: Xe} = w
                  , vt = On(L);
                if ($n(w, !1),
                te && hr(te),
                !vt && (R = G && G.onVnodeBeforeMount) && it(R, fe, L),
                $n(w, !0),
                N && Ee) {
                    const ft = () => {
                        w.subTree = fi(w),
                        Ee(N, w.subTree, w, M, null)
                    }
                    ;
                    vt && Xe.__asyncHydrate ? Xe.__asyncHydrate(N, w, ft) : ft()
                } else {
                    je.ce && je.ce._def.shadowRoot !== !1 && je.ce._injectChildStyle(Xe);
                    const ft = w.subTree = fi(w);
                    m(null, ft, I, U, w, M, b),
                    L.el = ft.el
                }
                if (ue && Be(ue, M),
                !vt && (R = G && G.onVnodeMounted)) {
                    const ft = L;
                    Be( () => it(R, fe, ft), M)
                }
                (L.shapeFlag & 256 || fe && On(fe.vnode) && fe.vnode.shapeFlag & 256) && w.a && Be(w.a, M),
                w.isMounted = !0,
                L = I = U = null
            }
        }
        ;
        w.scope.on();
        const D = w.effect = new Qu(P);
        w.scope.off();
        const $ = w.update = D.run.bind(D)
          , W = w.job = D.runIfDirty.bind(D);
        W.i = w,
        W.id = w.uid,
        D.scheduler = () => Ha(W),
        $n(w, !0),
        $()
    }
      , z = (w, L, I) => {
        L.component = w;
        const U = w.vnode.props;
        w.vnode = L,
        w.next = null,
        zm(w, L.props, U, I),
        tg(w, L.children, I),
        cn(),
        kl(w),
        un()
    }
      , q = (w, L, I, U, M, b, T, P, D=!1) => {
        const $ = w && w.children
          , W = w ? w.shapeFlag : 0
          , R = L.children
          , {patchFlag: N, shapeFlag: G} = L;
        if (N > 0) {
            if (N & 128) {
                Ue($, R, I, U, M, b, T, P, D);
                return
            } else if (N & 256) {
                se($, R, I, U, M, b, T, P, D);
                return
            }
        }
        G & 8 ? (W & 16 && Qe($, M, b),
        R !== $ && u(I, R)) : W & 16 ? G & 16 ? Ue($, R, I, U, M, b, T, P, D) : Qe($, M, b, !0) : (W & 8 && u(I, ""),
        G & 16 && x(R, I, U, M, b, T, P, D))
    }
      , se = (w, L, I, U, M, b, T, P, D) => {
        w = w || ur,
        L = L || ur;
        const $ = w.length
          , W = L.length
          , R = Math.min($, W);
        let N;
        for (N = 0; N < R; N++) {
            const G = L[N] = D ? Ln(L[N]) : ht(L[N]);
            m(w[N], G, I, null, M, b, T, P, D)
        }
        $ > W ? Qe(w, M, b, !0, !1, R) : x(L, I, U, M, b, T, P, D, R)
    }
      , Ue = (w, L, I, U, M, b, T, P, D) => {
        let $ = 0;
        const W = L.length;
        let R = w.length - 1
          , N = W - 1;
        for (; $ <= R && $ <= N; ) {
            const G = w[$]
              , te = L[$] = D ? Ln(L[$]) : ht(L[$]);
            if (Lt(G, te))
                m(G, te, I, null, M, b, T, P, D);
            else
                break;
            $++
        }
        for (; $ <= R && $ <= N; ) {
            const G = w[R]
              , te = L[N] = D ? Ln(L[N]) : ht(L[N]);
            if (Lt(G, te))
                m(G, te, I, null, M, b, T, P, D);
            else
                break;
            R--,
            N--
        }
        if ($ > R) {
            if ($ <= N) {
                const G = N + 1
                  , te = G < W ? L[G].el : U;
                for (; $ <= N; )
                    m(null, L[$] = D ? Ln(L[$]) : ht(L[$]), I, te, M, b, T, P, D),
                    $++
            }
        } else if ($ > N)
            for (; $ <= R; )
                Ke(w[$], M, b, !0),
                $++;
        else {
            const G = $
              , te = $
              , ue = new Map;
            for ($ = te; $ <= N; $++) {
                const dt = L[$] = D ? Ln(L[$]) : ht(L[$]);
                dt.key != null && ue.set(dt.key, $)
            }
            let fe, je = 0;
            const Xe = N - te + 1;
            let vt = !1
              , ft = 0;
            const Ur = new Array(Xe);
            for ($ = 0; $ < Xe; $++)
                Ur[$] = 0;
            for ($ = G; $ <= R; $++) {
                const dt = w[$];
                if (je >= Xe) {
                    Ke(dt, M, b, !0);
                    continue
                }
                let Ft;
                if (dt.key != null)
                    Ft = ue.get(dt.key);
                else
                    for (fe = te; fe <= N; fe++)
                        if (Ur[fe - te] === 0 && Lt(dt, L[fe])) {
                            Ft = fe;
                            break
                        }
                Ft === void 0 ? Ke(dt, M, b, !0) : (Ur[Ft - te] = $ + 1,
                Ft >= ft ? ft = Ft : vt = !0,
                m(dt, L[Ft], I, null, M, b, T, P, D),
                je++)
            }
            const Tl = vt ? og(Ur) : ur;
            for (fe = Tl.length - 1,
            $ = Xe - 1; $ >= 0; $--) {
                const dt = te + $
                  , Ft = L[dt]
                  , Sl = L[dt + 1]
                  , Ll = dt + 1 < W ? Sl.el || Sl.placeholder : U;
                Ur[$] === 0 ? m(null, Ft, I, Ll, M, b, T, P, D) : vt && (fe < 0 || $ !== Tl[fe] ? xe(Ft, I, Ll, 2) : fe--)
            }
        }
    }
      , xe = (w, L, I, U, M=null) => {
        const {el: b, type: T, transition: P, children: D, shapeFlag: $} = w;
        if ($ & 6) {
            xe(w.component.subTree, L, I, U);
            return
        }
        if ($ & 128) {
            w.suspense.move(L, I, U);
            return
        }
        if ($ & 64) {
            T.move(w, L, I, Z);
            return
        }
        if (T === Ye) {
            r(b, L, I);
            for (let R = 0; R < D.length; R++)
                xe(D[R], L, I, U);
            r(w.anchor, L, I);
            return
        }
        if (T === _r) {
            p(w, L, I);
            return
        }
        if (U !== 2 && $ & 1 && P)
            if (U === 0)
                P.beforeEnter(b),
                r(b, L, I),
                Be( () => P.enter(b), M);
            else {
                const {leave: R, delayLeave: N, afterLeave: G} = P
                  , te = () => {
                    w.ctx.isUnmounted ? o(b) : r(b, L, I)
                }
                  , ue = () => {
                    R(b, () => {
                        te(),
                        G && G()
                    }
                    )
                }
                ;
                N ? N(b, te, ue) : ue()
            }
        else
            r(b, L, I)
    }
      , Ke = (w, L, I, U=!1, M=!1) => {
        const {type: b, props: T, ref: P, children: D, dynamicChildren: $, shapeFlag: W, patchFlag: R, dirs: N, cacheIndex: G} = w;
        if (R === -2 && (M = !1),
        P != null && (cn(),
        mr(P, null, I, w, !0),
        un()),
        G != null && (L.renderCache[G] = void 0),
        W & 256) {
            L.ctx.deactivate(w);
            return
        }
        const te = W & 1 && N
          , ue = !On(w);
        let fe;
        if (ue && (fe = T && T.onVnodeBeforeUnmount) && it(fe, L, w),
        W & 6)
            Mt(w.component, I, U);
        else {
            if (W & 128) {
                w.suspense.unmount(I, U);
                return
            }
            te && Kt(w, null, L, "beforeUnmount"),
            W & 64 ? w.type.remove(w, L, I, Z, U) : $ && !$.hasOnce && (b !== Ye || R > 0 && R & 64) ? Qe($, L, I, !1, !0) : (b === Ye && R & 384 || !M && W & 16) && Qe(D, L, I),
            U && xt(w)
        }
        (ue && (fe = T && T.onVnodeUnmounted) || te) && Be( () => {
            fe && it(fe, L, w),
            te && Kt(w, null, L, "unmounted")
        }
        , I)
    }
      , xt = w => {
        const {type: L, el: I, anchor: U, transition: M} = w;
        if (L === Ye) {
            jt(I, U);
            return
        }
        if (L === _r) {
            _(w);
            return
        }
        const b = () => {
            o(I),
            M && !M.persisted && M.afterLeave && M.afterLeave()
        }
        ;
        if (w.shapeFlag & 1 && M && !M.persisted) {
            const {leave: T, delayLeave: P} = M
              , D = () => T(I, b);
            P ? P(w.el, b, D) : D()
        } else
            b()
    }
      , jt = (w, L) => {
        let I;
        for (; w !== L; )
            I = d(w),
            o(w),
            w = I;
        o(L)
    }
      , Mt = (w, L, I) => {
        const {bum: U, scope: M, job: b, subTree: T, um: P, m: D, a: $, parent: W, slots: {__: R}} = w;
        fs(D),
        fs($),
        U && hr(U),
        W && ee(R) && R.forEach(N => {
            W.renderCache[N] = void 0
        }
        ),
        M.stop(),
        b && (b.flags |= 8,
        Ke(T, w, L, I)),
        P && Be(P, L),
        Be( () => {
            w.isUnmounted = !0
        }
        , L),
        L && L.pendingBranch && !L.isUnmounted && w.asyncDep && !w.asyncResolved && w.suspenseId === L.pendingId && (L.deps--,
        L.deps === 0 && L.resolve())
    }
      , Qe = (w, L, I, U=!1, M=!1, b=0) => {
        for (let T = b; T < w.length; T++)
            Ke(w[T], L, I, U, M)
    }
      , V = w => {
        if (w.shapeFlag & 6)
            return V(w.component.subTree);
        if (w.shapeFlag & 128)
            return w.suspense.next();
        const L = d(w.anchor || w.el)
          , I = L && L[Sf];
        return I ? d(I) : L
    }
    ;
    let J = !1;
    const X = (w, L, I) => {
        w == null ? L._vnode && Ke(L._vnode, null, null, !0) : m(L._vnode || null, w, L, null, null, null, I),
        L._vnode = w,
        J || (J = !0,
        kl(),
        as(),
        J = !1)
    }
      , Z = {
        p: m,
        um: Ke,
        m: xe,
        r: xt,
        mt: re,
        mc: x,
        pc: q,
        pbc: k,
        n: V,
        o: e
    };
    let le, Ee;
    return t && ([le,Ee] = t(Z)),
    {
        render: X,
        hydrate: le,
        createApp: qm(X, le)
    }
}
function ui({type: e, props: t}, n) {
    return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n
}
function $n({effect: e, job: t}, n) {
    n ? (e.flags |= 32,
    t.flags |= 4) : (e.flags &= -33,
    t.flags &= -5)
}
function Qf(e, t) {
    return (!e || e && !e.pendingBranch) && t && !t.persisted
}
function qa(e, t, n=!1) {
    const r = e.children
      , o = t.children;
    if (ee(r) && ee(o))
        for (let s = 0; s < r.length; s++) {
            const i = r[s];
            let a = o[s];
            a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = o[s] = Ln(o[s]),
            a.el = i.el),
            !n && a.patchFlag !== -2 && qa(i, a)),
            a.type === Cn && (a.el = i.el),
            a.type === $e && !a.el && (a.el = i.el)
        }
}
function og(e) {
    const t = e.slice()
      , n = [0];
    let r, o, s, i, a;
    const l = e.length;
    for (r = 0; r < l; r++) {
        const c = e[r];
        if (c !== 0) {
            if (o = n[n.length - 1],
            e[o] < c) {
                t[r] = o,
                n.push(r);
                continue
            }
            for (s = 0,
            i = n.length - 1; s < i; )
                a = s + i >> 1,
                e[n[a]] < c ? s = a + 1 : i = a;
            c < e[n[s]] && (s > 0 && (t[r] = n[s - 1]),
            n[s] = r)
        }
    }
    for (s = n.length,
    i = n[s - 1]; s-- > 0; )
        n[s] = i,
        i = t[i];
    return n
}
function Zf(e) {
    const t = e.subTree.component;
    if (t)
        return t.asyncDep && !t.asyncResolved ? t : Zf(t)
}
function fs(e) {
    if (e)
        for (let t = 0; t < e.length; t++)
            e[t].flags |= 8
}
const sg = Symbol.for("v-scx")
  , ig = () => nt(sg);
function ed(e, t) {
    return Vs(e, null, t)
}
function ag(e, t) {
    return Vs(e, null, {
        flush: "sync"
    })
}
function me(e, t, n) {
    return Vs(e, t, n)
}
function Vs(e, t, n=pe) {
    const {immediate: r, deep: o, flush: s, once: i} = n
      , a = He({}, n)
      , l = t && r || !t && s !== "post";
    let c;
    if (wr) {
        if (s === "sync") {
            const h = ig();
            c = h.__watcherHandles || (h.__watcherHandles = [])
        } else if (!l) {
            const h = () => {}
            ;
            return h.stop = Rt,
            h.resume = Rt,
            h.pause = Rt,
            h
        }
    }
    const u = Je;
    a.call = (h, g, m) => Pt(h, u, g, m);
    let f = !1;
    s === "post" ? a.scheduler = h => {
        Be(h, u && u.suspense)
    }
    : s !== "sync" && (f = !0,
    a.scheduler = (h, g) => {
        g ? h() : Ha(h)
    }
    ),
    a.augmentJob = h => {
        t && (h.flags |= 4),
        f && (h.flags |= 2,
        u && (h.id = u.uid,
        h.i = u))
    }
    ;
    const d = vm(e, t, a);
    return wr && (c ? c.push(d) : l && d()),
    d
}
function lg(e, t, n) {
    const r = this.proxy
      , o = Ae(e) ? e.includes(".") ? td(r, e) : () => r[e] : e.bind(r, r);
    let s;
    oe(t) ? s = t : (s = t.handler,
    n = t);
    const i = Oo(this)
      , a = Vs(o, s.bind(r), n);
    return i(),
    a
}
function td(e, t) {
    const n = t.split(".");
    return () => {
        let r = e;
        for (let o = 0; o < n.length && r; o++)
            r = r[n[o]];
        return r
    }
}
function rS(e, t, n=pe) {
    const r = Me()
      , o = gt(t)
      , s = mn(t)
      , i = nd(e, o)
      , a = Va( (l, c) => {
        let u, f = pe, d;
        return ag( () => {
            const h = e[o];
            at(u, h) && (u = h,
            c())
        }
        ),
        {
            get() {
                return l(),
                n.get ? n.get(u) : u
            },
            set(h) {
                const g = n.set ? n.set(h) : h;
                if (!at(g, u) && !(f !== pe && at(h, f)))
                    return;
                const m = r.vnode.props;
                m && (t in m || o in m || s in m) && (`onUpdate:${t}`in m || `onUpdate:${o}`in m || `onUpdate:${s}`in m) || (u = h,
                c()),
                r.emit(`update:${t}`, g),
                at(h, g) && at(h, f) && !at(g, d) && c(),
                f = h,
                d = g
            }
        }
    }
    );
    return a[Symbol.iterator] = () => {
        let l = 0;
        return {
            next() {
                return l < 2 ? {
                    value: l++ ? i || pe : a,
                    done: !1
                } : {
                    done: !0
                }
            }
        }
    }
    ,
    a
}
const nd = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${gt(t)}Modifiers`] || e[`${mn(t)}Modifiers`];
function cg(e, t, ...n) {
    if (e.isUnmounted)
        return;
    const r = e.vnode.props || pe;
    let o = n;
    const s = t.startsWith("update:")
      , i = s && nd(r, t.slice(7));
    i && (i.trim && (o = n.map(u => Ae(u) ? u.trim() : u)),
    i.number && (o = n.map(Ni)));
    let a, l = r[a = ti(t)] || r[a = ti(gt(t))];
    !l && s && (l = r[a = ti(mn(t))]),
    l && Pt(l, e, 6, o);
    const c = r[a + "Once"];
    if (c) {
        if (!e.emitted)
            e.emitted = {};
        else if (e.emitted[a])
            return;
        e.emitted[a] = !0,
        Pt(c, e, 6, o)
    }
}
function rd(e, t, n=!1) {
    const r = t.emitsCache
      , o = r.get(e);
    if (o !== void 0)
        return o;
    const s = e.emits;
    let i = {}
      , a = !1;
    if (!oe(e)) {
        const l = c => {
            const u = rd(c, t, !0);
            u && (a = !0,
            He(i, u))
        }
        ;
        !n && t.mixins.length && t.mixins.forEach(l),
        e.extends && l(e.extends),
        e.mixins && e.mixins.forEach(l)
    }
    return !s && !a ? (Te(e) && r.set(e, null),
    null) : (ee(s) ? s.forEach(l => i[l] = null) : He(i, s),
    Te(e) && r.set(e, i),
    i)
}
function Hs(e, t) {
    return !e || !To(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""),
    ye(e, t[0].toLowerCase() + t.slice(1)) || ye(e, mn(t)) || ye(e, t))
}
function fi(e) {
    const {type: t, vnode: n, proxy: r, withProxy: o, propsOptions: [s], slots: i, attrs: a, emit: l, render: c, renderCache: u, props: f, data: d, setupState: h, ctx: g, inheritAttrs: m} = e
      , E = ls(e);
    let v, y;
    try {
        if (n.shapeFlag & 4) {
            const _ = o || r
              , S = _;
            v = ht(c.call(S, _, u, f, h, d, g)),
            y = a
        } else {
            const _ = t;
            v = ht(_.length > 1 ? _(f, {
                attrs: a,
                slots: i,
                emit: l
            }) : _(f, null)),
            y = t.props ? a : fg(a)
        }
    } catch (_) {
        oo.length = 0,
        Dr(_, e, 1),
        v = Re($e)
    }
    let p = v;
    if (y && m !== !1) {
        const _ = Object.keys(y)
          , {shapeFlag: S} = p;
        _.length && S & 7 && (s && _.some(Ia) && (y = dg(y, s)),
        p = zt(p, y, !1, !0))
    }
    return n.dirs && (p = zt(p, null, !1, !0),
    p.dirs = p.dirs ? p.dirs.concat(n.dirs) : n.dirs),
    n.transition && Nn(p, n.transition),
    v = p,
    ls(E),
    v
}
function ug(e, t=!0) {
    let n;
    for (let r = 0; r < e.length; r++) {
        const o = e[r];
        if (Gn(o)) {
            if (o.type !== $e || o.children === "v-if") {
                if (n)
                    return;
                n = o
            }
        } else
            return
    }
    return n
}
const fg = e => {
    let t;
    for (const n in e)
        (n === "class" || n === "style" || To(n)) && ((t || (t = {}))[n] = e[n]);
    return t
}
  , dg = (e, t) => {
    const n = {};
    for (const r in e)
        (!Ia(r) || !(r.slice(9)in t)) && (n[r] = e[r]);
    return n
}
;
function hg(e, t, n) {
    const {props: r, children: o, component: s} = e
      , {props: i, children: a, patchFlag: l} = t
      , c = s.emitsOptions;
    if (t.dirs || t.transition)
        return !0;
    if (n && l >= 0) {
        if (l & 1024)
            return !0;
        if (l & 16)
            return r ? Yl(r, i, c) : !!i;
        if (l & 8) {
            const u = t.dynamicProps;
            for (let f = 0; f < u.length; f++) {
                const d = u[f];
                if (i[d] !== r[d] && !Hs(c, d))
                    return !0
            }
        }
    } else
        return (o || a) && (!a || !a.$stable) ? !0 : r === i ? !1 : r ? i ? Yl(r, i, c) : !0 : !!i;
    return !1
}
function Yl(e, t, n) {
    const r = Object.keys(t);
    if (r.length !== Object.keys(e).length)
        return !0;
    for (let o = 0; o < r.length; o++) {
        const s = r[o];
        if (t[s] !== e[s] && !Hs(n, s))
            return !0
    }
    return !1
}
function Us({vnode: e, parent: t}, n) {
    for (; t; ) {
        const r = t.subTree;
        if (r.suspense && r.suspense.activeBranch === e && (r.el = e.el),
        r === e)
            (e = t.vnode).el = n,
            t = t.parent;
        else
            break
    }
}
const ds = e => e.__isSuspense;
let Ui = 0;
const pg = {
    name: "Suspense",
    __isSuspense: !0,
    process(e, t, n, r, o, s, i, a, l, c) {
        if (e == null)
            mg(t, n, r, o, s, i, a, l, c);
        else {
            if (s && s.deps > 0 && !e.suspense.isInFallback) {
                t.suspense = e.suspense,
                t.suspense.vnode = t,
                t.el = e.el;
                return
            }
            gg(e, t, n, r, o, i, a, l, c)
        }
    },
    hydrate: _g,
    normalize: vg
}
  , oS = pg;
function po(e, t) {
    const n = e.props && e.props[t];
    oe(n) && n()
}
function mg(e, t, n, r, o, s, i, a, l) {
    const {p: c, o: {createElement: u}} = l
      , f = u("div")
      , d = e.suspense = od(e, o, r, t, f, n, s, i, a, l);
    c(null, d.pendingBranch = e.ssContent, f, null, r, d, s, i),
    d.deps > 0 ? (po(e, "onPending"),
    po(e, "onFallback"),
    c(null, e.ssFallback, t, n, r, null, s, i),
    gr(d, e.ssFallback)) : d.resolve(!1, !0)
}
function gg(e, t, n, r, o, s, i, a, {p: l, um: c, o: {createElement: u}}) {
    const f = t.suspense = e.suspense;
    f.vnode = t,
    t.el = e.el;
    const d = t.ssContent
      , h = t.ssFallback
      , {activeBranch: g, pendingBranch: m, isInFallback: E, isHydrating: v} = f;
    if (m)
        f.pendingBranch = d,
        Lt(d, m) ? (l(m, d, f.hiddenContainer, null, o, f, s, i, a),
        f.deps <= 0 ? f.resolve() : E && (v || (l(g, h, n, r, o, null, s, i, a),
        gr(f, h)))) : (f.pendingId = Ui++,
        v ? (f.isHydrating = !1,
        f.activeBranch = m) : c(m, o, f),
        f.deps = 0,
        f.effects.length = 0,
        f.hiddenContainer = u("div"),
        E ? (l(null, d, f.hiddenContainer, null, o, f, s, i, a),
        f.deps <= 0 ? f.resolve() : (l(g, h, n, r, o, null, s, i, a),
        gr(f, h))) : g && Lt(d, g) ? (l(g, d, n, r, o, f, s, i, a),
        f.resolve(!0)) : (l(null, d, f.hiddenContainer, null, o, f, s, i, a),
        f.deps <= 0 && f.resolve()));
    else if (g && Lt(d, g))
        l(g, d, n, r, o, f, s, i, a),
        gr(f, d);
    else if (po(t, "onPending"),
    f.pendingBranch = d,
    d.shapeFlag & 512 ? f.pendingId = d.component.suspenseId : f.pendingId = Ui++,
    l(null, d, f.hiddenContainer, null, o, f, s, i, a),
    f.deps <= 0)
        f.resolve();
    else {
        const {timeout: y, pendingId: p} = f;
        y > 0 ? setTimeout( () => {
            f.pendingId === p && f.fallback(h)
        }
        , y) : y === 0 && f.fallback(h)
    }
}
function od(e, t, n, r, o, s, i, a, l, c, u=!1) {
    const {p: f, m: d, um: h, n: g, o: {parentNode: m, remove: E}} = c;
    let v;
    const y = yg(e);
    y && t && t.pendingBranch && (v = t.pendingId,
    t.deps++);
    const p = e.props ? Xu(e.props.timeout) : void 0
      , _ = s
      , S = {
        vnode: e,
        parent: t,
        parentComponent: n,
        namespace: i,
        container: r,
        hiddenContainer: o,
        deps: 0,
        pendingId: Ui++,
        timeout: typeof p == "number" ? p : -1,
        activeBranch: null,
        pendingBranch: null,
        isInFallback: !u,
        isHydrating: u,
        isUnmounted: !1,
        effects: [],
        resolve(O=!1, C=!1) {
            const {vnode: x, activeBranch: A, pendingBranch: k, pendingId: H, effects: j, parentComponent: Y, container: re} = S;
            let Q = !1;
            S.isHydrating ? S.isHydrating = !1 : O || (Q = A && k.transition && k.transition.mode === "out-in",
            Q && (A.transition.afterLeave = () => {
                H === S.pendingId && (d(k, re, s === _ ? g(A) : s, 0),
                is(j))
            }
            ),
            A && (m(A.el) === re && (s = g(A)),
            h(A, Y, S, !0)),
            Q || d(k, re, s, 0)),
            gr(S, k),
            S.pendingBranch = null,
            S.isInFallback = !1;
            let B = S.parent
              , z = !1;
            for (; B; ) {
                if (B.pendingBranch) {
                    B.effects.push(...j),
                    z = !0;
                    break
                }
                B = B.parent
            }
            !z && !Q && is(j),
            S.effects = [],
            y && t && t.pendingBranch && v === t.pendingId && (t.deps--,
            t.deps === 0 && !C && t.resolve()),
            po(x, "onResolve")
        },
        fallback(O) {
            if (!S.pendingBranch)
                return;
            const {vnode: C, activeBranch: x, parentComponent: A, container: k, namespace: H} = S;
            po(C, "onFallback");
            const j = g(x)
              , Y = () => {
                S.isInFallback && (f(null, O, k, j, A, null, H, a, l),
                gr(S, O))
            }
              , re = O.transition && O.transition.mode === "out-in";
            re && (x.transition.afterLeave = Y),
            S.isInFallback = !0,
            h(x, A, null, !0),
            re || Y()
        },
        move(O, C, x) {
            S.activeBranch && d(S.activeBranch, O, C, x),
            S.container = O
        },
        next() {
            return S.activeBranch && g(S.activeBranch)
        },
        registerDep(O, C, x) {
            const A = !!S.pendingBranch;
            A && S.deps++;
            const k = O.vnode.el;
            O.asyncDep.catch(H => {
                Dr(H, O, 0)
            }
            ).then(H => {
                if (O.isUnmounted || S.isUnmounted || S.pendingId !== O.suspenseId)
                    return;
                O.asyncResolved = !0;
                const {vnode: j} = O;
                Bi(O, H),
                k && (j.el = k);
                const Y = !k && O.subTree.el;
                C(O, j, m(k || O.subTree.el), k ? null : g(O.subTree), S, i, x),
                Y && E(Y),
                Us(O, j.el),
                A && --S.deps === 0 && S.resolve()
            }
            )
        },
        unmount(O, C) {
            S.isUnmounted = !0,
            S.activeBranch && h(S.activeBranch, n, O, C),
            S.pendingBranch && h(S.pendingBranch, n, O, C)
        }
    };
    return S
}
function _g(e, t, n, r, o, s, i, a, l) {
    const c = t.suspense = od(t, r, n, e.parentNode, document.createElement("div"), null, o, s, i, a, !0)
      , u = l(e, c.pendingBranch = t.ssContent, n, c, s, i);
    return c.deps === 0 && c.resolve(!1, !0),
    u
}
function vg(e) {
    const {shapeFlag: t, children: n} = e
      , r = t & 32;
    e.ssContent = Kl(r ? n.default : n),
    e.ssFallback = r ? Kl(n.fallback) : Re($e)
}
function Kl(e) {
    let t;
    if (oe(e)) {
        const n = Er && e._c;
        n && (e._d = !1,
        mo()),
        e = e(),
        n && (e._d = !0,
        t = ct,
        id())
    }
    return ee(e) && (e = ug(e)),
    e = ht(e),
    t && !e.dynamicChildren && (e.dynamicChildren = t.filter(n => n !== e)),
    e
}
function sd(e, t) {
    t && t.pendingBranch ? ee(e) ? t.effects.push(...e) : t.effects.push(e) : is(e)
}
function gr(e, t) {
    e.activeBranch = t;
    const {vnode: n, parentComponent: r} = e;
    let o = t.el;
    for (; !o && t.component; )
        t = t.component.subTree,
        o = t.el;
    n.el = o,
    r && r.subTree === n && (r.vnode.el = o,
    Us(r, o))
}
function yg(e) {
    const t = e.props && e.props.suspensible;
    return t != null && t !== !1
}
const Ye = Symbol.for("v-fgt")
  , Cn = Symbol.for("v-txt")
  , $e = Symbol.for("v-cmt")
  , _r = Symbol.for("v-stc")
  , oo = [];
let ct = null;
function mo(e=!1) {
    oo.push(ct = e ? null : [])
}
function id() {
    oo.pop(),
    ct = oo[oo.length - 1] || null
}
let Er = 1;
function Xl(e, t=!1) {
    Er += e,
    e < 0 && ct && t && (ct.hasOnce = !0)
}
function ad(e) {
    return e.dynamicChildren = Er > 0 ? ct || ur : null,
    id(),
    Er > 0 && ct && ct.push(e),
    e
}
function bg(e, t, n, r, o, s) {
    return ad(cd(e, t, n, r, o, s, !0))
}
function hs(e, t, n, r, o) {
    return ad(Re(e, t, n, r, o, !0))
}
function Gn(e) {
    return e ? e.__v_isVNode === !0 : !1
}
function Lt(e, t) {
    return e.type === t.type && e.key === t.key
}
const ld = ({key: e}) => e ?? null
  , zo = ({ref: e, ref_key: t, ref_for: n}) => (typeof e == "number" && (e = "" + e),
e != null ? Ae(e) || ge(e) || oe(e) ? {
    i: ze,
    r: e,
    k: t,
    f: !!n
} : e : null);
function cd(e, t=null, n=null, r=0, o=null, s=e === Ye ? 0 : 1, i=!1, a=!1) {
    const l = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e,
        props: t,
        key: t && ld(t),
        ref: t && zo(t),
        scopeId: wf,
        slotScopeIds: null,
        children: n,
        component: null,
        suspense: null,
        ssContent: null,
        ssFallback: null,
        dirs: null,
        transition: null,
        el: null,
        anchor: null,
        target: null,
        targetStart: null,
        targetAnchor: null,
        staticCount: 0,
        shapeFlag: s,
        patchFlag: r,
        dynamicProps: o,
        dynamicChildren: null,
        appContext: null,
        ctx: ze
    };
    return a ? (Ja(l, n),
    s & 128 && e.normalize(l)) : n && (l.shapeFlag |= Ae(n) ? 8 : 16),
    Er > 0 && !i && ct && (l.patchFlag > 0 || s & 6) && l.patchFlag !== 32 && ct.push(l),
    l
}
const Re = Eg;
function Eg(e, t=null, n=null, r=0, o=null, s=!1) {
    if ((!e || e === Mf) && (e = $e),
    Gn(e)) {
        const a = zt(e, t, !0);
        return n && Ja(a, n),
        Er > 0 && !s && ct && (a.shapeFlag & 6 ? ct[ct.indexOf(e)] = a : ct.push(a)),
        a.patchFlag = -2,
        a
    }
    if (Pg(e) && (e = e.__vccOpts),
    t) {
        t = wg(t);
        let {class: a, style: l} = t;
        a && !Ae(a) && (t.class = Ns(a)),
        Te(l) && (Fa(l) && !ee(l) && (l = He({}, l)),
        t.style = ks(l))
    }
    const i = Ae(e) ? 1 : ds(e) ? 128 : Lf(e) ? 64 : Te(e) ? 4 : oe(e) ? 2 : 0;
    return cd(e, t, n, r, o, i, s, !0)
}
function wg(e) {
    return e ? Fa(e) || Yf(e) ? He({}, e) : e : null
}
function zt(e, t, n=!1, r=!1) {
    const {props: o, ref: s, patchFlag: i, children: a, transition: l} = e
      , c = t ? Tg(o || {}, t) : o
      , u = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e.type,
        props: c,
        key: c && ld(c),
        ref: t && t.ref ? n && s ? ee(s) ? s.concat(zo(t)) : [s, zo(t)] : zo(t) : s,
        scopeId: e.scopeId,
        slotScopeIds: e.slotScopeIds,
        children: a,
        target: e.target,
        targetStart: e.targetStart,
        targetAnchor: e.targetAnchor,
        staticCount: e.staticCount,
        shapeFlag: e.shapeFlag,
        patchFlag: t && e.type !== Ye ? i === -1 ? 16 : i | 16 : i,
        dynamicProps: e.dynamicProps,
        dynamicChildren: e.dynamicChildren,
        appContext: e.appContext,
        dirs: e.dirs,
        transition: l,
        component: e.component,
        suspense: e.suspense,
        ssContent: e.ssContent && zt(e.ssContent),
        ssFallback: e.ssFallback && zt(e.ssFallback),
        placeholder: e.placeholder,
        el: e.el,
        anchor: e.anchor,
        ctx: e.ctx,
        ce: e.ce
    };
    return l && r && Nn(u, l.clone(u)),
    u
}
function ud(e=" ", t=0) {
    return Re(Cn, null, e, t)
}
function sS(e, t) {
    const n = Re(_r, null, e);
    return n.staticCount = t,
    n
}
function iS(e="", t=!1) {
    return t ? (mo(),
    hs($e, null, e)) : Re($e, null, e)
}
function ht(e) {
    return e == null || typeof e == "boolean" ? Re($e) : ee(e) ? Re(Ye, null, e.slice()) : Gn(e) ? Ln(e) : Re(Cn, null, String(e))
}
function Ln(e) {
    return e.el === null && e.patchFlag !== -1 || e.memo ? e : zt(e)
}
function Ja(e, t) {
    let n = 0;
    const {shapeFlag: r} = e;
    if (t == null)
        t = null;
    else if (ee(t))
        n = 16;
    else if (typeof t == "object")
        if (r & 65) {
            const o = t.default;
            o && (o._c && (o._d = !1),
            Ja(e, o()),
            o._c && (o._d = !0));
            return
        } else {
            n = 32;
            const o = t._;
            !o && !Yf(t) ? t._ctx = ze : o === 3 && ze && (ze.slots._ === 1 ? t._ = 1 : (t._ = 2,
            e.patchFlag |= 1024))
        }
    else
        oe(t) ? (t = {
            default: t,
            _ctx: ze
        },
        n = 32) : (t = String(t),
        r & 64 ? (n = 16,
        t = [ud(t)]) : n = 8);
    e.children = t,
    e.shapeFlag |= n
}
function Tg(...e) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
        const r = e[n];
        for (const o in r)
            if (o === "class")
                t.class !== r.class && (t.class = Ns([t.class, r.class]));
            else if (o === "style")
                t.style = ks([t.style, r.style]);
            else if (To(o)) {
                const s = t[o]
                  , i = r[o];
                i && s !== i && !(ee(s) && s.includes(i)) && (t[o] = s ? [].concat(s, i) : i)
            } else
                o !== "" && (t[o] = r[o])
    }
    return t
}
function it(e, t, n, r=null) {
    Pt(e, t, 7, [n, r])
}
const Sg = Uf();
let Lg = 0;
function Ag(e, t, n) {
    const r = e.type
      , o = (t ? t.appContext : e.appContext) || Sg
      , s = {
        uid: Lg++,
        vnode: e,
        type: r,
        parent: t,
        appContext: o,
        root: null,
        next: null,
        subTree: null,
        effect: null,
        update: null,
        job: null,
        scope: new zu(!0),
        render: null,
        proxy: null,
        exposed: null,
        exposeProxy: null,
        withProxy: null,
        provides: t ? t.provides : Object.create(o.provides),
        ids: t ? t.ids : ["", 0, 0],
        accessCache: null,
        renderCache: [],
        components: null,
        directives: null,
        propsOptions: Xf(r, o),
        emitsOptions: rd(r, o),
        emit: null,
        emitted: null,
        propsDefaults: pe,
        inheritAttrs: r.inheritAttrs,
        ctx: pe,
        data: pe,
        props: pe,
        attrs: pe,
        slots: pe,
        refs: pe,
        setupState: pe,
        setupContext: null,
        suspense: n,
        suspenseId: n ? n.pendingId : 0,
        asyncDep: null,
        asyncResolved: !1,
        isMounted: !1,
        isUnmounted: !1,
        isDeactivated: !1,
        bc: null,
        c: null,
        bm: null,
        m: null,
        bu: null,
        u: null,
        um: null,
        bum: null,
        da: null,
        a: null,
        rtg: null,
        rtc: null,
        ec: null,
        sp: null
    };
    return s.ctx = {
        _: s
    },
    s.root = t ? t.root : s,
    s.emit = cg.bind(null, s),
    e.ce && e.ce(s),
    s
}
let Je = null;
const Me = () => Je || ze;
let ps, Wi;
{
    const e = Is()
      , t = (n, r) => {
        let o;
        return (o = e[n]) || (o = e[n] = []),
        o.push(r),
        s => {
            o.length > 1 ? o.forEach(i => i(s)) : o[0](s)
        }
    }
    ;
    ps = t("__VUE_INSTANCE_SETTERS__", n => Je = n),
    Wi = t("__VUE_SSR_SETTERS__", n => wr = n)
}
const Oo = e => {
    const t = Je;
    return ps(e),
    e.scope.on(),
    () => {
        e.scope.off(),
        ps(t)
    }
}
  , Gl = () => {
    Je && Je.scope.off(),
    ps(null)
}
;
function fd(e) {
    return e.vnode.shapeFlag & 4
}
let wr = !1;
function Rg(e, t=!1, n=!1) {
    t && Wi(t);
    const {props: r, children: o} = e.vnode
      , s = fd(e);
    Jm(e, r, s, t),
    eg(e, o, n || t);
    const i = s ? Og(e, t) : void 0;
    return t && Wi(!1),
    i
}
function Og(e, t) {
    const n = e.type;
    e.accessCache = Object.create(null),
    e.proxy = new Proxy(e.ctx,Um);
    const {setup: r} = n;
    if (r) {
        cn();
        const o = e.setupContext = r.length > 1 ? hd(e) : null
          , s = Oo(e)
          , i = Lo(r, e, 0, [e.props, o])
          , a = Bu(i);
        if (un(),
        s(),
        (a || e.sp) && !On(e) && Wa(e),
        a) {
            if (i.then(Gl, Gl),
            t)
                return i.then(l => {
                    Bi(e, l)
                }
                ).catch(l => {
                    Dr(l, e, 0)
                }
                );
            e.asyncDep = i
        } else
            Bi(e, i)
    } else
        dd(e)
}
function Bi(e, t, n) {
    oe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Te(t) && (e.setupState = _f(t)),
    dd(e)
}
function dd(e, t, n) {
    const r = e.type;
    e.render || (e.render = r.render || Rt);
    {
        const o = Oo(e);
        cn();
        try {
            Wm(e)
        } finally {
            un(),
            o()
        }
    }
}
const Cg = {
    get(e, t) {
        return tt(e, "get", ""),
        e[t]
    }
};
function hd(e) {
    const t = n => {
        e.exposed = n || {}
    }
    ;
    return {
        attrs: new Proxy(e.attrs,Cg),
        slots: e.slots,
        emit: e.emit,
        expose: t
    }
}
function Ws(e) {
    return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(_f($a(e.exposed)),{
        get(t, n) {
            if (n in t)
                return t[n];
            if (n in no)
                return no[n](e)
        },
        has(t, n) {
            return n in t || n in no
        }
    })) : e.proxy
}
function Yi(e, t=!0) {
    return oe(e) ? e.displayName || e.name : e.name || t && e.__name
}
function Pg(e) {
    return oe(e) && "__vccOpts"in e
}
const ne = (e, t) => gm(e, t, wr);
function fn(e, t, n) {
    const r = arguments.length;
    return r === 2 ? Te(t) && !ee(t) ? Gn(t) ? Re(e, null, [t]) : Re(e, t) : Re(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Gn(n) && (n = [n]),
    Re(e, t, n))
}
const Ig = "3.5.18";
/**
* @vue/runtime-dom v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ki;
const ql = typeof window < "u" && window.trustedTypes;
if (ql)
    try {
        Ki = ql.createPolicy("vue", {
            createHTML: e => e
        })
    } catch {}
const pd = Ki ? e => Ki.createHTML(e) : e => e
  , kg = "http://www.w3.org/2000/svg"
  , Ng = "http://www.w3.org/1998/Math/MathML"
  , nn = typeof document < "u" ? document : null
  , Jl = nn && nn.createElement("template")
  , Dg = {
    insert: (e, t, n) => {
        t.insertBefore(e, n || null)
    }
    ,
    remove: e => {
        const t = e.parentNode;
        t && t.removeChild(e)
    }
    ,
    createElement: (e, t, n, r) => {
        const o = t === "svg" ? nn.createElementNS(kg, e) : t === "mathml" ? nn.createElementNS(Ng, e) : n ? nn.createElement(e, {
            is: n
        }) : nn.createElement(e);
        return e === "select" && r && r.multiple != null && o.setAttribute("multiple", r.multiple),
        o
    }
    ,
    createText: e => nn.createTextNode(e),
    createComment: e => nn.createComment(e),
    setText: (e, t) => {
        e.nodeValue = t
    }
    ,
    setElementText: (e, t) => {
        e.textContent = t
    }
    ,
    parentNode: e => e.parentNode,
    nextSibling: e => e.nextSibling,
    querySelector: e => nn.querySelector(e),
    setScopeId(e, t) {
        e.setAttribute(t, "")
    },
    insertStaticContent(e, t, n, r, o, s) {
        const i = n ? n.previousSibling : t.lastChild;
        if (o && (o === s || o.nextSibling))
            for (; t.insertBefore(o.cloneNode(!0), n),
            !(o === s || !(o = o.nextSibling)); )
                ;
        else {
            Jl.innerHTML = pd(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
            const a = Jl.content;
            if (r === "svg" || r === "mathml") {
                const l = a.firstChild;
                for (; l.firstChild; )
                    a.appendChild(l.firstChild);
                a.removeChild(l)
            }
            t.insertBefore(a, n)
        }
        return [i ? i.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild]
    }
}
  , bn = "transition"
  , Yr = "animation"
  , Tr = Symbol("_vtc")
  , md = {
    name: String,
    type: String,
    css: {
        type: Boolean,
        default: !0
    },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String
}
  , gd = He({}, Cf, md)
  , xg = e => (e.displayName = "Transition",
e.props = gd,
e)
  , jg = xg( (e, {slots: t}) => fn(Tm, _d(e), t))
  , Vn = (e, t=[]) => {
    ee(e) ? e.forEach(n => n(...t)) : e && e(...t)
}
  , zl = e => e ? ee(e) ? e.some(t => t.length > 1) : e.length > 1 : !1;
function _d(e) {
    const t = {};
    for (const j in e)
        j in md || (t[j] = e[j]);
    if (e.css === !1)
        return t;
    const {name: n="v", type: r, duration: o, enterFromClass: s=`${n}-enter-from`, enterActiveClass: i=`${n}-enter-active`, enterToClass: a=`${n}-enter-to`, appearFromClass: l=s, appearActiveClass: c=i, appearToClass: u=a, leaveFromClass: f=`${n}-leave-from`, leaveActiveClass: d=`${n}-leave-active`, leaveToClass: h=`${n}-leave-to`} = e
      , g = Mg(o)
      , m = g && g[0]
      , E = g && g[1]
      , {onBeforeEnter: v, onEnter: y, onEnterCancelled: p, onLeave: _, onLeaveCancelled: S, onBeforeAppear: O=v, onAppear: C=y, onAppearCancelled: x=p} = t
      , A = (j, Y, re, Q) => {
        j._enterCancelled = Q,
        En(j, Y ? u : a),
        En(j, Y ? c : i),
        re && re()
    }
      , k = (j, Y) => {
        j._isLeaving = !1,
        En(j, f),
        En(j, h),
        En(j, d),
        Y && Y()
    }
      , H = j => (Y, re) => {
        const Q = j ? C : y
          , B = () => A(Y, j, re);
        Vn(Q, [Y, B]),
        Ql( () => {
            En(Y, j ? l : s),
            Ht(Y, j ? u : a),
            zl(Q) || Zl(Y, r, m, B)
        }
        )
    }
    ;
    return He(t, {
        onBeforeEnter(j) {
            Vn(v, [j]),
            Ht(j, s),
            Ht(j, i)
        },
        onBeforeAppear(j) {
            Vn(O, [j]),
            Ht(j, l),
            Ht(j, c)
        },
        onEnter: H(!1),
        onAppear: H(!0),
        onLeave(j, Y) {
            j._isLeaving = !0;
            const re = () => k(j, Y);
            Ht(j, f),
            j._enterCancelled ? (Ht(j, d),
            Xi()) : (Xi(),
            Ht(j, d)),
            Ql( () => {
                j._isLeaving && (En(j, f),
                Ht(j, h),
                zl(_) || Zl(j, r, E, re))
            }
            ),
            Vn(_, [j, re])
        },
        onEnterCancelled(j) {
            A(j, !1, void 0, !0),
            Vn(p, [j])
        },
        onAppearCancelled(j) {
            A(j, !0, void 0, !0),
            Vn(x, [j])
        },
        onLeaveCancelled(j) {
            k(j),
            Vn(S, [j])
        }
    })
}
function Mg(e) {
    if (e == null)
        return null;
    if (Te(e))
        return [di(e.enter), di(e.leave)];
    {
        const t = di(e);
        return [t, t]
    }
}
function di(e) {
    return Xu(e)
}
function Ht(e, t) {
    t.split(/\s+/).forEach(n => n && e.classList.add(n)),
    (e[Tr] || (e[Tr] = new Set)).add(t)
}
function En(e, t) {
    t.split(/\s+/).forEach(r => r && e.classList.remove(r));
    const n = e[Tr];
    n && (n.delete(t),
    n.size || (e[Tr] = void 0))
}
function Ql(e) {
    requestAnimationFrame( () => {
        requestAnimationFrame(e)
    }
    )
}
let Fg = 0;
function Zl(e, t, n, r) {
    const o = e._endId = ++Fg
      , s = () => {
        o === e._endId && r()
    }
    ;
    if (n != null)
        return setTimeout(s, n);
    const {type: i, timeout: a, propCount: l} = vd(e, t);
    if (!i)
        return r();
    const c = i + "end";
    let u = 0;
    const f = () => {
        e.removeEventListener(c, d),
        s()
    }
      , d = h => {
        h.target === e && ++u >= l && f()
    }
    ;
    setTimeout( () => {
        u < l && f()
    }
    , a + 1),
    e.addEventListener(c, d)
}
function vd(e, t) {
    const n = window.getComputedStyle(e)
      , r = g => (n[g] || "").split(", ")
      , o = r(`${bn}Delay`)
      , s = r(`${bn}Duration`)
      , i = ec(o, s)
      , a = r(`${Yr}Delay`)
      , l = r(`${Yr}Duration`)
      , c = ec(a, l);
    let u = null
      , f = 0
      , d = 0;
    t === bn ? i > 0 && (u = bn,
    f = i,
    d = s.length) : t === Yr ? c > 0 && (u = Yr,
    f = c,
    d = l.length) : (f = Math.max(i, c),
    u = f > 0 ? i > c ? bn : Yr : null,
    d = u ? u === bn ? s.length : l.length : 0);
    const h = u === bn && /\b(transform|all)(,|$)/.test(r(`${bn}Property`).toString());
    return {
        type: u,
        timeout: f,
        propCount: d,
        hasTransform: h
    }
}
function ec(e, t) {
    for (; e.length < t.length; )
        e = e.concat(e);
    return Math.max(...t.map( (n, r) => tc(n) + tc(e[r])))
}
function tc(e) {
    return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3
}
function Xi() {
    return document.body.offsetHeight
}
function $g(e, t, n) {
    const r = e[Tr];
    r && (t = (t ? [t, ...r] : [...r]).join(" ")),
    t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t
}
const ms = Symbol("_vod")
  , yd = Symbol("_vsh")
  , aS = {
    beforeMount(e, {value: t}, {transition: n}) {
        e[ms] = e.style.display === "none" ? "" : e.style.display,
        n && t ? n.beforeEnter(e) : Kr(e, t)
    },
    mounted(e, {value: t}, {transition: n}) {
        n && t && n.enter(e)
    },
    updated(e, {value: t, oldValue: n}, {transition: r}) {
        !t != !n && (r ? t ? (r.beforeEnter(e),
        Kr(e, !0),
        r.enter(e)) : r.leave(e, () => {
            Kr(e, !1)
        }
        ) : Kr(e, t))
    },
    beforeUnmount(e, {value: t}) {
        Kr(e, t)
    }
};
function Kr(e, t) {
    e.style.display = t ? e[ms] : "none",
    e[yd] = !t
}
const bd = Symbol("");
function lS(e) {
    const t = Me();
    if (!t)
        return;
    const n = t.ut = (o=e(t.proxy)) => {
        Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(s => gs(s, o))
    }
      , r = () => {
        const o = e(t.proxy);
        t.ce ? gs(t.ce, o) : Gi(t.subTree, o),
        n(o)
    }
    ;
    jf( () => {
        is(r)
    }
    ),
    Dt( () => {
        me(r, Rt, {
            flush: "post"
        });
        const o = new MutationObserver(r);
        o.observe(t.subTree.el.parentNode, {
            childList: !0
        }),
        Ro( () => o.disconnect())
    }
    )
}
function Gi(e, t) {
    if (e.shapeFlag & 128) {
        const n = e.suspense;
        e = n.activeBranch,
        n.pendingBranch && !n.isHydrating && n.effects.push( () => {
            Gi(n.activeBranch, t)
        }
        )
    }
    for (; e.component; )
        e = e.component.subTree;
    if (e.shapeFlag & 1 && e.el)
        gs(e.el, t);
    else if (e.type === Ye)
        e.children.forEach(n => Gi(n, t));
    else if (e.type === _r) {
        let {el: n, anchor: r} = e;
        for (; n && (gs(n, t),
        n !== r); )
            n = n.nextSibling
    }
}
function gs(e, t) {
    if (e.nodeType === 1) {
        const n = e.style;
        let r = "";
        for (const o in t) {
            const s = Wp(t[o]);
            n.setProperty(`--${o}`, s),
            r += `--${o}: ${s};`
        }
        n[bd] = r
    }
}
const Vg = /(^|;)\s*display\s*:/;
function Hg(e, t, n) {
    const r = e.style
      , o = Ae(n);
    let s = !1;
    if (n && !o) {
        if (t)
            if (Ae(t))
                for (const i of t.split(";")) {
                    const a = i.slice(0, i.indexOf(":")).trim();
                    n[a] == null && Qo(r, a, "")
                }
            else
                for (const i in t)
                    n[i] == null && Qo(r, i, "");
        for (const i in n)
            i === "display" && (s = !0),
            Qo(r, i, n[i])
    } else if (o) {
        if (t !== n) {
            const i = r[bd];
            i && (n += ";" + i),
            r.cssText = n,
            s = Vg.test(n)
        }
    } else
        t && e.removeAttribute("style");
    ms in e && (e[ms] = s ? r.display : "",
    e[yd] && (r.display = "none"))
}
const nc = /\s*!important$/;
function Qo(e, t, n) {
    if (ee(n))
        n.forEach(r => Qo(e, t, r));
    else if (n == null && (n = ""),
    t.startsWith("--"))
        e.setProperty(t, n);
    else {
        const r = Ug(e, t);
        nc.test(n) ? e.setProperty(mn(r), n.replace(nc, ""), "important") : e[r] = n
    }
}
const rc = ["Webkit", "Moz", "ms"]
  , hi = {};
function Ug(e, t) {
    const n = hi[t];
    if (n)
        return n;
    let r = gt(t);
    if (r !== "filter" && r in e)
        return hi[t] = r;
    r = Ps(r);
    for (let o = 0; o < rc.length; o++) {
        const s = rc[o] + r;
        if (s in e)
            return hi[t] = s
    }
    return t
}
const oc = "http://www.w3.org/1999/xlink";
function sc(e, t, n, r, o, s=Vp(t)) {
    r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(oc, t.slice(6, t.length)) : e.setAttributeNS(oc, t, n) : n == null || s && !Gu(n) ? e.removeAttribute(t) : e.setAttribute(t, s ? "" : Ct(n) ? String(n) : n)
}
function ic(e, t, n, r, o) {
    if (t === "innerHTML" || t === "textContent") {
        n != null && (e[t] = t === "innerHTML" ? pd(n) : n);
        return
    }
    const s = e.tagName;
    if (t === "value" && s !== "PROGRESS" && !s.includes("-")) {
        const a = s === "OPTION" ? e.getAttribute("value") || "" : e.value
          , l = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
        (a !== l || !("_value"in e)) && (e.value = l),
        n == null && e.removeAttribute(t),
        e._value = n;
        return
    }
    let i = !1;
    if (n === "" || n == null) {
        const a = typeof e[t];
        a === "boolean" ? n = Gu(n) : n == null && a === "string" ? (n = "",
        i = !0) : a === "number" && (n = 0,
        i = !0)
    }
    try {
        e[t] = n
    } catch {}
    i && e.removeAttribute(o || t)
}
function Bn(e, t, n, r) {
    e.addEventListener(t, n, r)
}
function Wg(e, t, n, r) {
    e.removeEventListener(t, n, r)
}
const ac = Symbol("_vei");
function Bg(e, t, n, r, o=null) {
    const s = e[ac] || (e[ac] = {})
      , i = s[t];
    if (r && i)
        i.value = r;
    else {
        const [a,l] = Yg(t);
        if (r) {
            const c = s[t] = Gg(r, o);
            Bn(e, a, c, l)
        } else
            i && (Wg(e, a, i, l),
            s[t] = void 0)
    }
}
const lc = /(?:Once|Passive|Capture)$/;
function Yg(e) {
    let t;
    if (lc.test(e)) {
        t = {};
        let r;
        for (; r = e.match(lc); )
            e = e.slice(0, e.length - r[0].length),
            t[r[0].toLowerCase()] = !0
    }
    return [e[2] === ":" ? e.slice(3) : mn(e.slice(2)), t]
}
let pi = 0;
const Kg = Promise.resolve()
  , Xg = () => pi || (Kg.then( () => pi = 0),
pi = Date.now());
function Gg(e, t) {
    const n = r => {
        if (!r._vts)
            r._vts = Date.now();
        else if (r._vts <= n.attached)
            return;
        Pt(qg(r, n.value), t, 5, [r])
    }
    ;
    return n.value = e,
    n.attached = Xg(),
    n
}
function qg(e, t) {
    if (ee(t)) {
        const n = e.stopImmediatePropagation;
        return e.stopImmediatePropagation = () => {
            n.call(e),
            e._stopped = !0
        }
        ,
        t.map(r => o => !o._stopped && r && r(o))
    } else
        return t
}
const cc = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123
  , Jg = (e, t, n, r, o, s) => {
    const i = o === "svg";
    t === "class" ? $g(e, r, i) : t === "style" ? Hg(e, n, r) : To(t) ? Ia(t) || Bg(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1),
    !0) : t[0] === "^" ? (t = t.slice(1),
    !1) : zg(e, t, r, i)) ? (ic(e, t, r),
    !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && sc(e, t, r, i, s, t !== "value")) : e._isVueCE && (/[A-Z]/.test(t) || !Ae(r)) ? ic(e, gt(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r),
    sc(e, t, r, i))
}
;
function zg(e, t, n, r) {
    if (r)
        return !!(t === "innerHTML" || t === "textContent" || t in e && cc(t) && oe(n));
    if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
        return !1;
    if (t === "width" || t === "height") {
        const o = e.tagName;
        if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
            return !1
    }
    return cc(t) && Ae(n) ? !1 : t in e
}
const Ed = new WeakMap
  , wd = new WeakMap
  , _s = Symbol("_moveCb")
  , uc = Symbol("_enterCb")
  , Qg = e => (delete e.props.mode,
e)
  , Zg = Qg({
    name: "TransitionGroup",
    props: He({}, gd, {
        tag: String,
        moveClass: String
    }),
    setup(e, {slots: t}) {
        const n = Me()
          , r = Of();
        let o, s;
        return Ba( () => {
            if (!o.length)
                return;
            const i = e.moveClass || `${e.name || "v"}-move`;
            if (!r_(o[0].el, n.vnode.el, i)) {
                o = [];
                return
            }
            o.forEach(e_),
            o.forEach(t_);
            const a = o.filter(n_);
            Xi(),
            a.forEach(l => {
                const c = l.el
                  , u = c.style;
                Ht(c, i),
                u.transform = u.webkitTransform = u.transitionDuration = "";
                const f = c[_s] = d => {
                    d && d.target !== c || (!d || /transform$/.test(d.propertyName)) && (c.removeEventListener("transitionend", f),
                    c[_s] = null,
                    En(c, i))
                }
                ;
                c.addEventListener("transitionend", f)
            }
            ),
            o = []
        }
        ),
        () => {
            const i = ce(e)
              , a = _d(i);
            let l = i.tag || Ye;
            if (o = [],
            s)
                for (let c = 0; c < s.length; c++) {
                    const u = s[c];
                    u.el && u.el instanceof Element && (o.push(u),
                    Nn(u, ho(u, a, r, n)),
                    Ed.set(u, u.el.getBoundingClientRect()))
                }
            s = t.default ? Ua(t.default()) : [];
            for (let c = 0; c < s.length; c++) {
                const u = s[c];
                u.key != null && Nn(u, ho(u, a, r, n))
            }
            return Re(l, null, s)
        }
    }
})
  , cS = Zg;
function e_(e) {
    const t = e.el;
    t[_s] && t[_s](),
    t[uc] && t[uc]()
}
function t_(e) {
    wd.set(e, e.el.getBoundingClientRect())
}
function n_(e) {
    const t = Ed.get(e)
      , n = wd.get(e)
      , r = t.left - n.left
      , o = t.top - n.top;
    if (r || o) {
        const s = e.el.style;
        return s.transform = s.webkitTransform = `translate(${r}px,${o}px)`,
        s.transitionDuration = "0s",
        e
    }
}
function r_(e, t, n) {
    const r = e.cloneNode()
      , o = e[Tr];
    o && o.forEach(a => {
        a.split(/\s+/).forEach(l => l && r.classList.remove(l))
    }
    ),
    n.split(/\s+/).forEach(a => a && r.classList.add(a)),
    r.style.display = "none";
    const s = t.nodeType === 1 ? t : t.parentNode;
    s.appendChild(r);
    const {hasTransform: i} = vd(r);
    return s.removeChild(r),
    i
}
const vs = e => {
    const t = e.props["onUpdate:modelValue"] || !1;
    return ee(t) ? n => hr(t, n) : t
}
;
function o_(e) {
    e.target.composing = !0
}
function fc(e) {
    const t = e.target;
    t.composing && (t.composing = !1,
    t.dispatchEvent(new Event("input")))
}
const vr = Symbol("_assign")
  , uS = {
    created(e, {modifiers: {lazy: t, trim: n, number: r}}, o) {
        e[vr] = vs(o);
        const s = r || o.props && o.props.type === "number";
        Bn(e, t ? "change" : "input", i => {
            if (i.target.composing)
                return;
            let a = e.value;
            n && (a = a.trim()),
            s && (a = Ni(a)),
            e[vr](a)
        }
        ),
        n && Bn(e, "change", () => {
            e.value = e.value.trim()
        }
        ),
        t || (Bn(e, "compositionstart", o_),
        Bn(e, "compositionend", fc),
        Bn(e, "change", fc))
    },
    mounted(e, {value: t}) {
        e.value = t ?? ""
    },
    beforeUpdate(e, {value: t, oldValue: n, modifiers: {lazy: r, trim: o, number: s}}, i) {
        if (e[vr] = vs(i),
        e.composing)
            return;
        const a = (s || e.type === "number") && !/^0\d/.test(e.value) ? Ni(e.value) : e.value
          , l = t ?? "";
        a !== l && (document.activeElement === e && e.type !== "range" && (r && t === n || o && e.value.trim() === l) || (e.value = l))
    }
}
  , fS = {
    created(e, {value: t}, n) {
        e.checked = ts(t, n.props.value),
        e[vr] = vs(n),
        Bn(e, "change", () => {
            e[vr](s_(e))
        }
        )
    },
    beforeUpdate(e, {value: t, oldValue: n}, r) {
        e[vr] = vs(r),
        t !== n && (e.checked = ts(t, r.props.value))
    }
};
function s_(e) {
    return "_value"in e ? e._value : e.value
}
const i_ = ["ctrl", "shift", "alt", "meta"]
  , a_ = {
    stop: e => e.stopPropagation(),
    prevent: e => e.preventDefault(),
    self: e => e.target !== e.currentTarget,
    ctrl: e => !e.ctrlKey,
    shift: e => !e.shiftKey,
    alt: e => !e.altKey,
    meta: e => !e.metaKey,
    left: e => "button"in e && e.button !== 0,
    middle: e => "button"in e && e.button !== 1,
    right: e => "button"in e && e.button !== 2,
    exact: (e, t) => i_.some(n => e[`${n}Key`] && !t.includes(n))
}
  , dS = (e, t) => {
    const n = e._withMods || (e._withMods = {})
      , r = t.join(".");
    return n[r] || (n[r] = (o, ...s) => {
        for (let i = 0; i < t.length; i++) {
            const a = a_[t[i]];
            if (a && a(o, t))
                return
        }
        return e(o, ...s)
    }
    )
}
  , l_ = {
    esc: "escape",
    space: " ",
    up: "arrow-up",
    left: "arrow-left",
    right: "arrow-right",
    down: "arrow-down",
    delete: "backspace"
}
  , hS = (e, t) => {
    const n = e._withKeys || (e._withKeys = {})
      , r = t.join(".");
    return n[r] || (n[r] = o => {
        if (!("key"in o))
            return;
        const s = mn(o.key);
        if (t.some(i => i === s || l_[i] === s))
            return e(o)
    }
    )
}
  , Td = He({
    patchProp: Jg
}, Dg);
let so, dc = !1;
function Sd() {
    return so || (so = ng(Td))
}
function c_() {
    return so = dc ? so : rg(Td),
    dc = !0,
    so
}
const pS = (...e) => {
    Sd().render(...e)
}
  , mS = (...e) => {
    const t = Sd().createApp(...e)
      , {mount: n} = t;
    return t.mount = r => {
        const o = Ad(r);
        if (!o)
            return;
        const s = t._component;
        !oe(s) && !s.render && !s.template && (s.template = o.innerHTML),
        o.nodeType === 1 && (o.textContent = "");
        const i = n(o, !1, Ld(o));
        return o instanceof Element && (o.removeAttribute("v-cloak"),
        o.setAttribute("data-v-app", "")),
        i
    }
    ,
    t
}
  , gS = (...e) => {
    const t = c_().createApp(...e)
      , {mount: n} = t;
    return t.mount = r => {
        const o = Ad(r);
        if (o)
            return n(o, !0, Ld(o))
    }
    ,
    t
}
;
function Ld(e) {
    if (e instanceof SVGElement)
        return "svg";
    if (typeof MathMLElement == "function" && e instanceof MathMLElement)
        return "mathml"
}
function Ad(e) {
    return Ae(e) ? document.querySelector(e) : e
}
const u_ = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/
  , f_ = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/
  , d_ = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function h_(e, t) {
    if (e === "__proto__" || e === "constructor" && t && typeof t == "object" && "prototype"in t) {
        return
    }
    return t
}
function Rd(e, t={}) {
    if (typeof e != "string")
        return e;
    if (e[0] === '"' && e[e.length - 1] === '"' && e.indexOf("\\") === -1)
        return e.slice(1, -1);
    const n = e.trim();
    if (n.length <= 9)
        switch (n.toLowerCase()) {
        case "true":
            return !0;
        case "false":
            return !1;
        case "undefined":
            return;
        case "null":
            return null;
        case "nan":
            return Number.NaN;
        case "infinity":
            return Number.POSITIVE_INFINITY;
        case "-infinity":
            return Number.NEGATIVE_INFINITY
        }
    if (!d_.test(e)) {
        if (t.strict)
            throw new SyntaxError("[destr] Invalid JSON");
        return e
    }
    try {
        if (u_.test(e) || f_.test(e)) {
            if (t.strict)
                throw new Error("[destr] Possible prototype pollution");
            return JSON.parse(e, h_)
        }
        return JSON.parse(e)
    } catch (r) {
        if (t.strict)
            throw r;
        return e
    }
}
const p_ = /#/g
  , m_ = /&/g
  , g_ = /\//g
  , __ = /=/g
  , za = /\+/g
  , v_ = /%5e/gi
  , y_ = /%60/gi
  , b_ = /%7c/gi
  , E_ = /%20/gi;
function w_(e) {
    return encodeURI("" + e).replace(b_, "|")
}
function qi(e) {
    return w_(typeof e == "string" ? e : JSON.stringify(e)).replace(za, "%2B").replace(E_, "+").replace(p_, "%23").replace(m_, "%26").replace(y_, "`").replace(v_, "^").replace(g_, "%2F")
}
function mi(e) {
    return qi(e).replace(__, "%3D")
}
function Sr(e="") {
    try {
        return decodeURIComponent("" + e)
    } catch {
        return "" + e
    }
}
function T_(e) {
    return Sr(e.replace(za, " "))
}
function S_(e) {
    return Sr(e.replace(za, " "))
}
function Bs(e="") {
    const t = Object.create(null);
    e[0] === "?" && (e = e.slice(1));
    for (const n of e.split("&")) {
        const r = n.match(/([^=]+)=?(.*)/) || [];
        if (r.length < 2)
            continue;
        const o = T_(r[1]);
        if (o === "__proto__" || o === "constructor")
            continue;
        const s = S_(r[2] || "");
        t[o] === void 0 ? t[o] = s : Array.isArray(t[o]) ? t[o].push(s) : t[o] = [t[o], s]
    }
    return t
}
function L_(e, t) {
    return (typeof t == "number" || typeof t == "boolean") && (t = String(t)),
    t ? Array.isArray(t) ? t.map(n => `${mi(e)}=${qi(n)}`).join("&") : `${mi(e)}=${qi(t)}` : mi(e)
}
function A_(e) {
    return Object.keys(e).filter(t => e[t] !== void 0).map(t => L_(t, e[t])).filter(Boolean).join("&")
}
const R_ = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/
  , Od = /^[\s\w\0+.-]{2,}:([/\\]{2})?/
  , O_ = /^([/\\]\s*){2,}[^/\\]/
  , C_ = /^[\s\0]*(blob|data|javascript|vbscript):$/i
  , P_ = /\/$|\/\?|\/#/
  , I_ = /^\.?\//;
function vn(e, t={}) {
    return typeof t == "boolean" && (t = {
        acceptRelative: t
    }),
    t.strict ? R_.test(e) : Od.test(e) || (t.acceptRelative ? O_.test(e) : !1)
}
function k_(e) {
    return !!e && C_.test(e)
}
function Ji(e="", t) {
    return t ? P_.test(e) : e.endsWith("/")
}
function Lr(e="", t) {
    if (!t)
        return (Ji(e) ? e.slice(0, -1) : e) || "/";
    if (!Ji(e, !0))
        return e || "/";
    let n = e
      , r = "";
    const o = e.indexOf("#");
    o !== -1 && (n = e.slice(0, o),
    r = e.slice(o));
    const [s,...i] = n.split("?");
    return ((s.endsWith("/") ? s.slice(0, -1) : s) || "/") + (i.length > 0 ? `?${i.join("?")}` : "") + r
}
function go(e="", t) {
    if (!t)
        return e.endsWith("/") ? e : e + "/";
    if (Ji(e, !0))
        return e || "/";
    let n = e
      , r = "";
    const o = e.indexOf("#");
    if (o !== -1 && (n = e.slice(0, o),
    r = e.slice(o),
    !n))
        return r;
    const [s,...i] = n.split("?");
    return s + "/" + (i.length > 0 ? `?${i.join("?")}` : "") + r
}
function N_(e="") {
    return e.startsWith("/")
}
function hc(e="") {
    return N_(e) ? e : "/" + e
}
function _S(e, t) {
    if (Cd(t) || vn(e))
        return e;
    const n = Lr(t);
    return e.startsWith(n) ? e : jr(n, e)
}
function vS(e, t) {
    if (Cd(t))
        return e;
    const n = Lr(t);
    if (!e.startsWith(n))
        return e;
    const r = e.slice(n.length);
    return r[0] === "/" ? r : "/" + r
}
function Qa(e, t) {
    const n = Za(e)
      , r = {
        ...Bs(n.search),
        ...t
    };
    return n.search = A_(r),
    j_(n)
}
function Cd(e) {
    return !e || e === "/"
}
function D_(e) {
    return e && e !== "/"
}
function jr(e, ...t) {
    let n = e || "";
    for (const r of t.filter(o => D_(o)))
        if (n) {
            const o = r.replace(I_, "");
            n = go(n) + o
        } else
            n = r;
    return n
}
function Pd(...e) {
    var i, a, l, c;
    const t = /\/(?!\/)/
      , n = e.filter(Boolean)
      , r = [];
    let o = 0;
    for (const u of n)
        if (!(!u || u === "/")) {
            for (const [f,d] of u.split(t).entries())
                if (!(!d || d === ".")) {
                    if (d === "..") {
                        if (r.length === 1 && vn(r[0]))
                            continue;
                        r.pop(),
                        o--;
                        continue
                    }
                    if (f === 1 && ((i = r[r.length - 1]) != null && i.endsWith(":/"))) {
                        r[r.length - 1] += "/" + d;
                        continue
                    }
                    r.push(d),
                    o++
                }
        }
    let s = r.join("/");
    return o >= 0 ? (a = n[0]) != null && a.startsWith("/") && !s.startsWith("/") ? s = "/" + s : (l = n[0]) != null && l.startsWith("./") && !s.startsWith("./") && (s = "./" + s) : s = "../".repeat(-1 * o) + s,
    (c = n[n.length - 1]) != null && c.endsWith("/") && !s.endsWith("/") && (s += "/"),
    s
}
function yS(e) {
    return x_(e, "https://")
}
function x_(e, t) {
    let n = e.match(Od);
    return n || (n = e.match(/^\/{2,}/)),
    n ? t + e.slice(n[0].length) : t + e
}
function bS(e, t) {
    return Sr(Lr(e)) === Sr(Lr(t))
}
function pc(e, t, n={}) {
    return n.trailingSlash || (e = go(e),
    t = go(t)),
    n.leadingSlash || (e = hc(e),
    t = hc(t)),
    n.encoding || (e = Sr(e),
    t = Sr(t)),
    e === t
}
const Id = Symbol.for("ufo:protocolRelative");
function Za(e="", t) {
    const n = e.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
    if (n) {
        const [,f,d=""] = n;
        return {
            protocol: f.toLowerCase(),
            pathname: d,
            href: f + d,
            auth: "",
            host: "",
            search: "",
            hash: ""
        }
    }
    if (!vn(e, {
        acceptRelative: !0
    }))
        return t ? Za(t + e) : zi(e);
    const [,r="",o,s=""] = e.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
    let[,i="",a=""] = s.match(/([^#/?]*)(.*)?/) || [];
    r === "file:" && (a = a.replace(/\/(?=[A-Za-z]:)/, ""));
    const {pathname: l, search: c, hash: u} = zi(a);
    return {
        protocol: r.toLowerCase(),
        auth: o ? o.slice(0, Math.max(0, o.length - 1)) : "",
        host: i,
        pathname: l,
        search: c,
        hash: u,
        [Id]: !r
    }
}
function zi(e="") {
    const [t="",n="",r=""] = (e.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
    return {
        pathname: t,
        search: n,
        hash: r
    }
}
function j_(e) {
    const t = e.pathname || ""
      , n = e.search ? (e.search.startsWith("?") ? "" : "?") + e.search : ""
      , r = e.hash || ""
      , o = e.auth ? e.auth + "@" : ""
      , s = e.host || "";
    return (e.protocol || e[Id] ? (e.protocol || "") + "//" : "") + o + s + t + n + r
}
const M_ = () => {
    var e;
    return ((e = window == null ? void 0 : window.__NUXT__) == null ? void 0 : e.config) || {}
}
  , el = () => M_().app
  , ES = () => el().baseURL
  , F_ = () => el().buildAssetsDir
  , $_ = (...e) => Pd(kd(), F_(), ...e)
  , kd = (...e) => {
    const t = el()
      , n = t.cdnURL || t.baseURL;
    return e.length ? Pd(n, ...e) : n
}
;
globalThis.__buildAssetsURL = $_,
globalThis.__publicAssetsURL = kd;
function Qi(e, t={}, n) {
    for (const r in e) {
        const o = e[r]
          , s = n ? `${n}:${r}` : r;
        typeof o == "object" && o !== null ? Qi(o, t, s) : typeof o == "function" && (t[s] = o)
    }
    return t
}
const V_ = {
    run: e => e()
}
  , H_ = () => V_
  , Nd = typeof console.createTask < "u" ? console.createTask : H_;
function U_(e, t) {
    const n = t.shift()
      , r = Nd(n);
    return e.reduce( (o, s) => o.then( () => r.run( () => s(...t))), Promise.resolve())
}
function W_(e, t) {
    const n = t.shift()
      , r = Nd(n);
    return Promise.all(e.map(o => r.run( () => o(...t))))
}
function gi(e, t) {
    for (const n of [...e])
        n(t)
}
class B_ {
    constructor() {
        this._hooks = {},
        this._before = void 0,
        this._after = void 0,
        this._deprecatedMessages = void 0,
        this._deprecatedHooks = {},
        this.hook = this.hook.bind(this),
        this.callHook = this.callHook.bind(this),
        this.callHookWith = this.callHookWith.bind(this)
    }
    hook(t, n, r={}) {
        if (!t || typeof n != "function")
            return () => {}
            ;
        const o = t;
        let s;
        for (; this._deprecatedHooks[t]; )
            s = this._deprecatedHooks[t],
            t = s.to;
        if (s && !r.allowDeprecated) {
            let i = s.message;
            i || (i = `${o} hook has been deprecated` + (s.to ? `, please use ${s.to}` : "")),
            this._deprecatedMessages || (this._deprecatedMessages = new Set),
            this._deprecatedMessages.has(i) || this._deprecatedMessages.add(i)
        }
        if (!n.name)
            try {
                Object.defineProperty(n, "name", {
                    get: () => "_" + t.replace(/\W+/g, "_") + "_hook_cb",
                    configurable: !0
                })
            } catch {}
        return this._hooks[t] = this._hooks[t] || [],
        this._hooks[t].push(n),
        () => {
            n && (this.removeHook(t, n),
            n = void 0)
        }
    }
    hookOnce(t, n) {
        let r, o = (...s) => (typeof r == "function" && r(),
        r = void 0,
        o = void 0,
        n(...s));
        return r = this.hook(t, o),
        r
    }
    removeHook(t, n) {
        if (this._hooks[t]) {
            const r = this._hooks[t].indexOf(n);
            r !== -1 && this._hooks[t].splice(r, 1),
            this._hooks[t].length === 0 && delete this._hooks[t]
        }
    }
    deprecateHook(t, n) {
        this._deprecatedHooks[t] = typeof n == "string" ? {
            to: n
        } : n;
        const r = this._hooks[t] || [];
        delete this._hooks[t];
        for (const o of r)
            this.hook(t, o)
    }
    deprecateHooks(t) {
        Object.assign(this._deprecatedHooks, t);
        for (const n in t)
            this.deprecateHook(n, t[n])
    }
    addHooks(t) {
        const n = Qi(t)
          , r = Object.keys(n).map(o => this.hook(o, n[o]));
        return () => {
            for (const o of r.splice(0, r.length))
                o()
        }
    }
    removeHooks(t) {
        const n = Qi(t);
        for (const r in n)
            this.removeHook(r, n[r])
    }
    removeAllHooks() {
        for (const t in this._hooks)
            delete this._hooks[t]
    }
    callHook(t, ...n) {
        return n.unshift(t),
        this.callHookWith(U_, t, ...n)
    }
    callHookParallel(t, ...n) {
        return n.unshift(t),
        this.callHookWith(W_, t, ...n)
    }
    callHookWith(t, n, ...r) {
        const o = this._before || this._after ? {
            name: n,
            args: r,
            context: {}
        } : void 0;
        this._before && gi(this._before, o);
        const s = t(n in this._hooks ? [...this._hooks[n]] : [], r);
        return s instanceof Promise ? s.finally( () => {
            this._after && o && gi(this._after, o)
        }
        ) : (this._after && o && gi(this._after, o),
        s)
    }
    beforeEach(t) {
        return this._before = this._before || [],
        this._before.push(t),
        () => {
            if (this._before !== void 0) {
                const n = this._before.indexOf(t);
                n !== -1 && this._before.splice(n, 1)
            }
        }
    }
    afterEach(t) {
        return this._after = this._after || [],
        this._after.push(t),
        () => {
            if (this._after !== void 0) {
                const n = this._after.indexOf(t);
                n !== -1 && this._after.splice(n, 1)
            }
        }
    }
}
function Dd() {
    return new B_
}
function Y_(e={}) {
    let t, n = !1;
    const r = i => {
        if (t && t !== i)
            throw new Error("Context conflict")
    }
    ;
    let o;
    if (e.asyncContext) {
        const i = e.AsyncLocalStorage || globalThis.AsyncLocalStorage;
        i && (o = new i)
    }
    const s = () => {
        if (o) {
            const i = o.getStore();
            if (i !== void 0)
                return i
        }
        return t
    }
    ;
    return {
        use: () => {
            const i = s();
            if (i === void 0)
                throw new Error("Context is not available");
            return i
        }
        ,
        tryUse: () => s(),
        set: (i, a) => {
            a || r(i),
            t = i,
            n = !0
        }
        ,
        unset: () => {
            t = void 0,
            n = !1
        }
        ,
        call: (i, a) => {
            r(i),
            t = i;
            try {
                return o ? o.run(i, a) : a()
            } finally {
                n || (t = void 0)
            }
        }
        ,
        async callAsync(i, a) {
            t = i;
            const l = () => {
                t = i
            }
              , c = () => t === i ? l : void 0;
            Zi.add(c);
            try {
                const u = o ? o.run(i, a) : a();
                return n || (t = void 0),
                await u
            } finally {
                Zi.delete(c)
            }
        }
    }
}
function K_(e={}) {
    const t = {};
    return {
        get(n, r={}) {
            return t[n] || (t[n] = Y_({
                ...e,
                ...r
            })),
            t[n]
        }
    }
}
const ys = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : {}
  , mc = "__unctx__"
  , X_ = ys[mc] || (ys[mc] = K_())
  , G_ = (e, t={}) => X_.get(e, t)
  , gc = "__unctx_async_handlers__"
  , Zi = ys[gc] || (ys[gc] = new Set);
function Qr(e) {
    const t = [];
    for (const o of Zi) {
        const s = o();
        s && t.push(s)
    }
    const n = () => {
        for (const o of t)
            o()
    }
    ;
    let r = e();
    return r && typeof r == "object" && "catch"in r && (r = r.catch(o => {
        throw n(),
        o
    }
    )),
    [r, n]
}
const wS = !1
  , TS = !1
  , SS = !1
  , q_ = {
    prefetch: !1,
    prefetchOn: {
        visibility: !1,
        interaction: !1
    },
    componentName: "NuxtLink"
}
  , J_ = null
  , LS = "#root"
  , xd = "nuxt-app"
  , z_ = "vite:preloadError";
function jd(e=xd) {
    return G_(e, {
        asyncContext: !1
    })
}
const Q_ = "__nuxt_plugin";
function AS(e) {
    var o;
    let t = 0;
    const n = {
        _id: e.id || xd || "nuxt-app",
        _scope: So(),
        provide: void 0,
        globalName: "nuxt",
        versions: {
            get nuxt() {
                return "3.17.7"
            },
            get vue() {
                return n.vueApp.version
            }
        },
        payload: ir({
            ...((o = e.ssrContext) == null ? void 0 : o.payload) || {},
            data: ir({}),
            state: wt({}),
            once: new Set,
            _errors: ir({})
        }),
        static: {
            data: {}
        },
        runWithContext(s) {
            return n._scope.active && !Jn() ? n._scope.run( () => _c(n, s)) : _c(n, s)
        },
        isHydrating: !0,
        deferHydration() {
            if (!n.isHydrating)
                return () => {}
                ;
            t++;
            let s = !1;
            return () => {
                if (!s && (s = !0,
                t--,
                t === 0))
                    return n.isHydrating = !1,
                    n.callHook("app:suspense:resolve")
            }
        },
        _asyncDataPromises: {},
        _asyncData: ir({}),
        _payloadRevivers: {},
        ...e
    };
    {
        const s = window.__NUXT__;
        if (s)
            for (const i in s)
                switch (i) {
                case "data":
                case "state":
                case "_errors":
                    Object.assign(n.payload[i], s[i]);
                    break;
                default:
                    n.payload[i] = s[i]
                }
    }
    n.hooks = Dd(),
    n.hook = n.hooks.hook,
    n.callHook = n.hooks.callHook,
    n.provide = (s, i) => {
        const a = "$" + s;
        $o(n, a, i),
        $o(n.vueApp.config.globalProperties, a, i)
    }
    ,
    $o(n.vueApp, "$nuxt", n),
    $o(n.vueApp.config.globalProperties, "$nuxt", n);
    {
        window.addEventListener(z_, i => {
            n.callHook("app:chunkError", {
                error: i.payload
            }),
            i.payload.message.includes("Unable to preload CSS") && i.preventDefault()
        }
        ),
        window.useNuxtApp || (window.useNuxtApp = be);
        const s = n.hook("app:error", (...i) => {}
        );
        n.hook("app:mounted", s)
    }
    const r = n.payload.config;
    return n.provide("config", r),
    n
}
function Z_(e, t) {
    t.hooks && e.hooks.addHooks(t.hooks)
}
async function ev(e, t) {
    if (typeof t == "function") {
        const {provide: n} = await e.runWithContext( () => t(e)) || {};
        if (n && typeof n == "object")
            for (const r in n)
                e.provide(r, n[r])
    }
}
async function RS(e, t) {
    const n = new Set
      , r = []
      , o = []
      , s = [];
    let i = 0;
    async function a(l) {
        var u;
        const c = ((u = l.dependsOn) == null ? void 0 : u.filter(f => t.some(d => d._name === f) && !n.has(f))) ?? [];
        if (c.length > 0)
            r.push([new Set(c), l]);
        else {
            const f = ev(e, l).then(async () => {
                l._name && (n.add(l._name),
                await Promise.all(r.map(async ([d,h]) => {
                    d.has(l._name) && (d.delete(l._name),
                    d.size === 0 && (i++,
                    await a(h)))
                }
                )))
            }
            );
            l.parallel ? o.push(f.catch(d => s.push(d))) : await f
        }
    }
    for (const l of t)
        Z_(e, l);
    for (const l of t)
        await a(l);
    if (await Promise.all(o),
    i)
        for (let l = 0; l < i; l++)
            await Promise.all(o);
    if (s.length)
        throw s[0]
}
function Mr(e) {
    if (typeof e == "function")
        return e;
    const t = e._name || e.name;
    return delete e.name,
    Object.assign(e.setup || ( () => {}
    ), e, {
        [Q_]: !0,
        _name: t
    })
}
const OS = Mr;
function _c(e, t, n) {
    const r = () => t();
    return jd(e._id).set(e),
    e.vueApp.runWithContext(r)
}
function Md(e) {
    var n;
    let t;
    return zn() && (t = (n = Me()) == null ? void 0 : n.appContext.app.$nuxt),
    t || (t = jd(e).tryUse()),
    t || null
}
function be(e) {
    const t = Md(e);
    if (!t)
        throw new Error("[nuxt] instance unavailable");
    return t
}
function Dn(e) {
    return be().$config
}
function $o(e, t, n) {
    Object.defineProperty(e, t, {
        get: () => n
    })
}
function _i(e) {
    if (e === null || typeof e != "object")
        return !1;
    const t = Object.getPrototypeOf(e);
    return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0
}
function ea(e, t, n=".", r) {
    if (!_i(t))
        return ea(e, {}, n, r);
    const o = Object.assign({}, t);
    for (const s in e) {
        if (s === "__proto__" || s === "constructor")
            continue;
        const i = e[s];
        i != null && (r && r(o, s, i, n) || (Array.isArray(i) && Array.isArray(o[s]) ? o[s] = [...i, ...o[s]] : _i(i) && _i(o[s]) ? o[s] = ea(i, o[s], (n ? `${n}.` : "") + s.toString(), r) : o[s] = i))
    }
    return o
}
function tv(e) {
    return (...t) => t.reduce( (n, r) => ea(n, r, "", e), {})
}
const CS = tv();
function nv(e, t) {
    try {
        return t in e
    } catch {
        return !1
    }
}
class ta extends Error {
    constructor(n, r={}) {
        super(n, r);
        yn(this, "statusCode", 500);
        yn(this, "fatal", !1);
        yn(this, "unhandled", !1);
        yn(this, "statusMessage");
        yn(this, "data");
        yn(this, "cause");
        r.cause && !this.cause && (this.cause = r.cause)
    }
    toJSON() {
        const n = {
            message: this.message,
            statusCode: na(this.statusCode, 500)
        };
        return this.statusMessage && (n.statusMessage = Fd(this.statusMessage)),
        this.data !== void 0 && (n.data = this.data),
        n
    }
}
yn(ta, "__h3_error__", !0);
function rv(e) {
    if (typeof e == "string")
        return new ta(e);
    if (ov(e))
        return e;
    const t = new ta(e.message ?? e.statusMessage ?? "",{
        cause: e.cause || e
    });
    if (nv(e, "stack"))
        try {
            Object.defineProperty(t, "stack", {
                get() {
                    return e.stack
                }
            })
        } catch {
            try {
                t.stack = e.stack
            } catch {}
        }
    if (e.data && (t.data = e.data),
    e.statusCode ? t.statusCode = na(e.statusCode, t.statusCode) : e.status && (t.statusCode = na(e.status, t.statusCode)),
    e.statusMessage ? t.statusMessage = e.statusMessage : e.statusText && (t.statusMessage = e.statusText),
    t.statusMessage) {
        const n = t.statusMessage
          , r = Fd(t.statusMessage)
    }
    return e.fatal !== void 0 && (t.fatal = e.fatal),
    e.unhandled !== void 0 && (t.unhandled = e.unhandled),
    t
}
function ov(e) {
    var t;
    return ((t = e == null ? void 0 : e.constructor) == null ? void 0 : t.__h3_error__) === !0
}
const sv = /[^\u0009\u0020-\u007E]/g;
function Fd(e="") {
    return e.replace(sv, "")
}
function na(e, t=200) {
    return !e || (typeof e == "string" && (e = Number.parseInt(e, 10)),
    e < 100 || e > 999) ? t : e
}
const PS = Symbol("layout-meta")
  , iv = Symbol("route")
  , dn = () => {
    var e;
    return (e = be()) == null ? void 0 : e.$router
}
  , IS = () => zn() ? nt(iv, be()._route) : be()._route;
function kS(e) {
    return e
}
const av = (e, t, n={}) => {
    const r = be()
      , o = n.global || typeof e != "string"
      , s = t;
    s && (o ? r._middleware.global.push(s) : r._middleware.named[e] = s)
}
  , lv = () => {
    try {
        if (be()._processingMiddleware)
            return !0
    } catch {
        return !1
    }
    return !1
}
  , Wn = (e, t) => {
    e || (e = "/");
    const n = typeof e == "string" ? e : "path"in e ? ra(e) : dn().resolve(e).href;
    if (t != null && t.open) {
        const {target: l="_blank", windowFeatures: c={}} = t.open
          , u = Object.entries(c).filter( ([f,d]) => d !== void 0).map( ([f,d]) => `${f.toLowerCase()}=${d}`).join(", ");
        return open(n, l, u),
        Promise.resolve()
    }
    const r = vn(n, {
        acceptRelative: !0
    })
      , o = (t == null ? void 0 : t.external) || r;
    if (o) {
        if (!(t != null && t.external))
            throw new Error("Navigating to an external URL is not allowed by default. Use `navigateTo(url, { external: true })`.");
        const {protocol: l} = new URL(n,window.location.href);
        if (l && k_(l))
            throw new Error(`Cannot navigate to a URL with '${l}' protocol.`)
    }
    const s = lv();
    if (!o && s) {
        if (t != null && t.replace) {
            if (typeof e == "string") {
                const {pathname: l, search: c, hash: u} = Za(e);
                return {
                    path: l,
                    ...c && {
                        query: Bs(c)
                    },
                    ...u && {
                        hash: u
                    },
                    replace: !0
                }
            }
            return {
                ...e,
                replace: !0
            }
        }
        return e
    }
    const i = dn()
      , a = be();
    return o ? (a._scope.stop(),
    t != null && t.replace ? location.replace(n) : location.href = n,
    s ? a.isHydrating ? new Promise( () => {}
    ) : !1 : Promise.resolve()) : t != null && t.replace ? i.replace(e) : i.push(e)
}
;
function ra(e) {
    return Qa(e.path || "", e.query || {}) + (e.hash || "")
}
const $d = "__nuxt_error"
  , Vd = () => Fs(be().payload, "error")
  , NS = e => {
    const t = cv(e);
    try {
        const n = be()
          , r = Vd();
        n.hooks.callHook("app:error", t),
        r.value || (r.value = t)
    } catch {
        throw t
    }
    return t
}
  , DS = async (e={}) => {
    const t = be()
      , n = Vd();
    t.callHook("app:error:cleared", e),
    e.redirect && await dn().replace(e.redirect),
    n.value = J_
}
  , xS = e => !!e && typeof e == "object" && $d in e
  , cv = e => {
    const t = rv(e);
    return Object.defineProperty(t, $d, {
        value: !0,
        configurable: !1,
        writable: !1
    }),
    t
}
;
/*!
 * pinia v3.0.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let Hd;
const Ys = e => Hd = e
  , Ud = Symbol();
function oa(e) {
    return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function"
}
var io;
(function(e) {
    e.direct = "direct",
    e.patchObject = "patch object",
    e.patchFunction = "patch function"
}
)(io || (io = {}));
function jS() {
    const e = So(!0)
      , t = e.run( () => De({}));
    let n = []
      , r = [];
    const o = $a({
        install(s) {
            Ys(o),
            o._a = s,
            s.provide(Ud, o),
            s.config.globalProperties.$pinia = o,
            r.forEach(i => n.push(i)),
            r = []
        },
        use(s) {
            return this._a ? n.push(s) : r.push(s),
            this
        },
        _p: n,
        _a: null,
        _e: e,
        _s: new Map,
        state: t
    });
    return o
}
const Wd = () => {}
;
function vc(e, t, n, r=Wd) {
    e.add(t);
    const o = () => {
        e.delete(t) && r()
    }
    ;
    return !n && Jn() && br(o),
    o
}
function tr(e, ...t) {
    e.forEach(n => {
        n(...t)
    }
    )
}
const uv = e => e()
  , yc = Symbol()
  , vi = Symbol();
function sa(e, t) {
    e instanceof Map && t instanceof Map ? t.forEach( (n, r) => e.set(r, n)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
    for (const n in t) {
        if (!t.hasOwnProperty(n))
            continue;
        const r = t[n]
          , o = e[n];
        oa(o) && oa(r) && e.hasOwnProperty(n) && !ge(r) && !Gt(r) ? e[n] = sa(o, r) : e[n] = r
    }
    return e
}
const fv = Symbol();
function dv(e) {
    return !oa(e) || !Object.prototype.hasOwnProperty.call(e, fv)
}
const {assign: wn} = Object;
function hv(e) {
    return !!(ge(e) && e.effect)
}
function pv(e, t, n, r) {
    const {state: o, actions: s, getters: i} = t
      , a = n.state.value[e];
    let l;
    function c() {
        a || (n.state.value[e] = o ? o() : {});
        const u = dm(n.state.value[e]);
        return wn(u, s, Object.keys(i || {}).reduce( (f, d) => (f[d] = $a(ne( () => {
            Ys(n);
            const h = n._s.get(e);
            return i[d].call(h, h)
        }
        )),
        f), {}))
    }
    return l = Bd(e, c, t, n, r, !0),
    l
}
function Bd(e, t, n={}, r, o, s) {
    let i;
    const a = wn({
        actions: {}
    }, n)
      , l = {
        deep: !0
    };
    let c, u, f = new Set, d = new Set, h;
    const g = r.state.value[e];
    !s && !g && (r.state.value[e] = {}),
    De({});
    let m;
    function E(x) {
        let A;
        c = u = !1,
        typeof x == "function" ? (x(r.state.value[e]),
        A = {
            type: io.patchFunction,
            storeId: e,
            events: h
        }) : (sa(r.state.value[e], x),
        A = {
            type: io.patchObject,
            payload: x,
            storeId: e,
            events: h
        });
        const k = m = Symbol();
        kn().then( () => {
            m === k && (c = !0)
        }
        ),
        u = !0,
        tr(f, A, r.state.value[e])
    }
    const v = s ? function() {
        const {state: A} = n
          , k = A ? A() : {};
        this.$patch(H => {
            wn(H, k)
        }
        )
    }
    : Wd;
    function y() {
        i.stop(),
        f.clear(),
        d.clear(),
        r._s.delete(e)
    }
    const p = (x, A="") => {
        if (yc in x)
            return x[vi] = A,
            x;
        const k = function() {
            Ys(r);
            const H = Array.from(arguments)
              , j = new Set
              , Y = new Set;
            function re(z) {
                j.add(z)
            }
            function Q(z) {
                Y.add(z)
            }
            tr(d, {
                args: H,
                name: k[vi],
                store: S,
                after: re,
                onError: Q
            });
            let B;
            try {
                B = x.apply(this && this.$id === e ? this : S, H)
            } catch (z) {
                throw tr(Y, z),
                z
            }
            return B instanceof Promise ? B.then(z => (tr(j, z),
            z)).catch(z => (tr(Y, z),
            Promise.reject(z))) : (tr(j, B),
            B)
        };
        return k[yc] = !0,
        k[vi] = A,
        k
    }
      , _ = {
        _p: r,
        $id: e,
        $onAction: vc.bind(null, d),
        $patch: E,
        $reset: v,
        $subscribe(x, A={}) {
            const k = vc(f, x, A.detached, () => H())
              , H = i.run( () => me( () => r.state.value[e], j => {
                (A.flush === "sync" ? u : c) && x({
                    storeId: e,
                    type: io.direct,
                    events: h
                }, j)
            }
            , wn({}, l, A)));
            return k
        },
        $dispose: y
    }
      , S = wt(_);
    r._s.set(e, S);
    const C = (r._a && r._a.runWithContext || uv)( () => r._e.run( () => (i = So()).run( () => t({
        action: p
    }))));
    for (const x in C) {
        const A = C[x];
        if (ge(A) && !hv(A) || Gt(A))
            s || (g && dv(A) && (ge(A) ? A.value = g[x] : sa(A, g[x])),
            r.state.value[e][x] = A);
        else if (typeof A == "function") {
            const k = p(A, x);
            C[x] = k,
            a.actions[x] = A
        }
    }
    return wn(S, C),
    wn(ce(S), C),
    Object.defineProperty(S, "$state", {
        get: () => r.state.value[e],
        set: x => {
            E(A => {
                wn(A, x)
            }
            )
        }
    }),
    r._p.forEach(x => {
        wn(S, i.run( () => x({
            store: S,
            app: r._a,
            pinia: r,
            options: a
        })))
    }
    ),
    g && s && n.hydrate && n.hydrate(S.$state, g),
    c = !0,
    u = !0,
    S
}
/*! #__NO_SIDE_EFFECTS__ */
function MS(e, t, n) {
    let r;
    const o = typeof t == "function";
    r = o ? n : t;
    function s(i, a) {
        const l = zn();
        return i = i || (l ? nt(Ud, null) : null),
        i && Ys(i),
        i = Hd,
        i._s.has(e) || (o ? Bd(e, t, r, i) : pv(e, r, i)),
        i._s.get(e)
    }
    return s.$id = e,
    s
}
function FS(e) {
    const t = ce(e)
      , n = {};
    for (const r in t) {
        const o = t[r];
        o.effect ? n[r] = ne({
            get: () => e[r],
            set(s) {
                e[r] = s
            }
        }) : (ge(o) || Gt(o)) && (n[r] = Fs(e, r))
    }
    return n
}
function mv(e) {
    const t = _v(e)
      , n = new ArrayBuffer(t.length)
      , r = new DataView(n);
    for (let o = 0; o < n.byteLength; o++)
        r.setUint8(o, t.charCodeAt(o));
    return n
}
const gv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function _v(e) {
    e.length % 4 === 0 && (e = e.replace(/==?$/, ""));
    let t = ""
      , n = 0
      , r = 0;
    for (let o = 0; o < e.length; o++)
        n <<= 6,
        n |= gv.indexOf(e[o]),
        r += 6,
        r === 24 && (t += String.fromCharCode((n & 16711680) >> 16),
        t += String.fromCharCode((n & 65280) >> 8),
        t += String.fromCharCode(n & 255),
        n = r = 0);
    return r === 12 ? (n >>= 4,
    t += String.fromCharCode(n)) : r === 18 && (n >>= 2,
    t += String.fromCharCode((n & 65280) >> 8),
    t += String.fromCharCode(n & 255)),
    t
}
const vv = -1
  , yv = -2
  , bv = -3
  , Ev = -4
  , wv = -5
  , Tv = -6;
function Sv(e, t) {
    return Lv(JSON.parse(e), t)
}
function Lv(e, t) {
    if (typeof e == "number")
        return o(e, !0);
    if (!Array.isArray(e) || e.length === 0)
        throw new Error("Invalid input");
    const n = e
      , r = Array(n.length);
    function o(s, i=!1) {
        if (s === vv)
            return;
        if (s === bv)
            return NaN;
        if (s === Ev)
            return 1 / 0;
        if (s === wv)
            return -1 / 0;
        if (s === Tv)
            return -0;
        if (i || typeof s != "number")
            throw new Error("Invalid input");
        if (s in r)
            return r[s];
        const a = n[s];
        if (!a || typeof a != "object")
            r[s] = a;
        else if (Array.isArray(a))
            if (typeof a[0] == "string") {
                const l = a[0]
                  , c = t && Object.hasOwn(t, l) ? t[l] : void 0;
                if (c) {
                    let u = a[1];
                    return typeof u != "number" && (u = n.push(a[1]) - 1),
                    r[s] = c(o(u))
                }
                switch (l) {
                case "Date":
                    r[s] = new Date(a[1]);
                    break;
                case "Set":
                    const u = new Set;
                    r[s] = u;
                    for (let h = 1; h < a.length; h += 1)
                        u.add(o(a[h]));
                    break;
                case "Map":
                    const f = new Map;
                    r[s] = f;
                    for (let h = 1; h < a.length; h += 2)
                        f.set(o(a[h]), o(a[h + 1]));
                    break;
                case "RegExp":
                    r[s] = new RegExp(a[1],a[2]);
                    break;
                case "Object":
                    r[s] = Object(a[1]);
                    break;
                case "BigInt":
                    r[s] = BigInt(a[1]);
                    break;
                case "null":
                    const d = Object.create(null);
                    r[s] = d;
                    for (let h = 1; h < a.length; h += 2)
                        d[a[h]] = o(a[h + 1]);
                    break;
                case "Int8Array":
                case "Uint8Array":
                case "Uint8ClampedArray":
                case "Int16Array":
                case "Uint16Array":
                case "Int32Array":
                case "Uint32Array":
                case "Float32Array":
                case "Float64Array":
                case "BigInt64Array":
                case "BigUint64Array":
                    {
                        const h = globalThis[l]
                          , g = new h(o(a[1]));
                        r[s] = a[2] !== void 0 ? g.subarray(a[2], a[3]) : g;
                        break
                    }
                case "ArrayBuffer":
                    {
                        const h = a[1]
                          , g = mv(h);
                        r[s] = g;
                        break
                    }
                case "Temporal.Duration":
                case "Temporal.Instant":
                case "Temporal.PlainDate":
                case "Temporal.PlainTime":
                case "Temporal.PlainDateTime":
                case "Temporal.PlainMonthDay":
                case "Temporal.PlainYearMonth":
                case "Temporal.ZonedDateTime":
                    {
                        const h = l.slice(9);
                        r[s] = Temporal[h].from(a[1]);
                        break
                    }
                case "URL":
                    {
                        const h = new URL(a[1]);
                        r[s] = h;
                        break
                    }
                case "URLSearchParams":
                    {
                        const h = new URLSearchParams(a[1]);
                        r[s] = h;
                        break
                    }
                default:
                    throw new Error(`Unknown type ${l}`)
                }
            } else {
                const l = new Array(a.length);
                r[s] = l;
                for (let c = 0; c < a.length; c += 1) {
                    const u = a[c];
                    u !== yv && (l[c] = o(u))
                }
            }
        else {
            const l = {};
            r[s] = l;
            for (const c in a) {
                if (c === "__proto__")
                    throw new Error("Cannot parse an object with a `__proto__` property");
                const u = a[c];
                l[c] = o(u)
            }
        }
        return r[s]
    }
    return o(0)
}
const Av = new Set(["link", "style", "script", "noscript"])
  , Rv = new Set(["title", "titleTemplate", "script", "style", "noscript"])
  , $S = new Set(["base", "meta", "link", "style", "script", "noscript"])
  , Ov = new Set(["title", "base", "htmlAttrs", "bodyAttrs", "meta", "link", "style", "script", "noscript"])
  , Cv = new Set(["base", "title", "titleTemplate", "bodyAttrs", "htmlAttrs", "templateParams"])
  , Pv = new Set(["key", "tagPosition", "tagPriority", "tagDuplicateStrategy", "innerHTML", "textContent", "processTemplateParams"])
  , Iv = new Set(["templateParams", "htmlAttrs", "bodyAttrs"])
  , tl = new Set(["theme-color", "google-site-verification", "og", "article", "book", "profile", "twitter", "author"])
  , _o = {
    META: new Set(["twitter"]),
    OG: new Set(["og", "book", "article", "profile", "fb"]),
    MEDIA: new Set(["ogImage", "ogVideo", "ogAudio", "twitterImage"]),
    HTTP_EQUIV: new Set(["contentType", "defaultStyle", "xUaCompatible"])
}
  , kv = {
    articleExpirationTime: "article:expiration_time",
    articleModifiedTime: "article:modified_time",
    articlePublishedTime: "article:published_time",
    bookReleaseDate: "book:release_date",
    fbAppId: "fb:app_id",
    ogAudioSecureUrl: "og:audio:secure_url",
    ogAudioUrl: "og:audio",
    ogImageSecureUrl: "og:image:secure_url",
    ogImageUrl: "og:image",
    ogSiteName: "og:site_name",
    ogVideoSecureUrl: "og:video:secure_url",
    ogVideoUrl: "og:video",
    profileFirstName: "profile:first_name",
    profileLastName: "profile:last_name",
    profileUsername: "profile:username",
    msapplicationConfig: "msapplication-Config",
    msapplicationTileColor: "msapplication-TileColor",
    msapplicationTileImage: "msapplication-TileImage"
}
  , Yd = {
    appleItunesApp: {
        unpack: {
            entrySeparator: ", ",
            resolve: ({key: e, value: t}) => `${sn(e)}=${t}`
        }
    },
    refresh: {
        metaKey: "http-equiv",
        unpack: {
            entrySeparator: ";",
            resolve: ({key: e, value: t}) => e === "seconds" ? `${t}` : void 0
        }
    },
    robots: {
        unpack: {
            entrySeparator: ", ",
            resolve: ({key: e, value: t}) => typeof t == "boolean" ? sn(e) : `${sn(e)}:${t}`
        }
    },
    contentSecurityPolicy: {
        metaKey: "http-equiv",
        unpack: {
            entrySeparator: "; ",
            resolve: ({key: e, value: t}) => `${sn(e)} ${t}`
        }
    },
    charset: {}
};
function sn(e) {
    const t = e.replace(/([A-Z])/g, "-$1").toLowerCase()
      , n = t.indexOf("-");
    return n === -1 ? t : _o.META.has(t.slice(0, n)) || _o.OG.has(t.slice(0, n)) ? e.replace(/([A-Z])/g, ":$1").toLowerCase() : t
}
function Kd(e) {
    return Object.fromEntries(Object.entries(e).filter( ([t,n]) => String(n) !== "false" && t))
}
function ia(e) {
    return Array.isArray(e) ? e.map(ia) : !e || typeof e != "object" ? e : Object.fromEntries(Object.entries(e).map( ([t,n]) => [sn(t), ia(n)]))
}
function Xd(e, t={}) {
    const {entrySeparator: n="", keyValueSeparator: r="", wrapValue: o, resolve: s} = t;
    return Object.entries(e).map( ([i,a]) => {
        if (s) {
            const c = s({
                key: i,
                value: a
            });
            if (c !== void 0)
                return c
        }
        const l = typeof a == "object" ? Xd(a, t) : typeof a == "number" ? a.toString() : typeof a == "string" && o ? `${o}${a.replace(new RegExp(o,"g"), `\\${o}`)}${o}` : a;
        return `${i}${r}${l}`
    }
    ).join(n)
}
function bc(e, t) {
    const n = Kd(t)
      , r = sn(e)
      , o = Gd(r);
    if (!tl.has(r))
        return [{
            [o]: r,
            ...n
        }];
    const s = Object.fromEntries(Object.entries(n).map( ([i,a]) => [`${e}${i === "url" ? "" : `${i[0].toUpperCase()}${i.slice(1)}`}`, a]));
    return bs(s || {}).sort( (i, a) => {
        var l, c;
        return (((l = i[o]) == null ? void 0 : l.length) || 0) - (((c = a[o]) == null ? void 0 : c.length) || 0)
    }
    )
}
function Gd(e) {
    var r;
    if (((r = Yd[e]) == null ? void 0 : r.metaKey) === "http-equiv" || _o.HTTP_EQUIV.has(e))
        return "http-equiv";
    const t = sn(e)
      , n = t.indexOf(":");
    return n === -1 ? "name" : _o.OG.has(t.slice(0, n)) ? "property" : "name"
}
function Nv(e) {
    return kv[e] || sn(e)
}
function Dv(e, t) {
    var n;
    return t === "refresh" ? `${e.seconds};url=${e.url}` : Xd(ia(e), {
        keyValueSeparator: "=",
        entrySeparator: ", ",
        resolve: ({value: r, key: o}) => r === null ? "" : typeof r == "boolean" ? o : void 0,
        ...(n = Yd[t]) == null ? void 0 : n.unpack
    })
}
function bs(e) {
    const t = []
      , n = {};
    for (const [o,s] of Object.entries(e)) {
        if (Array.isArray(s)) {
            if (o === "themeColor") {
                s.forEach(i => {
                    typeof i == "object" && i !== null && t.push({
                        name: "theme-color",
                        ...i
                    })
                }
                );
                continue
            }
            for (const i of s)
                if (typeof i == "object" && i !== null) {
                    const a = []
                      , l = [];
                    for (const [c,u] of Object.entries(i)) {
                        const f = `${o}${c === "url" ? "" : `:${c}`}`
                          , d = bs({
                            [f]: u
                        });
                        (c === "url" ? a : l).push(...d)
                    }
                    t.push(...a, ...l)
                } else
                    t.push(...typeof i == "string" ? bs({
                        [o]: i
                    }) : bc(o, i));
            continue
        }
        if (typeof s == "object" && s)
            if (_o.MEDIA.has(o)) {
                const i = o.startsWith("twitter") ? "twitter" : "og"
                  , a = o.replace(/^(og|twitter)/, "").toLowerCase()
                  , l = i === "twitter" ? "name" : "property";
                s.url && t.push({
                    [l]: `${i}:${a}`,
                    content: s.url
                }),
                s.secureUrl && t.push({
                    [l]: `${i}:${a}:secure_url`,
                    content: s.secureUrl
                });
                for (const [c,u] of Object.entries(s))
                    c !== "url" && c !== "secureUrl" && t.push({
                        [l]: `${i}:${a}:${c}`,
                        content: u
                    })
            } else
                tl.has(sn(o)) ? t.push(...bc(o, s)) : n[o] = Kd(s);
        else
            n[o] = s
    }
    const r = Object.entries(n).map( ([o,s]) => {
        if (o === "charset")
            return {
                charset: s === null ? "_null" : s
            };
        const i = Gd(o)
          , a = Nv(o)
          , l = s === null ? "_null" : typeof s == "object" ? Dv(s, o) : typeof s == "number" ? s.toString() : s;
        return i === "http-equiv" ? {
            "http-equiv": a,
            content: l
        } : {
            [i]: a,
            content: l
        }
    }
    );
    return [...t, ...r].map(o => "content"in o && o.content === "_null" ? {
        ...o,
        content: null
    } : o)
}
const xv = {
    key: "flatMeta",
    hooks: {
        "entries:normalize": e => {
            const t = [];
            e.tags = e.tags.map(n => n.tag !== "_flatMeta" ? n : (t.push(bs(n.props).map(r => ({
                ...n,
                tag: "meta",
                props: r
            }))),
            !1)).filter(Boolean).concat(...t)
        }
    }
}
  , jv = ["name", "property", "http-equiv"]
  , Mv = new Set(["viewport", "description", "keywords", "robots"]);
function Fv(e) {
    const t = e.split(":");
    return t.length ? tl.has(t[1]) : !1
}
function Ec(e) {
    const {props: t, tag: n} = e;
    if (Cv.has(n))
        return n;
    if (n === "link" && t.rel === "canonical")
        return "canonical";
    if (t.charset)
        return "charset";
    if (e.tag === "meta") {
        for (const r of jv)
            if (t[r] !== void 0) {
                const o = t[r]
                  , s = o.includes(":")
                  , i = Mv.has(o)
                  , l = !(s || i) && e.key ? `:key:${e.key}` : "";
                return `${n}:${o}${l}`
            }
    }
    if (e.key)
        return `${n}:key:${e.key}`;
    if (t.id)
        return `${n}:id:${t.id}`;
    if (Rv.has(n)) {
        const r = e.textContent || e.innerHTML;
        if (r)
            return `${n}:content:${r}`
    }
}
function VS(e) {
    const t = e._h || e._d;
    if (t)
        return t;
    const n = e.textContent || e.innerHTML;
    return n || `${e.tag}:${Object.entries(e.props).map( ([r,o]) => `${r}:${String(o)}`).join(",")}`
}
function Es(e, t, n) {
    typeof e === "function" && (!n || n !== "titleTemplate" && !(n[0] === "o" && n[1] === "n")) && (e = e());
    let o;
    if (t && (o = t(n, e)),
    Array.isArray(o))
        return o.map(s => Es(s, t));
    if ((o == null ? void 0 : o.constructor) === Object) {
        const s = {};
        for (const i of Object.keys(o))
            s[i] = Es(o[i], t, i);
        return s
    }
    return o
}
function $v(e, t) {
    const n = e === "style" ? new Map : new Set;
    function r(o) {
        const s = o.trim();
        if (s)
            if (e === "style") {
                const [i,...a] = s.split(":").map(l => l.trim());
                i && a.length && n.set(i, a.join(":"))
            } else
                s.split(" ").filter(Boolean).forEach(i => n.add(i))
    }
    return typeof t == "string" ? e === "style" ? t.split(";").forEach(r) : r(t) : Array.isArray(t) ? t.forEach(o => r(o)) : t && typeof t == "object" && Object.entries(t).forEach( ([o,s]) => {
        s && s !== "false" && (e === "style" ? n.set(o.trim(), s) : r(o))
    }
    ),
    n
}
function Vv(e, t) {
    return e.props = e.props || {},
    t ? e.tag === "templateParams" ? (e.props = t,
    e) : (Object.entries(t).forEach( ([n,r]) => {
        if (r === null) {
            e.props[n] = null;
            return
        }
        if (n === "class" || n === "style") {
            e.props[n] = $v(n, r);
            return
        }
        if (Pv.has(n)) {
            if (["textContent", "innerHTML"].includes(n) && typeof r == "object") {
                let i = t.type;
                if (t.type || (i = "application/json"),
                !(i != null && i.endsWith("json")) && i !== "speculationrules")
                    return;
                t.type = i,
                e.props.type = i,
                e[n] = JSON.stringify(r)
            } else
                e[n] = r;
            return
        }
        const o = String(r)
          , s = n.startsWith("data-");
        o === "true" || o === "" ? e.props[n] = s ? o : !0 : !r && s && o === "false" ? e.props[n] = "false" : r !== void 0 && (e.props[n] = r)
    }
    ),
    e) : e
}
function Hv(e, t) {
    const n = typeof t == "object" && typeof t != "function" ? t : {
        [e === "script" || e === "noscript" || e === "style" ? "innerHTML" : "textContent"]: t
    }
      , r = Vv({
        tag: e,
        props: {}
    }, n);
    return r.key && Av.has(r.tag) && (r.props["data-hid"] = r._h = r.key),
    r.tag === "script" && typeof r.innerHTML == "object" && (r.innerHTML = JSON.stringify(r.innerHTML),
    r.props.type = r.props.type || "application/json"),
    Array.isArray(r.props.content) ? r.props.content.map(o => ({
        ...r,
        props: {
            ...r.props,
            content: o
        }
    })) : r
}
function Uv(e, t) {
    if (!e)
        return [];
    typeof e == "function" && (e = e());
    const n = (o, s) => {
        for (let i = 0; i < t.length; i++)
            s = t[i](o, s);
        return s
    }
    ;
    e = n(void 0, e);
    const r = [];
    return e = Es(e, n),
    Object.entries(e || {}).forEach( ([o,s]) => {
        if (s !== void 0)
            for (const i of Array.isArray(s) ? s : [s])
                r.push(Hv(o, i))
    }
    ),
    r.flat()
}
const aa = (e, t) => e._w === t._w ? e._p - t._p : e._w - t._w
  , wc = {
    base: -10,
    title: 10
}
  , Wv = {
    critical: -8,
    high: -1,
    low: 2
}
  , Tc = {
    meta: {
        "content-security-policy": -30,
        charset: -20,
        viewport: -15
    },
    link: {
        preconnect: 20,
        stylesheet: 60,
        preload: 70,
        modulepreload: 70,
        prefetch: 90,
        "dns-prefetch": 90,
        prerender: 90
    },
    script: {
        async: 30,
        defer: 80,
        sync: 50
    },
    style: {
        imported: 40,
        sync: 60
    }
}
  , Bv = /@import/
  , Xr = e => e === "" || e === !0;
function Yv(e, t) {
    var s;
    if (typeof t.tagPriority == "number")
        return t.tagPriority;
    let n = 100;
    const r = Wv[t.tagPriority] || 0
      , o = e.resolvedOptions.disableCapoSorting ? {
        link: {},
        script: {},
        style: {}
    } : Tc;
    if (t.tag in wc)
        n = wc[t.tag];
    else if (t.tag === "meta") {
        const i = t.props["http-equiv"] === "content-security-policy" ? "content-security-policy" : t.props.charset ? "charset" : t.props.name === "viewport" ? "viewport" : null;
        i && (n = Tc.meta[i])
    } else
        t.tag === "link" && t.props.rel ? n = o.link[t.props.rel] : t.tag === "script" ? Xr(t.props.async) ? n = o.script.async : t.props.src && !Xr(t.props.defer) && !Xr(t.props.async) && t.props.type !== "module" && !((s = t.props.type) != null && s.endsWith("json")) ? n = o.script.sync : Xr(t.props.defer) && t.props.src && !Xr(t.props.async) && (n = o.script.defer) : t.tag === "style" && (n = t.innerHTML && Bv.test(t.innerHTML) ? o.style.imported : o.style.sync);
    return (n || 100) + r
}
function Sc(e, t) {
    const n = typeof t == "function" ? t(e) : t
      , r = n.key || String(e.plugins.size + 1);
    e.plugins.get(r) || (e.plugins.set(r, n),
    e.hooks.addHooks(n.hooks || {}))
}
function HS(e={}) {
    var a;
    const t = Dd();
    t.addHooks(e.hooks || {});
    const n = !e.document
      , r = new Map
      , o = new Map
      , s = new Set
      , i = {
        _entryCount: 1,
        plugins: o,
        dirty: !1,
        resolvedOptions: e,
        hooks: t,
        ssr: n,
        entries: r,
        headEntries() {
            return [...r.values()]
        },
        use: l => Sc(i, l),
        push(l, c) {
            const u = {
                ...c || {}
            };
            delete u.head;
            const f = u._index ?? i._entryCount++
              , d = {
                _i: f,
                input: l,
                options: u
            }
              , h = {
                _poll(g=!1) {
                    i.dirty = !0,
                    !g && s.add(f),
                    t.callHook("entries:updated", i)
                },
                dispose() {
                    r.delete(f) && i.invalidate()
                },
                patch(g) {
                    (!u.mode || u.mode === "server" && n || u.mode === "client" && !n) && (d.input = g,
                    r.set(f, d),
                    h._poll())
                }
            };
            return h.patch(l),
            h
        },
        async resolveTags() {
            var h;
            const l = {
                tagMap: new Map,
                tags: [],
                entries: [...i.entries.values()]
            };
            for (await t.callHook("entries:resolve", l); s.size; ) {
                const g = s.values().next().value;
                s.delete(g);
                const m = r.get(g);
                if (m) {
                    const E = {
                        tags: Uv(m.input, e.propResolvers || []).map(v => Object.assign(v, m.options)),
                        entry: m
                    };
                    await t.callHook("entries:normalize", E),
                    m._tags = E.tags.map( (v, y) => (v._w = Yv(i, v),
                    v._p = (m._i << 10) + y,
                    v._d = Ec(v),
                    v))
                }
            }
            let c = !1;
            l.entries.flatMap(g => (g._tags || []).map(m => ({
                ...m,
                props: {
                    ...m.props
                }
            }))).sort(aa).reduce( (g, m) => {
                const E = String(m._d || m._p);
                if (!g.has(E))
                    return g.set(E, m);
                const v = g.get(E);
                if (((m == null ? void 0 : m.tagDuplicateStrategy) || (Iv.has(m.tag) ? "merge" : null) || (m.key && m.key === v.key ? "merge" : null)) === "merge") {
                    const p = {
                        ...v.props
                    };
                    Object.entries(m.props).forEach( ([_,S]) => p[_] = _ === "style" ? new Map([...v.props.style || new Map, ...S]) : _ === "class" ? new Set([...v.props.class || new Set, ...S]) : S),
                    g.set(E, {
                        ...m,
                        props: p
                    })
                } else
                    m._p >> 10 === v._p >> 10 && m.tag === "meta" && Fv(E) ? (g.set(E, Object.assign([...Array.isArray(v) ? v : [v], m], m)),
                    c = !0) : (m._w === v._w ? m._p > v._p : (m == null ? void 0 : m._w) < (v == null ? void 0 : v._w)) && g.set(E, m);
                return g
            }
            , l.tagMap);
            const u = l.tagMap.get("title")
              , f = l.tagMap.get("titleTemplate");
            if (i._title = u == null ? void 0 : u.textContent,
            f) {
                const g = f == null ? void 0 : f.textContent;
                if (i._titleTemplate = g,
                g) {
                    let m = typeof g == "function" ? g(u == null ? void 0 : u.textContent) : g;
                    typeof m == "string" && !i.plugins.has("template-params") && (m = m.replace("%s", (u == null ? void 0 : u.textContent) || "")),
                    u ? m === null ? l.tagMap.delete("title") : l.tagMap.set("title", {
                        ...u,
                        textContent: m
                    }) : (f.tag = "title",
                    f.textContent = m)
                }
            }
            l.tags = Array.from(l.tagMap.values()),
            c && (l.tags = l.tags.flat().sort(aa)),
            await t.callHook("tags:beforeResolve", l),
            await t.callHook("tags:resolve", l),
            await t.callHook("tags:afterResolve", l);
            const d = [];
            for (const g of l.tags) {
                const {innerHTML: m, tag: E, props: v} = g;
                if (Ov.has(E) && !(Object.keys(v).length === 0 && !g.innerHTML && !g.textContent) && !(E === "meta" && !v.content && !v["http-equiv"] && !v.charset)) {
                    if (E === "script" && m) {
                        if ((h = v.type) != null && h.endsWith("json")) {
                            const y = typeof m == "string" ? m : JSON.stringify(m);
                            g.innerHTML = y.replace(/</g, "\\u003C")
                        } else
                            typeof m == "string" && (g.innerHTML = m.replace(new RegExp(`</${E}`,"g"), `<\\/${E}`));
                        g._d = Ec(g)
                    }
                    d.push(g)
                }
            }
            return d
        },
        invalidate() {
            for (const l of r.values())
                s.add(l._i);
            i.dirty = !0,
            t.callHook("entries:updated", i)
        }
    };
    return ((e == null ? void 0 : e.plugins) || []).forEach(l => Sc(i, l)),
    i.hooks.callHook("init", i),
    (a = e.init) == null || a.forEach(l => l && i.push(l)),
    i
}
const yi = "%separator";
function Kv(e, t, n=!1) {
    var o;
    let r;
    if (t === "s" || t === "pageTitle")
        r = e.pageTitle;
    else if (t.includes(".")) {
        const s = t.indexOf(".");
        r = (o = e[t.substring(0, s)]) == null ? void 0 : o[t.substring(s + 1)]
    } else
        r = e[t];
    if (r !== void 0)
        return n ? (r || "").replace(/\\/g, "\\\\").replace(/</g, "\\u003C").replace(/"/g, '\\"') : r || ""
}
function Vo(e, t, n, r=!1) {
    if (typeof e != "string" || !e.includes("%"))
        return e;
    let o = e;
    try {
        o = decodeURI(e)
    } catch {}
    const s = o.match(/%\w+(?:\.\w+)?/g);
    if (!s)
        return e;
    const i = e.includes(yi);
    return e = e.replace(/%\w+(?:\.\w+)?/g, a => {
        if (a === yi || !s.includes(a))
            return a;
        const l = Kv(t, a.slice(1), r);
        return l !== void 0 ? l : a
    }
    ).trim(),
    i && (e = e.split(yi).map(a => a.trim()).filter(a => a !== "").join(n ? ` ${n} ` : " ")),
    e
}
const Lc = e => e.includes(":key") ? e : e.split(":").join(":key:")
  , US = {
    key: "aliasSorting",
    hooks: {
        "tags:resolve": e => {
            let t = !1;
            for (const n of e.tags) {
                const r = n.tagPriority;
                if (!r)
                    continue;
                const o = String(r);
                if (o.startsWith("before:")) {
                    const s = Lc(o.slice(7))
                      , i = e.tagMap.get(s);
                    i && (typeof i.tagPriority == "number" && (n.tagPriority = i.tagPriority),
                    n._p = i._p - 1,
                    t = !0)
                } else if (o.startsWith("after:")) {
                    const s = Lc(o.slice(6))
                      , i = e.tagMap.get(s);
                    i && (typeof i.tagPriority == "number" && (n.tagPriority = i.tagPriority),
                    n._p = i._p + 1,
                    t = !0)
                }
            }
            t && (e.tags = e.tags.sort(aa))
        }
    }
}
  , WS = {
    key: "deprecations",
    hooks: {
        "entries:normalize": ({tags: e}) => {
            for (const t of e)
                t.props.children && (t.innerHTML = t.props.children,
                delete t.props.children),
                t.props.hid && (t.key = t.props.hid,
                delete t.props.hid),
                t.props.vmid && (t.key = t.props.vmid,
                delete t.props.vmid),
                t.props.body && (t.tagPosition = "bodyClose",
                delete t.props.body)
        }
    }
};
async function la(e) {
    if (typeof e === "function")
        return e;
    if (e instanceof Promise)
        return await e;
    if (Array.isArray(e))
        return await Promise.all(e.map(n => la(n)));
    if ((e == null ? void 0 : e.constructor) === Object) {
        const n = {};
        for (const r of Object.keys(e))
            n[r] = await la(e[r]);
        return n
    }
    return e
}
const BS = {
    key: "promises",
    hooks: {
        "entries:resolve": async e => {
            const t = [];
            for (const n in e.entries)
                e.entries[n]._promisesProcessed || t.push(la(e.entries[n].input).then(r => {
                    e.entries[n].input = r,
                    e.entries[n]._promisesProcessed = !0
                }
                ));
            await Promise.all(t)
        }
    }
}
  , Xv = {
    meta: "content",
    link: "href",
    htmlAttrs: "lang"
}
  , Gv = ["innerHTML", "textContent"]
  , YS = e => ({
    key: "template-params",
    hooks: {
        "entries:normalize": t => {
            var r, o, s;
            const n = ((o = (r = t.tags.filter(i => i.tag === "templateParams" && i.mode === "server")) == null ? void 0 : r[0]) == null ? void 0 : o.props) || {};
            Object.keys(n).length && (e._ssrPayload = {
                templateParams: {
                    ...((s = e._ssrPayload) == null ? void 0 : s.templateParams) || {},
                    ...n
                }
            })
        }
        ,
        "tags:resolve": ({tagMap: t, tags: n}) => {
            var s;
            const r = ((s = t.get("templateParams")) == null ? void 0 : s.props) || {}
              , o = r.separator || "|";
            delete r.separator,
            r.pageTitle = Vo(r.pageTitle || e._title || "", r, o);
            for (const i of n) {
                if (i.processTemplateParams === !1)
                    continue;
                const a = Xv[i.tag];
                if (a && typeof i.props[a] == "string")
                    i.props[a] = Vo(i.props[a], r, o);
                else if (i.processTemplateParams || i.tag === "titleTemplate" || i.tag === "title")
                    for (const l of Gv)
                        typeof i[l] == "string" && (i[l] = Vo(i[l], r, o, i.tag === "script" && i.props.type.endsWith("json")))
            }
            e._templateParams = r,
            e._separator = o
        }
        ,
        "tags:afterResolve": ({tagMap: t}) => {
            const n = t.get("title");
            n != null && n.textContent && n.processTemplateParams !== !1 && (n.textContent = Vo(n.textContent, e._templateParams, e._separator))
        }
    }
})
  , qv = (e, t) => ge(t) ? ie(t) : t
  , nl = "usehead";
function KS(e) {
    return {
        install(n) {
            n.config.globalProperties.$unhead = e,
            n.config.globalProperties.$head = e,
            n.provide(nl, e)
        }
    }.install
}
function qd() {
    if (zn()) {
        const e = nt(nl);
        if (!e)
            throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
        return e
    }
    throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.")
}
function Jd(e, t={}) {
    const n = t.head || qd();
    return n.ssr ? n.push(e || {}, t) : Jv(n, e, t)
}
function Jv(e, t, n={}) {
    const r = De(!1);
    let o;
    return ed( () => {
        const i = r.value ? {} : Es(t, qv);
        o ? o.patch(i) : o = e.push(i, n)
    }
    ),
    Me() && (xr( () => {
        o.dispose()
    }
    ),
    Df( () => {
        r.value = !0
    }
    ),
    Nf( () => {
        r.value = !1
    }
    )),
    o
}
function zv(e={}, t={}) {
    (t.head || qd()).use(xv);
    const {title: r, titleTemplate: o, ...s} = e;
    return Jd({
        title: r,
        titleTemplate: o,
        _flatMeta: s
    }, t)
}
function zd(e) {
    var n;
    const t = e || Md();
    return ((n = t == null ? void 0 : t.ssrContext) == null ? void 0 : n.head) || (t == null ? void 0 : t.runWithContext( () => {
        if (zn())
            return nt(nl)
    }
    ))
}
function XS(e, t={}) {
    const n = zd(t.nuxt);
    if (n)
        return Jd(e, {
            head: n,
            ...t
        })
}
function GS(e, t={}) {
    const n = zd(t.nuxt);
    if (n)
        return zv(e, {
            head: n,
            ...t
        })
}
const Qv = (function() {
    const t = typeof document < "u" && document.createElement("link").relList;
    return t && t.supports && t.supports("modulepreload") ? "modulepreload" : "preload"
}
)()
  , Zv = function(e, t) {
    return new URL(e,t).href
}
  , Ac = {}
  , F = function(t, n, r) {
    let o = Promise.resolve();
    if (n && n.length > 0) {
        let i = function(u) {
            return Promise.all(u.map(f => Promise.resolve(f).then(d => ({
                status: "fulfilled",
                value: d
            }), d => ({
                status: "rejected",
                reason: d
            }))))
        };
        const a = document.getElementsByTagName("link")
          , l = document.querySelector("meta[property=csp-nonce]")
          , c = (l == null ? void 0 : l.nonce) || (l == null ? void 0 : l.getAttribute("nonce"));
        o = i(n.map(u => {
            if (u = Zv(u, r),
            u in Ac)
                return;
            Ac[u] = !0;
            const f = u.endsWith(".css")
              , d = f ? '[rel="stylesheet"]' : "";
            if (!!r)
                for (let m = a.length - 1; m >= 0; m--) {
                    const E = a[m];
                    if (E.href === u && (!f || E.rel === "stylesheet"))
                        return
                }
            else if (document.querySelector(`link[href="${u}"]${d}`))
                return;
            const g = document.createElement("link");
            if (g.rel = f ? "stylesheet" : Qv,
            f || (g.as = "script"),
            g.crossOrigin = "",
            g.href = u,
            c && g.setAttribute("nonce", c),
            document.head.appendChild(g),
            f)
                return new Promise( (m, E) => {
                    g.addEventListener("load", m),
                    g.addEventListener("error", () => E(new Error(`Unable to preload CSS for ${u}`)))
                }
                )
        }
        ))
    }
    function s(i) {
        const a = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (a.payload = i,
        window.dispatchEvent(a),
        !a.defaultPrevented)
            throw i
    }
    return o.then(i => {
        for (const a of i || [])
            a.status === "rejected" && s(a.reason);
        return t().catch(s)
    }
    )
};
async function ey(e) {
    return null
}
let Hn = null;
async function qS() {
    var r;
    if (Hn)
        return Hn;
    const e = document.getElementById("__NUXT_DATA__");
    if (!e)
        return {};
    const t = await ty(e.textContent || "")
      , n = e.dataset.src ? await ey(e.dataset.src) : void 0;
    return Hn = {
        ...t,
        ...n,
        ...window.__NUXT__
    },
    (r = Hn.config) != null && r.public && (Hn.config.public = wt(Hn.config.public)),
    Hn
}
async function ty(e) {
    return await Sv(e, be()._payloadRevivers)
}
function JS(e, t) {
    be()._payloadRevivers[e] = t
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const rr = typeof document < "u";
function Qd(e) {
    return typeof e == "object" || "displayName"in e || "props"in e || "__vccOpts"in e
}
function ny(e) {
    return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && Qd(e.default)
}
const _e = Object.assign;
function bi(e, t) {
    const n = {};
    for (const r in t) {
        const o = t[r];
        n[r] = It(o) ? o.map(e) : e(o)
    }
    return n
}
const ao = () => {}
  , It = Array.isArray;
function Rc(e, t) {
    const n = {};
    for (const r in e)
        n[r] = r in t ? t[r] : e[r];
    return n
}
const Zd = /#/g
  , ry = /&/g
  , oy = /\//g
  , sy = /=/g
  , iy = /\?/g
  , eh = /\+/g
  , ay = /%5B/g
  , ly = /%5D/g
  , th = /%5E/g
  , cy = /%60/g
  , nh = /%7B/g
  , uy = /%7C/g
  , rh = /%7D/g
  , fy = /%20/g;
function rl(e) {
    return e == null ? "" : encodeURI("" + e).replace(uy, "|").replace(ay, "[").replace(ly, "]")
}
function dy(e) {
    return rl(e).replace(nh, "{").replace(rh, "}").replace(th, "^")
}
function ca(e) {
    return rl(e).replace(eh, "%2B").replace(fy, "+").replace(Zd, "%23").replace(ry, "%26").replace(cy, "`").replace(nh, "{").replace(rh, "}").replace(th, "^")
}
function hy(e) {
    return ca(e).replace(sy, "%3D")
}
function py(e) {
    return rl(e).replace(Zd, "%23").replace(iy, "%3F")
}
function my(e) {
    return py(e).replace(oy, "%2F")
}
function vo(e) {
    if (e == null)
        return null;
    try {
        return decodeURIComponent("" + e)
    } catch {}
    return "" + e
}
const gy = /\/$/
  , _y = e => e.replace(gy, "");
function Ei(e, t, n="/") {
    let r, o = {}, s = "", i = "";
    const a = t.indexOf("#");
    let l = t.indexOf("?");
    return l = a >= 0 && l > a ? -1 : l,
    l >= 0 && (r = t.slice(0, l),
    s = t.slice(l, a > 0 ? a : t.length),
    o = e(s.slice(1))),
    a >= 0 && (r = r || t.slice(0, a),
    i = t.slice(a, t.length)),
    r = Ey(r ?? t, n),
    {
        fullPath: r + s + i,
        path: r,
        query: o,
        hash: vo(i)
    }
}
function vy(e, t) {
    const n = t.query ? e(t.query) : "";
    return t.path + (n && "?") + n + (t.hash || "")
}
function Oc(e, t) {
    return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/"
}
function yy(e, t, n) {
    const r = t.matched.length - 1
      , o = n.matched.length - 1;
    return r > -1 && r === o && Ar(t.matched[r], n.matched[o]) && oh(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash
}
function Ar(e, t) {
    return (e.aliasOf || e) === (t.aliasOf || t)
}
function oh(e, t) {
    if (Object.keys(e).length !== Object.keys(t).length)
        return !1;
    for (var n in e)
        if (!by(e[n], t[n]))
            return !1;
    return !0
}
function by(e, t) {
    return It(e) ? Cc(e, t) : It(t) ? Cc(t, e) : (e == null ? void 0 : e.valueOf()) === (t == null ? void 0 : t.valueOf())
}
function Cc(e, t) {
    return It(t) ? e.length === t.length && e.every( (n, r) => n === t[r]) : e.length === 1 && e[0] === t
}
function Ey(e, t) {
    if (e.startsWith("/"))
        return e;
    if (!e)
        return t;
    const n = t.split("/")
      , r = e.split("/")
      , o = r[r.length - 1];
    (o === ".." || o === ".") && r.push("");
    let s = n.length - 1, i, a;
    for (i = 0; i < r.length; i++)
        if (a = r[i],
        a !== ".")
            if (a === "..")
                s > 1 && s--;
            else
                break;
    return n.slice(0, s).join("/") + "/" + r.slice(i).join("/")
}
const Yt = {
    path: "/",
    name: void 0,
    params: {},
    query: {},
    hash: "",
    fullPath: "/",
    matched: [],
    meta: {},
    redirectedFrom: void 0
};
let ua = (function(e) {
    return e.pop = "pop",
    e.push = "push",
    e
}
)({})
  , wi = (function(e) {
    return e.back = "back",
    e.forward = "forward",
    e.unknown = "",
    e
}
)({});
function wy(e) {
    if (!e)
        if (rr) {
            const t = document.querySelector("base");
            e = t && t.getAttribute("href") || "/",
            e = e.replace(/^\w+:\/\/[^\/]+/, "")
        } else
            e = "/";
    return e[0] !== "/" && e[0] !== "#" && (e = "/" + e),
    _y(e)
}
const Ty = /^[^#]+#/;
function Sy(e, t) {
    return e.replace(Ty, "#") + t
}
function Ly(e, t) {
    const n = document.documentElement.getBoundingClientRect()
      , r = e.getBoundingClientRect();
    return {
        behavior: t.behavior,
        left: r.left - n.left - (t.left || 0),
        top: r.top - n.top - (t.top || 0)
    }
}
const Ks = () => ({
    left: window.scrollX,
    top: window.scrollY
});
function Ay(e) {
    let t;
    if ("el"in e) {
        const n = e.el
          , r = typeof n == "string" && n.startsWith("#")
          , o = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
        if (!o)
            return;
        t = Ly(o, e)
    } else
        t = e;
    "scrollBehavior"in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left != null ? t.left : window.scrollX, t.top != null ? t.top : window.scrollY)
}
function Pc(e, t) {
    return (history.state ? history.state.position - t : -1) + e
}
const fa = new Map;
function Ry(e, t) {
    fa.set(e, t)
}
function Oy(e) {
    const t = fa.get(e);
    return fa.delete(e),
    t
}
function Cy(e) {
    return typeof e == "string" || e && typeof e == "object"
}
function sh(e) {
    return typeof e == "string" || typeof e == "symbol"
}
let ke = (function(e) {
    return e[e.MATCHER_NOT_FOUND = 1] = "MATCHER_NOT_FOUND",
    e[e.NAVIGATION_GUARD_REDIRECT = 2] = "NAVIGATION_GUARD_REDIRECT",
    e[e.NAVIGATION_ABORTED = 4] = "NAVIGATION_ABORTED",
    e[e.NAVIGATION_CANCELLED = 8] = "NAVIGATION_CANCELLED",
    e[e.NAVIGATION_DUPLICATED = 16] = "NAVIGATION_DUPLICATED",
    e
}
)({});
const ih = Symbol("");
ke.MATCHER_NOT_FOUND + "",
ke.NAVIGATION_GUARD_REDIRECT + "",
ke.NAVIGATION_ABORTED + "",
ke.NAVIGATION_CANCELLED + "",
ke.NAVIGATION_DUPLICATED + "";
function Rr(e, t) {
    return _e(new Error, {
        type: e,
        [ih]: !0
    }, t)
}
function Ut(e, t) {
    return e instanceof Error && ih in e && (t == null || !!(e.type & t))
}
const Py = ["params", "query", "hash"];
function Iy(e) {
    if (typeof e == "string")
        return e;
    if (e.path != null)
        return e.path;
    const t = {};
    for (const n of Py)
        n in e && (t[n] = e[n]);
    return JSON.stringify(t, null, 2)
}
function ky(e) {
    const t = {};
    if (e === "" || e === "?")
        return t;
    const n = (e[0] === "?" ? e.slice(1) : e).split("&");
    for (let r = 0; r < n.length; ++r) {
        const o = n[r].replace(eh, " ")
          , s = o.indexOf("=")
          , i = vo(s < 0 ? o : o.slice(0, s))
          , a = s < 0 ? null : vo(o.slice(s + 1));
        if (i in t) {
            let l = t[i];
            It(l) || (l = t[i] = [l]),
            l.push(a)
        } else
            t[i] = a
    }
    return t
}
function Ic(e) {
    let t = "";
    for (let n in e) {
        const r = e[n];
        if (n = hy(n),
        r == null) {
            r !== void 0 && (t += (t.length ? "&" : "") + n);
            continue
        }
        (It(r) ? r.map(o => o && ca(o)) : [r && ca(r)]).forEach(o => {
            o !== void 0 && (t += (t.length ? "&" : "") + n,
            o != null && (t += "=" + o))
        }
        )
    }
    return t
}
function Ny(e) {
    const t = {};
    for (const n in e) {
        const r = e[n];
        r !== void 0 && (t[n] = It(r) ? r.map(o => o == null ? null : "" + o) : r == null ? r : "" + r)
    }
    return t
}
const Dy = Symbol("")
  , kc = Symbol("")
  , ol = Symbol("")
  , sl = Symbol("")
  , da = Symbol("");
function Gr() {
    let e = [];
    function t(r) {
        return e.push(r),
        () => {
            const o = e.indexOf(r);
            o > -1 && e.splice(o, 1)
        }
    }
    function n() {
        e = []
    }
    return {
        add: t,
        list: () => e.slice(),
        reset: n
    }
}
function An(e, t, n, r, o, s=i => i()) {
    const i = r && (r.enterCallbacks[o] = r.enterCallbacks[o] || []);
    return () => new Promise( (a, l) => {
        const c = d => {
            d === !1 ? l(Rr(ke.NAVIGATION_ABORTED, {
                from: n,
                to: t
            })) : d instanceof Error ? l(d) : Cy(d) ? l(Rr(ke.NAVIGATION_GUARD_REDIRECT, {
                from: t,
                to: d
            })) : (i && r.enterCallbacks[o] === i && typeof d == "function" && i.push(d),
            a())
        }
          , u = s( () => e.call(r && r.instances[o], t, n, c));
        let f = Promise.resolve(u);
        e.length < 3 && (f = f.then(c)),
        f.catch(d => l(d))
    }
    )
}
function Ti(e, t, n, r, o=s => s()) {
    const s = [];
    for (const i of e)
        for (const a in i.components) {
            let l = i.components[a];
            if (!(t !== "beforeRouteEnter" && !i.instances[a]))
                if (Qd(l)) {
                    const c = (l.__vccOpts || l)[t];
                    c && s.push(An(c, n, r, i, a, o))
                } else {
                    let c = l();
                    s.push( () => c.then(u => {
                        if (!u)
                            throw new Error(`Couldn't resolve component "${a}" at "${i.path}"`);
                        const f = ny(u) ? u.default : u;
                        i.mods[a] = u,
                        i.components[a] = f;
                        const d = (f.__vccOpts || f)[t];
                        return d && An(d, n, r, i, a, o)()
                    }
                    ))
                }
        }
    return s
}
function xy(e, t) {
    const n = []
      , r = []
      , o = []
      , s = Math.max(t.matched.length, e.matched.length);
    for (let i = 0; i < s; i++) {
        const a = t.matched[i];
        a && (e.matched.find(c => Ar(c, a)) ? r.push(a) : n.push(a));
        const l = e.matched[i];
        l && (t.matched.find(c => Ar(c, l)) || o.push(l))
    }
    return [n, r, o]
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let jy = () => location.protocol + "//" + location.host;
function ah(e, t) {
    const {pathname: n, search: r, hash: o} = t
      , s = e.indexOf("#");
    if (s > -1) {
        let i = o.includes(e.slice(s)) ? e.slice(s).length : 1
          , a = o.slice(i);
        return a[0] !== "/" && (a = "/" + a),
        Oc(a, "")
    }
    return Oc(n, e) + r + o
}
function My(e, t, n, r) {
    let o = []
      , s = []
      , i = null;
    const a = ({state: d}) => {
        const h = ah(e, location)
          , g = n.value
          , m = t.value;
        let E = 0;
        if (d) {
            if (n.value = h,
            t.value = d,
            i && i === g) {
                i = null;
                return
            }
            E = m ? d.position - m.position : 0
        } else
            r(h);
        o.forEach(v => {
            v(n.value, g, {
                delta: E,
                type: ua.pop,
                direction: E ? E > 0 ? wi.forward : wi.back : wi.unknown
            })
        }
        )
    }
    ;
    function l() {
        i = n.value
    }
    function c(d) {
        o.push(d);
        const h = () => {
            const g = o.indexOf(d);
            g > -1 && o.splice(g, 1)
        }
        ;
        return s.push(h),
        h
    }
    function u() {
        if (document.visibilityState === "hidden") {
            const {history: d} = window;
            if (!d.state)
                return;
            d.replaceState(_e({}, d.state, {
                scroll: Ks()
            }), "")
        }
    }
    function f() {
        for (const d of s)
            d();
        s = [],
        window.removeEventListener("popstate", a),
        window.removeEventListener("pagehide", u),
        document.removeEventListener("visibilitychange", u)
    }
    return window.addEventListener("popstate", a),
    window.addEventListener("pagehide", u),
    document.addEventListener("visibilitychange", u),
    {
        pauseListeners: l,
        listen: c,
        destroy: f
    }
}
function Nc(e, t, n, r=!1, o=!1) {
    return {
        back: e,
        current: t,
        forward: n,
        replaced: r,
        position: window.history.length,
        scroll: o ? Ks() : null
    }
}
function Fy(e) {
    const {history: t, location: n} = window
      , r = {
        value: ah(e, n)
    }
      , o = {
        value: t.state
    };
    o.value || s(r.value, {
        back: null,
        current: r.value,
        forward: null,
        position: t.length - 1,
        replaced: !0,
        scroll: null
    }, !0);
    function s(l, c, u) {
        const f = e.indexOf("#")
          , d = f > -1 ? (n.host && document.querySelector("base") ? e : e.slice(f)) + l : jy() + e + l;
        try {
            t[u ? "replaceState" : "pushState"](c, "", d),
            o.value = c
        } catch {
            n[u ? "replace" : "assign"](d)
        }
    }
    function i(l, c) {
        s(l, _e({}, t.state, Nc(o.value.back, l, o.value.forward, !0), c, {
            position: o.value.position
        }), !0),
        r.value = l
    }
    function a(l, c) {
        const u = _e({}, o.value, t.state, {
            forward: l,
            scroll: Ks()
        });
        s(u.current, u, !0),
        s(l, _e({}, Nc(r.value, l, null), {
            position: u.position + 1
        }, c), !1),
        r.value = l
    }
    return {
        location: r,
        state: o,
        push: a,
        replace: i
    }
}
function zS(e) {
    e = wy(e);
    const t = Fy(e)
      , n = My(e, t.state, t.location, t.replace);
    function r(s, i=!0) {
        i || n.pauseListeners(),
        history.go(s)
    }
    const o = _e({
        location: "",
        base: e,
        go: r,
        createHref: Sy.bind(null, e)
    }, t, n);
    return Object.defineProperty(o, "location", {
        enumerable: !0,
        get: () => t.location.value
    }),
    Object.defineProperty(o, "state", {
        enumerable: !0,
        get: () => t.state.value
    }),
    o
}
let Yn = (function(e) {
    return e[e.Static = 0] = "Static",
    e[e.Param = 1] = "Param",
    e[e.Group = 2] = "Group",
    e
}
)({});
var We = (function(e) {
    return e[e.Static = 0] = "Static",
    e[e.Param = 1] = "Param",
    e[e.ParamRegExp = 2] = "ParamRegExp",
    e[e.ParamRegExpEnd = 3] = "ParamRegExpEnd",
    e[e.EscapeNext = 4] = "EscapeNext",
    e
}
)(We || {});
const $y = {
    type: Yn.Static,
    value: ""
}
  , Vy = /[a-zA-Z0-9_]/;
function Hy(e) {
    if (!e)
        return [[]];
    if (e === "/")
        return [[$y]];
    if (!e.startsWith("/"))
        throw new Error(`Invalid path "${e}"`);
    function t(h) {
        throw new Error(`ERR (${n})/"${c}": ${h}`)
    }
    let n = We.Static
      , r = n;
    const o = [];
    let s;
    function i() {
        s && o.push(s),
        s = []
    }
    let a = 0, l, c = "", u = "";
    function f() {
        c && (n === We.Static ? s.push({
            type: Yn.Static,
            value: c
        }) : n === We.Param || n === We.ParamRegExp || n === We.ParamRegExpEnd ? (s.length > 1 && (l === "*" || l === "+") && t(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),
        s.push({
            type: Yn.Param,
            value: c,
            regexp: u,
            repeatable: l === "*" || l === "+",
            optional: l === "*" || l === "?"
        })) : t("Invalid state to consume buffer"),
        c = "")
    }
    function d() {
        c += l
    }
    for (; a < e.length; ) {
        if (l = e[a++],
        l === "\\" && n !== We.ParamRegExp) {
            r = n,
            n = We.EscapeNext;
            continue
        }
        switch (n) {
        case We.Static:
            l === "/" ? (c && f(),
            i()) : l === ":" ? (f(),
            n = We.Param) : d();
            break;
        case We.EscapeNext:
            d(),
            n = r;
            break;
        case We.Param:
            l === "(" ? n = We.ParamRegExp : Vy.test(l) ? d() : (f(),
            n = We.Static,
            l !== "*" && l !== "?" && l !== "+" && a--);
            break;
        case We.ParamRegExp:
            l === ")" ? u[u.length - 1] == "\\" ? u = u.slice(0, -1) + l : n = We.ParamRegExpEnd : u += l;
            break;
        case We.ParamRegExpEnd:
            f(),
            n = We.Static,
            l !== "*" && l !== "?" && l !== "+" && a--,
            u = "";
            break;
        default:
            t("Unknown state");
            break
        }
    }
    return n === We.ParamRegExp && t(`Unfinished custom RegExp for param "${c}"`),
    f(),
    i(),
    o
}
const Dc = "[^/]+?"
  , Uy = {
    sensitive: !1,
    strict: !1,
    start: !0,
    end: !0
};
var ot = (function(e) {
    return e[e._multiplier = 10] = "_multiplier",
    e[e.Root = 90] = "Root",
    e[e.Segment = 40] = "Segment",
    e[e.SubSegment = 30] = "SubSegment",
    e[e.Static = 40] = "Static",
    e[e.Dynamic = 20] = "Dynamic",
    e[e.BonusCustomRegExp = 10] = "BonusCustomRegExp",
    e[e.BonusWildcard = -50] = "BonusWildcard",
    e[e.BonusRepeatable = -20] = "BonusRepeatable",
    e[e.BonusOptional = -8] = "BonusOptional",
    e[e.BonusStrict = .7000000000000001] = "BonusStrict",
    e[e.BonusCaseSensitive = .25] = "BonusCaseSensitive",
    e
}
)(ot || {});
const Wy = /[.+*?^${}()[\]/\\]/g;
function By(e, t) {
    const n = _e({}, Uy, t)
      , r = [];
    let o = n.start ? "^" : "";
    const s = [];
    for (const c of e) {
        const u = c.length ? [] : [ot.Root];
        n.strict && !c.length && (o += "/");
        for (let f = 0; f < c.length; f++) {
            const d = c[f];
            let h = ot.Segment + (n.sensitive ? ot.BonusCaseSensitive : 0);
            if (d.type === Yn.Static)
                f || (o += "/"),
                o += d.value.replace(Wy, "\\$&"),
                h += ot.Static;
            else if (d.type === Yn.Param) {
                const {value: g, repeatable: m, optional: E, regexp: v} = d;
                s.push({
                    name: g,
                    repeatable: m,
                    optional: E
                });
                const y = v || Dc;
                if (y !== Dc) {
                    h += ot.BonusCustomRegExp;
                    try {
                        `${y}`
                    } catch (_) {
                        throw new Error(`Invalid custom RegExp for param "${g}" (${y}): ` + _.message)
                    }
                }
                let p = m ? `((?:${y})(?:/(?:${y}))*)` : `(${y})`;
                f || (p = E && c.length < 2 ? `(?:/${p})` : "/" + p),
                E && (p += "?"),
                o += p,
                h += ot.Dynamic,
                E && (h += ot.BonusOptional),
                m && (h += ot.BonusRepeatable),
                y === ".*" && (h += ot.BonusWildcard)
            }
            u.push(h)
        }
        r.push(u)
    }
    if (n.strict && n.end) {
        const c = r.length - 1;
        r[c][r[c].length - 1] += ot.BonusStrict
    }
    n.strict || (o += "/?"),
    n.end ? o += "$" : n.strict && !o.endsWith("/") && (o += "(?:/|$)");
    const i = new RegExp(o,n.sensitive ? "" : "i");
    function a(c) {
        const u = c.match(i)
          , f = {};
        if (!u)
            return null;
        for (let d = 1; d < u.length; d++) {
            const h = u[d] || ""
              , g = s[d - 1];
            f[g.name] = h && g.repeatable ? h.split("/") : h
        }
        return f
    }
    function l(c) {
        let u = ""
          , f = !1;
        for (const d of e) {
            (!f || !u.endsWith("/")) && (u += "/"),
            f = !1;
            for (const h of d)
                if (h.type === Yn.Static)
                    u += h.value;
                else if (h.type === Yn.Param) {
                    const {value: g, repeatable: m, optional: E} = h
                      , v = g in c ? c[g] : "";
                    if (It(v) && !m)
                        throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);
                    const y = It(v) ? v.join("/") : v;
                    if (!y)
                        if (E)
                            d.length < 2 && (u.endsWith("/") ? u = u.slice(0, -1) : f = !0);
                        else
                            throw new Error(`Missing required param "${g}"`);
                    u += y
                }
        }
        return u || "/"
    }
    return {
        re: i,
        score: r,
        keys: s,
        parse: a,
        stringify: l
    }
}
function Yy(e, t) {
    let n = 0;
    for (; n < e.length && n < t.length; ) {
        const r = t[n] - e[n];
        if (r)
            return r;
        n++
    }
    return e.length < t.length ? e.length === 1 && e[0] === ot.Static + ot.Segment ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === ot.Static + ot.Segment ? 1 : -1 : 0
}
function lh(e, t) {
    let n = 0;
    const r = e.score
      , o = t.score;
    for (; n < r.length && n < o.length; ) {
        const s = Yy(r[n], o[n]);
        if (s)
            return s;
        n++
    }
    if (Math.abs(o.length - r.length) === 1) {
        if (xc(r))
            return 1;
        if (xc(o))
            return -1
    }
    return o.length - r.length
}
function xc(e) {
    const t = e[e.length - 1];
    return e.length > 0 && t[t.length - 1] < 0
}
const Ky = {
    strict: !1,
    end: !0,
    sensitive: !1
};
function Xy(e, t, n) {
    const r = By(Hy(e.path), n)
      , o = _e(r, {
        record: e,
        parent: t,
        children: [],
        alias: []
    });
    return t && !o.record.aliasOf == !t.record.aliasOf && t.children.push(o),
    o
}
function Gy(e, t) {
    const n = []
      , r = new Map;
    t = Rc(Ky, t);
    function o(f) {
        return r.get(f)
    }
    function s(f, d, h) {
        const g = !h
          , m = Mc(f);
        m.aliasOf = h && h.record;
        const E = Rc(t, f)
          , v = [m];
        if ("alias"in f) {
            const _ = typeof f.alias == "string" ? [f.alias] : f.alias;
            for (const S of _)
                v.push(Mc(_e({}, m, {
                    components: h ? h.record.components : m.components,
                    path: S,
                    aliasOf: h ? h.record : m
                })))
        }
        let y, p;
        for (const _ of v) {
            const {path: S} = _;
            if (d && S[0] !== "/") {
                const O = d.record.path
                  , C = O[O.length - 1] === "/" ? "" : "/";
                _.path = d.record.path + (S && C + S)
            }
            if (y = Xy(_, d, E),
            h ? h.alias.push(y) : (p = p || y,
            p !== y && p.alias.push(y),
            g && f.name && !Fc(y) && i(f.name)),
            ch(y) && l(y),
            m.children) {
                const O = m.children;
                for (let C = 0; C < O.length; C++)
                    s(O[C], y, h && h.children[C])
            }
            h = h || y
        }
        return p ? () => {
            i(p)
        }
        : ao
    }
    function i(f) {
        if (sh(f)) {
            const d = r.get(f);
            d && (r.delete(f),
            n.splice(n.indexOf(d), 1),
            d.children.forEach(i),
            d.alias.forEach(i))
        } else {
            const d = n.indexOf(f);
            d > -1 && (n.splice(d, 1),
            f.record.name && r.delete(f.record.name),
            f.children.forEach(i),
            f.alias.forEach(i))
        }
    }
    function a() {
        return n
    }
    function l(f) {
        const d = zy(f, n);
        n.splice(d, 0, f),
        f.record.name && !Fc(f) && r.set(f.record.name, f)
    }
    function c(f, d) {
        let h, g = {}, m, E;
        if ("name"in f && f.name) {
            if (h = r.get(f.name),
            !h)
                throw Rr(ke.MATCHER_NOT_FOUND, {
                    location: f
                });
            E = h.record.name,
            g = _e(jc(d.params, h.keys.filter(p => !p.optional).concat(h.parent ? h.parent.keys.filter(p => p.optional) : []).map(p => p.name)), f.params && jc(f.params, h.keys.map(p => p.name))),
            m = h.stringify(g)
        } else if (f.path != null)
            m = f.path,
            h = n.find(p => p.re.test(m)),
            h && (g = h.parse(m),
            E = h.record.name);
        else {
            if (h = d.name ? r.get(d.name) : n.find(p => p.re.test(d.path)),
            !h)
                throw Rr(ke.MATCHER_NOT_FOUND, {
                    location: f,
                    currentLocation: d
                });
            E = h.record.name,
            g = _e({}, d.params, f.params),
            m = h.stringify(g)
        }
        const v = [];
        let y = h;
        for (; y; )
            v.unshift(y.record),
            y = y.parent;
        return {
            name: E,
            path: m,
            params: g,
            matched: v,
            meta: Jy(v)
        }
    }
    e.forEach(f => s(f));
    function u() {
        n.length = 0,
        r.clear()
    }
    return {
        addRoute: s,
        resolve: c,
        removeRoute: i,
        clearRoutes: u,
        getRoutes: a,
        getRecordMatcher: o
    }
}
function jc(e, t) {
    const n = {};
    for (const r of t)
        r in e && (n[r] = e[r]);
    return n
}
function Mc(e) {
    const t = {
        path: e.path,
        redirect: e.redirect,
        name: e.name,
        meta: e.meta || {},
        aliasOf: e.aliasOf,
        beforeEnter: e.beforeEnter,
        props: qy(e),
        children: e.children || [],
        instances: {},
        leaveGuards: new Set,
        updateGuards: new Set,
        enterCallbacks: {},
        components: "components"in e ? e.components || null : e.component && {
            default: e.component
        }
    };
    return Object.defineProperty(t, "mods", {
        value: {}
    }),
    t
}
function qy(e) {
    const t = {}
      , n = e.props || !1;
    if ("component"in e)
        t.default = n;
    else
        for (const r in e.components)
            t[r] = typeof n == "object" ? n[r] : n;
    return t
}
function Fc(e) {
    for (; e; ) {
        if (e.record.aliasOf)
            return !0;
        e = e.parent
    }
    return !1
}
function Jy(e) {
    return e.reduce( (t, n) => _e(t, n.meta), {})
}
function zy(e, t) {
    let n = 0
      , r = t.length;
    for (; n !== r; ) {
        const s = n + r >> 1;
        lh(e, t[s]) < 0 ? r = s : n = s + 1
    }
    const o = Qy(e);
    return o && (r = t.lastIndexOf(o, r - 1)),
    r
}
function Qy(e) {
    let t = e;
    for (; t = t.parent; )
        if (ch(t) && lh(e, t) === 0)
            return t
}
function ch({record: e}) {
    return !!(e.name || e.components && Object.keys(e.components).length || e.redirect)
}
function $c(e) {
    const t = nt(ol)
      , n = nt(sl)
      , r = ne( () => {
        const l = Oe(e.to);
        return t.resolve(l)
    }
    )
      , o = ne( () => {
        const {matched: l} = r.value
          , {length: c} = l
          , u = l[c - 1]
          , f = n.matched;
        if (!u || !f.length)
            return -1;
        const d = f.findIndex(Ar.bind(null, u));
        if (d > -1)
            return d;
        const h = Vc(l[c - 2]);
        return c > 1 && Vc(u) === h && f[f.length - 1].path !== h ? f.findIndex(Ar.bind(null, l[c - 2])) : d
    }
    )
      , s = ne( () => o.value > -1 && rb(n.params, r.value.params))
      , i = ne( () => o.value > -1 && o.value === n.matched.length - 1 && oh(n.params, r.value.params));
    function a(l={}) {
        if (nb(l)) {
            const c = t[Oe(e.replace) ? "replace" : "push"](Oe(e.to)).catch(ao);
            return e.viewTransition && typeof document < "u" && "startViewTransition"in document && document.startViewTransition( () => c),
            c
        }
        return Promise.resolve()
    }
    return {
        route: r,
        href: ne( () => r.value.href),
        isActive: s,
        isExactActive: i,
        navigate: a
    }
}
function Zy(e) {
    return e.length === 1 ? e[0] : e
}
const eb = gn({
    name: "RouterLink",
    compatConfig: {
        MODE: 3
    },
    props: {
        to: {
            type: [String, Object],
            required: !0
        },
        replace: Boolean,
        activeClass: String,
        exactActiveClass: String,
        custom: Boolean,
        ariaCurrentValue: {
            type: String,
            default: "page"
        },
        viewTransition: Boolean
    },
    useLink: $c,
    setup(e, {slots: t}) {
        const n = wt($c(e))
          , {options: r} = nt(ol)
          , o = ne( () => ({
            [Hc(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
            [Hc(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
        }));
        return () => {
            const s = t.default && Zy(t.default(n));
            return e.custom ? s : fn("a", {
                "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
                href: n.href,
                onClick: n.navigate,
                class: o.value
            }, s)
        }
    }
})
  , tb = eb;
function nb(e) {
    if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
        if (e.currentTarget && e.currentTarget.getAttribute) {
            const t = e.currentTarget.getAttribute("target");
            if (/\b_blank\b/i.test(t))
                return
        }
        return e.preventDefault && e.preventDefault(),
        !0
    }
}
function rb(e, t) {
    for (const n in t) {
        const r = t[n]
          , o = e[n];
        if (typeof r == "string") {
            if (r !== o)
                return !1
        } else if (!It(o) || o.length !== r.length || r.some( (s, i) => s.valueOf() !== o[i].valueOf()))
            return !1
    }
    return !0
}
function Vc(e) {
    return e ? e.aliasOf ? e.aliasOf.path : e.path : ""
}
const Hc = (e, t, n) => e ?? t ?? n
  , ob = gn({
    name: "RouterView",
    inheritAttrs: !1,
    props: {
        name: {
            type: String,
            default: "default"
        },
        route: Object
    },
    compatConfig: {
        MODE: 3
    },
    setup(e, {attrs: t, slots: n}) {
        const r = nt(da)
          , o = ne( () => e.route || r.value)
          , s = nt(kc, 0)
          , i = ne( () => {
            let c = Oe(s);
            const {matched: u} = o.value;
            let f;
            for (; (f = u[c]) && !f.components; )
                c++;
            return c
        }
        )
          , a = ne( () => o.value.matched[i.value]);
        ro(kc, ne( () => i.value + 1)),
        ro(Dy, a),
        ro(da, o);
        const l = De();
        return me( () => [l.value, a.value, e.name], ([c,u,f], [d,h,g]) => {
            u && (u.instances[f] = c,
            h && h !== u && c && c === d && (u.leaveGuards.size || (u.leaveGuards = h.leaveGuards),
            u.updateGuards.size || (u.updateGuards = h.updateGuards))),
            c && u && (!h || !Ar(u, h) || !d) && (u.enterCallbacks[f] || []).forEach(m => m(c))
        }
        , {
            flush: "post"
        }),
        () => {
            const c = o.value
              , u = e.name
              , f = a.value
              , d = f && f.components[u];
            if (!d)
                return Uc(n.default, {
                    Component: d,
                    route: c
                });
            const h = f.props[u]
              , g = h ? h === !0 ? c.params : typeof h == "function" ? h(c) : h : null
              , E = fn(d, _e({}, g, t, {
                onVnodeUnmounted: v => {
                    v.component.isUnmounted && (f.instances[u] = null)
                }
                ,
                ref: l
            }));
            return Uc(n.default, {
                Component: E,
                route: c
            }) || E
        }
    }
});
function Uc(e, t) {
    if (!e)
        return null;
    const n = e(t);
    return n.length === 1 ? n[0] : n
}
const sb = ob;
function QS(e) {
    const t = Gy(e.routes, e)
      , n = e.parseQuery || ky
      , r = e.stringifyQuery || Ic
      , o = e.history
      , s = Gr()
      , i = Gr()
      , a = Gr()
      , l = ae(Yt);
    let c = Yt;
    rr && e.scrollBehavior && "scrollRestoration"in history && (history.scrollRestoration = "manual");
    const u = bi.bind(null, V => "" + V)
      , f = bi.bind(null, my)
      , d = bi.bind(null, vo);
    function h(V, J) {
        let X, Z;
        return sh(V) ? (X = t.getRecordMatcher(V),
        Z = J) : Z = V,
        t.addRoute(Z, X)
    }
    function g(V) {
        const J = t.getRecordMatcher(V);
        J && t.removeRoute(J)
    }
    function m() {
        return t.getRoutes().map(V => V.record)
    }
    function E(V) {
        return !!t.getRecordMatcher(V)
    }
    function v(V, J) {
        if (J = _e({}, J || l.value),
        typeof V == "string") {
            const L = Ei(n, V, J.path)
              , I = t.resolve({
                path: L.path
            }, J)
              , U = o.createHref(L.fullPath);
            return _e(L, I, {
                params: d(I.params),
                hash: vo(L.hash),
                redirectedFrom: void 0,
                href: U
            })
        }
        let X;
        if (V.path != null)
            X = _e({}, V, {
                path: Ei(n, V.path, J.path).path
            });
        else {
            const L = _e({}, V.params);
            for (const I in L)
                L[I] == null && delete L[I];
            X = _e({}, V, {
                params: f(L)
            }),
            J.params = f(J.params)
        }
        const Z = t.resolve(X, J)
          , le = V.hash || "";
        Z.params = u(d(Z.params));
        const Ee = vy(r, _e({}, V, {
            hash: dy(le),
            path: Z.path
        }))
          , w = o.createHref(Ee);
        return _e({
            fullPath: Ee,
            hash: le,
            query: r === Ic ? Ny(V.query) : V.query || {}
        }, Z, {
            redirectedFrom: void 0,
            href: w
        })
    }
    function y(V) {
        return typeof V == "string" ? Ei(n, V, l.value.path) : _e({}, V)
    }
    function p(V, J) {
        if (c !== V)
            return Rr(ke.NAVIGATION_CANCELLED, {
                from: J,
                to: V
            })
    }
    function _(V) {
        return C(V)
    }
    function S(V) {
        return _(_e(y(V), {
            replace: !0
        }))
    }
    function O(V, J) {
        const X = V.matched[V.matched.length - 1];
        if (X && X.redirect) {
            const {redirect: Z} = X;
            let le = typeof Z == "function" ? Z(V, J) : Z;
            return typeof le == "string" && (le = le.includes("?") || le.includes("#") ? le = y(le) : {
                path: le
            },
            le.params = {}),
            _e({
                query: V.query,
                hash: V.hash,
                params: le.path != null ? {} : V.params
            }, le)
        }
    }
    function C(V, J) {
        const X = c = v(V)
          , Z = l.value
          , le = V.state
          , Ee = V.force
          , w = V.replace === !0
          , L = O(X, Z);
        if (L)
            return C(_e(y(L), {
                state: typeof L == "object" ? _e({}, le, L.state) : le,
                force: Ee,
                replace: w
            }), J || X);
        const I = X;
        I.redirectedFrom = J;
        let U;
        return !Ee && yy(r, Z, X) && (U = Rr(ke.NAVIGATION_DUPLICATED, {
            to: I,
            from: Z
        }),
        xe(Z, Z, !0, !1)),
        (U ? Promise.resolve(U) : k(I, Z)).catch(M => Ut(M) ? Ut(M, ke.NAVIGATION_GUARD_REDIRECT) ? M : Ue(M) : q(M, I, Z)).then(M => {
            if (M) {
                if (Ut(M, ke.NAVIGATION_GUARD_REDIRECT))
                    return C(_e({
                        replace: w
                    }, y(M.to), {
                        state: typeof M.to == "object" ? _e({}, le, M.to.state) : le,
                        force: Ee
                    }), J || I)
            } else
                M = j(I, Z, !0, w, le);
            return H(I, Z, M),
            M
        }
        )
    }
    function x(V, J) {
        const X = p(V, J);
        return X ? Promise.reject(X) : Promise.resolve()
    }
    function A(V) {
        const J = jt.values().next().value;
        return J && typeof J.runWithContext == "function" ? J.runWithContext(V) : V()
    }
    function k(V, J) {
        let X;
        const [Z,le,Ee] = xy(V, J);
        X = Ti(Z.reverse(), "beforeRouteLeave", V, J);
        for (const L of Z)
            L.leaveGuards.forEach(I => {
                X.push(An(I, V, J))
            }
            );
        const w = x.bind(null, V, J);
        return X.push(w),
        Qe(X).then( () => {
            X = [];
            for (const L of s.list())
                X.push(An(L, V, J));
            return X.push(w),
            Qe(X)
        }
        ).then( () => {
            X = Ti(le, "beforeRouteUpdate", V, J);
            for (const L of le)
                L.updateGuards.forEach(I => {
                    X.push(An(I, V, J))
                }
                );
            return X.push(w),
            Qe(X)
        }
        ).then( () => {
            X = [];
            for (const L of Ee)
                if (L.beforeEnter)
                    if (It(L.beforeEnter))
                        for (const I of L.beforeEnter)
                            X.push(An(I, V, J));
                    else
                        X.push(An(L.beforeEnter, V, J));
            return X.push(w),
            Qe(X)
        }
        ).then( () => (V.matched.forEach(L => L.enterCallbacks = {}),
        X = Ti(Ee, "beforeRouteEnter", V, J, A),
        X.push(w),
        Qe(X))).then( () => {
            X = [];
            for (const L of i.list())
                X.push(An(L, V, J));
            return X.push(w),
            Qe(X)
        }
        ).catch(L => Ut(L, ke.NAVIGATION_CANCELLED) ? L : Promise.reject(L))
    }
    function H(V, J, X) {
        a.list().forEach(Z => A( () => Z(V, J, X)))
    }
    function j(V, J, X, Z, le) {
        const Ee = p(V, J);
        if (Ee)
            return Ee;
        const w = J === Yt
          , L = rr ? history.state : {};
        X && (Z || w ? o.replace(V.fullPath, _e({
            scroll: w && L && L.scroll
        }, le)) : o.push(V.fullPath, le)),
        l.value = V,
        xe(V, J, X, w),
        Ue()
    }
    let Y;
    function re() {
        Y || (Y = o.listen( (V, J, X) => {
            if (!Mt.listening)
                return;
            const Z = v(V)
              , le = O(Z, Mt.currentRoute.value);
            if (le) {
                C(_e(le, {
                    replace: !0,
                    force: !0
                }), Z).catch(ao);
                return
            }
            c = Z;
            const Ee = l.value;
            rr && Ry(Pc(Ee.fullPath, X.delta), Ks()),
            k(Z, Ee).catch(w => Ut(w, ke.NAVIGATION_ABORTED | ke.NAVIGATION_CANCELLED) ? w : Ut(w, ke.NAVIGATION_GUARD_REDIRECT) ? (C(_e(y(w.to), {
                force: !0
            }), Z).then(L => {
                Ut(L, ke.NAVIGATION_ABORTED | ke.NAVIGATION_DUPLICATED) && !X.delta && X.type === ua.pop && o.go(-1, !1)
            }
            ).catch(ao),
            Promise.reject()) : (X.delta && o.go(-X.delta, !1),
            q(w, Z, Ee))).then(w => {
                w = w || j(Z, Ee, !1),
                w && (X.delta && !Ut(w, ke.NAVIGATION_CANCELLED) ? o.go(-X.delta, !1) : X.type === ua.pop && Ut(w, ke.NAVIGATION_ABORTED | ke.NAVIGATION_DUPLICATED) && o.go(-1, !1)),
                H(Z, Ee, w)
            }
            ).catch(ao)
        }
        ))
    }
    let Q = Gr(), B = Gr(), z;
    function q(V, J, X) {
        Ue(V);
        const Z = B.list();
        return Z.length && Z.forEach(le => le(V, J, X)),
        Promise.reject(V)
    }
    function se() {
        return z && l.value !== Yt ? Promise.resolve() : new Promise( (V, J) => {
            Q.add([V, J])
        }
        )
    }
    function Ue(V) {
        return z || (z = !V,
        re(),
        Q.list().forEach( ([J,X]) => V ? X(V) : J()),
        Q.reset()),
        V
    }
    function xe(V, J, X, Z) {
        const {scrollBehavior: le} = e;
        if (!rr || !le)
            return Promise.resolve();
        const Ee = !X && Oy(Pc(V.fullPath, 0)) || (Z || !X) && history.state && history.state.scroll || null;
        return kn().then( () => le(V, J, Ee)).then(w => w && Ay(w)).catch(w => q(w, V, J))
    }
    const Ke = V => o.go(V);
    let xt;
    const jt = new Set
      , Mt = {
        currentRoute: l,
        listening: !0,
        addRoute: h,
        removeRoute: g,
        clearRoutes: t.clearRoutes,
        hasRoute: E,
        getRoutes: m,
        resolve: v,
        options: e,
        push: _,
        replace: S,
        go: Ke,
        back: () => Ke(-1),
        forward: () => Ke(1),
        beforeEach: s.add,
        beforeResolve: i.add,
        afterEach: a.add,
        onError: B.add,
        isReady: se,
        install(V) {
            V.component("RouterLink", tb),
            V.component("RouterView", sb),
            V.config.globalProperties.$router = Mt,
            Object.defineProperty(V.config.globalProperties, "$route", {
                enumerable: !0,
                get: () => Oe(l)
            }),
            rr && !xt && l.value === Yt && (xt = !0,
            _(o.location).catch(Z => {}
            ));
            const J = {};
            for (const Z in Yt)
                Object.defineProperty(J, Z, {
                    get: () => l.value[Z],
                    enumerable: !0
                });
            V.provide(ol, Mt),
            V.provide(sl, ir(J)),
            V.provide(da, l);
            const X = V.unmount;
            jt.add(V),
            V.unmount = function() {
                jt.delete(V),
                jt.size < 1 && (c = Yt,
                Y && Y(),
                Y = null,
                l.value = Yt,
                xt = !1,
                z = !1),
                X()
            }
        }
    };
    function Qe(V) {
        return V.reduce( (J, X) => J.then( () => A(X)), Promise.resolve())
    }
    return Mt
}
function ZS(e) {
    return nt(sl)
}
const eL = (e, t) => ({
    default: () => {
        var n;
        return e ? fn(jg, e === !0 ? {} : e, t) : (n = t.default) == null ? void 0 : n.call(t)
    }
})
  , ib = /(:\w+)\([^)]+\)/g
  , ab = /(:\w+)[?+*]/g
  , lb = /:\w+/g;
function Wc(e) {
    const t = (e == null ? void 0 : e.meta.key) ?? e.path.replace(ib, "$1").replace(ab, "$1").replace(lb, n => {
        var r;
        return ((r = e.params[n.slice(1)]) == null ? void 0 : r.toString()) || ""
    }
    );
    return typeof t == "function" ? t(e) : t
}
function cb(e, t) {
    return e === t || t === Yt ? !1 : Wc(e) !== Wc(t) ? !0 : !e.matched.every( (r, o) => {
        var s, i;
        return r.components && r.components.default === ((i = (s = t.matched[o]) == null ? void 0 : s.components) == null ? void 0 : i.default)
    }
    )
}
const ub = {
    scrollBehavior(e, t, n) {
        var a;
        const r = be()
          , o = ((a = dn().options) == null ? void 0 : a.scrollBehaviorType) ?? "auto";
        if (e.path === t.path)
            return t.hash && !e.hash ? {
                left: 0,
                top: 0
            } : e.hash ? {
                el: e.hash,
                top: uh(e.hash),
                behavior: o
            } : !1;
        if ((typeof e.meta.scrollToTop == "function" ? e.meta.scrollToTop(e, t) : e.meta.scrollToTop) === !1)
            return !1;
        const i = r._runningTransition ? "page:transition:finish" : "page:loading:end";
        return new Promise(l => {
            if (t === Yt) {
                l(Bc(e, t, n, o));
                return
            }
            r.hooks.hookOnce(i, () => {
                requestAnimationFrame( () => l(Bc(e, t, n, o)))
            }
            )
        }
        )
    }
};
function uh(e) {
    try {
        const t = document.querySelector(e);
        if (t)
            return (Number.parseFloat(getComputedStyle(t).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
    } catch {}
    return 0
}
function Bc(e, t, n, r) {
    if (n)
        return n;
    const o = cb(e, t);
    return e.hash ? {
        el: e.hash,
        top: uh(e.hash),
        behavior: o ? r : "instant"
    } : {
        left: 0,
        top: 0,
        behavior: o ? r : "instant"
    }
}
const fb = {
    hashMode: !1,
    scrollBehaviorType: "auto"
}
  , tL = {
    ...fb,
    ...ub
};
function db(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1,
        r.configurable = !0,
        "value"in r && (r.writable = !0),
        Object.defineProperty(e, r.key, r)
    }
}
function fh(e, t, n) {
    return n && db(e, n),
    e
}
function Zo() {
    return (Zo = Object.assign || function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ).apply(this, arguments)
}
function dh(e, t) {
    e.prototype = Object.create(t.prototype),
    e.prototype.constructor = e,
    e.__proto__ = t
}
function hh(e, t) {
    if (e == null)
        return {};
    var n, r, o = {}, s = Object.keys(e);
    for (r = 0; r < s.length; r++)
        t.indexOf(n = s[r]) >= 0 || (o[n] = e[n]);
    return o
}
function Yc(e) {
    return ((t = e) != null && typeof t == "object" && Array.isArray(t) === !1) == 1 && Object.prototype.toString.call(e) === "[object Object]";
    var t
}
var ph = Object.prototype
  , mh = ph.toString
  , hb = ph.hasOwnProperty
  , gh = /^\s*function (\w+)/;
function Kc(e) {
    var t, n = (t = e == null ? void 0 : e.type) !== null && t !== void 0 ? t : e;
    if (n) {
        var r = n.toString().match(gh);
        return r ? r[1] : ""
    }
    return ""
}
var qn = function(e) {
    var t, n;
    return Yc(e) !== !1 && typeof (t = e.constructor) == "function" && Yc(n = t.prototype) !== !1 && n.hasOwnProperty("isPrototypeOf") !== !1
}
  , pb = function(e) {
    return e
}
  , pt = pb
  , yo = function(e, t) {
    return hb.call(e, t)
}
  , mb = Number.isInteger || function(e) {
    return typeof e == "number" && isFinite(e) && Math.floor(e) === e
}
  , Or = Array.isArray || function(e) {
    return mh.call(e) === "[object Array]"
}
  , Cr = function(e) {
    return mh.call(e) === "[object Function]"
}
  , ws = function(e) {
    return qn(e) && yo(e, "_vueTypes_name")
}
  , _h = function(e) {
    return qn(e) && (yo(e, "type") || ["_vueTypes_name", "validator", "default", "required"].some(function(t) {
        return yo(e, t)
    }))
};
function il(e, t) {
    return Object.defineProperty(e.bind(t), "__original", {
        value: e
    })
}
function Qn(e, t, n) {
    var r, o = !0, s = "";
    r = qn(e) ? e : {
        type: e
    };
    var i = ws(r) ? r._vueTypes_name + " - " : "";
    if (_h(r) && r.type !== null) {
        if (r.type === void 0 || r.type === !0 || !r.required && t === void 0)
            return o;
        Or(r.type) ? (o = r.type.some(function(f) {
            return Qn(f, t) === !0
        }),
        s = r.type.map(function(f) {
            return Kc(f)
        }).join(" or ")) : o = (s = Kc(r)) === "Array" ? Or(t) : s === "Object" ? qn(t) : s === "String" || s === "Number" || s === "Boolean" || s === "Function" ? (function(f) {
            if (f == null)
                return "";
            var d = f.constructor.toString().match(gh);
            return d ? d[1] : ""
        }
        )(t) === s : t instanceof r.type
    }
    if (!o) {
        var a = i + 'value "' + t + '" should be of type "' + s + '"';
        return a
    }
    if (yo(r, "validator") && Cr(r.validator)) {
        var l = pt
          , c = [];
        if (pt = function(f) {
            c.push(f)
        }
        ,
        o = r.validator(t),
        pt = l,
        !o) {
            var u = (c.length > 1 ? "* " : "") + c.join(`
* `);
            return c.length = 0,
            u
        }
    }
    return o
}
function _t(e, t) {
    var n = Object.defineProperties(t, {
        _vueTypes_name: {
            value: e,
            writable: !0
        },
        isRequired: {
            get: function() {
                return this.required = !0,
                this
            }
        },
        def: {
            value: function(o) {
                return o !== void 0 || this.default ? Cr(o) || Qn(this, o) === !0 ? (this.default = Or(o) ? function() {
                    return [].concat(o)
                }
                : qn(o) ? function() {
                    return Object.assign({}, o)
                }
                : o,
                this) : (pt(this._vueTypes_name + ' - invalid default value: "' + o + '"'),
                this) : this
            }
        }
    })
      , r = n.validator;
    return Cr(r) && (n.validator = il(r, n)),
    n
}
function Qt(e, t) {
    var n = _t(e, t);
    return Object.defineProperty(n, "validate", {
        value: function(r) {
            return Cr(this.validator) && pt(this._vueTypes_name + ` - calling .validate() will overwrite the current custom validator function. Validator info:
` + JSON.stringify(this)),
            this.validator = il(r, this),
            this
        }
    })
}
function Xc(e, t, n) {
    var r, o, s = (r = t,
    o = {},
    Object.getOwnPropertyNames(r).forEach(function(f) {
        o[f] = Object.getOwnPropertyDescriptor(r, f)
    }),
    Object.defineProperties({}, o));
    if (s._vueTypes_name = e,
    !qn(n))
        return s;
    var i, a, l = n.validator, c = hh(n, ["validator"]);
    if (Cr(l)) {
        var u = s.validator;
        u && (u = (a = (i = u).__original) !== null && a !== void 0 ? a : i),
        s.validator = il(u ? function(f) {
            return u.call(this, f) && l.call(this, f)
        }
        : l, s)
    }
    return Object.assign(s, c)
}
function Xs(e) {
    return e.replace(/^(?!\s*$)/gm, "  ")
}
var gb = function() {
    return Qt("any", {})
}
  , _b = function() {
    return Qt("function", {
        type: Function
    })
}
  , vb = function() {
    return Qt("boolean", {
        type: Boolean
    })
}
  , yb = function() {
    return Qt("string", {
        type: String
    })
}
  , bb = function() {
    return Qt("number", {
        type: Number
    })
}
  , Eb = function() {
    return Qt("array", {
        type: Array
    })
}
  , wb = function() {
    return Qt("object", {
        type: Object
    })
}
  , Tb = function() {
    return _t("integer", {
        type: Number,
        validator: function(e) {
            return mb(e)
        }
    })
}
  , Sb = function() {
    return _t("symbol", {
        validator: function(e) {
            return typeof e == "symbol"
        }
    })
};
function Lb(e, t) {
    if (t === void 0 && (t = "custom validation failed"),
    typeof e != "function")
        throw new TypeError("[VueTypes error]: You must provide a function as argument");
    return _t(e.name || "<<anonymous function>>", {
        validator: function(n) {
            var r = e(n);
            return r || pt(this._vueTypes_name + " - " + t),
            r
        }
    })
}
function Ab(e) {
    if (!Or(e))
        throw new TypeError("[VueTypes error]: You must provide an array as argument.");
    var t = 'oneOf - value should be one of "' + e.join('", "') + '".'
      , n = e.reduce(function(r, o) {
        if (o != null) {
            var s = o.constructor;
            r.indexOf(s) === -1 && r.push(s)
        }
        return r
    }, []);
    return _t("oneOf", {
        type: n.length > 0 ? n : void 0,
        validator: function(r) {
            var o = e.indexOf(r) !== -1;
            return o || pt(t),
            o
        }
    })
}
function Rb(e) {
    if (!Or(e))
        throw new TypeError("[VueTypes error]: You must provide an array as argument");
    for (var t = !1, n = [], r = 0; r < e.length; r += 1) {
        var o = e[r];
        if (_h(o)) {
            if (ws(o) && o._vueTypes_name === "oneOf") {
                n = n.concat(o.type);
                continue
            }
            if (Cr(o.validator) && (t = !0),
            o.type !== !0 && o.type) {
                n = n.concat(o.type);
                continue
            }
        }
        n.push(o)
    }
    return n = n.filter(function(s, i) {
        return n.indexOf(s) === i
    }),
    _t("oneOfType", t ? {
        type: n,
        validator: function(s) {
            var i = []
              , a = e.some(function(l) {
                var c = Qn(ws(l) && l._vueTypes_name === "oneOf" ? l.type || null : l, s);
                return typeof c == "string" && i.push(c),
                c === !0
            });
            return a || pt("oneOfType - provided value does not match any of the " + i.length + ` passed-in validators:
` + Xs(i.join(`
`))),
            a
        }
    } : {
        type: n
    })
}
function Ob(e) {
    return _t("arrayOf", {
        type: Array,
        validator: function(t) {
            var n, r = t.every(function(o) {
                return (n = Qn(e, o)) === !0
            });
            return r || pt(`arrayOf - value validation error:
` + Xs(n)),
            r
        }
    })
}
function Cb(e) {
    return _t("instanceOf", {
        type: e
    })
}
function Pb(e) {
    return _t("objectOf", {
        type: Object,
        validator: function(t) {
            var n, r = Object.keys(t).every(function(o) {
                return (n = Qn(e, t[o])) === !0
            });
            return r || pt(`objectOf - value validation error:
` + Xs(n)),
            r
        }
    })
}
function Ib(e) {
    var t = Object.keys(e)
      , n = t.filter(function(o) {
        var s;
        return !!(!((s = e[o]) === null || s === void 0) && s.required)
    })
      , r = _t("shape", {
        type: Object,
        validator: function(o) {
            var s = this;
            if (!qn(o))
                return !1;
            var i = Object.keys(o);
            if (n.length > 0 && n.some(function(l) {
                return i.indexOf(l) === -1
            })) {
                var a = n.filter(function(l) {
                    return i.indexOf(l) === -1
                });
                return pt(a.length === 1 ? 'shape - required property "' + a[0] + '" is not defined.' : 'shape - required properties "' + a.join('", "') + '" are not defined.'),
                !1
            }
            return i.every(function(l) {
                if (t.indexOf(l) === -1)
                    return s._vueTypes_isLoose === !0 || (pt('shape - shape definition does not include a "' + l + '" property. Allowed keys: "' + t.join('", "') + '".'),
                    !1);
                var c = Qn(e[l], o[l]);
                return typeof c == "string" && pt('shape - "' + l + `" property validation error:
 ` + Xs(c)),
                c === !0
            })
        }
    });
    return Object.defineProperty(r, "_vueTypes_isLoose", {
        writable: !0,
        value: !1
    }),
    Object.defineProperty(r, "loose", {
        get: function() {
            return this._vueTypes_isLoose = !0,
            this
        }
    }),
    r
}
var Wt = (function() {
    function e() {}
    return e.extend = function(t) {
        var n = this;
        if (Or(t))
            return t.forEach(function(f) {
                return n.extend(f)
            }),
            this;
        var r = t.name
          , o = t.validate
          , s = o !== void 0 && o
          , i = t.getter
          , a = i !== void 0 && i
          , l = hh(t, ["name", "validate", "getter"]);
        if (yo(this, r))
            throw new TypeError('[VueTypes error]: Type "' + r + '" already defined');
        var c, u = l.type;
        return ws(u) ? (delete l.type,
        Object.defineProperty(this, r, a ? {
            get: function() {
                return Xc(r, u, l)
            }
        } : {
            value: function() {
                var f, d = Xc(r, u, l);
                return d.validator && (d.validator = (f = d.validator).bind.apply(f, [d].concat([].slice.call(arguments)))),
                d
            }
        })) : (c = a ? {
            get: function() {
                var f = Object.assign({}, l);
                return s ? Qt(r, f) : _t(r, f)
            },
            enumerable: !0
        } : {
            value: function() {
                var f, d, h = Object.assign({}, l);
                return f = s ? Qt(r, h) : _t(r, h),
                h.validator && (f.validator = (d = h.validator).bind.apply(d, [f].concat([].slice.call(arguments)))),
                f
            },
            enumerable: !0
        },
        Object.defineProperty(this, r, c))
    }
    ,
    fh(e, null, [{
        key: "any",
        get: function() {
            return gb()
        }
    }, {
        key: "func",
        get: function() {
            return _b().def(this.defaults.func)
        }
    }, {
        key: "bool",
        get: function() {
            return vb().def(this.defaults.bool)
        }
    }, {
        key: "string",
        get: function() {
            return yb().def(this.defaults.string)
        }
    }, {
        key: "number",
        get: function() {
            return bb().def(this.defaults.number)
        }
    }, {
        key: "array",
        get: function() {
            return Eb().def(this.defaults.array)
        }
    }, {
        key: "object",
        get: function() {
            return wb().def(this.defaults.object)
        }
    }, {
        key: "integer",
        get: function() {
            return Tb().def(this.defaults.integer)
        }
    }, {
        key: "symbol",
        get: function() {
            return Sb()
        }
    }]),
    e
}
)();
function kb(e) {
    var t;
    return e === void 0 && (e = {
        func: function() {},
        bool: !0,
        string: "",
        number: 0,
        array: function() {
            return []
        },
        object: function() {
            return {}
        },
        integer: 0
    }),
    (t = (function(n) {
        function r() {
            return n.apply(this, arguments) || this
        }
        return dh(r, n),
        fh(r, null, [{
            key: "sensibleDefaults",
            get: function() {
                return Zo({}, this.defaults)
            },
            set: function(o) {
                this.defaults = o !== !1 ? Zo({}, o !== !0 ? o : e) : {}
            }
        }]),
        r
    }
    )(Wt)).defaults = Zo({}, e),
    t
}
Wt.defaults = {},
Wt.custom = Lb,
Wt.oneOf = Ab,
Wt.instanceOf = Cb,
Wt.oneOfType = Rb,
Wt.arrayOf = Ob,
Wt.objectOf = Pb,
Wt.shape = Ib,
Wt.utils = {
    validate: function(e, t) {
        return Qn(t, e) === !0
    },
    toType: function(e, t, n) {
        return n === void 0 && (n = !1),
        n ? Qt(e, t) : _t(e, t)
    }
};
(function(e) {
    function t() {
        return e.apply(this, arguments) || this
    }
    return dh(t, e),
    t
}
)(kb());
function Gc(e) {
    return typeof e == "string" ? `'${e}'` : new Nb().serialize(e)
}
const Nb = (function() {
    var t;
    class e {
        constructor() {
            Rl(this, t, new Map)
        }
        compare(r, o) {
            const s = typeof r
              , i = typeof o;
            return s === "string" && i === "string" ? r.localeCompare(o) : s === "number" && i === "number" ? r - o : String.prototype.localeCompare.call(this.serialize(r, !0), this.serialize(o, !0))
        }
        serialize(r, o) {
            if (r === null)
                return "null";
            switch (typeof r) {
            case "string":
                return o ? r : `'${r}'`;
            case "bigint":
                return `${r}n`;
            case "object":
                return this.$object(r);
            case "function":
                return this.$function(r)
            }
            return String(r)
        }
        serializeObject(r) {
            const o = Object.prototype.toString.call(r);
            if (o !== "[object Object]")
                return this.serializeBuiltInType(o.length < 10 ? `unknown:${o}` : o.slice(8, -1), r);
            const s = r.constructor
              , i = s === Object || s === void 0 ? "" : s.name;
            if (i !== "" && globalThis[i] === s)
                return this.serializeBuiltInType(i, r);
            if (typeof r.toJSON == "function") {
                const a = r.toJSON();
                return i + (a !== null && typeof a == "object" ? this.$object(a) : `(${this.serialize(a)})`)
            }
            return this.serializeObjectEntries(i, Object.entries(r))
        }
        serializeBuiltInType(r, o) {
            const s = this["$" + r];
            if (s)
                return s.call(this, o);
            if (typeof (o == null ? void 0 : o.entries) == "function")
                return this.serializeObjectEntries(r, o.entries());
            throw new Error(`Cannot serialize ${r}`)
        }
        serializeObjectEntries(r, o) {
            const s = Array.from(o).sort( (a, l) => this.compare(a[0], l[0]));
            let i = `${r}{`;
            for (let a = 0; a < s.length; a++) {
                const [l,c] = s[a];
                i += `${this.serialize(l, !0)}:${this.serialize(c)}`,
                a < s.length - 1 && (i += ",")
            }
            return i + "}"
        }
        $object(r) {
            let o = Wr(this, t).get(r);
            return o === void 0 && (Wr(this, t).set(r, `#${Wr(this, t).size}`),
            o = this.serializeObject(r),
            Wr(this, t).set(r, o)),
            o
        }
        $function(r) {
            const o = Function.prototype.toString.call(r);
            return o.slice(-15) === "[native code] }" ? `${r.name || ""}()[native]` : `${r.name}(${r.length})${o.replace(/\s*\n\s*/g, "")}`
        }
        $Array(r) {
            let o = "[";
            for (let s = 0; s < r.length; s++)
                o += this.serialize(r[s]),
                s < r.length - 1 && (o += ",");
            return o + "]"
        }
        $Date(r) {
            try {
                return `Date(${r.toISOString()})`
            } catch {
                return "Date(null)"
            }
        }
        $ArrayBuffer(r) {
            return `ArrayBuffer[${new Uint8Array(r).join(",")}]`
        }
        $Set(r) {
            return `Set${this.$Array(Array.from(r).sort( (o, s) => this.compare(o, s)))}`
        }
        $Map(r) {
            return this.serializeObjectEntries("Map", r.entries())
        }
    }
    t = new WeakMap;
    for (const n of ["Error", "RegExp", "URL"])
        e.prototype["$" + n] = function(r) {
            return `${n}(${r})`
        }
        ;
    for (const n of ["Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array", "Float32Array", "Float64Array"])
        e.prototype["$" + n] = function(r) {
            return `${n}[${r.join(",")}]`
        }
        ;
    for (const n of ["BigInt64Array", "BigUint64Array"])
        e.prototype["$" + n] = function(r) {
            return `${n}[${r.join("n,")}${r.length > 0 ? "n" : ""}]`
        }
        ;
    return e
}
)();
function Db(e, t) {
    return e === t || Gc(e) === Gc(t)
}
function xb(e) {
    return Array.isArray(e) ? e : [e]
}
const jb = Symbol.for("nuxt:client-only")
  , nL = gn({
    name: "ClientOnly",
    inheritAttrs: !1,
    props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
    setup(e, {slots: t, attrs: n}) {
        const r = ae(!1);
        Dt( () => {
            r.value = !0
        }
        );
        const o = Me();
        return o && (o._nuxtClientOnly = !0),
        ro(jb, !0),
        () => {
            var l;
            if (r.value) {
                const c = (l = t.default) == null ? void 0 : l.call(t);
                return c && c.length === 1 ? [zt(c[0], n)] : c
            }
            const s = t.fallback || t.placeholder;
            if (s)
                return fn(s);
            const i = e.fallback || e.placeholder || ""
              , a = e.fallbackTag || e.placeholderTag || "span";
            return bg(a, n, i)
        }
    }
})
  , ha = globalThis.requestIdleCallback || (e => {
    const t = Date.now()
      , n = {
        didTimeout: !1,
        timeRemaining: () => Math.max(0, 50 - (Date.now() - t))
    };
    return setTimeout( () => {
        e(n)
    }
    , 1)
}
)
  , Mb = globalThis.cancelIdleCallback || (e => {
    clearTimeout(e)
}
)
  , Fb = e => {
    const t = be();
    t.isHydrating ? t.hooks.hookOnce("app:suspense:resolve", () => {
        ha( () => e())
    }
    ) : ha( () => e())
}
  , pa = "$s";
function vh(...e) {
    const t = typeof e[e.length - 1] == "string" ? e.pop() : void 0;
    typeof e[0] != "string" && e.unshift(t);
    const [n,r] = e;
    if (!n || typeof n != "string")
        throw new TypeError("[nuxt] [useState] key must be a string: " + n);
    if (r !== void 0 && typeof r != "function")
        throw new Error("[nuxt] [useState] init must be a function: " + r);
    const o = pa + n
      , s = be()
      , i = Fs(s.payload.state, o);
    if (i.value === void 0 && r) {
        const a = r();
        if (ge(a))
            return s.payload.state[o] = a,
            a;
        i.value = a
    }
    return i
}
function rL(e) {
    const t = be()
      , n = Object.keys(t.payload.state).map(o => o.substring(pa.length))
      , r = e ? typeof e == "function" ? n.filter(e) : xb(e) : n;
    for (const o of r) {
        const s = pa + o;
        s in t.payload.state && (t.payload.state[s] = void 0)
    }
}
function $b(e, t) {
    if (typeof e != "string")
        throw new TypeError("argument str must be a string");
    const n = {}
      , r = t || {}
      , o = r.decode || Vb;
    let s = 0;
    for (; s < e.length; ) {
        const i = e.indexOf("=", s);
        if (i === -1)
            break;
        let a = e.indexOf(";", s);
        if (a === -1)
            a = e.length;
        else if (a < i) {
            s = e.lastIndexOf(";", i - 1) + 1;
            continue
        }
        const l = e.slice(s, i).trim();
        if (r != null && r.filter && !(r != null && r.filter(l))) {
            s = a + 1;
            continue
        }
        if (n[l] === void 0) {
            let c = e.slice(i + 1, a).trim();
            c.codePointAt(0) === 34 && (c = c.slice(1, -1)),
            n[l] = Hb(c, o)
        }
        s = a + 1
    }
    return n
}
function Vb(e) {
    return e.includes("%") ? decodeURIComponent(e) : e
}
function Hb(e, t) {
    try {
        return t(e)
    } catch {
        return e
    }
}
const Ho = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
function qc(e, t, n) {
    const r = n || {}
      , o = r.encode || encodeURIComponent;
    if (typeof o != "function")
        throw new TypeError("option encode is invalid");
    if (!Ho.test(e))
        throw new TypeError("argument name is invalid");
    const s = o(t);
    if (s && !Ho.test(s))
        throw new TypeError("argument val is invalid");
    let i = e + "=" + s;
    if (r.maxAge !== void 0 && r.maxAge !== null) {
        const a = r.maxAge - 0;
        if (Number.isNaN(a) || !Number.isFinite(a))
            throw new TypeError("option maxAge is invalid");
        i += "; Max-Age=" + Math.floor(a)
    }
    if (r.domain) {
        if (!Ho.test(r.domain))
            throw new TypeError("option domain is invalid");
        i += "; Domain=" + r.domain
    }
    if (r.path) {
        if (!Ho.test(r.path))
            throw new TypeError("option path is invalid");
        i += "; Path=" + r.path
    }
    if (r.expires) {
        if (!Ub(r.expires) || Number.isNaN(r.expires.valueOf()))
            throw new TypeError("option expires is invalid");
        i += "; Expires=" + r.expires.toUTCString()
    }
    if (r.httpOnly && (i += "; HttpOnly"),
    r.secure && (i += "; Secure"),
    r.priority)
        switch (typeof r.priority == "string" ? r.priority.toLowerCase() : r.priority) {
        case "low":
            {
                i += "; Priority=Low";
                break
            }
        case "medium":
            {
                i += "; Priority=Medium";
                break
            }
        case "high":
            {
                i += "; Priority=High";
                break
            }
        default:
            throw new TypeError("option priority is invalid")
        }
    if (r.sameSite)
        switch (typeof r.sameSite == "string" ? r.sameSite.toLowerCase() : r.sameSite) {
        case !0:
            {
                i += "; SameSite=Strict";
                break
            }
        case "lax":
            {
                i += "; SameSite=Lax";
                break
            }
        case "strict":
            {
                i += "; SameSite=Strict";
                break
            }
        case "none":
            {
                i += "; SameSite=None";
                break
            }
        default:
            throw new TypeError("option sameSite is invalid")
        }
    return r.partitioned && (i += "; Partitioned"),
    i
}
function Ub(e) {
    return Object.prototype.toString.call(e) === "[object Date]" || e instanceof Date
}
function St(e) {
    if (typeof e != "object")
        return e;
    var t, n, r = Object.prototype.toString.call(e);
    if (r === "[object Object]") {
        if (e.constructor !== Object && typeof e.constructor == "function") {
            n = new e.constructor;
            for (t in e)
                e.hasOwnProperty(t) && n[t] !== e[t] && (n[t] = St(e[t]))
        } else {
            n = {};
            for (t in e)
                t === "__proto__" ? Object.defineProperty(n, t, {
                    value: St(e[t]),
                    configurable: !0,
                    enumerable: !0,
                    writable: !0
                }) : n[t] = St(e[t])
        }
        return n
    }
    if (r === "[object Array]") {
        for (t = e.length,
        n = Array(t); t--; )
            n[t] = St(e[t]);
        return n
    }
    return r === "[object Set]" ? (n = new Set,
    e.forEach(function(o) {
        n.add(St(o))
    }),
    n) : r === "[object Map]" ? (n = new Map,
    e.forEach(function(o, s) {
        n.set(St(s), St(o))
    }),
    n) : r === "[object Date]" ? new Date(+e) : r === "[object RegExp]" ? (n = new RegExp(e.source,e.flags),
    n.lastIndex = e.lastIndex,
    n) : r === "[object DataView]" ? new e.constructor(St(e.buffer)) : r === "[object ArrayBuffer]" ? e.slice(0) : r.slice(-6) === "Array]" ? new e.constructor(e) : e
}
const Wb = {
    path: "/",
    watch: !0,
    decode: e => Rd(decodeURIComponent(e)),
    encode: e => encodeURIComponent(typeof e == "string" ? e : JSON.stringify(e))
}
  , Uo = window.cookieStore;
function ma(e, t) {
    var c;
    const n = {
        ...Wb,
        ...t
    };
    n.filter ?? (n.filter = u => u === e);
    const r = Jc(n) || {};
    let o;
    n.maxAge !== void 0 ? o = n.maxAge * 1e3 : n.expires && (o = n.expires.getTime() - Date.now());
    const s = o !== void 0 && o <= 0
      , i = s || r[e] === void 0 || r[e] === null
      , a = St(s ? void 0 : r[e] ?? ((c = n.default) == null ? void 0 : c.call(n)))
      , l = o && !s ? Kb(a, o, n.watch && n.watch !== "shallow") : De(a);
    {
        let u = null;
        try {
            !Uo && typeof BroadcastChannel < "u" && (u = new BroadcastChannel(`nuxt:cookies:${e}`))
        } catch {}
        const f = (m=!1) => {
            !m && (n.readonly || Db(l.value, r[e])) || (Yb(e, l.value, n),
            r[e] = St(l.value),
            u == null || u.postMessage({
                value: n.encode(l.value)
            }))
        }
          , d = m => {
            var v;
            const E = m.refresh ? (v = Jc(n)) == null ? void 0 : v[e] : n.decode(m.value);
            h = !0,
            l.value = E,
            r[e] = St(E),
            kn( () => {
                h = !1
            }
            )
        }
        ;
        let h = !1;
        const g = !!Jn();
        if (g && br( () => {
            h = !0,
            f(),
            u == null || u.close()
        }
        ),
        Uo) {
            const m = E => {
                const v = E.changed.find(p => p.name === e)
                  , y = E.deleted.find(p => p.name === e);
                v && d({
                    value: v.value
                }),
                y && d({
                    value: null
                })
            }
            ;
            Uo.addEventListener("change", m),
            g && br( () => Uo.removeEventListener("change", m))
        } else
            u && (u.onmessage = ({data: m}) => d(m));
        n.watch && me(l, () => {
            h || f()
        }
        , {
            deep: n.watch !== "shallow"
        }),
        i && f(i)
    }
    return l
}
function Jc(e={}) {
    return $b(document.cookie, e)
}
function Bb(e, t, n={}) {
    return t == null ? qc(e, t, {
        ...n,
        maxAge: -1
    }) : qc(e, t, n)
}
function Yb(e, t, n={}) {
    document.cookie = Bb(e, t, n)
}
const zc = 2147483647;
function Kb(e, t, n) {
    let r, o, s = 0;
    const i = n ? De(e) : {
        value: e
    };
    return Jn() && br( () => {
        o == null || o(),
        clearTimeout(r)
    }
    ),
    Va( (a, l) => {
        n && (o = me(i, l));
        function c() {
            s = 0,
            clearTimeout(r);
            const u = t - s
              , f = u < zc ? u : zc;
            r = setTimeout( () => {
                if (s += f,
                s < t)
                    return c();
                i.value = void 0,
                l()
            }
            , f)
        }
        return {
            get() {
                return a(),
                i.value
            },
            set(u) {
                c(),
                i.value = u,
                l()
            }
        }
    }
    )
}
function oL(e) {
    if (e != null && e.__asyncLoader && !e.__asyncResolved)
        return e.__asyncLoader()
}
async function yh(e, t=dn()) {
    const {path: n, matched: r} = t.resolve(e);
    if (!r.length || (t._routePreloaded || (t._routePreloaded = new Set),
    t._routePreloaded.has(n)))
        return;
    const o = t._preloadPromises || (t._preloadPromises = []);
    if (o.length > 4)
        return Promise.all(o).then( () => yh(e, t));
    t._routePreloaded.add(n);
    const s = r.map(i => {
        var a;
        return (a = i.components) == null ? void 0 : a.default
    }
    ).filter(i => typeof i == "function");
    for (const i of s) {
        const a = Promise.resolve(i()).catch( () => {}
        ).finally( () => o.splice(o.indexOf(a)));
        o.push(a)
    }
    await Promise.all(o)
}
function sL(e={}) {
    const t = e.path || window.location.pathname;
    let n = {};
    try {
        n = Rd(sessionStorage.getItem("nuxt:reload") || "{}")
    } catch {}
    if (e.force || (n == null ? void 0 : n.path) !== t || (n == null ? void 0 : n.expires) < Date.now()) {
        try {
            sessionStorage.setItem("nuxt:reload", JSON.stringify({
                path: t,
                expires: Date.now() + (e.ttl ?? 1e4)
            }))
        } catch {}
        if (e.persistState)
            try {
                sessionStorage.setItem("nuxt:reload:state", JSON.stringify({
                    state: be().payload.state
                }))
            } catch {}
        window.location.pathname !== t ? window.location.href = t : window.location.reload()
    }
}
const Xb = (...e) => e.find(t => t !== void 0);
function Gb(e) {
    const t = e.componentName || "NuxtLink";
    function n(s) {
        return typeof s == "string" && s.startsWith("#")
    }
    function r(s, i, a) {
        const l = a ?? e.trailingSlash;
        if (!s || l !== "append" && l !== "remove")
            return s;
        if (typeof s == "string")
            return Wo(s, l);
        const c = "path"in s && s.path !== void 0 ? s.path : i(s).path;
        return {
            ...s,
            name: void 0,
            path: Wo(c, l)
        }
    }
    function o(s) {
        const i = dn()
          , a = Dn()
          , l = ne( () => !!s.target && s.target !== "_self")
          , c = ne( () => {
            const E = s.to || s.href || "";
            return typeof E == "string" && vn(E, {
                acceptRelative: !0
            })
        }
        )
          , u = $l("RouterLink")
          , f = u && typeof u != "string" ? u.useLink : void 0
          , d = ne( () => {
            if (s.external)
                return !0;
            const E = s.to || s.href || "";
            return typeof E == "object" ? !1 : E === "" || c.value
        }
        )
          , h = ne( () => {
            const E = s.to || s.href || "";
            return d.value ? E : r(E, i.resolve, s.trailingSlash)
        }
        )
          , g = d.value || f == null ? void 0 : f({
            ...s,
            to: h
        })
          , m = ne( () => {
            var v;
            const E = s.trailingSlash ?? e.trailingSlash;
            if (!h.value || c.value || n(h.value))
                return h.value;
            if (d.value) {
                const y = typeof h.value == "object" && "path"in h.value ? ra(h.value) : h.value
                  , p = typeof y == "object" ? i.resolve(y).href : y;
                return Wo(p, E)
            }
            return typeof h.value == "object" ? ((v = i.resolve(h.value)) == null ? void 0 : v.href) ?? null : Wo(jr(a.app.baseURL, h.value), E)
        }
        );
        return {
            to: h,
            hasTarget: l,
            isAbsoluteUrl: c,
            isExternal: d,
            href: m,
            isActive: (g == null ? void 0 : g.isActive) ?? ne( () => h.value === i.currentRoute.value.path),
            isExactActive: (g == null ? void 0 : g.isExactActive) ?? ne( () => h.value === i.currentRoute.value.path),
            route: (g == null ? void 0 : g.route) ?? ne( () => i.resolve(h.value)),
            async navigate(E) {
                await Wn(m.value, {
                    replace: s.replace,
                    external: d.value || l.value
                })
            }
        }
    }
    return gn({
        name: t,
        props: {
            to: {
                type: [String, Object],
                default: void 0,
                required: !1
            },
            href: {
                type: [String, Object],
                default: void 0,
                required: !1
            },
            target: {
                type: String,
                default: void 0,
                required: !1
            },
            rel: {
                type: String,
                default: void 0,
                required: !1
            },
            noRel: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            prefetch: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            prefetchOn: {
                type: [String, Object],
                default: void 0,
                required: !1
            },
            noPrefetch: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            activeClass: {
                type: String,
                default: void 0,
                required: !1
            },
            exactActiveClass: {
                type: String,
                default: void 0,
                required: !1
            },
            prefetchedClass: {
                type: String,
                default: void 0,
                required: !1
            },
            replace: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            ariaCurrentValue: {
                type: String,
                default: void 0,
                required: !1
            },
            external: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            custom: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            trailingSlash: {
                type: String,
                default: void 0,
                required: !1
            }
        },
        useLink: o,
        setup(s, {slots: i}) {
            const a = dn()
              , {to: l, href: c, navigate: u, isExternal: f, hasTarget: d, isAbsoluteUrl: h} = o(s)
              , g = ae(!1)
              , m = De(null)
              , E = p => {
                var _;
                m.value = s.custom ? (_ = p == null ? void 0 : p.$el) == null ? void 0 : _.nextElementSibling : p == null ? void 0 : p.$el
            }
            ;
            function v(p) {
                var _, S;
                return !g.value && (typeof s.prefetchOn == "string" ? s.prefetchOn === p : ((_ = s.prefetchOn) == null ? void 0 : _[p]) ?? ((S = e.prefetchOn) == null ? void 0 : S[p])) && (s.prefetch ?? e.prefetch) !== !1 && s.noPrefetch !== !0 && s.target !== "_blank" && !zb()
            }
            async function y(p=be()) {
                if (g.value)
                    return;
                g.value = !0;
                const _ = typeof l.value == "string" ? l.value : f.value ? ra(l.value) : a.resolve(l.value).fullPath
                  , S = f.value ? new URL(_,window.location.href).href : _;
                await Promise.all([p.hooks.callHook("link:prefetch", S).catch( () => {}
                ), !f.value && !d.value && yh(l.value, a).catch( () => {}
                )])
            }
            if (v("visibility")) {
                const p = be();
                let _, S = null;
                Dt( () => {
                    const O = qb();
                    Fb( () => {
                        _ = ha( () => {
                            var C;
                            (C = m == null ? void 0 : m.value) != null && C.tagName && (S = O.observe(m.value, async () => {
                                S == null || S(),
                                S = null,
                                await y(p)
                            }
                            ))
                        }
                        )
                    }
                    )
                }
                ),
                xr( () => {
                    _ && Mb(_),
                    S == null || S(),
                    S = null
                }
                )
            }
            return () => {
                var S;
                if (!f.value && !d.value && !n(l.value)) {
                    const O = {
                        ref: E,
                        to: l.value,
                        activeClass: s.activeClass || e.activeClass,
                        exactActiveClass: s.exactActiveClass || e.exactActiveClass,
                        replace: s.replace,
                        ariaCurrentValue: s.ariaCurrentValue,
                        custom: s.custom
                    };
                    return s.custom || (v("interaction") && (O.onPointerenter = y.bind(null, void 0),
                    O.onFocus = y.bind(null, void 0)),
                    g.value && (O.class = s.prefetchedClass || e.prefetchedClass),
                    O.rel = s.rel || void 0),
                    fn($l("RouterLink"), O, i.default)
                }
                const p = s.target || null
                  , _ = Xb(s.noRel ? "" : s.rel, e.externalRelAttribute, h.value || d.value ? "noopener noreferrer" : "") || null;
                return s.custom ? i.default ? i.default({
                    href: c.value,
                    navigate: u,
                    prefetch: y,
                    get route() {
                        if (!c.value)
                            return;
                        const O = new URL(c.value,window.location.href);
                        return {
                            path: O.pathname,
                            fullPath: O.pathname,
                            get query() {
                                return Bs(O.search)
                            },
                            hash: O.hash,
                            params: {},
                            name: void 0,
                            matched: [],
                            redirectedFrom: void 0,
                            meta: {},
                            href: c.value
                        }
                    },
                    rel: _,
                    target: p,
                    isExternal: f.value || d.value,
                    isActive: !1,
                    isExactActive: !1
                }) : null : fn("a", {
                    ref: m,
                    href: c.value || null,
                    rel: _,
                    target: p,
                    onClick: O => {
                        if (!(f.value || d.value))
                            return O.preventDefault(),
                            s.replace ? a.replace(c.value) : a.push(c.value)
                    }
                }, (S = i.default) == null ? void 0 : S.call(i))
            }
        }
    })
}
const iL = Gb(q_);
function Wo(e, t) {
    const n = t === "append" ? go : Lr;
    return vn(e) && !e.startsWith("http") ? e : n(e, !0)
}
function qb() {
    const e = be();
    if (e._observer)
        return e._observer;
    let t = null;
    const n = new Map
      , r = (s, i) => (t || (t = new IntersectionObserver(a => {
        for (const l of a) {
            const c = n.get(l.target);
            (l.isIntersecting || l.intersectionRatio > 0) && c && c()
        }
    }
    )),
    n.set(s, i),
    t.observe(s),
    () => {
        n.delete(s),
        t == null || t.unobserve(s),
        n.size === 0 && (t == null || t.disconnect(),
        t = null)
    }
    );
    return e._observer = {
        observe: r
    }
}
const Jb = /2g/;
function zb() {
    const e = navigator.connection;
    return !!(e && (e.saveData || Jb.test(e.effectiveType)))
}
function Qb(e) {
    return {
        getItem: t => ma(t, {
            ...e ?? Dn().public.piniaPluginPersistedstate.cookieOptions ?? {},
            decode: (e == null ? void 0 : e.decode) ?? decodeURIComponent,
            readonly: !0
        }).value,
        setItem: (t, n) => ma(t, {
            ...e ?? Dn().public.piniaPluginPersistedstate.cookieOptions ?? {},
            encode: (e == null ? void 0 : e.encode) ?? encodeURIComponent
        }).value = n
    }
}
function Zb() {
    return {
        getItem: e => window.localStorage.getItem(e),
        setItem: (e, t) => window.localStorage.setItem(e, t)
    }
}
function eE() {
    return {
        getItem: e => window.sessionStorage.getItem(e),
        setItem: (e, t) => window.sessionStorage.setItem(e, t)
    }
}
const Si = {
    cookies: Qb,
    localStorage: Zb,
    sessionStorage: eE
};
/*!
  * shared v11.2.2
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
function tE(e, t) {}
const Ts = typeof window < "u"
  , jn = (e, t=!1) => t ? Symbol.for(e) : Symbol(e)
  , nE = (e, t, n) => rE({
    l: e,
    k: t,
    s: n
})
  , rE = e => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027")
  , Ve = e => typeof e == "number" && isFinite(e)
  , oE = e => qs(e) === "[object Date]"
  , Ss = e => qs(e) === "[object RegExp]"
  , Gs = e => de(e) && Object.keys(e).length === 0
  , Ce = Object.assign
  , sE = Object.create
  , we = (e=null) => sE(e);
let Qc;
const al = () => Qc || (Qc = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : we());
function Zc(e) {
    return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;")
}
function eu(e) {
    return e.replace(/&(?![a-zA-Z0-9#]{2,6};)/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}
function iE(e) {
    return e = e.replace(/(\w+)\s*=\s*"([^"]*)"/g, (r, o, s) => `${o}="${eu(s)}"`),
    e = e.replace(/(\w+)\s*=\s*'([^']*)'/g, (r, o, s) => `${o}='${eu(s)}'`),
    /\s*on\w+\s*=\s*["']?[^"'>]+["']?/gi.test(e) && (e = e.replace(/(\s+)(on)(\w+\s*=)/gi, "$1&#111;n$3")),
    [/(\s+(?:href|src|action|formaction)\s*=\s*["']?)\s*javascript:/gi, /(style\s*=\s*["'][^"']*url\s*\(\s*)javascript:/gi].forEach(r => {
        e = e.replace(r, "$1javascript&#58;")
    }
    ),
    e
}
const aE = Object.prototype.hasOwnProperty;
function At(e, t) {
    return aE.call(e, t)
}
const Ne = Array.isArray
  , Se = e => typeof e == "function"
  , K = e => typeof e == "string"
  , Ie = e => typeof e == "boolean"
  , he = e => e !== null && typeof e == "object"
  , lE = e => he(e) && Se(e.then) && Se(e.catch)
  , bh = Object.prototype.toString
  , qs = e => bh.call(e)
  , de = e => qs(e) === "[object Object]"
  , cE = e => e == null ? "" : Ne(e) || de(e) && e.toString === bh ? JSON.stringify(e, null, 2) : String(e);
function ll(e, t="") {
    return e.reduce( (n, r, o) => o === 0 ? n + r : n + t + r, "")
}
const Bo = e => !he(e) || Ne(e);
function yr(e, t) {
    if (Bo(e) || Bo(t))
        throw new Error("Invalid value");
    const n = [{
        src: e,
        des: t
    }];
    for (; n.length; ) {
        const {src: r, des: o} = n.pop();
        Object.keys(r).forEach(s => {
            s !== "__proto__" && (he(r[s]) && !he(o[s]) && (o[s] = Array.isArray(r[s]) ? [] : we()),
            Bo(o[s]) || Bo(r[s]) ? o[s] = r[s] : n.push({
                src: r[s],
                des: o[s]
            }))
        }
        )
    }
}
const Pn = ["en", "jp", "ko", "tw", "de", "es", "fr", "it", "br", "ru", "ms", "id", "tr", "pl", "nl", "sv", "ph"]
  , ga = {
    en: [{
        key: "locale__1_46json_3fb12af0",
        load: () => F( () => import("./C8qZ2MTB.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_1b8a6d66",
        load: () => F( () => import("./C8wDMnKW.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_3be5ff67",
        load: () => F( () => import("./BIeCrvVL.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_17123034",
        load: () => F( () => import("./CIjhy_pE.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_171e9899",
        load: () => F( () => import("./B6aL0XTE.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_1544450e",
        load: () => F( () => import("./B5RQXeH7.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_d62d9e9c",
        load: () => F( () => import("./C65FsPSU.js"), [], import.meta.url),
        cache: !0
    }],
    jp: [{
        key: "locale__1_46json_45e9c9a7",
        load: () => F( () => import("./Z-bJKZEj.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_0218db0f",
        load: () => F( () => import("./Dbqf-48K.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_707d3258",
        load: () => F( () => import("./EnctB4t0.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_62cb6211",
        load: () => F( () => import("./B0-PQxeK.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_a84568b1",
        load: () => F( () => import("./DyNOTdQ9.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_f2e4be64",
        load: () => F( () => import("./fmBn9XpI.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_17bcc985",
        load: () => F( () => import("./YAgSDcAQ.js"), [], import.meta.url),
        cache: !0
    }],
    ko: [{
        key: "locale__1_46json_98855936",
        load: () => F( () => import("./B8NhZtaD.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_d20f8c5d",
        load: () => F( () => import("./DwPup2kl.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_07a0730d",
        load: () => F( () => import("./CwGBB-x3.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_5e8a61ea",
        load: () => F( () => import("./Dc4MGCcw.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_a57c4913",
        load: () => F( () => import("./CdDM7Ryz.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_20c7529f",
        load: () => F( () => import("./D0Qgvtao.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_cc8dbe03",
        load: () => F( () => import("./BUWnu_kH.js"), [], import.meta.url),
        cache: !0
    }],
    tw: [{
        key: "locale__1_46json_2b178abf",
        load: () => F( () => import("./DQzMI1Bo.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_2bab9b84",
        load: () => F( () => import("./CsaPvPIg.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_7576dad6",
        load: () => F( () => import("./b7Dy8Sek.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_2dde7ea3",
        load: () => F( () => import("./DtM9JWw3.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_f9d32db6",
        load: () => F( () => import("./DmyGInST.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_947ebdbc",
        load: () => F( () => import("./CgZiulLy.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_73320075",
        load: () => F( () => import("./DDtaq4We.js"), [], import.meta.url),
        cache: !0
    }],
    de: [{
        key: "locale__1_46json_835b1b9f",
        load: () => F( () => import("./BN_MBCqt.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_2e68d281",
        load: () => F( () => import("./GM4Q6KtK.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_37f3ee76",
        load: () => F( () => import("./Du2jKsij.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_677c7868",
        load: () => F( () => import("./CYHfXcyV.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_dab11d16",
        load: () => F( () => import("./B-ux8_U8.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_65df88e7",
        load: () => F( () => import("./Dpz2QVw0.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_9970a897",
        load: () => F( () => import("./D9NIB03I.js"), [], import.meta.url),
        cache: !0
    }],
    es: [{
        key: "locale__1_46json_098501a6",
        load: () => F( () => import("./DdQYPi2d.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_436e18af",
        load: () => F( () => import("./CtNgECU_.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_35726f7c",
        load: () => F( () => import("./BPMlWftO.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_a143e2fe",
        load: () => F( () => import("./BZyknwtG.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_a3cc74e0",
        load: () => F( () => import("./C89RdZ_Q.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_f6cdf56f",
        load: () => F( () => import("./QrTtDDce.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_b100d1e9",
        load: () => F( () => import("./BAH5W4ap.js"), [], import.meta.url),
        cache: !0
    }],
    fr: [{
        key: "locale__1_46json_e8aa415c",
        load: () => F( () => import("./7u42PJ0-.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_16e03f89",
        load: () => F( () => import("./lpQwCsXU.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_167193c0",
        load: () => F( () => import("./Dt2cpMPU.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_0b92e926",
        load: () => F( () => import("./B0gTR9YJ.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_715785e6",
        load: () => F( () => import("./Bjbfgd5X.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_00108521",
        load: () => F( () => import("./EPXA79QW.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_945bee7d",
        load: () => F( () => import("./Ceggh-gL.js"), [], import.meta.url),
        cache: !0
    }],
    it: [{
        key: "locale__1_46json_2dacd5bf",
        load: () => F( () => import("./BY_r7PdV.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_f0f28405",
        load: () => F( () => import("./CrFDCIjH.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_72f49c62",
        load: () => F( () => import("./tA0Bm8Fa.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_a7e1b07d",
        load: () => F( () => import("./By5o6M4w.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_4dec7554",
        load: () => F( () => import("./DXlfTCLd.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_0338ac64",
        load: () => F( () => import("./B0OfI4t8.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_e28af90e",
        load: () => F( () => import("./DwmdyU1v.js"), [], import.meta.url),
        cache: !0
    }],
    br: [{
        key: "locale__1_46json_616513ee",
        load: () => F( () => import("./CyN-DFB7.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_3b263f1f",
        load: () => F( () => import("./D-uDmTza.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_2a6b80d9",
        load: () => F( () => import("./n0ClPsLS.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_921177b3",
        load: () => F( () => import("./DbzvQROr.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_eb48553f",
        load: () => F( () => import("./Cn2xocaM.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_ec4a2558",
        load: () => F( () => import("./BkIXX7qZ.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_67a6adf6",
        load: () => F( () => import("./MBiFqHUL.js"), [], import.meta.url),
        cache: !0
    }],
    ru: [{
        key: "locale__1_46json_fe9b167d",
        load: () => F( () => import("./CxEAxU59.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_58f8d5d0",
        load: () => F( () => import("./DFvEj0YX.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_491a8840",
        load: () => F( () => import("./BTyHfh59.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_289ed9da",
        load: () => F( () => import("./Dvl4ggjQ.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_1dee4561",
        load: () => F( () => import("./D9RuaxdA.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_a0d221bb",
        load: () => F( () => import("./D_i5NRVT.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_95ba0a8e",
        load: () => F( () => import("./B7rHMpYm.js"), [], import.meta.url),
        cache: !0
    }],
    ms: [{
        key: "locale__1_46json_7625d9ed",
        load: () => F( () => import("./CIvU7Ivc.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_10eac74f",
        load: () => F( () => import("./Cb_tfhlP.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_3875a9aa",
        load: () => F( () => import("./7fX429B9.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_b7ee8fc8",
        load: () => F( () => import("./Cu8wqMLW.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_8e5129fe",
        load: () => F( () => import("./DZsJ95-A.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_d2fd9003",
        load: () => F( () => import("./DdRu-rAy.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_517696b2",
        load: () => F( () => import("./Dwq-dObN.js"), [], import.meta.url),
        cache: !0
    }],
    id: [{
        key: "locale__1_46json_0bf671d8",
        load: () => F( () => import("./D_JcQBNx.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_e611889d",
        load: () => F( () => import("./CX4fa4_f.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_67c88bef",
        load: () => F( () => import("./DDOOARiv.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_6a619eda",
        load: () => F( () => import("./BWoFbHvK.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_21e82497",
        load: () => F( () => import("./CoUDD_CQ.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_8735c032",
        load: () => F( () => import("./BJyxJPmY.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_20016625",
        load: () => F( () => import("./CqmxxxsE.js"), [], import.meta.url),
        cache: !0
    }],
    tr: [{
        key: "locale__1_46json_a9426f55",
        load: () => F( () => import("./cwoCy4VQ.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_d322119c",
        load: () => F( () => import("./C5Y-ZULW.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_56026b92",
        load: () => F( () => import("./CWRhFJ89.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_60390c9f",
        load: () => F( () => import("./BZRBynxb.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_128b39dd",
        load: () => F( () => import("./0-GmBgxx.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_edc4738a",
        load: () => F( () => import("./Dk93ZvFV.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_aea6b630",
        load: () => F( () => import("./DAs3crbL.js"), [], import.meta.url),
        cache: !0
    }],
    pl: [{
        key: "locale__1_46json_b1bfd269",
        load: () => F( () => import("./DnUf-VMB.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_e16f2a7b",
        load: () => F( () => import("./q4LNzOW_.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_731646a6",
        load: () => F( () => import("./DkjwgvD_.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_6857cebc",
        load: () => F( () => import("./B50r76xL.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_19255432",
        load: () => F( () => import("./DK3zXDXo.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_d17d50e9",
        load: () => F( () => import("./CUiNf0WM.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_f8b1480d",
        load: () => F( () => import("./Ctaoh53H.js"), [], import.meta.url),
        cache: !0
    }],
    nl: [{
        key: "locale__1_46json_ad3b07a2",
        load: () => F( () => import("./zHUOjch9.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_093b933a",
        load: () => F( () => import("./CAeqt2m7.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_3550c72a",
        load: () => F( () => import("./CTCBctcP.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_86c45c03",
        load: () => F( () => import("./CmrIM3QV.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_35f63cda",
        load: () => F( () => import("./Dm755U8C.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_98312040",
        load: () => F( () => import("./D2npMZme.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_075c4503",
        load: () => F( () => import("./DQfAOBkZ.js"), [], import.meta.url),
        cache: !0
    }],
    sv: [{
        key: "locale__1_46json_09f1a92f",
        load: () => F( () => import("./BbK1vl8c.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_0c96da6f",
        load: () => F( () => import("./DJgx2z8d.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_8e1cec09",
        load: () => F( () => import("./BSeH36cV.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_1f7ba97f",
        load: () => F( () => import("./DUWMzCGv.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_15e72c3a",
        load: () => F( () => import("./B6fx3ncd.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_436debdf",
        load: () => F( () => import("./SB8F83Ew.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_3a391e63",
        load: () => F( () => import("./BhAnKAur.js"), [], import.meta.url),
        cache: !0
    }],
    ph: [{
        key: "locale__1_46json_27051fe1",
        load: () => F( () => import("./DIY3NNQU.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__2_46json_b79d3b27",
        load: () => F( () => import("./IQUgAtIx.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__3_46json_ed6ba647",
        load: () => F( () => import("./16u-SA9_.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__4_46json_a21d87a2",
        load: () => F( () => import("./B2KVMOO5.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__5_46json_37de2e98",
        load: () => F( () => import("./Bs7yR6M-.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale__6_46json_5bcfe3a7",
        load: () => F( () => import("./DT6TJ8k_.js"), [], import.meta.url),
        cache: !0
    }, {
        key: "locale_common_46json_6ba24bd1",
        load: () => F( () => import("./DUXINFbQ.js"), [], import.meta.url),
        cache: !0
    }]
}
  , uE = []
  , Pr = [{
    code: "en",
    language: "en-US",
    name: "English",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/en/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/en/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/en/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/en/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/en/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/en/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/en/common.json",
        cache: !0
    }]
}, {
    code: "jp",
    language: "ja-JP",
    name: "日本語",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/jp/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/jp/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/jp/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/jp/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/jp/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/jp/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/jp/common.json",
        cache: !0
    }]
}, {
    code: "ko",
    language: "ko-KR",
    name: "한국어",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/ko/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ko/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ko/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ko/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ko/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ko/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ko/common.json",
        cache: !0
    }]
}, {
    code: "tw",
    language: "zh-TW",
    name: "繁體中文",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/tw/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tw/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tw/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tw/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tw/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tw/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tw/common.json",
        cache: !0
    }]
}, {
    code: "de",
    language: "de-DE",
    name: "Deutsch",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/de/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/de/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/de/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/de/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/de/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/de/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/de/common.json",
        cache: !0
    }]
}, {
    code: "es",
    language: "es-ES",
    name: "Español",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/es/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/es/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/es/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/es/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/es/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/es/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/es/common.json",
        cache: !0
    }]
}, {
    code: "fr",
    language: "fr-FR",
    name: "Français",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/fr/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/fr/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/fr/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/fr/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/fr/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/fr/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/fr/common.json",
        cache: !0
    }]
}, {
    code: "it",
    language: "it-IT",
    name: "Italiano",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/it/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/it/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/it/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/it/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/it/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/it/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/it/common.json",
        cache: !0
    }]
}, {
    code: "br",
    language: "br-BR",
    name: "Português",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/br/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/br/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/br/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/br/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/br/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/br/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/br/common.json",
        cache: !0
    }]
}, {
    code: "ru",
    language: "ru-RU",
    name: "Русский",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/ru/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ru/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ru/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ru/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ru/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ru/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ru/common.json",
        cache: !0
    }]
}, {
    code: "ms",
    language: "ms-MY",
    name: "Malaysia",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/ms/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ms/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ms/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ms/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ms/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ms/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ms/common.json",
        cache: !0
    }]
}, {
    code: "id",
    language: "id-ID",
    name: "Indonesia",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/id/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/id/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/id/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/id/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/id/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/id/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/id/common.json",
        cache: !0
    }]
}, {
    code: "tr",
    language: "tr-TR",
    name: "Türkçe",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/tr/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tr/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tr/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tr/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tr/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tr/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/tr/common.json",
        cache: !0
    }]
}, {
    code: "pl",
    language: "pl-PL",
    name: "Polish",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/pl/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/pl/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/pl/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/pl/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/pl/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/pl/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/pl/common.json",
        cache: !0
    }]
}, {
    code: "nl",
    language: "nl-NL",
    name: "Nederland",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/nl/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/nl/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/nl/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/nl/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/nl/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/nl/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/nl/common.json",
        cache: !0
    }]
}, {
    code: "sv",
    language: "sv-SE",
    name: "Svenska",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/sv/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/sv/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/sv/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/sv/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/sv/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/sv/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/sv/common.json",
        cache: !0
    }]
}, {
    code: "ph",
    language: "ph-PH",
    name: "Filipino",
    files: [{
        path: "/data/Frontend/easemate-prod/i18n/langs/ph/1.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ph/2.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ph/3.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ph/4.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ph/5.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ph/6.json",
        cache: !0
    }, {
        path: "/data/Frontend/easemate-prod/i18n/langs/ph/common.json",
        cache: !0
    }]
}]
  , fE = "@nuxtjs/i18n"
  , dE = !1
  , hE = "i18n_redirected"
  , pE = "nuxtI18nInternal"
  , tu = "nuxt-i18n-slp";
function Js(e) {
    return K(e) ? e : e != null ? e.toString() : "(null)"
}
function nu(e, t, n) {
    const {defaultLocale: r, strategy: o, routesNameSeparator: s, defaultLocaleRouteNameSuffix: i, differentDomains: a} = n
      , l = o !== "no_prefix" || a
      , c = Js(e) + (l ? s + t : "");
    return t === r && o === "prefix_and_default" ? c + s + i : c
}
function mE(e, t) {
    const n = [];
    for (const [r,o] of t.entries()) {
        const s = e.find(i => {
            var a;
            return ((a = i.language) == null ? void 0 : a.toLowerCase()) === o.toLowerCase()
        }
        );
        if (s) {
            n.push({
                code: s.code,
                score: 1 - r / t.length
            });
            break
        }
    }
    for (const [r,o] of t.entries()) {
        const s = o.split("-")[0].toLowerCase()
          , i = e.find(a => {
            var l;
            return ((l = a.language) == null ? void 0 : l.split("-")[0].toLowerCase()) === s
        }
        );
        if (i) {
            n.push({
                code: i.code,
                score: .999 - r / t.length
            });
            break
        }
    }
    return n
}
function gE(e, t) {
    return e.score === t.score ? t.code.length - e.code.length : t.score - e.score
}
function _E(e, t) {
    const n = e.map(o => ({
        code: o.code,
        language: o.language || o.code
    }))
      , r = mE(n, t);
    return r.length === 0 ? "" : (r.length > 1 && r.sort(gE),
    r[0].code)
}
function Eh(e) {
    return new RegExp(`^/(${e.join("|")})(?:/|$)`,"i")
}
const vE = `(${Pn.join("|")})`
  , _a = Eh(Pn);
function yE() {
    const {routesNameSeparator: e, defaultLocaleRouteNameSuffix: t} = Dn().public.i18n
      , n = `(?:${e}${t})?`
      , r = new RegExp(`${e}${vE}${n}$`,"i");
    return o => {
        var s, i, a;
        return K(o) ? ((s = o.match(_a)) == null ? void 0 : s[1]) ?? "" : o.name ? ((i = Js(o.name).match(r)) == null ? void 0 : i[1]) ?? "" : o.path ? ((a = o.path.match(_a)) == null ? void 0 : a[1]) ?? "" : ""
    }
}
function bE(e) {
    return e != null && "global"in e && "mode"in e
}
function EE(e) {
    return e != null && !("__composer"in e) && "locale"in e && ge(e.locale)
}
function wh(e) {
    return e != null && "__composer"in e
}
function Ls(e) {
    return bE(e) ? e.global : e
}
function lr(e) {
    const t = Ls(e);
    return EE(t) ? t : wh(t) ? t.__composer : t
}
function zs() {
    return window.location.host
}
function wE(e, t, n) {
    var a, l, c;
    const r = zs();
    if (!r)
        return r;
    const o = K(n) ? n : n.path
      , s = e.filter(u => u.domain ? (vn(u.domain) ? u.domain.replace(/(http|https):\/\//, "") : u.domain) === r : Ne(u == null ? void 0 : u.domains) ? u.domains.includes(r) : !1);
    if (s.length === 0)
        return "";
    if (s.length === 1)
        return ((a = s[0]) == null ? void 0 : a.code) ?? "";
    if (t === "no_prefix")
        return ((l = s[0]) == null ? void 0 : l.code) ?? "";
    if (n && o) {
        const u = (c = o.match(Eh(s.map(f => f.code)))) == null ? void 0 : c.at(1);
        if (u) {
            const f = s.find(d => d.code === u);
            return (f == null ? void 0 : f.code) ?? ""
        }
    }
    const i = s.find(u => {
        var f;
        return ((f = u.defaultForDomains) == null ? void 0 : f.includes(r)) ?? u.domainDefault
    }
    );
    return (i == null ? void 0 : i.code) ?? ""
}
function Th(e) {
    var i, a;
    be();
    const t = zs()
      , {domainLocales: n} = Dn().public.i18n
      , r = Pr.find(l => l.code === e)
      , o = ((i = n == null ? void 0 : n[e]) == null ? void 0 : i.domain) || (r == null ? void 0 : r.domain) || ((a = r == null ? void 0 : r.domains) == null ? void 0 : a.find(l => l === t));
    return o ? vn(o, {
        strict: !0
    }) ? o : new URL(window.location.origin).protocol + "//" + o : void 0
}
function TE(e, t) {
    const {multiDomainLocales: n, strategy: r, routesNameSeparator: o, defaultLocaleRouteNameSuffix: s} = e;
    if (!n || !(r === "prefix_except_default" || r === "prefix_and_default"))
        return;
    const i = dn()
      , a = [o, s].join("");
    for (const l of i.getRoutes()) {
        const c = Js(l.name);
        if (c.endsWith(a)) {
            i.removeRoute(c);
            continue
        }
        const u = c.split(o)[1];
        u === t && i.addRoute({
            ...l,
            path: l.path === `/${u}` ? "/" : l.path.replace(`/${u}`, "")
        })
    }
}
function SE(e) {
    const {locales: t, domainLocales: n, defaultLocale: r, multiDomainLocales: o} = e
      , s = zs();
    if (!o) {
        const i = Pr.find(a => {
            var f;
            const l = K(a) ? a : a.code
              , c = Pr.find(d => d.code === l);
            return (((f = n == null ? void 0 : n[l]) == null ? void 0 : f.domain) ?? (c == null ? void 0 : c.domain)) === s
        }
        );
        return (i == null ? void 0 : i.code) ?? r ?? ""
    }
    if (t.some(i => !K(i) && i.defaultForDomains != null)) {
        const i = t.find(a => {
            var l;
            return !K(a) && !!((l = a.defaultForDomains) != null && l.includes(s))
        }
        );
        return (i == null ? void 0 : i.code) ?? ""
    }
    return r || ""
}
const lo = new Map;
async function LE(e, t) {
    const n = {
        messages: {}
    };
    for (const r of e) {
        const {default: o} = await r()
          , s = Se(o) ? await t.runWithContext( () => o()) : o;
        yr(s, n)
    }
    return n
}
function Sh(e, t) {
    if (e === !1)
        return [];
    if (Ne(e))
        return e;
    let n = [];
    if (K(e))
        return t.every(o => o !== e) && n.push(e),
        n;
    const r = [...t, "default"];
    for (const o of r)
        o in e && (n = [...n, ...e[o].filter(Boolean)]);
    return n
}
const AE = e => qs(e) === "[object Module]";
async function RE(e, {key: t, load: n}, r) {
    let o = null;
    try {
        const s = await n().then(i => AE(i) ? i.default : i);
        Se(s) ? o = await r.runWithContext( () => s(e)) : (o = s,
        o != null && lo && lo.set(t, o))
    } catch {}
    return o
}
async function va(e, t, n, r) {
    const o = t[e];
    if (o == null)
        return;
    const s = {};
    for (const i of o) {
        let a = null;
        lo && lo.has(i.key) && i.cache ? a = lo.get(i.key) : a = await r.runWithContext( () => RE(e, i, r)),
        a != null && yr(a, s)
    }
    n(e, s)
}
function Ir(e, t) {
    const n = Oe(t)
      , r = he(n) ? n == null ? void 0 : n.name : n;
    if (!(n == null || !r))
        return Js(r).split(e.runtimeConfig.public.i18n.routesNameSeparator)[0]
}
function cl(e, t, n) {
    var o;
    if (K(t) && vn(t, {
        acceptRelative: !0
    }))
        return t;
    const r = ul(e, t, n);
    return r == null ? "" : ((o = r.redirectedFrom) == null ? void 0 : o.fullPath) || r.fullPath
}
function Qs(e, t, n) {
    return ul(e, t, n) ?? void 0
}
function OE(e) {
    if (!K(e))
        return Ce({}, e);
    if (e[0] === "/") {
        const {pathname: t, search: n, hash: r} = zi(e);
        return {
            path: t,
            query: Bs(n),
            hash: r
        }
    }
    return {
        name: e
    }
}
const CE = e => !!e.path && !e.name;
function PE(e, t, n) {
    const r = e.runtimeConfig.public.i18n;
    if (CE(t)) {
        const s = kE(e, t, n)
          , i = Ir(e, s);
        return i ? (s.name = nu(i, n, r),
        s) : (!r.differentDomains && xE(n, r.defaultLocale, r.strategy) && (t.path = "/" + n + t.path),
        t.path = (r.trailingSlash ? go : Lr)(t.path, !0),
        t)
    }
    t.name || (t.name = Ir(e, e.router.currentRoute.value));
    const o = nu(t.name, n, r);
    return e.router.hasRoute(o) && (t.name = o),
    t
}
function ul(e, t, n) {
    try {
        const r = n || Oe(Ls(e.i18n).locale)
          , o = OE(t)
          , s = e.router.resolve(PE(e, o, r));
        return s.name ? s : e.router.resolve(t)
    } catch (r) {
        if (Ut(r, 1))
            return null
    }
}
function IE(e, t) {
    var r;
    if (e.runtimeConfig.public.i18n.experimental.switchLocalePathLinkSSR)
        return Oe(e.metaState.value);
    const n = t.meta || {};
    return ((r = Oe(n)) == null ? void 0 : r[pE]) || {}
}
function fl(e, t, n) {
    const r = n ?? e.router.currentRoute.value
      , o = Ir(e, r);
    if (!o)
        return "";
    const s = IE(e, r)[t]
      , i = {
        name: o,
        params: Ce({}, r.params, s),
        fullPath: r.fullPath,
        query: r.query,
        hash: r.hash,
        path: r.path,
        meta: r.meta
    }
      , a = cl(e, i, t);
    if (e.runtimeConfig.public.i18n.differentDomains) {
        const l = Th(t);
        return l && jr(l, a) || a
    }
    return a
}
function kE(e, t, n) {
    if (e.runtimeConfig.public.i18n.strategy === "no_prefix")
        return t;
    if (e.runtimeConfig.public.i18n.strategy !== "prefix")
        return e.router.resolve(t);
    const r = t.path.slice(1)
      , o = t.path[0] + n + (r && "/" + r)
      , s = e.router.options.routes.find(i => i.path === o);
    return s == null ? t : e.router.resolve(Ce({}, t, s, {
        path: o
    }))
}
function Lh(e) {
    return {
        i18n: e ?? be().$i18n,
        router: dn(),
        runtimeConfig: Dn(),
        metaState: vh("nuxt-i18n-meta", () => ({}))
    }
}
async function Ah(e, t, n=!1) {
    const {differentDomains: r, skipSettingLocaleOnNavigate: o} = e.$config.public.i18n
      , s = Fr(e.$config.public.i18n)
      , i = Oe(e.$i18n.locale)
      , a = Oe(e.$i18n.localeCodes);
    function l(d=i) {
        s === !1 || !s.useCookie || o || e.$i18n.setLocaleCookie(d)
    }
    const c = await e.$i18n.onBeforeLanguageSwitch(i, t, n, e);
    if (c && a.includes(c)) {
        if (i === c)
            return l(),
            !1;
        t = c
    }
    if (!t || !n && r || i === t)
        return l(),
        !1;
    const u = Oe(e.$i18n.fallbackLocale)
      , f = e.$i18n.mergeLocaleMessage.bind(e.$i18n);
    if (u) {
        const d = Sh(u, [t]);
        await Promise.all(d.map(h => va(h, ga, f, e)))
    }
    return await va(t, ga, f, e),
    o ? !1 : (l(t),
    e._vueI18n.__setLocale(t),
    await e.$i18n.onLanguageSwitched(i, t),
    !0)
}
function NE(e, t, n, r, o) {
    const {strategy: s, defaultLocale: i, differentDomains: a, multiDomainLocales: l} = e.$config.public.i18n
      , c = Fr()
      , u = Ch(e, t, o, r);
    if (u.locale && u.from != null && Pn.includes(u.locale))
        return u.locale;
    let f = "";
    a || l ? f || (f = wE(Pr, s, t)) : s !== "no_prefix" && (f || (f = n));
    const d = (Pn.includes(u.locale) || o && Pn.includes(o)) && c && c.useCookie && o;
    return f || (f = d || r || i || ""),
    f
}
function Rh({to: e, nuxtApp: t, from: n, locale: r, routeLocale: o}, s=!1) {
    if (o === r || t.$i18n.strategy === "no_prefix")
        return "";
    const i = Lh();
    let a = fl(i, r, e);
    return s && !a && (a = cl(i, e.fullPath, r)),
    pc(a, e.fullPath) || n && pc(a, n.fullPath) ? "" : a
}
const DE = () => vh(fE + ":redirect", () => "");
async function Oh({nuxt: e, locale: t, route: n, redirectPath: r}, o=!1) {
    const {rootRedirect: s, differentDomains: i, multiDomainLocales: a, skipSettingLocaleOnNavigate: l, locales: c, strategy: u} = e.$config.public.i18n;
    if (n.path === "/" && s)
        return K(s) ? r = "/" + s : (r = "/" + s.path,
        s.statusCode),
        r = e.$localePath(r, t),
        Wn(r, {});
    if (!(l && (e._vueI18n.__pendingLocale = t,
    e._vueI18n.__pendingLocalePromise = new Promise(f => {
        e._vueI18n.__resolvePendingLocalePromise = () => f()
    }
    ),
    !o))) {
        if (a && u === "prefix_except_default") {
            const f = zs()
              , d = c.find(g => {
                var m;
                if (!K(g))
                    return (m = g.defaultForDomains) == null ? void 0 : m.find(E => E === f)
            }
            )
              , h = K(d) || d == null ? void 0 : d.code;
            if (n.path.startsWith(`/${h}`))
                return Wn(n.path.replace(`/${h}`, ""));
            if (!n.path.startsWith(`/${t}`) && t !== h) {
                const g = e._vueI18n.__localeFromRoute(n.path);
                return Wn(g !== "" ? `/${t + n.path.replace(`/${g}`, "")}` : `/${t + (n.path === "/" ? "" : n.path)}`)
            }
            return r && n.path !== r ? Wn(r) : void 0
        }
        if (i) {
            const f = DE();
            f.value && f.value !== r && (f.value = "",
            window.location.assign(r))
        } else if (r)
            return Wn(r)
    }
}
function xE(e, t, n) {
    return n !== "no_prefix" && !(e === t && (n === "prefix_and_default" || n === "prefix_except_default"))
}
function jE(e) {
    const {baseUrl: t, defaultLocale: n, differentDomains: r} = e.$config.public.i18n;
    if (Se(t))
        return () => t(e);
    const o = Se(n) ? n() : n;
    return () => {
        if (r && o) {
            const s = Th(o);
            if (s)
                return s
        }
        return t ?? ""
    }
}
function ME(e) {
    return Ne(e) ? e : [e]
}
function xn(e, t=Lh()) {
    return (...n) => e(t, ...n)
}
function FE() {
    const e = navigator.languages;
    return _E(Pr, e) || void 0
}
function $E() {
    const e = Fr()
      , t = e && e.cookieKey || hE
      , n = new Date
      , r = {
        path: "/",
        readonly: !1,
        expires: new Date(n.setDate(n.getDate() + 365)),
        sameSite: e && e.cookieCrossOrigin ? "none" : "lax",
        domain: e && e.cookieDomain || void 0,
        secure: e && e.cookieCrossOrigin || e && e.cookieSecure
    };
    return ma(t, r)
}
function VE(e, t, n) {
    if (t === !1 || !t.useCookie)
        return;
    const r = e.value ?? void 0;
    if (r != null) {
        if (Pn.includes(r))
            return r;
        if (n)
            return e.value = n,
            n;
        e.value = void 0
    }
}
function Ch(e, t, n, r="") {
    const o = Fr();
    if (!o)
        return {
            locale: "",
            error: "disabled"
        };
    const s = e.$i18n.strategy
      , i = e._vueI18n.__firstAccess;
    if (!i)
        return {
            locale: s === "no_prefix" ? r : "",
            error: "first_access_only"
        };
    if (s !== "no_prefix") {
        const c = K(t) ? t : t.path;
        if (o.redirectOn === "root" && c !== "/")
            return {
                locale: "",
                error: "not_redirect_on_root"
            };
        if (o.redirectOn === "no prefix" && !o.alwaysRedirect && c.match(_a))
            return {
                locale: "",
                error: "not_redirect_on_no_prefix"
            }
    }
    const a = o.useCookie && n || void 0;
    if (a)
        return {
            locale: a,
            from: "cookie"
        };
    const l = e.$i18n.getBrowserLocale();
    return l ? {
        locale: l,
        from: "navigator_or_header"
    } : {
        locale: o.fallbackLocale || "",
        from: "fallback"
    }
}
function Fr(e=Dn().public.i18n) {
    return (e == null ? void 0 : e.detectBrowserLanguage) === !1 ? !1 : e == null ? void 0 : e.detectBrowserLanguage
}
function HE(e) {
    const t = be()
      , n = Oe(t.$i18n.locale)
      , r = Oe(t.$i18n.locales).map(a => K(a) ? {
        code: a
    } : a)
      , o = r.find(a => a.code === n) || {
        code: n
    }
      , s = jr(Oe(lr(t.$i18n).baseUrl), t.$config.app.baseURL)
      , i = t.$config.public.i18n;
    return {
        dir: e.dir,
        lang: e.lang,
        key: e.key,
        seo: e.seo,
        locale: n,
        locales: r,
        currentDir: o.dir || i.defaultDirection,
        currentLocale: o,
        currentLanguage: o.language,
        baseUrl: s,
        runtimeI18n: i
    }
}
function UE(e, {dir: t=!0, lang: n=!0, seo: r=!0, key: o="hid"}) {
    return ya(e, {
        dir: t,
        lang: n,
        seo: r,
        key: o
    })
}
function WE(e, t) {
    const n = De(ya(e, t));
    {
        const r = lr(e.i18n)
          , o = me([ () => e.router.currentRoute.value, r.locale], () => n.value = ya(e, t));
        Jn() && br(o)
    }
    return n
}
function ya(e, t) {
    const n = {
        htmlAttrs: {},
        link: [],
        meta: []
    }
      , r = HE(t);
    return r.baseUrl == null || (r.dir && (n.htmlAttrs.dir = r.currentDir),
    r.lang && r.currentLanguage && (n.htmlAttrs.lang = r.currentLanguage),
    r.seo && (n.link = n.link.concat(BE(e, r), YE(e, r)),
    n.meta = n.meta.concat(KE(e, r), XE(r), GE(r)))),
    n
}
function BE(e, t) {
    const {defaultLocale: n, strategy: r, differentDomains: o} = t.runtimeI18n
      , s = [];
    if (r === "no_prefix" && !o)
        return s;
    const i = new Map;
    for (const c of t.locales) {
        if (!c.language)
            continue;
        const [u,f] = c.language.split("-");
        u && f && (c.isCatchallLocale || !i.has(u)) && i.set(u, c),
        i.set(c.language, c)
    }
    const a = t.runtimeI18n.experimental.alternateLinkCanonicalQueries === !0
      , l = a ? e.router.resolve({
        query: {}
    }) : void 0;
    !t.runtimeI18n.experimental.switchLocalePathLinkSSR && a && (l.meta = e.router.currentRoute.value.meta);
    for (const [c,u] of i.entries()) {
        const f = fl(e, u.code, l);
        if (!f)
            continue;
        const d = o && u.domain ? f : jr(t.baseUrl, f)
          , h = Qa(d, a ? Ih(e, t) : {});
        s.push({
            [t.key]: `i18n-alt-${c}`,
            rel: "alternate",
            href: h,
            hreflang: c
        }),
        n && n === u.code && s.unshift({
            [t.key]: "i18n-xd",
            rel: "alternate",
            href: h,
            hreflang: "x-default"
        })
    }
    return s
}
function Ph(e, t) {
    const n = e.router.currentRoute.value
      , r = Qs(e, Ce({}, n, {
        path: void 0,
        name: Ir(e, n)
    }));
    return r ? Qa(jr(t.baseUrl, r.path), Ih(e, t)) : ""
}
function YE(e, t) {
    const n = Ph(e, t);
    return n ? [{
        [t.key]: "i18n-can",
        rel: "canonical",
        href: n
    }] : []
}
function Ih(e, t) {
    var a;
    const n = e.router.currentRoute.value
      , r = Qs(e, Ce({}, n, {
        path: void 0,
        name: Ir(e, n)
    }))
      , o = he(t.seo) && ((a = t.seo) == null ? void 0 : a.canonicalQueries) || []
      , s = (r == null ? void 0 : r.query) || {}
      , i = {};
    for (const l of o.filter(c => c in s)) {
        i[l] ?? (i[l] = []);
        for (const c of ME(s[l]))
            i[l].push(c || "")
    }
    return i
}
function KE(e, t) {
    const n = Ph(e, t);
    return n ? [{
        [t.key]: "i18n-og-url",
        property: "og:url",
        content: n
    }] : []
}
function XE(e) {
    return e.currentLanguage ? [{
        [e.key]: "i18n-og",
        property: "og:locale",
        content: kh(e.currentLanguage)
    }] : []
}
function GE(e) {
    return e.locales.filter(n => n.language && n.language !== e.currentLanguage).map(n => ({
        [e.key]: `i18n-og-alt-${n.language}`,
        property: "og:locale:alternate",
        content: kh(n.language)
    }))
}
function kh(e="") {
    return e.replace(/-/g, "_")
}
/*!
  * message-compiler v11.2.2
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
function qE(e, t, n) {
    return {
        line: e,
        column: t,
        offset: n
    }
}
function ba(e, t, n) {
    return {
        start: e,
        end: t
    }
}
const ve = {
    EXPECTED_TOKEN: 1,
    INVALID_TOKEN_IN_PLACEHOLDER: 2,
    UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
    UNKNOWN_ESCAPE_SEQUENCE: 4,
    INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
    UNBALANCED_CLOSING_BRACE: 6,
    UNTERMINATED_CLOSING_BRACE: 7,
    EMPTY_PLACEHOLDER: 8,
    NOT_ALLOW_NEST_PLACEHOLDER: 9,
    INVALID_LINKED_FORMAT: 10,
    MUST_HAVE_MESSAGES_IN_PLURAL: 11,
    UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
    UNEXPECTED_EMPTY_LINKED_KEY: 13,
    UNEXPECTED_LEXICAL_ANALYSIS: 14
}
  , JE = 17;
function Zs(e, t, n={}) {
    const {domain: r, messages: o, args: s} = n
      , i = e
      , a = new SyntaxError(String(i));
    return a.code = e,
    t && (a.location = t),
    a.domain = r,
    a
}
function zE(e) {
    throw e
}
const $t = " "
  , QE = "\r"
  , Ze = `
`
  , ZE = "\u2028"
  , e0 = "\u2029";
function t0(e) {
    const t = e;
    let n = 0
      , r = 1
      , o = 1
      , s = 0;
    const i = C => t[C] === QE && t[C + 1] === Ze
      , a = C => t[C] === Ze
      , l = C => t[C] === e0
      , c = C => t[C] === ZE
      , u = C => i(C) || a(C) || l(C) || c(C)
      , f = () => n
      , d = () => r
      , h = () => o
      , g = () => s
      , m = C => i(C) || l(C) || c(C) ? Ze : t[C]
      , E = () => m(n)
      , v = () => m(n + s);
    function y() {
        return s = 0,
        u(n) && (r++,
        o = 0),
        i(n) && n++,
        n++,
        o++,
        t[n]
    }
    function p() {
        return i(n + s) && s++,
        s++,
        t[n + s]
    }
    function _() {
        n = 0,
        r = 1,
        o = 1,
        s = 0
    }
    function S(C=0) {
        s = C
    }
    function O() {
        const C = n + s;
        for (; C !== n; )
            y();
        s = 0
    }
    return {
        index: f,
        line: d,
        column: h,
        peekOffset: g,
        charAt: m,
        currentChar: E,
        currentPeek: v,
        next: y,
        peek: p,
        reset: _,
        resetPeek: S,
        skipToPeek: O
    }
}
const tn = void 0
  , n0 = "."
  , ru = "'"
  , r0 = "tokenizer";
function o0(e, t={}) {
    const n = t.location !== !1
      , r = t0(e)
      , o = () => r.index()
      , s = () => qE(r.line(), r.column(), r.index())
      , i = s()
      , a = o()
      , l = {
        currentType: 13,
        offset: a,
        startLoc: i,
        endLoc: i,
        lastType: 13,
        lastOffset: a,
        lastStartLoc: i,
        lastEndLoc: i,
        braceNest: 0,
        inLinked: !1,
        text: ""
    }
      , c = () => l
      , {onError: u} = t;
    function f(b, T, P, ...D) {
        const $ = c();
        if (T.column += P,
        T.offset += P,
        u) {
            const W = n ? ba($.startLoc, T) : null
              , R = Zs(b, W, {
                domain: r0,
                args: D
            });
            u(R)
        }
    }
    function d(b, T, P) {
        b.endLoc = s(),
        b.currentType = T;
        const D = {
            type: T
        };
        return n && (D.loc = ba(b.startLoc, b.endLoc)),
        P != null && (D.value = P),
        D
    }
    const h = b => d(b, 13);
    function g(b, T) {
        return b.currentChar() === T ? (b.next(),
        T) : (f(ve.EXPECTED_TOKEN, s(), 0, T),
        "")
    }
    function m(b) {
        let T = "";
        for (; b.currentPeek() === $t || b.currentPeek() === Ze; )
            T += b.currentPeek(),
            b.peek();
        return T
    }
    function E(b) {
        const T = m(b);
        return b.skipToPeek(),
        T
    }
    function v(b) {
        if (b === tn)
            return !1;
        const T = b.charCodeAt(0);
        return T >= 97 && T <= 122 || T >= 65 && T <= 90 || T === 95
    }
    function y(b) {
        if (b === tn)
            return !1;
        const T = b.charCodeAt(0);
        return T >= 48 && T <= 57
    }
    function p(b, T) {
        const {currentType: P} = T;
        if (P !== 2)
            return !1;
        m(b);
        const D = v(b.currentPeek());
        return b.resetPeek(),
        D
    }
    function _(b, T) {
        const {currentType: P} = T;
        if (P !== 2)
            return !1;
        m(b);
        const D = b.currentPeek() === "-" ? b.peek() : b.currentPeek()
          , $ = y(D);
        return b.resetPeek(),
        $
    }
    function S(b, T) {
        const {currentType: P} = T;
        if (P !== 2)
            return !1;
        m(b);
        const D = b.currentPeek() === ru;
        return b.resetPeek(),
        D
    }
    function O(b, T) {
        const {currentType: P} = T;
        if (P !== 7)
            return !1;
        m(b);
        const D = b.currentPeek() === ".";
        return b.resetPeek(),
        D
    }
    function C(b, T) {
        const {currentType: P} = T;
        if (P !== 8)
            return !1;
        m(b);
        const D = v(b.currentPeek());
        return b.resetPeek(),
        D
    }
    function x(b, T) {
        const {currentType: P} = T;
        if (!(P === 7 || P === 11))
            return !1;
        m(b);
        const D = b.currentPeek() === ":";
        return b.resetPeek(),
        D
    }
    function A(b, T) {
        const {currentType: P} = T;
        if (P !== 9)
            return !1;
        const D = () => {
            const W = b.currentPeek();
            return W === "{" ? v(b.peek()) : W === "@" || W === "|" || W === ":" || W === "." || W === $t || !W ? !1 : W === Ze ? (b.peek(),
            D()) : H(b, !1)
        }
          , $ = D();
        return b.resetPeek(),
        $
    }
    function k(b) {
        m(b);
        const T = b.currentPeek() === "|";
        return b.resetPeek(),
        T
    }
    function H(b, T=!0) {
        const P = ($=!1, W="") => {
            const R = b.currentPeek();
            return R === "{" || R === "@" || !R ? $ : R === "|" ? !(W === $t || W === Ze) : R === $t ? (b.peek(),
            P(!0, $t)) : R === Ze ? (b.peek(),
            P(!0, Ze)) : !0
        }
          , D = P();
        return T && b.resetPeek(),
        D
    }
    function j(b, T) {
        const P = b.currentChar();
        return P === tn ? tn : T(P) ? (b.next(),
        P) : null
    }
    function Y(b) {
        const T = b.charCodeAt(0);
        return T >= 97 && T <= 122 || T >= 65 && T <= 90 || T >= 48 && T <= 57 || T === 95 || T === 36
    }
    function re(b) {
        return j(b, Y)
    }
    function Q(b) {
        const T = b.charCodeAt(0);
        return T >= 97 && T <= 122 || T >= 65 && T <= 90 || T >= 48 && T <= 57 || T === 95 || T === 36 || T === 45
    }
    function B(b) {
        return j(b, Q)
    }
    function z(b) {
        const T = b.charCodeAt(0);
        return T >= 48 && T <= 57
    }
    function q(b) {
        return j(b, z)
    }
    function se(b) {
        const T = b.charCodeAt(0);
        return T >= 48 && T <= 57 || T >= 65 && T <= 70 || T >= 97 && T <= 102
    }
    function Ue(b) {
        return j(b, se)
    }
    function xe(b) {
        let T = ""
          , P = "";
        for (; T = q(b); )
            P += T;
        return P
    }
    function Ke(b) {
        let T = "";
        for (; ; ) {
            const P = b.currentChar();
            if (P === "{" || P === "}" || P === "@" || P === "|" || !P)
                break;
            if (P === $t || P === Ze)
                if (H(b))
                    T += P,
                    b.next();
                else {
                    if (k(b))
                        break;
                    T += P,
                    b.next()
                }
            else
                T += P,
                b.next()
        }
        return T
    }
    function xt(b) {
        E(b);
        let T = ""
          , P = "";
        for (; T = B(b); )
            P += T;
        const D = b.currentChar();
        if (D && D !== "}" && D !== tn && D !== $t && D !== Ze && D !== "　") {
            const $ = Z(b);
            return f(ve.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, P + $),
            P + $
        }
        return b.currentChar() === tn && f(ve.UNTERMINATED_CLOSING_BRACE, s(), 0),
        P
    }
    function jt(b) {
        E(b);
        let T = "";
        return b.currentChar() === "-" ? (b.next(),
        T += `-${xe(b)}`) : T += xe(b),
        b.currentChar() === tn && f(ve.UNTERMINATED_CLOSING_BRACE, s(), 0),
        T
    }
    function Mt(b) {
        return b !== ru && b !== Ze
    }
    function Qe(b) {
        E(b),
        g(b, "'");
        let T = ""
          , P = "";
        for (; T = j(b, Mt); )
            T === "\\" ? P += V(b) : P += T;
        const D = b.currentChar();
        return D === Ze || D === tn ? (f(ve.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, s(), 0),
        D === Ze && (b.next(),
        g(b, "'")),
        P) : (g(b, "'"),
        P)
    }
    function V(b) {
        const T = b.currentChar();
        switch (T) {
        case "\\":
        case "'":
            return b.next(),
            `\\${T}`;
        case "u":
            return J(b, T, 4);
        case "U":
            return J(b, T, 6);
        default:
            return f(ve.UNKNOWN_ESCAPE_SEQUENCE, s(), 0, T),
            ""
        }
    }
    function J(b, T, P) {
        g(b, T);
        let D = "";
        for (let $ = 0; $ < P; $++) {
            const W = Ue(b);
            if (!W) {
                f(ve.INVALID_UNICODE_ESCAPE_SEQUENCE, s(), 0, `\\${T}${D}${b.currentChar()}`);
                break
            }
            D += W
        }
        return `\\${T}${D}`
    }
    function X(b) {
        return b !== "{" && b !== "}" && b !== $t && b !== Ze
    }
    function Z(b) {
        E(b);
        let T = ""
          , P = "";
        for (; T = j(b, X); )
            P += T;
        return P
    }
    function le(b) {
        let T = ""
          , P = "";
        for (; T = re(b); )
            P += T;
        return P
    }
    function Ee(b) {
        const T = P => {
            const D = b.currentChar();
            return D === "{" || D === "@" || D === "|" || D === "(" || D === ")" || !D || D === $t ? P : (P += D,
            b.next(),
            T(P))
        }
        ;
        return T("")
    }
    function w(b) {
        E(b);
        const T = g(b, "|");
        return E(b),
        T
    }
    function L(b, T) {
        let P = null;
        switch (b.currentChar()) {
        case "{":
            return T.braceNest >= 1 && f(ve.NOT_ALLOW_NEST_PLACEHOLDER, s(), 0),
            b.next(),
            P = d(T, 2, "{"),
            E(b),
            T.braceNest++,
            P;
        case "}":
            return T.braceNest > 0 && T.currentType === 2 && f(ve.EMPTY_PLACEHOLDER, s(), 0),
            b.next(),
            P = d(T, 3, "}"),
            T.braceNest--,
            T.braceNest > 0 && E(b),
            T.inLinked && T.braceNest === 0 && (T.inLinked = !1),
            P;
        case "@":
            return T.braceNest > 0 && f(ve.UNTERMINATED_CLOSING_BRACE, s(), 0),
            P = I(b, T) || h(T),
            T.braceNest = 0,
            P;
        default:
            {
                let $ = !0
                  , W = !0
                  , R = !0;
                if (k(b))
                    return T.braceNest > 0 && f(ve.UNTERMINATED_CLOSING_BRACE, s(), 0),
                    P = d(T, 1, w(b)),
                    T.braceNest = 0,
                    T.inLinked = !1,
                    P;
                if (T.braceNest > 0 && (T.currentType === 4 || T.currentType === 5 || T.currentType === 6))
                    return f(ve.UNTERMINATED_CLOSING_BRACE, s(), 0),
                    T.braceNest = 0,
                    U(b, T);
                if ($ = p(b, T))
                    return P = d(T, 4, xt(b)),
                    E(b),
                    P;
                if (W = _(b, T))
                    return P = d(T, 5, jt(b)),
                    E(b),
                    P;
                if (R = S(b, T))
                    return P = d(T, 6, Qe(b)),
                    E(b),
                    P;
                if (!$ && !W && !R)
                    return P = d(T, 12, Z(b)),
                    f(ve.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, P.value),
                    E(b),
                    P;
                break
            }
        }
        return P
    }
    function I(b, T) {
        const {currentType: P} = T;
        let D = null;
        const $ = b.currentChar();
        switch ((P === 7 || P === 8 || P === 11 || P === 9) && ($ === Ze || $ === $t) && f(ve.INVALID_LINKED_FORMAT, s(), 0),
        $) {
        case "@":
            return b.next(),
            D = d(T, 7, "@"),
            T.inLinked = !0,
            D;
        case ".":
            return E(b),
            b.next(),
            d(T, 8, ".");
        case ":":
            return E(b),
            b.next(),
            d(T, 9, ":");
        default:
            return k(b) ? (D = d(T, 1, w(b)),
            T.braceNest = 0,
            T.inLinked = !1,
            D) : O(b, T) || x(b, T) ? (E(b),
            I(b, T)) : C(b, T) ? (E(b),
            d(T, 11, le(b))) : A(b, T) ? (E(b),
            $ === "{" ? L(b, T) || D : d(T, 10, Ee(b))) : (P === 7 && f(ve.INVALID_LINKED_FORMAT, s(), 0),
            T.braceNest = 0,
            T.inLinked = !1,
            U(b, T))
        }
    }
    function U(b, T) {
        let P = {
            type: 13
        };
        if (T.braceNest > 0)
            return L(b, T) || h(T);
        if (T.inLinked)
            return I(b, T) || h(T);
        switch (b.currentChar()) {
        case "{":
            return L(b, T) || h(T);
        case "}":
            return f(ve.UNBALANCED_CLOSING_BRACE, s(), 0),
            b.next(),
            d(T, 3, "}");
        case "@":
            return I(b, T) || h(T);
        default:
            {
                if (k(b))
                    return P = d(T, 1, w(b)),
                    T.braceNest = 0,
                    T.inLinked = !1,
                    P;
                if (H(b))
                    return d(T, 0, Ke(b));
                break
            }
        }
        return P
    }
    function M() {
        const {currentType: b, offset: T, startLoc: P, endLoc: D} = l;
        return l.lastType = b,
        l.lastOffset = T,
        l.lastStartLoc = P,
        l.lastEndLoc = D,
        l.offset = o(),
        l.startLoc = s(),
        r.currentChar() === tn ? d(l, 13) : U(r, l)
    }
    return {
        nextToken: M,
        currentOffset: o,
        currentPosition: s,
        context: c
    }
}
const s0 = "parser"
  , i0 = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g;
function a0(e, t, n) {
    switch (e) {
    case "\\\\":
        return "\\";
    case "\\'":
        return "'";
    default:
        {
            const r = parseInt(t || n, 16);
            return r <= 55295 || r >= 57344 ? String.fromCodePoint(r) : "�"
        }
    }
}
function l0(e={}) {
    const t = e.location !== !1
      , {onError: n} = e;
    function r(v, y, p, _, ...S) {
        const O = v.currentPosition();
        if (O.offset += _,
        O.column += _,
        n) {
            const C = t ? ba(p, O) : null
              , x = Zs(y, C, {
                domain: s0,
                args: S
            });
            n(x)
        }
    }
    function o(v, y, p) {
        const _ = {
            type: v
        };
        return t && (_.start = y,
        _.end = y,
        _.loc = {
            start: p,
            end: p
        }),
        _
    }
    function s(v, y, p, _) {
        t && (v.end = y,
        v.loc && (v.loc.end = p))
    }
    function i(v, y) {
        const p = v.context()
          , _ = o(3, p.offset, p.startLoc);
        return _.value = y,
        s(_, v.currentOffset(), v.currentPosition()),
        _
    }
    function a(v, y) {
        const p = v.context()
          , {lastOffset: _, lastStartLoc: S} = p
          , O = o(5, _, S);
        return O.index = parseInt(y, 10),
        v.nextToken(),
        s(O, v.currentOffset(), v.currentPosition()),
        O
    }
    function l(v, y) {
        const p = v.context()
          , {lastOffset: _, lastStartLoc: S} = p
          , O = o(4, _, S);
        return O.key = y,
        v.nextToken(),
        s(O, v.currentOffset(), v.currentPosition()),
        O
    }
    function c(v, y) {
        const p = v.context()
          , {lastOffset: _, lastStartLoc: S} = p
          , O = o(9, _, S);
        return O.value = y.replace(i0, a0),
        v.nextToken(),
        s(O, v.currentOffset(), v.currentPosition()),
        O
    }
    function u(v) {
        const y = v.nextToken()
          , p = v.context()
          , {lastOffset: _, lastStartLoc: S} = p
          , O = o(8, _, S);
        return y.type !== 11 ? (r(v, ve.UNEXPECTED_EMPTY_LINKED_MODIFIER, p.lastStartLoc, 0),
        O.value = "",
        s(O, _, S),
        {
            nextConsumeToken: y,
            node: O
        }) : (y.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, Vt(y)),
        O.value = y.value || "",
        s(O, v.currentOffset(), v.currentPosition()),
        {
            node: O
        })
    }
    function f(v, y) {
        const p = v.context()
          , _ = o(7, p.offset, p.startLoc);
        return _.value = y,
        s(_, v.currentOffset(), v.currentPosition()),
        _
    }
    function d(v) {
        const y = v.context()
          , p = o(6, y.offset, y.startLoc);
        let _ = v.nextToken();
        if (_.type === 8) {
            const S = u(v);
            p.modifier = S.node,
            _ = S.nextConsumeToken || v.nextToken()
        }
        switch (_.type !== 9 && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(_)),
        _ = v.nextToken(),
        _.type === 2 && (_ = v.nextToken()),
        _.type) {
        case 10:
            _.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(_)),
            p.key = f(v, _.value || "");
            break;
        case 4:
            _.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(_)),
            p.key = l(v, _.value || "");
            break;
        case 5:
            _.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(_)),
            p.key = a(v, _.value || "");
            break;
        case 6:
            _.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(_)),
            p.key = c(v, _.value || "");
            break;
        default:
            {
                r(v, ve.UNEXPECTED_EMPTY_LINKED_KEY, y.lastStartLoc, 0);
                const S = v.context()
                  , O = o(7, S.offset, S.startLoc);
                return O.value = "",
                s(O, S.offset, S.startLoc),
                p.key = O,
                s(p, S.offset, S.startLoc),
                {
                    nextConsumeToken: _,
                    node: p
                }
            }
        }
        return s(p, v.currentOffset(), v.currentPosition()),
        {
            node: p
        }
    }
    function h(v) {
        const y = v.context()
          , p = y.currentType === 1 ? v.currentOffset() : y.offset
          , _ = y.currentType === 1 ? y.endLoc : y.startLoc
          , S = o(2, p, _);
        S.items = [];
        let O = null;
        do {
            const A = O || v.nextToken();
            switch (O = null,
            A.type) {
            case 0:
                A.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(A)),
                S.items.push(i(v, A.value || ""));
                break;
            case 5:
                A.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(A)),
                S.items.push(a(v, A.value || ""));
                break;
            case 4:
                A.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(A)),
                S.items.push(l(v, A.value || ""));
                break;
            case 6:
                A.value == null && r(v, ve.UNEXPECTED_LEXICAL_ANALYSIS, y.lastStartLoc, 0, Vt(A)),
                S.items.push(c(v, A.value || ""));
                break;
            case 7:
                {
                    const k = d(v);
                    S.items.push(k.node),
                    O = k.nextConsumeToken || null;
                    break
                }
            }
        } while (y.currentType !== 13 && y.currentType !== 1);
        const C = y.currentType === 1 ? y.lastOffset : v.currentOffset()
          , x = y.currentType === 1 ? y.lastEndLoc : v.currentPosition();
        return s(S, C, x),
        S
    }
    function g(v, y, p, _) {
        const S = v.context();
        let O = _.items.length === 0;
        const C = o(1, y, p);
        C.cases = [],
        C.cases.push(_);
        do {
            const x = h(v);
            O || (O = x.items.length === 0),
            C.cases.push(x)
        } while (S.currentType !== 13);
        return O && r(v, ve.MUST_HAVE_MESSAGES_IN_PLURAL, p, 0),
        s(C, v.currentOffset(), v.currentPosition()),
        C
    }
    function m(v) {
        const y = v.context()
          , {offset: p, startLoc: _} = y
          , S = h(v);
        return y.currentType === 13 ? S : g(v, p, _, S)
    }
    function E(v) {
        const y = o0(v, Ce({}, e))
          , p = y.context()
          , _ = o(0, p.offset, p.startLoc);
        return t && _.loc && (_.loc.source = v),
        _.body = m(y),
        e.onCacheKey && (_.cacheKey = e.onCacheKey(v)),
        p.currentType !== 13 && r(y, ve.UNEXPECTED_LEXICAL_ANALYSIS, p.lastStartLoc, 0, v[p.offset] || ""),
        s(_, y.currentOffset(), y.currentPosition()),
        _
    }
    return {
        parse: E
    }
}
function Vt(e) {
    if (e.type === 13)
        return "EOF";
    const t = (e.value || "").replace(/\r?\n/gu, "\\n");
    return t.length > 10 ? t.slice(0, 9) + "…" : t
}
function c0(e, t={}) {
    const n = {
        ast: e,
        helpers: new Set
    };
    return {
        context: () => n,
        helper: s => (n.helpers.add(s),
        s)
    }
}
function ou(e, t) {
    for (let n = 0; n < e.length; n++)
        dl(e[n], t)
}
function dl(e, t) {
    switch (e.type) {
    case 1:
        ou(e.cases, t),
        t.helper("plural");
        break;
    case 2:
        ou(e.items, t);
        break;
    case 6:
        {
            dl(e.key, t),
            t.helper("linked"),
            t.helper("type");
            break
        }
    case 5:
        t.helper("interpolate"),
        t.helper("list");
        break;
    case 4:
        t.helper("interpolate"),
        t.helper("named");
        break
    }
}
function u0(e, t={}) {
    const n = c0(e);
    n.helper("normalize"),
    e.body && dl(e.body, n);
    const r = n.context();
    e.helpers = Array.from(r.helpers)
}
function f0(e) {
    const t = e.body;
    return t.type === 2 ? su(t) : t.cases.forEach(n => su(n)),
    e
}
function su(e) {
    if (e.items.length === 1) {
        const t = e.items[0];
        (t.type === 3 || t.type === 9) && (e.static = t.value,
        delete t.value)
    } else {
        const t = [];
        for (let n = 0; n < e.items.length; n++) {
            const r = e.items[n];
            if (!(r.type === 3 || r.type === 9) || r.value == null)
                break;
            t.push(r.value)
        }
        if (t.length === e.items.length) {
            e.static = ll(t);
            for (let n = 0; n < e.items.length; n++) {
                const r = e.items[n];
                (r.type === 3 || r.type === 9) && delete r.value
            }
        }
    }
}
function or(e) {
    switch (e.t = e.type,
    e.type) {
    case 0:
        {
            const t = e;
            or(t.body),
            t.b = t.body,
            delete t.body;
            break
        }
    case 1:
        {
            const t = e
              , n = t.cases;
            for (let r = 0; r < n.length; r++)
                or(n[r]);
            t.c = n,
            delete t.cases;
            break
        }
    case 2:
        {
            const t = e
              , n = t.items;
            for (let r = 0; r < n.length; r++)
                or(n[r]);
            t.i = n,
            delete t.items,
            t.static && (t.s = t.static,
            delete t.static);
            break
        }
    case 3:
    case 9:
    case 8:
    case 7:
        {
            const t = e;
            t.value && (t.v = t.value,
            delete t.value);
            break
        }
    case 6:
        {
            const t = e;
            or(t.key),
            t.k = t.key,
            delete t.key,
            t.modifier && (or(t.modifier),
            t.m = t.modifier,
            delete t.modifier);
            break
        }
    case 5:
        {
            const t = e;
            t.i = t.index,
            delete t.index;
            break
        }
    case 4:
        {
            const t = e;
            t.k = t.key,
            delete t.key;
            break
        }
    }
    delete e.type
}
function d0(e, t) {
    const {filename: n, breakLineCode: r, needIndent: o} = t
      , s = t.location !== !1
      , i = {
        filename: n,
        code: "",
        column: 1,
        line: 1,
        offset: 0,
        map: void 0,
        breakLineCode: r,
        needIndent: o,
        indentLevel: 0
    };
    s && e.loc && (i.source = e.loc.source);
    const a = () => i;
    function l(m, E) {
        i.code += m
    }
    function c(m, E=!0) {
        const v = E ? r : "";
        l(o ? v + "  ".repeat(m) : v)
    }
    function u(m=!0) {
        const E = ++i.indentLevel;
        m && c(E)
    }
    function f(m=!0) {
        const E = --i.indentLevel;
        m && c(E)
    }
    function d() {
        c(i.indentLevel)
    }
    return {
        context: a,
        push: l,
        indent: u,
        deindent: f,
        newline: d,
        helper: m => `_${m}`,
        needIndent: () => i.needIndent
    }
}
function h0(e, t) {
    const {helper: n} = e;
    e.push(`${n("linked")}(`),
    kr(e, t.key),
    t.modifier ? (e.push(", "),
    kr(e, t.modifier),
    e.push(", _type")) : e.push(", undefined, _type"),
    e.push(")")
}
function p0(e, t) {
    const {helper: n, needIndent: r} = e;
    e.push(`${n("normalize")}([`),
    e.indent(r());
    const o = t.items.length;
    for (let s = 0; s < o && (kr(e, t.items[s]),
    s !== o - 1); s++)
        e.push(", ");
    e.deindent(r()),
    e.push("])")
}
function m0(e, t) {
    const {helper: n, needIndent: r} = e;
    if (t.cases.length > 1) {
        e.push(`${n("plural")}([`),
        e.indent(r());
        const o = t.cases.length;
        for (let s = 0; s < o && (kr(e, t.cases[s]),
        s !== o - 1); s++)
            e.push(", ");
        e.deindent(r()),
        e.push("])")
    }
}
function g0(e, t) {
    t.body ? kr(e, t.body) : e.push("null")
}
function kr(e, t) {
    const {helper: n} = e;
    switch (t.type) {
    case 0:
        g0(e, t);
        break;
    case 1:
        m0(e, t);
        break;
    case 2:
        p0(e, t);
        break;
    case 6:
        h0(e, t);
        break;
    case 8:
        e.push(JSON.stringify(t.value), t);
        break;
    case 7:
        e.push(JSON.stringify(t.value), t);
        break;
    case 5:
        e.push(`${n("interpolate")}(${n("list")}(${t.index}))`, t);
        break;
    case 4:
        e.push(`${n("interpolate")}(${n("named")}(${JSON.stringify(t.key)}))`, t);
        break;
    case 9:
        e.push(JSON.stringify(t.value), t);
        break;
    case 3:
        e.push(JSON.stringify(t.value), t);
        break
    }
}
const _0 = (e, t={}) => {
    const n = K(t.mode) ? t.mode : "normal"
      , r = K(t.filename) ? t.filename : "message.intl";
    t.sourceMap;
    const o = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`
      , s = t.needIndent ? t.needIndent : n !== "arrow"
      , i = e.helpers || []
      , a = d0(e, {
        filename: r,
        breakLineCode: o,
        needIndent: s
    });
    a.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"),
    a.indent(s),
    i.length > 0 && (a.push(`const { ${ll(i.map(u => `${u}: _${u}`), ", ")} } = ctx`),
    a.newline()),
    a.push("return "),
    kr(a, e),
    a.deindent(s),
    a.push("}"),
    delete e.helpers;
    const {code: l, map: c} = a.context();
    return {
        ast: e,
        code: l,
        map: c ? c.toJSON() : void 0
    }
}
;
function v0(e, t={}) {
    const n = Ce({}, t)
      , r = !!n.jit
      , o = !!n.minify
      , s = n.optimize == null ? !0 : n.optimize
      , a = l0(n).parse(e);
    return r ? (s && f0(a),
    o && or(a),
    {
        ast: a,
        code: ""
    }) : (u0(a, n),
    _0(a, n))
}
/*!
  * core-base v10.0.8
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
function y0() {
    typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (al().__INTLIFY_PROD_DEVTOOLS__ = !1)
}
function qt(e) {
    return he(e) && hl(e) === 0 && (At(e, "b") || At(e, "body"))
}
const Nh = ["b", "body"];
function b0(e) {
    return Mn(e, Nh)
}
const Dh = ["c", "cases"];
function E0(e) {
    return Mn(e, Dh, [])
}
const xh = ["s", "static"];
function w0(e) {
    return Mn(e, xh)
}
const jh = ["i", "items"];
function T0(e) {
    return Mn(e, jh, [])
}
const Mh = ["t", "type"];
function hl(e) {
    return Mn(e, Mh)
}
const Fh = ["v", "value"];
function Yo(e, t) {
    const n = Mn(e, Fh);
    if (n != null)
        return n;
    throw bo(t)
}
const $h = ["m", "modifier"];
function S0(e) {
    return Mn(e, $h)
}
const Vh = ["k", "key"];
function L0(e) {
    const t = Mn(e, Vh);
    if (t)
        return t;
    throw bo(6)
}
function Mn(e, t, n) {
    for (let r = 0; r < t.length; r++) {
        const o = t[r];
        if (At(e, o) && e[o] != null)
            return e[o]
    }
    return n
}
const Hh = [...Nh, ...Dh, ...xh, ...jh, ...Vh, ...$h, ...Fh, ...Mh];
function bo(e) {
    return new Error(`unhandled node type: ${e}`)
}
function Li(e) {
    return n => A0(n, e)
}
function A0(e, t) {
    const n = b0(t);
    if (n == null)
        throw bo(0);
    if (hl(n) === 1) {
        const s = E0(n);
        return e.plural(s.reduce( (i, a) => [...i, iu(e, a)], []))
    } else
        return iu(e, n)
}
function iu(e, t) {
    const n = w0(t);
    if (n != null)
        return e.type === "text" ? n : e.normalize([n]);
    {
        const r = T0(t).reduce( (o, s) => [...o, Ea(e, s)], []);
        return e.normalize(r)
    }
}
function Ea(e, t) {
    const n = hl(t);
    switch (n) {
    case 3:
        return Yo(t, n);
    case 9:
        return Yo(t, n);
    case 4:
        {
            const r = t;
            if (At(r, "k") && r.k)
                return e.interpolate(e.named(r.k));
            if (At(r, "key") && r.key)
                return e.interpolate(e.named(r.key));
            throw bo(n)
        }
    case 5:
        {
            const r = t;
            if (At(r, "i") && Ve(r.i))
                return e.interpolate(e.list(r.i));
            if (At(r, "index") && Ve(r.index))
                return e.interpolate(e.list(r.index));
            throw bo(n)
        }
    case 6:
        {
            const r = t
              , o = S0(r)
              , s = L0(r);
            return e.linked(Ea(e, s), o ? Ea(e, o) : void 0, e.type)
        }
    case 7:
        return Yo(t, n);
    case 8:
        return Yo(t, n);
    default:
        throw new Error(`unhandled node on format message part: ${n}`)
    }
}
const R0 = e => e;
let Ko = we();
function O0(e, t={}) {
    let n = !1;
    const r = t.onError || zE;
    return t.onError = o => {
        n = !0,
        r(o)
    }
    ,
    {
        ...v0(e, t),
        detectError: n
    }
}
function C0(e, t) {
    if (K(e)) {
        Ie(t.warnHtmlMessage) && t.warnHtmlMessage;
        const r = (t.onCacheKey || R0)(e)
          , o = Ko[r];
        if (o)
            return o;
        const {ast: s, detectError: i} = O0(e, {
            ...t,
            location: !1,
            jit: !0
        })
          , a = Li(s);
        return i ? a : Ko[r] = a
    } else {
        const n = e.cacheKey;
        if (n) {
            const r = Ko[n];
            return r || (Ko[n] = Li(e))
        } else
            return Li(e)
    }
}
let Eo = null;
function P0(e) {
    Eo = e
}
function I0(e, t, n) {
    Eo && Eo.emit("i18n:init", {
        timestamp: Date.now(),
        i18n: e,
        version: t,
        meta: n
    })
}
const k0 = N0("function:translate");
function N0(e) {
    return t => Eo && Eo.emit(e, t)
}
const an = {
    INVALID_ARGUMENT: JE,
    INVALID_DATE_ARGUMENT: 18,
    INVALID_ISO_DATE_ARGUMENT: 19,
    NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
    NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
    NOT_SUPPORT_LOCALE_TYPE: 23
}
  , D0 = 24;
function ln(e) {
    return Zs(e, null, void 0)
}
function pl(e, t) {
    return t.locale != null ? au(t.locale) : au(e.locale)
}
let Ai;
function au(e) {
    if (K(e))
        return e;
    if (Se(e)) {
        if (e.resolvedOnce && Ai != null)
            return Ai;
        if (e.constructor.name === "Function") {
            const t = e();
            if (lE(t))
                throw ln(an.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
            return Ai = t
        } else
            throw ln(an.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION)
    } else
        throw ln(an.NOT_SUPPORT_LOCALE_TYPE)
}
function x0(e, t, n) {
    return [...new Set([n, ...Ne(t) ? t : he(t) ? Object.keys(t) : K(t) ? [t] : [n]])]
}
function Uh(e, t, n) {
    const r = K(n) ? n : As
      , o = e;
    o.__localeChainCache || (o.__localeChainCache = new Map);
    let s = o.__localeChainCache.get(r);
    if (!s) {
        s = [];
        let i = [n];
        for (; Ne(i); )
            i = lu(s, i, t);
        const a = Ne(t) || !de(t) ? t : t.default ? t.default : null;
        i = K(a) ? [a] : a,
        Ne(i) && lu(s, i, !1),
        o.__localeChainCache.set(r, s)
    }
    return s
}
function lu(e, t, n) {
    let r = !0;
    for (let o = 0; o < t.length && Ie(r); o++) {
        const s = t[o];
        K(s) && (r = j0(e, t[o], n))
    }
    return r
}
function j0(e, t, n) {
    let r;
    const o = t.split("-");
    do {
        const s = o.join("-");
        r = M0(e, s, n),
        o.splice(-1, 1)
    } while (o.length && r === !0);
    return r
}
function M0(e, t, n) {
    let r = !1;
    if (!e.includes(t) && (r = !0,
    t)) {
        r = t[t.length - 1] !== "!";
        const o = t.replace(/!/g, "");
        e.push(o),
        (Ne(n) || de(n)) && n[o] && (r = n[o])
    }
    return r
}
const Fn = [];
Fn[0] = {
    w: [0],
    i: [3, 0],
    "[": [4],
    o: [7]
};
Fn[1] = {
    w: [1],
    ".": [2],
    "[": [4],
    o: [7]
};
Fn[2] = {
    w: [2],
    i: [3, 0],
    0: [3, 0]
};
Fn[3] = {
    i: [3, 0],
    0: [3, 0],
    w: [1, 1],
    ".": [2, 1],
    "[": [4, 1],
    o: [7, 1]
};
Fn[4] = {
    "'": [5, 0],
    '"': [6, 0],
    "[": [4, 2],
    "]": [1, 3],
    o: 8,
    l: [4, 0]
};
Fn[5] = {
    "'": [4, 0],
    o: 8,
    l: [5, 0]
};
Fn[6] = {
    '"': [4, 0],
    o: 8,
    l: [6, 0]
};
const F0 = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function $0(e) {
    return F0.test(e)
}
function V0(e) {
    const t = e.charCodeAt(0)
      , n = e.charCodeAt(e.length - 1);
    return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e
}
function H0(e) {
    if (e == null)
        return "o";
    switch (e.charCodeAt(0)) {
    case 91:
    case 93:
    case 46:
    case 34:
    case 39:
        return e;
    case 95:
    case 36:
    case 45:
        return "i";
    case 9:
    case 10:
    case 13:
    case 160:
    case 65279:
    case 8232:
    case 8233:
        return "w"
    }
    return "i"
}
function U0(e) {
    const t = e.trim();
    return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : $0(t) ? V0(t) : "*" + t
}
function W0(e) {
    const t = [];
    let n = -1, r = 0, o = 0, s, i, a, l, c, u, f;
    const d = [];
    d[0] = () => {
        i === void 0 ? i = a : i += a
    }
    ,
    d[1] = () => {
        i !== void 0 && (t.push(i),
        i = void 0)
    }
    ,
    d[2] = () => {
        d[0](),
        o++
    }
    ,
    d[3] = () => {
        if (o > 0)
            o--,
            r = 4,
            d[0]();
        else {
            if (o = 0,
            i === void 0 || (i = U0(i),
            i === !1))
                return !1;
            d[1]()
        }
    }
    ;
    function h() {
        const g = e[n + 1];
        if (r === 5 && g === "'" || r === 6 && g === '"')
            return n++,
            a = "\\" + g,
            d[0](),
            !0
    }
    for (; r !== null; )
        if (n++,
        s = e[n],
        !(s === "\\" && h())) {
            if (l = H0(s),
            f = Fn[r],
            c = f[l] || f.l || 8,
            c === 8 || (r = c[0],
            c[1] !== void 0 && (u = d[c[1]],
            u && (a = s,
            u() === !1))))
                return;
            if (r === 7)
                return t
        }
}
const cu = new Map;
function B0(e, t) {
    return he(e) ? e[t] : null
}
function Y0(e, t) {
    if (!he(e))
        return null;
    let n = cu.get(t);
    if (n || (n = W0(t),
    n && cu.set(t, n)),
    !n)
        return null;
    const r = n.length;
    let o = e
      , s = 0;
    for (; s < r; ) {
        const i = n[s];
        if (Hh.includes(i) && qt(o))
            return null;
        const a = o[i];
        if (a === void 0 || Se(o))
            return null;
        o = a,
        s++
    }
    return o
}
const K0 = "10.0.8"
  , ei = -1
  , As = "en-US"
  , uu = ""
  , fu = e => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function X0() {
    return {
        upper: (e, t) => t === "text" && K(e) ? e.toUpperCase() : t === "vnode" && he(e) && "__v_isVNode"in e ? e.children.toUpperCase() : e,
        lower: (e, t) => t === "text" && K(e) ? e.toLowerCase() : t === "vnode" && he(e) && "__v_isVNode"in e ? e.children.toLowerCase() : e,
        capitalize: (e, t) => t === "text" && K(e) ? fu(e) : t === "vnode" && he(e) && "__v_isVNode"in e ? fu(e.children) : e
    }
}
let Wh;
function G0(e) {
    Wh = e
}
let Bh;
function q0(e) {
    Bh = e
}
let Yh;
function J0(e) {
    Yh = e
}
let Kh = null;
const z0 = e => {
    Kh = e
}
  , Q0 = () => Kh;
let Xh = null;
const du = e => {
    Xh = e
}
  , Z0 = () => Xh;
let hu = 0;
function ew(e={}) {
    const t = Se(e.onWarn) ? e.onWarn : tE
      , n = K(e.version) ? e.version : K0
      , r = K(e.locale) || Se(e.locale) ? e.locale : As
      , o = Se(r) ? As : r
      , s = Ne(e.fallbackLocale) || de(e.fallbackLocale) || K(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : o
      , i = de(e.messages) ? e.messages : Ri(o)
      , a = de(e.datetimeFormats) ? e.datetimeFormats : Ri(o)
      , l = de(e.numberFormats) ? e.numberFormats : Ri(o)
      , c = Ce(we(), e.modifiers, X0())
      , u = e.pluralRules || we()
      , f = Se(e.missing) ? e.missing : null
      , d = Ie(e.missingWarn) || Ss(e.missingWarn) ? e.missingWarn : !0
      , h = Ie(e.fallbackWarn) || Ss(e.fallbackWarn) ? e.fallbackWarn : !0
      , g = !!e.fallbackFormat
      , m = !!e.unresolving
      , E = Se(e.postTranslation) ? e.postTranslation : null
      , v = de(e.processor) ? e.processor : null
      , y = Ie(e.warnHtmlMessage) ? e.warnHtmlMessage : !0
      , p = !!e.escapeParameter
      , _ = Se(e.messageCompiler) ? e.messageCompiler : Wh
      , S = Se(e.messageResolver) ? e.messageResolver : Bh || B0
      , O = Se(e.localeFallbacker) ? e.localeFallbacker : Yh || x0
      , C = he(e.fallbackContext) ? e.fallbackContext : void 0
      , x = e
      , A = he(x.__datetimeFormatters) ? x.__datetimeFormatters : new Map
      , k = he(x.__numberFormatters) ? x.__numberFormatters : new Map
      , H = he(x.__meta) ? x.__meta : {};
    hu++;
    const j = {
        version: n,
        cid: hu,
        locale: r,
        fallbackLocale: s,
        messages: i,
        modifiers: c,
        pluralRules: u,
        missing: f,
        missingWarn: d,
        fallbackWarn: h,
        fallbackFormat: g,
        unresolving: m,
        postTranslation: E,
        processor: v,
        warnHtmlMessage: y,
        escapeParameter: p,
        messageCompiler: _,
        messageResolver: S,
        localeFallbacker: O,
        fallbackContext: C,
        onWarn: t,
        __meta: H
    };
    return j.datetimeFormats = a,
    j.numberFormats = l,
    j.__datetimeFormatters = A,
    j.__numberFormatters = k,
    __INTLIFY_PROD_DEVTOOLS__ && I0(j, n, H),
    j
}
const Ri = e => ({
    [e]: we()
});
function ml(e, t, n, r, o) {
    const {missing: s, onWarn: i} = e;
    if (s !== null) {
        const a = s(e, n, t, o);
        return K(a) ? a : t
    } else
        return t
}
function qr(e, t, n) {
    const r = e;
    r.__localeChainCache = new Map,
    e.localeFallbacker(e, n, t)
}
function tw(e, t) {
    return e === t ? !1 : e.split("-")[0] === t.split("-")[0]
}
function nw(e, t) {
    const n = t.indexOf(e);
    if (n === -1)
        return !1;
    for (let r = n + 1; r < t.length; r++)
        if (tw(e, t[r]))
            return !0;
    return !1
}
function pu(e, ...t) {
    const {datetimeFormats: n, unresolving: r, fallbackLocale: o, onWarn: s, localeFallbacker: i} = e
      , {__datetimeFormatters: a} = e
      , [l,c,u,f] = wa(...t)
      , d = Ie(u.missingWarn) ? u.missingWarn : e.missingWarn;
    Ie(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn;
    const h = !!u.part
      , g = pl(e, u)
      , m = i(e, o, g);
    if (!K(l) || l === "")
        return new Intl.DateTimeFormat(g,f).format(c);
    let E = {}, v, y = null;
    const p = "datetime format";
    for (let O = 0; O < m.length && (v = m[O],
    E = n[v] || {},
    y = E[l],
    !de(y)); O++)
        ml(e, l, v, d, p);
    if (!de(y) || !K(v))
        return r ? ei : l;
    let _ = `${v}__${l}`;
    Gs(f) || (_ = `${_}__${JSON.stringify(f)}`);
    let S = a.get(_);
    return S || (S = new Intl.DateTimeFormat(v,Ce({}, y, f)),
    a.set(_, S)),
    h ? S.formatToParts(c) : S.format(c)
}
const Gh = ["localeMatcher", "weekday", "era", "year", "month", "day", "hour", "minute", "second", "timeZoneName", "formatMatcher", "hour12", "timeZone", "dateStyle", "timeStyle", "calendar", "dayPeriod", "numberingSystem", "hourCycle", "fractionalSecondDigits"];
function wa(...e) {
    const [t,n,r,o] = e
      , s = we();
    let i = we(), a;
    if (K(t)) {
        const l = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
        if (!l)
            throw ln(an.INVALID_ISO_DATE_ARGUMENT);
        const c = l[3] ? l[3].trim().startsWith("T") ? `${l[1].trim()}${l[3].trim()}` : `${l[1].trim()}T${l[3].trim()}` : l[1].trim();
        a = new Date(c);
        try {
            a.toISOString()
        } catch {
            throw ln(an.INVALID_ISO_DATE_ARGUMENT)
        }
    } else if (oE(t)) {
        if (isNaN(t.getTime()))
            throw ln(an.INVALID_DATE_ARGUMENT);
        a = t
    } else if (Ve(t))
        a = t;
    else
        throw ln(an.INVALID_ARGUMENT);
    return K(n) ? s.key = n : de(n) && Object.keys(n).forEach(l => {
        Gh.includes(l) ? i[l] = n[l] : s[l] = n[l]
    }
    ),
    K(r) ? s.locale = r : de(r) && (i = r),
    de(o) && (i = o),
    [s.key || "", a, s, i]
}
function mu(e, t, n) {
    const r = e;
    for (const o in n) {
        const s = `${t}__${o}`;
        r.__datetimeFormatters.has(s) && r.__datetimeFormatters.delete(s)
    }
}
function gu(e, ...t) {
    const {numberFormats: n, unresolving: r, fallbackLocale: o, onWarn: s, localeFallbacker: i} = e
      , {__numberFormatters: a} = e
      , [l,c,u,f] = Ta(...t)
      , d = Ie(u.missingWarn) ? u.missingWarn : e.missingWarn;
    Ie(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn;
    const h = !!u.part
      , g = pl(e, u)
      , m = i(e, o, g);
    if (!K(l) || l === "")
        return new Intl.NumberFormat(g,f).format(c);
    let E = {}, v, y = null;
    const p = "number format";
    for (let O = 0; O < m.length && (v = m[O],
    E = n[v] || {},
    y = E[l],
    !de(y)); O++)
        ml(e, l, v, d, p);
    if (!de(y) || !K(v))
        return r ? ei : l;
    let _ = `${v}__${l}`;
    Gs(f) || (_ = `${_}__${JSON.stringify(f)}`);
    let S = a.get(_);
    return S || (S = new Intl.NumberFormat(v,Ce({}, y, f)),
    a.set(_, S)),
    h ? S.formatToParts(c) : S.format(c)
}
const qh = ["localeMatcher", "style", "currency", "currencyDisplay", "currencySign", "useGrouping", "minimumIntegerDigits", "minimumFractionDigits", "maximumFractionDigits", "minimumSignificantDigits", "maximumSignificantDigits", "compactDisplay", "notation", "signDisplay", "unit", "unitDisplay", "roundingMode", "roundingPriority", "roundingIncrement", "trailingZeroDisplay"];
function Ta(...e) {
    const [t,n,r,o] = e
      , s = we();
    let i = we();
    if (!Ve(t))
        throw ln(an.INVALID_ARGUMENT);
    const a = t;
    return K(n) ? s.key = n : de(n) && Object.keys(n).forEach(l => {
        qh.includes(l) ? i[l] = n[l] : s[l] = n[l]
    }
    ),
    K(r) ? s.locale = r : de(r) && (i = r),
    de(o) && (i = o),
    [s.key || "", a, s, i]
}
function _u(e, t, n) {
    const r = e;
    for (const o in n) {
        const s = `${t}__${o}`;
        r.__numberFormatters.has(s) && r.__numberFormatters.delete(s)
    }
}
const rw = e => e
  , ow = e => ""
  , sw = "text"
  , iw = e => e.length === 0 ? "" : ll(e)
  , aw = cE;
function vu(e, t) {
    return e = Math.abs(e),
    t === 2 ? e ? e > 1 ? 1 : 0 : 1 : e ? Math.min(e, 2) : 0
}
function lw(e) {
    const t = Ve(e.pluralIndex) ? e.pluralIndex : -1;
    return e.named && (Ve(e.named.count) || Ve(e.named.n)) ? Ve(e.named.count) ? e.named.count : Ve(e.named.n) ? e.named.n : t : t
}
function cw(e, t) {
    t.count || (t.count = e),
    t.n || (t.n = e)
}
function uw(e={}) {
    const t = e.locale
      , n = lw(e)
      , r = he(e.pluralRules) && K(t) && Se(e.pluralRules[t]) ? e.pluralRules[t] : vu
      , o = he(e.pluralRules) && K(t) && Se(e.pluralRules[t]) ? vu : void 0
      , s = v => v[r(n, v.length, o)]
      , i = e.list || []
      , a = v => i[v]
      , l = e.named || we();
    Ve(e.pluralIndex) && cw(n, l);
    const c = v => l[v];
    function u(v, y) {
        const p = Se(e.messages) ? e.messages(v, !!y) : he(e.messages) ? e.messages[v] : !1;
        return p || (e.parent ? e.parent.message(v) : ow)
    }
    const f = v => e.modifiers ? e.modifiers[v] : rw
      , d = de(e.processor) && Se(e.processor.normalize) ? e.processor.normalize : iw
      , h = de(e.processor) && Se(e.processor.interpolate) ? e.processor.interpolate : aw
      , g = de(e.processor) && K(e.processor.type) ? e.processor.type : sw
      , E = {
        list: a,
        named: c,
        plural: s,
        linked: (v, ...y) => {
            const [p,_] = y;
            let S = "text"
              , O = "";
            y.length === 1 ? he(p) ? (O = p.modifier || O,
            S = p.type || S) : K(p) && (O = p || O) : y.length === 2 && (K(p) && (O = p || O),
            K(_) && (S = _ || S));
            const C = u(v, !0)(E)
              , x = S === "vnode" && Ne(C) && O ? C[0] : C;
            return O ? f(O)(x, S) : x
        }
        ,
        message: u,
        type: g,
        interpolate: h,
        normalize: d,
        values: Ce(we(), i, l)
    };
    return E
}
const yu = () => ""
  , bt = e => Se(e);
function bu(e, ...t) {
    const {fallbackFormat: n, postTranslation: r, unresolving: o, messageCompiler: s, fallbackLocale: i, messages: a} = e
      , [l,c] = Sa(...t)
      , u = Ie(c.missingWarn) ? c.missingWarn : e.missingWarn
      , f = Ie(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn
      , d = Ie(c.escapeParameter) ? c.escapeParameter : e.escapeParameter
      , h = !!c.resolvedMessage
      , g = K(c.default) || Ie(c.default) ? Ie(c.default) ? s ? l : () => l : c.default : n ? s ? l : () => l : null
      , m = n || g != null && (K(g) || Se(g))
      , E = pl(e, c);
    d && fw(c);
    let[v,y,p] = h ? [l, E, a[E] || we()] : Jh(e, l, E, i, f, u)
      , _ = v
      , S = l;
    if (!h && !(K(_) || qt(_) || bt(_)) && m && (_ = g,
    S = _),
    !h && (!(K(_) || qt(_) || bt(_)) || !K(y)))
        return o ? ei : l;
    let O = !1;
    const C = () => {
        O = !0
    }
      , x = bt(_) ? _ : zh(e, l, y, _, S, C);
    if (O)
        return _;
    const A = pw(e, y, p, c)
      , k = uw(A)
      , H = dw(e, x, k);
    let j = r ? r(H, l) : H;
    if (d && K(j) && (j = iE(j)),
    __INTLIFY_PROD_DEVTOOLS__) {
        const Y = {
            timestamp: Date.now(),
            key: K(l) ? l : bt(_) ? _.key : "",
            locale: y || (bt(_) ? _.locale : ""),
            format: K(_) ? _ : bt(_) ? _.source : "",
            message: j
        };
        Y.meta = Ce({}, e.__meta, Q0() || {}),
        k0(Y)
    }
    return j
}
function fw(e) {
    Ne(e.list) ? e.list = e.list.map(t => K(t) ? Zc(t) : t) : he(e.named) && Object.keys(e.named).forEach(t => {
        K(e.named[t]) && (e.named[t] = Zc(e.named[t]))
    }
    )
}
function Jh(e, t, n, r, o, s) {
    const {messages: i, onWarn: a, messageResolver: l, localeFallbacker: c} = e
      , u = c(e, r, n);
    let f = we(), d, h = null;
    const g = "translate";
    for (let m = 0; m < u.length && (d = u[m],
    f = i[d] || we(),
    (h = l(f, t)) === null && (h = f[t]),
    !(K(h) || qt(h) || bt(h))); m++)
        if (!nw(d, u)) {
            const E = ml(e, t, d, s, g);
            E !== t && (h = E)
        }
    return [h, d, f]
}
function zh(e, t, n, r, o, s) {
    const {messageCompiler: i, warnHtmlMessage: a} = e;
    if (bt(r)) {
        const c = r;
        return c.locale = c.locale || n,
        c.key = c.key || t,
        c
    }
    if (i == null) {
        const c = ( () => r);
        return c.locale = n,
        c.key = t,
        c
    }
    const l = i(r, hw(e, n, o, r, a, s));
    return l.locale = n,
    l.key = t,
    l.source = r,
    l
}
function dw(e, t, n) {
    return t(n)
}
function Sa(...e) {
    const [t,n,r] = e
      , o = we();
    if (!K(t) && !Ve(t) && !bt(t) && !qt(t))
        throw ln(an.INVALID_ARGUMENT);
    const s = Ve(t) ? String(t) : (bt(t),
    t);
    return Ve(n) ? o.plural = n : K(n) ? o.default = n : de(n) && !Gs(n) ? o.named = n : Ne(n) && (o.list = n),
    Ve(r) ? o.plural = r : K(r) ? o.default = r : de(r) && Ce(o, r),
    [s, o]
}
function hw(e, t, n, r, o, s) {
    return {
        locale: t,
        key: n,
        warnHtmlMessage: o,
        onError: i => {
            throw s && s(i),
            i
        }
        ,
        onCacheKey: i => nE(t, n, i)
    }
}
function pw(e, t, n, r) {
    const {modifiers: o, pluralRules: s, messageResolver: i, fallbackLocale: a, fallbackWarn: l, missingWarn: c, fallbackContext: u} = e
      , d = {
        locale: t,
        modifiers: o,
        pluralRules: s,
        messages: (h, g) => {
            let m = i(n, h);
            if (m == null && (u || g)) {
                const [,,E] = Jh(u || e, h, t, a, l, c);
                m = i(E, h)
            }
            if (K(m) || qt(m)) {
                let E = !1;
                const y = zh(e, h, t, m, h, () => {
                    E = !0
                }
                );
                return E ? yu : y
            } else
                return bt(m) ? m : yu
        }
    };
    return e.processor && (d.processor = e.processor),
    r.list && (d.list = r.list),
    r.named && (d.named = r.named),
    Ve(r.plural) && (d.pluralIndex = r.plural),
    d
}
y0();
/*!
  * vue-i18n v10.0.8
  * (c) 2025 kazuya kawaguchi
  * Released under the MIT License.
  */
const mw = "10.0.8";
function gw() {
    typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (al().__INTLIFY_PROD_DEVTOOLS__ = !1)
}
const Tt = {
    UNEXPECTED_RETURN_TYPE: D0,
    INVALID_ARGUMENT: 25,
    MUST_BE_CALL_SETUP_TOP: 26,
    NOT_INSTALLED: 27,
    REQUIRED_VALUE: 28,
    INVALID_VALUE: 29,
    NOT_INSTALLED_WITH_PROVIDE: 31,
    UNEXPECTED_ERROR: 32
};
function kt(e, ...t) {
    return Zs(e, null, void 0)
}
const La = jn("__translateVNode")
  , Aa = jn("__datetimeParts")
  , Ra = jn("__numberParts")
  , _w = jn("__setPluralRules")
  , vw = jn("__injectWithOption")
  , Oa = jn("__dispose");
function wo(e) {
    if (!he(e) || qt(e))
        return e;
    for (const t in e)
        if (At(e, t))
            if (!t.includes("."))
                he(e[t]) && wo(e[t]);
            else {
                const n = t.split(".")
                  , r = n.length - 1;
                let o = e
                  , s = !1;
                for (let i = 0; i < r; i++) {
                    if (n[i] === "__proto__")
                        throw new Error(`unsafe key: ${n[i]}`);
                    if (n[i]in o || (o[n[i]] = we()),
                    !he(o[n[i]])) {
                        s = !0;
                        break
                    }
                    o = o[n[i]]
                }
                if (s || (qt(o) ? Hh.includes(n[r]) || delete e[t] : (o[n[r]] = e[t],
                delete e[t])),
                !qt(o)) {
                    const i = o[n[r]];
                    he(i) && wo(i)
                }
            }
    return e
}
function Qh(e, t) {
    const {messages: n, __i18n: r, messageResolver: o, flatJson: s} = t
      , i = de(n) ? n : Ne(r) ? we() : {
        [e]: we()
    };
    if (Ne(r) && r.forEach(a => {
        if ("locale"in a && "resource"in a) {
            const {locale: l, resource: c} = a;
            l ? (i[l] = i[l] || we(),
            yr(c, i[l])) : yr(c, i)
        } else
            K(a) && yr(JSON.parse(a), i)
    }
    ),
    o == null && s)
        for (const a in i)
            At(i, a) && wo(i[a]);
    return i
}
function Zh(e) {
    return e.type
}
function yw(e, t, n) {
    let r = he(t.messages) ? t.messages : we();
    "__i18nGlobal"in n && (r = Qh(e.locale.value, {
        messages: r,
        __i18n: n.__i18nGlobal
    }));
    const o = Object.keys(r);
    o.length && o.forEach(s => {
        e.mergeLocaleMessage(s, r[s])
    }
    );
    {
        if (he(t.datetimeFormats)) {
            const s = Object.keys(t.datetimeFormats);
            s.length && s.forEach(i => {
                e.mergeDateTimeFormat(i, t.datetimeFormats[i])
            }
            )
        }
        if (he(t.numberFormats)) {
            const s = Object.keys(t.numberFormats);
            s.length && s.forEach(i => {
                e.mergeNumberFormat(i, t.numberFormats[i])
            }
            )
        }
    }
}
function Eu(e) {
    return Re(Cn, null, e, 0)
}
const wu = "__INTLIFY_META__"
  , Tu = () => []
  , bw = () => !1;
let Su = 0;
function Lu(e) {
    return ( (t, n, r, o) => e(n, r, Me() || void 0, o))
}
const Ew = () => {
    const e = Me();
    let t = null;
    return e && (t = Zh(e)[wu]) ? {
        [wu]: t
    } : null
}
;
function ep(e={}) {
    const {__root: t, __injectWithOption: n} = e
      , r = t === void 0
      , o = e.flatJson
      , s = Ts ? De : ae;
    let i = Ie(e.inheritLocale) ? e.inheritLocale : !0;
    const a = s(t && i ? t.locale.value : K(e.locale) ? e.locale : As)
      , l = s(t && i ? t.fallbackLocale.value : K(e.fallbackLocale) || Ne(e.fallbackLocale) || de(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : a.value)
      , c = s(Qh(a.value, e))
      , u = s(de(e.datetimeFormats) ? e.datetimeFormats : {
        [a.value]: {}
    })
      , f = s(de(e.numberFormats) ? e.numberFormats : {
        [a.value]: {}
    });
    let d = t ? t.missingWarn : Ie(e.missingWarn) || Ss(e.missingWarn) ? e.missingWarn : !0
      , h = t ? t.fallbackWarn : Ie(e.fallbackWarn) || Ss(e.fallbackWarn) ? e.fallbackWarn : !0
      , g = t ? t.fallbackRoot : Ie(e.fallbackRoot) ? e.fallbackRoot : !0
      , m = !!e.fallbackFormat
      , E = Se(e.missing) ? e.missing : null
      , v = Se(e.missing) ? Lu(e.missing) : null
      , y = Se(e.postTranslation) ? e.postTranslation : null
      , p = t ? t.warnHtmlMessage : Ie(e.warnHtmlMessage) ? e.warnHtmlMessage : !0
      , _ = !!e.escapeParameter;
    const S = t ? t.modifiers : de(e.modifiers) ? e.modifiers : {};
    let O = e.pluralRules || t && t.pluralRules, C;
    C = ( () => {
        r && du(null);
        const R = {
            version: mw,
            locale: a.value,
            fallbackLocale: l.value,
            messages: c.value,
            modifiers: S,
            pluralRules: O,
            missing: v === null ? void 0 : v,
            missingWarn: d,
            fallbackWarn: h,
            fallbackFormat: m,
            unresolving: !0,
            postTranslation: y === null ? void 0 : y,
            warnHtmlMessage: p,
            escapeParameter: _,
            messageResolver: e.messageResolver,
            messageCompiler: e.messageCompiler,
            __meta: {
                framework: "vue"
            }
        };
        R.datetimeFormats = u.value,
        R.numberFormats = f.value,
        R.__datetimeFormatters = de(C) ? C.__datetimeFormatters : void 0,
        R.__numberFormatters = de(C) ? C.__numberFormatters : void 0;
        const N = ew(R);
        return r && du(N),
        N
    }
    )(),
    qr(C, a.value, l.value);
    function A() {
        return [a.value, l.value, c.value, u.value, f.value]
    }
    const k = ne({
        get: () => a.value,
        set: R => {
            a.value = R,
            C.locale = a.value
        }
    })
      , H = ne({
        get: () => l.value,
        set: R => {
            l.value = R,
            C.fallbackLocale = l.value,
            qr(C, a.value, R)
        }
    })
      , j = ne( () => c.value)
      , Y = ne( () => u.value)
      , re = ne( () => f.value);
    function Q() {
        return Se(y) ? y : null
    }
    function B(R) {
        y = R,
        C.postTranslation = R
    }
    function z() {
        return E
    }
    function q(R) {
        R !== null && (v = Lu(R)),
        E = R,
        C.missing = v
    }
    const se = (R, N, G, te, ue, fe) => {
        A();
        let je;
        try {
            __INTLIFY_PROD_DEVTOOLS__,
            r || (C.fallbackContext = t ? Z0() : void 0),
            je = R(C)
        } finally {
            __INTLIFY_PROD_DEVTOOLS__,
            r || (C.fallbackContext = void 0)
        }
        if (G !== "translate exists" && Ve(je) && je === ei || G === "translate exists" && !je) {
            const [Xe,vt] = N();
            return t && g ? te(t) : ue(Xe)
        } else {
            if (fe(je))
                return je;
            throw kt(Tt.UNEXPECTED_RETURN_TYPE)
        }
    }
    ;
    function Ue(...R) {
        return se(N => Reflect.apply(bu, null, [N, ...R]), () => Sa(...R), "translate", N => Reflect.apply(N.t, N, [...R]), N => N, N => K(N))
    }
    function xe(...R) {
        const [N,G,te] = R;
        if (te && !he(te))
            throw kt(Tt.INVALID_ARGUMENT);
        return Ue(N, G, Ce({
            resolvedMessage: !0
        }, te || {}))
    }
    function Ke(...R) {
        return se(N => Reflect.apply(pu, null, [N, ...R]), () => wa(...R), "datetime format", N => Reflect.apply(N.d, N, [...R]), () => uu, N => K(N))
    }
    function xt(...R) {
        return se(N => Reflect.apply(gu, null, [N, ...R]), () => Ta(...R), "number format", N => Reflect.apply(N.n, N, [...R]), () => uu, N => K(N))
    }
    function jt(R) {
        return R.map(N => K(N) || Ve(N) || Ie(N) ? Eu(String(N)) : N)
    }
    const Qe = {
        normalize: jt,
        interpolate: R => R,
        type: "vnode"
    };
    function V(...R) {
        return se(N => {
            let G;
            const te = N;
            try {
                te.processor = Qe,
                G = Reflect.apply(bu, null, [te, ...R])
            } finally {
                te.processor = null
            }
            return G
        }
        , () => Sa(...R), "translate", N => N[La](...R), N => [Eu(N)], N => Ne(N))
    }
    function J(...R) {
        return se(N => Reflect.apply(gu, null, [N, ...R]), () => Ta(...R), "number format", N => N[Ra](...R), Tu, N => K(N) || Ne(N))
    }
    function X(...R) {
        return se(N => Reflect.apply(pu, null, [N, ...R]), () => wa(...R), "datetime format", N => N[Aa](...R), Tu, N => K(N) || Ne(N))
    }
    function Z(R) {
        O = R,
        C.pluralRules = O
    }
    function le(R, N) {
        return se( () => {
            if (!R)
                return !1;
            const G = K(N) ? N : a.value
              , te = L(G)
              , ue = C.messageResolver(te, R);
            return qt(ue) || bt(ue) || K(ue)
        }
        , () => [R], "translate exists", G => Reflect.apply(G.te, G, [R, N]), bw, G => Ie(G))
    }
    function Ee(R) {
        let N = null;
        const G = Uh(C, l.value, a.value);
        for (let te = 0; te < G.length; te++) {
            const ue = c.value[G[te]] || {}
              , fe = C.messageResolver(ue, R);
            if (fe != null) {
                N = fe;
                break
            }
        }
        return N
    }
    function w(R) {
        const N = Ee(R);
        return N ?? (t ? t.tm(R) || {} : {})
    }
    function L(R) {
        return c.value[R] || {}
    }
    function I(R, N) {
        if (o) {
            const G = {
                [R]: N
            };
            for (const te in G)
                At(G, te) && wo(G[te]);
            N = G[R]
        }
        c.value[R] = N,
        C.messages = c.value
    }
    function U(R, N) {
        c.value[R] = c.value[R] || {};
        const G = {
            [R]: N
        };
        if (o)
            for (const te in G)
                At(G, te) && wo(G[te]);
        N = G[R],
        yr(N, c.value[R]),
        C.messages = c.value
    }
    function M(R) {
        return u.value[R] || {}
    }
    function b(R, N) {
        u.value[R] = N,
        C.datetimeFormats = u.value,
        mu(C, R, N)
    }
    function T(R, N) {
        u.value[R] = Ce(u.value[R] || {}, N),
        C.datetimeFormats = u.value,
        mu(C, R, N)
    }
    function P(R) {
        return f.value[R] || {}
    }
    function D(R, N) {
        f.value[R] = N,
        C.numberFormats = f.value,
        _u(C, R, N)
    }
    function $(R, N) {
        f.value[R] = Ce(f.value[R] || {}, N),
        C.numberFormats = f.value,
        _u(C, R, N)
    }
    Su++,
    t && Ts && (me(t.locale, R => {
        i && (a.value = R,
        C.locale = R,
        qr(C, a.value, l.value))
    }
    ),
    me(t.fallbackLocale, R => {
        i && (l.value = R,
        C.fallbackLocale = R,
        qr(C, a.value, l.value))
    }
    ));
    const W = {
        id: Su,
        locale: k,
        fallbackLocale: H,
        get inheritLocale() {
            return i
        },
        set inheritLocale(R) {
            i = R,
            R && t && (a.value = t.locale.value,
            l.value = t.fallbackLocale.value,
            qr(C, a.value, l.value))
        },
        get availableLocales() {
            return Object.keys(c.value).sort()
        },
        messages: j,
        get modifiers() {
            return S
        },
        get pluralRules() {
            return O || {}
        },
        get isGlobal() {
            return r
        },
        get missingWarn() {
            return d
        },
        set missingWarn(R) {
            d = R,
            C.missingWarn = d
        },
        get fallbackWarn() {
            return h
        },
        set fallbackWarn(R) {
            h = R,
            C.fallbackWarn = h
        },
        get fallbackRoot() {
            return g
        },
        set fallbackRoot(R) {
            g = R
        },
        get fallbackFormat() {
            return m
        },
        set fallbackFormat(R) {
            m = R,
            C.fallbackFormat = m
        },
        get warnHtmlMessage() {
            return p
        },
        set warnHtmlMessage(R) {
            p = R,
            C.warnHtmlMessage = R
        },
        get escapeParameter() {
            return _
        },
        set escapeParameter(R) {
            _ = R,
            C.escapeParameter = R
        },
        t: Ue,
        getLocaleMessage: L,
        setLocaleMessage: I,
        mergeLocaleMessage: U,
        getPostTranslationHandler: Q,
        setPostTranslationHandler: B,
        getMissingHandler: z,
        setMissingHandler: q,
        [_w]: Z
    };
    return W.datetimeFormats = Y,
    W.numberFormats = re,
    W.rt = xe,
    W.te = le,
    W.tm = w,
    W.d = Ke,
    W.n = xt,
    W.getDateTimeFormat = M,
    W.setDateTimeFormat = b,
    W.mergeDateTimeFormat = T,
    W.getNumberFormat = P,
    W.setNumberFormat = D,
    W.mergeNumberFormat = $,
    W[vw] = n,
    W[La] = V,
    W[Aa] = X,
    W[Ra] = J,
    W
}
const gl = {
    tag: {
        type: [String, Object]
    },
    locale: {
        type: String
    },
    scope: {
        type: String,
        validator: e => e === "parent" || e === "global",
        default: "parent"
    },
    i18n: {
        type: Object
    }
};
function ww({slots: e}, t) {
    return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce( (r, o) => [...r, ...o.type === Ye ? o.children : [o]], []) : t.reduce( (n, r) => {
        const o = e[r];
        return o && (n[r] = o()),
        n
    }
    , we())
}
function tp() {
    return Ye
}
const Tw = gn({
    name: "i18n-t",
    props: Ce({
        keypath: {
            type: String,
            required: !0
        },
        plural: {
            type: [Number, String],
            validator: e => Ve(e) || !isNaN(e)
        }
    }, gl),
    setup(e, t) {
        const {slots: n, attrs: r} = t
          , o = e.i18n || _l({
            useScope: e.scope,
            __useComponent: !0
        });
        return () => {
            const s = Object.keys(n).filter(f => f !== "_")
              , i = we();
            e.locale && (i.locale = e.locale),
            e.plural !== void 0 && (i.plural = K(e.plural) ? +e.plural : e.plural);
            const a = ww(t, s)
              , l = o[La](e.keypath, a, i)
              , c = Ce(we(), r)
              , u = K(e.tag) || he(e.tag) ? e.tag : tp();
            return fn(u, c, l)
        }
    }
})
  , Au = Tw;
function Sw(e) {
    return Ne(e) && !K(e[0])
}
function np(e, t, n, r) {
    const {slots: o, attrs: s} = t;
    return () => {
        const i = {
            part: !0
        };
        let a = we();
        e.locale && (i.locale = e.locale),
        K(e.format) ? i.key = e.format : he(e.format) && (K(e.format.key) && (i.key = e.format.key),
        a = Object.keys(e.format).reduce( (d, h) => n.includes(h) ? Ce(we(), d, {
            [h]: e.format[h]
        }) : d, we()));
        const l = r(e.value, i, a);
        let c = [i.key];
        Ne(l) ? c = l.map( (d, h) => {
            const g = o[d.type]
              , m = g ? g({
                [d.type]: d.value,
                index: h,
                parts: l
            }) : [d.value];
            return Sw(m) && (m[0].key = `${d.type}-${h}`),
            m
        }
        ) : K(l) && (c = [l]);
        const u = Ce(we(), s)
          , f = K(e.tag) || he(e.tag) ? e.tag : tp();
        return fn(f, u, c)
    }
}
const Lw = gn({
    name: "i18n-n",
    props: Ce({
        value: {
            type: Number,
            required: !0
        },
        format: {
            type: [String, Object]
        }
    }, gl),
    setup(e, t) {
        const n = e.i18n || _l({
            useScope: e.scope,
            __useComponent: !0
        });
        return np(e, t, qh, (...r) => n[Ra](...r))
    }
})
  , Ru = Lw
  , Aw = gn({
    name: "i18n-d",
    props: Ce({
        value: {
            type: [Number, Date],
            required: !0
        },
        format: {
            type: [String, Object]
        }
    }, gl),
    setup(e, t) {
        const n = e.i18n || _l({
            useScope: e.scope,
            __useComponent: !0
        });
        return np(e, t, Gh, (...r) => n[Aa](...r))
    }
})
  , Ou = Aw;
function Rw(e, t) {
    const n = e;
    if (e.mode === "composition")
        return n.__getInstance(t) || e.global;
    {
        const r = n.__getInstance(t);
        return r != null ? r.__composer : e.global.__composer
    }
}
function Ow(e) {
    const t = i => {
        const {instance: a, value: l} = i;
        if (!a || !a.$)
            throw kt(Tt.UNEXPECTED_ERROR);
        const c = Rw(e, a.$)
          , u = Cu(l);
        return [Reflect.apply(c.t, c, [...Pu(u)]), c]
    }
    ;
    return {
        created: (i, a) => {
            const [l,c] = t(a);
            Ts && e.global === c && (i.__i18nWatcher = me(c.locale, () => {
                a.instance && a.instance.$forceUpdate()
            }
            )),
            i.__composer = c,
            i.textContent = l
        }
        ,
        unmounted: i => {
            Ts && i.__i18nWatcher && (i.__i18nWatcher(),
            i.__i18nWatcher = void 0,
            delete i.__i18nWatcher),
            i.__composer && (i.__composer = void 0,
            delete i.__composer)
        }
        ,
        beforeUpdate: (i, {value: a}) => {
            if (i.__composer) {
                const l = i.__composer
                  , c = Cu(a);
                i.textContent = Reflect.apply(l.t, l, [...Pu(c)])
            }
        }
        ,
        getSSRProps: i => {
            const [a] = t(i);
            return {
                textContent: a
            }
        }
    }
}
function Cu(e) {
    if (K(e))
        return {
            path: e
        };
    if (de(e)) {
        if (!("path"in e))
            throw kt(Tt.REQUIRED_VALUE, "path");
        return e
    } else
        throw kt(Tt.INVALID_VALUE)
}
function Pu(e) {
    const {path: t, locale: n, args: r, choice: o, plural: s} = e
      , i = {}
      , a = r || {};
    return K(n) && (i.locale = n),
    Ve(o) && (i.plural = o),
    Ve(s) && (i.plural = s),
    [t, a, i]
}
function Cw(e, t, ...n) {
    const r = de(n[0]) ? n[0] : {};
    (Ie(r.globalInstall) ? r.globalInstall : !0) && ([Au.name, "I18nT"].forEach(s => e.component(s, Au)),
    [Ru.name, "I18nN"].forEach(s => e.component(s, Ru)),
    [Ou.name, "I18nD"].forEach(s => e.component(s, Ou))),
    e.directive("t", Ow(t))
}
const Pw = jn("global-vue-i18n");
function Iw(e={}, t) {
    const n = Ie(e.globalInjection) ? e.globalInjection : !0
      , r = new Map
      , [o,s] = kw(e)
      , i = jn("");
    function a(f) {
        return r.get(f) || null
    }
    function l(f, d) {
        r.set(f, d)
    }
    function c(f) {
        r.delete(f)
    }
    const u = {
        get mode() {
            return "composition"
        },
        async install(f, ...d) {
            if (f.__VUE_I18N_SYMBOL__ = i,
            f.provide(f.__VUE_I18N_SYMBOL__, u),
            de(d[0])) {
                const m = d[0];
                u.__composerExtend = m.__composerExtend,
                u.__vueI18nExtend = m.__vueI18nExtend
            }
            let h = null;
            n && (h = Vw(f, u.global)),
            Cw(f, u, ...d);
            const g = f.unmount;
            f.unmount = () => {
                h && h(),
                u.dispose(),
                g()
            }
        },
        get global() {
            return s
        },
        dispose() {
            o.stop()
        },
        __instances: r,
        __getInstance: a,
        __setInstance: l,
        __deleteInstance: c
    };
    return u
}
function _l(e={}) {
    const t = Me();
    if (t == null)
        throw kt(Tt.MUST_BE_CALL_SETUP_TOP);
    if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
        throw kt(Tt.NOT_INSTALLED);
    const n = Nw(t)
      , r = xw(n)
      , o = Zh(t)
      , s = Dw(e, o);
    if (s === "global")
        return yw(r, e, o),
        r;
    if (s === "parent") {
        let l = jw(n, t, e.__useComponent);
        return l == null && (l = r),
        l
    }
    const i = n;
    let a = i.__getInstance(t);
    if (a == null) {
        const l = Ce({}, e);
        "__i18n"in o && (l.__i18n = o.__i18n),
        r && (l.__root = r),
        a = ep(l),
        i.__composerExtend && (a[Oa] = i.__composerExtend(a)),
        Fw(i, t, a),
        i.__setInstance(t, a)
    }
    return a
}
function kw(e, t, n) {
    const r = So()
      , o = r.run( () => ep(e));
    if (o == null)
        throw kt(Tt.UNEXPECTED_ERROR);
    return [r, o]
}
function Nw(e) {
    const t = nt(e.isCE ? Pw : e.appContext.app.__VUE_I18N_SYMBOL__);
    if (!t)
        throw kt(e.isCE ? Tt.NOT_INSTALLED_WITH_PROVIDE : Tt.UNEXPECTED_ERROR);
    return t
}
function Dw(e, t) {
    return Gs(e) ? "__i18n"in t ? "local" : "global" : e.useScope ? e.useScope : "local"
}
function xw(e) {
    return e.mode === "composition" ? e.global : e.global.__composer
}
function jw(e, t, n=!1) {
    let r = null;
    const o = t.root;
    let s = Mw(t, n);
    for (; s != null; ) {
        const i = e;
        if (e.mode === "composition" && (r = i.__getInstance(s)),
        r != null || o === s)
            break;
        s = s.parent
    }
    return r
}
function Mw(e, t=!1) {
    return e == null ? null : t && e.vnode.ctx || e.parent
}
function Fw(e, t, n) {
    Dt( () => {}
    , t),
    Ro( () => {
        const r = n;
        e.__deleteInstance(t);
        const o = r[Oa];
        o && (o(),
        delete r[Oa])
    }
    , t)
}
const $w = ["locale", "fallbackLocale", "availableLocales"]
  , Iu = ["t", "rt", "d", "n", "tm", "te"];
function Vw(e, t) {
    const n = Object.create(null);
    return $w.forEach(o => {
        const s = Object.getOwnPropertyDescriptor(t, o);
        if (!s)
            throw kt(Tt.UNEXPECTED_ERROR);
        const i = ge(s.value) ? {
            get() {
                return s.value.value
            },
            set(a) {
                s.value.value = a
            }
        } : {
            get() {
                return s.get && s.get()
            }
        };
        Object.defineProperty(n, o, i)
    }
    ),
    e.config.globalProperties.$i18n = n,
    Iu.forEach(o => {
        const s = Object.getOwnPropertyDescriptor(t, o);
        if (!s || !s.value)
            throw kt(Tt.UNEXPECTED_ERROR);
        Object.defineProperty(e.config.globalProperties, `$${o}`, s)
    }
    ),
    () => {
        delete e.config.globalProperties.$i18n,
        Iu.forEach(o => {
            delete e.config.globalProperties[`$${o}`]
        }
        )
    }
}
gw();
G0(C0);
q0(Y0);
J0(Uh);
if (__INTLIFY_PROD_DEVTOOLS__) {
    const e = al();
    e.__INTLIFY__ = !0,
    P0(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__)
}
function aL({dir: e=!0, lang: t=!0, seo: n=!0, key: r="hid"}={}) {
    return xn(WE)({
        dir: e,
        lang: t,
        seo: n,
        key: r
    })
}
function Hw() {
    return xn(Ir)
}
function Uw() {
    return xn(cl)
}
function Ww() {
    return xn(Qs)
}
function Bw() {
    return xn(Qs)
}
function rp() {
    return xn(fl)
}
function Nt(e) {
    return Jn() ? (br(e),
    !0) : !1
}
const Oi = new WeakMap
  , Yw = (...e) => {
    var t;
    const n = e[0]
      , r = (t = Me()) == null ? void 0 : t.proxy;
    if (r == null && !zn())
        throw new Error("injectLocal must be called in setup");
    return r && Oi.has(r) && n in Oi.get(r) ? Oi.get(r)[n] : nt(...e)
}
  , hn = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Kw = e => typeof e < "u"
  , vl = e => e != null
  , Xw = Object.prototype.toString
  , op = e => Xw.call(e) === "[object Object]"
  , mt = () => {}
  , Rs = Gw();
function Gw() {
    var e, t;
    return hn && ((e = window == null ? void 0 : window.navigator) == null ? void 0 : e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window == null ? void 0 : window.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window == null ? void 0 : window.navigator.userAgent))
}
function sp(...e) {
    if (e.length !== 1)
        return Fs(...e);
    const t = e[0];
    return typeof t == "function" ? Ma(Va( () => ({
        get: t,
        set: mt
    }))) : De(t)
}
function yl(e, t) {
    function n(...r) {
        return new Promise( (o, s) => {
            Promise.resolve(e( () => t.apply(this, r), {
                fn: t,
                thisArg: this,
                args: r
            })).then(o).catch(s)
        }
        )
    }
    return n
}
const qw = e => e();
function ip(e, t={}) {
    let n, r, o = mt;
    const s = l => {
        clearTimeout(l),
        o(),
        o = mt
    }
    ;
    let i;
    return l => {
        const c = ie(e)
          , u = ie(t.maxWait);
        return n && s(n),
        c <= 0 || u !== void 0 && u <= 0 ? (r && (s(r),
        r = void 0),
        Promise.resolve(l())) : new Promise( (f, d) => {
            o = t.rejectOnCancel ? d : f,
            i = l,
            u && !r && (r = setTimeout( () => {
                n && s(n),
                r = void 0,
                f(i())
            }
            , u)),
            n = setTimeout( () => {
                r && s(r),
                r = void 0,
                f(l())
            }
            , c)
        }
        )
    }
}
function Jw(...e) {
    let t = 0, n, r = !0, o = mt, s, i, a, l, c;
    !ge(e[0]) && typeof e[0] == "object" ? {delay: i, trailing: a=!0, leading: l=!0, rejectOnCancel: c=!1} = e[0] : [i,a=!0,l=!0,c=!1] = e;
    const u = () => {
        n && (clearTimeout(n),
        n = void 0,
        o(),
        o = mt)
    }
    ;
    return d => {
        const h = ie(i)
          , g = Date.now() - t
          , m = () => s = d();
        return u(),
        h <= 0 ? (t = Date.now(),
        m()) : (g > h && (l || !r) ? (t = Date.now(),
        m()) : a && (s = new Promise( (E, v) => {
            o = c ? v : E,
            n = setTimeout( () => {
                t = Date.now(),
                r = !0,
                E(m()),
                u()
            }
            , Math.max(0, h - g))
        }
        )),
        !l && !n && (n = setTimeout( () => r = !0, h)),
        r = !1,
        s)
    }
}
function zw(e) {
    let t;
    function n() {
        return t || (t = e()),
        t
    }
    return n.reset = async () => {
        const r = t;
        t = void 0,
        r && await r
    }
    ,
    n
}
function ku(e) {
    return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e)
}
function Jt(e) {
    return Array.isArray(e) ? e : [e]
}
function ap(e) {
    return Me()
}
function lp(e, t=200, n={}) {
    return yl(ip(t, n), e)
}
function cp(e, t=200, n=!1, r=!0, o=!1) {
    return yl(Jw(t, n, r, o), e)
}
function lL(...e) {
    if (e.length === 2) {
        const [t,n] = e;
        t.value = n
    }
    if (e.length === 3) {
        const [t,n,r] = e;
        t[n] = r
    }
}
function Qw(e, t, n={}) {
    const {eventFilter: r=qw, ...o} = n;
    return me(e, yl(r, t), o)
}
function $r(e, t=!0, n) {
    ap() ? Dt(e, n) : t ? e() : kn(e)
}
function up(e, t) {
    ap() && Ro(e, t)
}
function cL(e, t=1e3, n={}) {
    const {immediate: r=!0, immediateCallback: o=!1} = n;
    let s = null;
    const i = ae(!1);
    function a() {
        s && (clearInterval(s),
        s = null)
    }
    function l() {
        i.value = !1,
        a()
    }
    function c() {
        const u = ie(t);
        u <= 0 || (i.value = !0,
        o && e(),
        a(),
        i.value && (s = setInterval(e, u)))
    }
    if (r && hn && c(),
    ge(t) || typeof t == "function") {
        const u = me(t, () => {
            i.value && hn && c()
        }
        );
        Nt(u)
    }
    return Nt(l),
    {
        isActive: mf(i),
        pause: l,
        resume: c
    }
}
function Zw(e, t, n={}) {
    const {immediate: r=!0, immediateCallback: o=!1} = n
      , s = ae(!1);
    let i;
    function a() {
        i && (clearTimeout(i),
        i = void 0)
    }
    function l() {
        s.value = !1,
        a()
    }
    function c(...u) {
        o && e(),
        a(),
        s.value = !0,
        i = setTimeout( () => {
            s.value = !1,
            i = void 0,
            e(...u)
        }
        , ie(t))
    }
    return r && (s.value = !0,
    hn && c()),
    Nt(l),
    {
        isPending: mf(s),
        start: c,
        stop: l
    }
}
function uL(e=!1, t={}) {
    const {truthyValue: n=!0, falsyValue: r=!1} = t
      , o = ge(e)
      , s = ae(e);
    function i(a) {
        if (arguments.length)
            return s.value = a,
            s.value;
        {
            const l = ie(n);
            return s.value = s.value === l ? ie(r) : l,
            s.value
        }
    }
    return o ? i : [s, i]
}
function fL(e, t, n={}) {
    const {debounce: r=0, maxWait: o=void 0, ...s} = n;
    return Qw(e, t, {
        ...s,
        eventFilter: ip(r, {
            maxWait: o
        })
    })
}
function fp(e, t, n) {
    return me(e, t, {
        ...n,
        immediate: !0
    })
}
function eT(e, t, n) {
    return me(e, t, {
        ...n,
        once: !0
    })
}
const Zt = hn ? window : void 0
  , tT = hn ? window.document : void 0
  , dp = hn ? window.navigator : void 0;
function ut(e) {
    var t;
    const n = ie(e);
    return (t = n == null ? void 0 : n.$el) != null ? t : n
}
function Ge(...e) {
    const t = []
      , n = () => {
        t.forEach(a => a()),
        t.length = 0
    }
      , r = (a, l, c, u) => (a.addEventListener(l, c, u),
    () => a.removeEventListener(l, c, u))
      , o = ne( () => {
        const a = Jt(ie(e[0])).filter(l => l != null);
        return a.every(l => typeof l != "string") ? a : void 0
    }
    )
      , s = fp( () => {
        var a, l;
        return [(l = (a = o.value) == null ? void 0 : a.map(c => ut(c))) != null ? l : [Zt].filter(c => c != null), Jt(ie(o.value ? e[1] : e[0])), Jt(Oe(o.value ? e[2] : e[1])), ie(o.value ? e[3] : e[2])]
    }
    , ([a,l,c,u]) => {
        if (n(),
        !(a != null && a.length) || !(l != null && l.length) || !(c != null && c.length))
            return;
        const f = op(u) ? {
            ...u
        } : u;
        t.push(...a.flatMap(d => l.flatMap(h => c.map(g => r(d, h, g, f)))))
    }
    , {
        flush: "post"
    })
      , i = () => {
        s(),
        n()
    }
    ;
    return Nt(n),
    i
}
function nT() {
    const e = ae(!1)
      , t = Me();
    return t && Dt( () => {
        e.value = !0
    }
    , t),
    e
}
function Vr(e) {
    const t = nT();
    return ne( () => (t.value,
    !!e()))
}
function hp(e, t, n={}) {
    const {window: r=Zt, ...o} = n;
    let s;
    const i = Vr( () => r && "MutationObserver"in r)
      , a = () => {
        s && (s.disconnect(),
        s = void 0)
    }
      , l = ne( () => {
        const d = ie(e)
          , h = Jt(d).map(ut).filter(vl);
        return new Set(h)
    }
    )
      , c = me(l, d => {
        a(),
        i.value && d.size && (s = new MutationObserver(t),
        d.forEach(h => s.observe(h, o)))
    }
    , {
        immediate: !0,
        flush: "post"
    })
      , u = () => s == null ? void 0 : s.takeRecords()
      , f = () => {
        c(),
        a()
    }
    ;
    return Nt(f),
    {
        isSupported: i,
        stop: f,
        takeRecords: u
    }
}
const rT = Symbol("vueuse-ssr-width");
function oT() {
    const e = zn() ? Yw(rT, null) : null;
    return typeof e == "number" ? e : void 0
}
function sT(e, t={}) {
    const {window: n=Zt, ssrWidth: r=oT()} = t
      , o = Vr( () => n && "matchMedia"in n && typeof n.matchMedia == "function")
      , s = ae(typeof r == "number")
      , i = ae()
      , a = ae(!1)
      , l = c => {
        a.value = c.matches
    }
    ;
    return ed( () => {
        if (s.value) {
            s.value = !o.value;
            const c = ie(e).split(",");
            a.value = c.some(u => {
                const f = u.includes("not all")
                  , d = u.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/)
                  , h = u.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
                let g = !!(d || h);
                return d && g && (g = r >= ku(d[1])),
                h && g && (g = r <= ku(h[1])),
                f ? !g : g
            }
            );
            return
        }
        o.value && (i.value = n.matchMedia(ie(e)),
        a.value = i.value.matches)
    }
    ),
    Ge(i, "change", l, {
        passive: !0
    }),
    ne( () => a.value)
}
function Nu(e, t={}) {
    const {controls: n=!1, navigator: r=dp} = t
      , o = Vr( () => r && "permissions"in r)
      , s = ae()
      , i = typeof e == "string" ? {
        name: e
    } : e
      , a = ae()
      , l = () => {
        var u, f;
        a.value = (f = (u = s.value) == null ? void 0 : u.state) != null ? f : "prompt"
    }
    ;
    Ge(s, "change", l, {
        passive: !0
    });
    const c = zw(async () => {
        if (o.value) {
            if (!s.value)
                try {
                    s.value = await r.permissions.query(i)
                } catch {
                    s.value = void 0
                } finally {
                    l()
                }
            if (n)
                return ce(s.value)
        }
    }
    );
    return c(),
    n ? {
        state: a,
        isSupported: o,
        query: c
    } : a
}
function dL(e={}) {
    const {navigator: t=dp, read: n=!1, source: r, copiedDuring: o=1500, legacy: s=!1} = e
      , i = Vr( () => t && "clipboard"in t)
      , a = Nu("clipboard-read")
      , l = Nu("clipboard-write")
      , c = ne( () => i.value || s)
      , u = ae("")
      , f = ae(!1)
      , d = Zw( () => f.value = !1, o, {
        immediate: !1
    });
    async function h() {
        let y = !(i.value && v(a.value));
        if (!y)
            try {
                u.value = await t.clipboard.readText()
            } catch {
                y = !0
            }
        y && (u.value = E())
    }
    c.value && n && Ge(["copy", "cut"], h, {
        passive: !0
    });
    async function g(y=ie(r)) {
        if (c.value && y != null) {
            let p = !(i.value && v(l.value));
            if (!p)
                try {
                    await t.clipboard.writeText(y)
                } catch {
                    p = !0
                }
            p && m(y),
            u.value = y,
            f.value = !0,
            d.start()
        }
    }
    function m(y) {
        const p = document.createElement("textarea");
        p.value = y ?? "",
        p.style.position = "absolute",
        p.style.opacity = "0",
        document.body.appendChild(p),
        p.select(),
        document.execCommand("copy"),
        p.remove()
    }
    function E() {
        var y, p, _;
        return (_ = (p = (y = document == null ? void 0 : document.getSelection) == null ? void 0 : y.call(document)) == null ? void 0 : p.toString()) != null ? _ : ""
    }
    function v(y) {
        return y === "granted" || y === "prompt"
    }
    return {
        isSupported: c,
        text: u,
        copied: f,
        copy: g
    }
}
function iT(e) {
    return JSON.parse(JSON.stringify(e))
}
function hL(e, t={}) {
    var n, r;
    const o = ae(!1)
      , s = ae(null);
    let i = 0
      , a = !0;
    if (hn) {
        const l = typeof t == "function" ? {
            onDrop: t
        } : t
          , c = (n = l.multiple) != null ? n : !0
          , u = (r = l.preventDefaultForUnhandled) != null ? r : !1
          , f = E => {
            var v, y;
            const p = Array.from((y = (v = E.dataTransfer) == null ? void 0 : v.files) != null ? y : []);
            return p.length === 0 ? null : c ? p : [p[0]]
        }
          , d = E => {
            const v = Oe(l.dataTypes);
            return typeof v == "function" ? v(E) : v != null && v.length ? E.length === 0 ? !1 : E.every(y => v.some(p => y.includes(p))) : !0
        }
          , h = E => {
            const v = Array.from(E ?? []).map(_ => _.type)
              , y = d(v)
              , p = c || E.length <= 1;
            return y && p
        }
          , g = () => /^(?:(?!chrome|android).)*safari/i.test(navigator.userAgent) && !("chrome"in window)
          , m = (E, v) => {
            var y, p, _, S, O, C;
            const x = (y = E.dataTransfer) == null ? void 0 : y.items;
            if (a = (p = x && h(x)) != null ? p : !1,
            u && E.preventDefault(),
            !g() && !a) {
                E.dataTransfer && (E.dataTransfer.dropEffect = "none");
                return
            }
            E.preventDefault(),
            E.dataTransfer && (E.dataTransfer.dropEffect = "copy");
            const A = f(E);
            switch (v) {
            case "enter":
                i += 1,
                o.value = !0,
                (_ = l.onEnter) == null || _.call(l, null, E);
                break;
            case "over":
                (S = l.onOver) == null || S.call(l, null, E);
                break;
            case "leave":
                i -= 1,
                i === 0 && (o.value = !1),
                (O = l.onLeave) == null || O.call(l, null, E);
                break;
            case "drop":
                i = 0,
                o.value = !1,
                a && (s.value = A,
                (C = l.onDrop) == null || C.call(l, A, E));
                break
            }
        }
        ;
        Ge(e, "dragenter", E => m(E, "enter")),
        Ge(e, "dragover", E => m(E, "over")),
        Ge(e, "dragleave", E => m(E, "leave")),
        Ge(e, "drop", E => m(E, "drop"))
    }
    return {
        files: s,
        isOverDropZone: o
    }
}
function pp(e, t, n={}) {
    const {window: r=Zt, ...o} = n;
    let s;
    const i = Vr( () => r && "ResizeObserver"in r)
      , a = () => {
        s && (s.disconnect(),
        s = void 0)
    }
      , l = ne( () => {
        const f = ie(e);
        return Array.isArray(f) ? f.map(d => ut(d)) : [ut(f)]
    }
    )
      , c = me(l, f => {
        if (a(),
        i.value && r) {
            s = new ResizeObserver(t);
            for (const d of f)
                d && s.observe(d, o)
        }
    }
    , {
        immediate: !0,
        flush: "post"
    })
      , u = () => {
        a(),
        c()
    }
    ;
    return Nt(u),
    {
        isSupported: i,
        stop: u
    }
}
function pL(e, t={}) {
    const {reset: n=!0, windowResize: r=!0, windowScroll: o=!0, immediate: s=!0, updateTiming: i="sync"} = t
      , a = ae(0)
      , l = ae(0)
      , c = ae(0)
      , u = ae(0)
      , f = ae(0)
      , d = ae(0)
      , h = ae(0)
      , g = ae(0);
    function m() {
        const v = ut(e);
        if (!v) {
            n && (a.value = 0,
            l.value = 0,
            c.value = 0,
            u.value = 0,
            f.value = 0,
            d.value = 0,
            h.value = 0,
            g.value = 0);
            return
        }
        const y = v.getBoundingClientRect();
        a.value = y.height,
        l.value = y.bottom,
        c.value = y.left,
        u.value = y.right,
        f.value = y.top,
        d.value = y.width,
        h.value = y.x,
        g.value = y.y
    }
    function E() {
        i === "sync" ? m() : i === "next-frame" && requestAnimationFrame( () => m())
    }
    return pp(e, E),
    me( () => ut(e), v => !v && E()),
    hp(e, E, {
        attributeFilter: ["style", "class"]
    }),
    o && Ge("scroll", E, {
        capture: !0,
        passive: !0
    }),
    r && Ge("resize", E, {
        passive: !0
    }),
    $r( () => {
        s && E()
    }
    ),
    {
        height: a,
        bottom: l,
        left: c,
        right: u,
        top: f,
        width: d,
        x: h,
        y: g,
        update: E
    }
}
function mL(e, t={
    width: 0,
    height: 0
}, n={}) {
    const {window: r=Zt, box: o="content-box"} = n
      , s = ne( () => {
        var f, d;
        return (d = (f = ut(e)) == null ? void 0 : f.namespaceURI) == null ? void 0 : d.includes("svg")
    }
    )
      , i = ae(t.width)
      , a = ae(t.height)
      , {stop: l} = pp(e, ([f]) => {
        const d = o === "border-box" ? f.borderBoxSize : o === "content-box" ? f.contentBoxSize : f.devicePixelContentBoxSize;
        if (r && s.value) {
            const h = ut(e);
            if (h) {
                const g = h.getBoundingClientRect();
                i.value = g.width,
                a.value = g.height
            }
        } else if (d) {
            const h = Jt(d);
            i.value = h.reduce( (g, {inlineSize: m}) => g + m, 0),
            a.value = h.reduce( (g, {blockSize: m}) => g + m, 0)
        } else
            i.value = f.contentRect.width,
            a.value = f.contentRect.height
    }
    , n);
    $r( () => {
        const f = ut(e);
        f && (i.value = "offsetWidth"in f ? f.offsetWidth : t.width,
        a.value = "offsetHeight"in f ? f.offsetHeight : t.height)
    }
    );
    const c = me( () => ut(e), f => {
        i.value = f ? t.width : 0,
        a.value = f ? t.height : 0
    }
    );
    function u() {
        l(),
        c()
    }
    return {
        width: i,
        height: a,
        stop: u
    }
}
function aT(e, t, n={}) {
    const {root: r, rootMargin: o="0px", threshold: s=0, window: i=Zt, immediate: a=!0} = n
      , l = Vr( () => i && "IntersectionObserver"in i)
      , c = ne( () => {
        const g = ie(e);
        return Jt(g).map(ut).filter(vl)
    }
    );
    let u = mt;
    const f = ae(a)
      , d = l.value ? me( () => [c.value, ut(r), f.value], ([g,m]) => {
        if (u(),
        !f.value || !g.length)
            return;
        const E = new IntersectionObserver(t,{
            root: ut(m),
            rootMargin: o,
            threshold: s
        });
        g.forEach(v => v && E.observe(v)),
        u = () => {
            E.disconnect(),
            u = mt
        }
    }
    , {
        immediate: a,
        flush: "post"
    }) : mt
      , h = () => {
        u(),
        d(),
        f.value = !1
    }
    ;
    return Nt(h),
    {
        isSupported: l,
        isActive: f,
        pause() {
            u(),
            f.value = !1
        },
        resume() {
            f.value = !0
        },
        stop: h
    }
}
function lT(e, t={}) {
    const {window: n=Zt, scrollTarget: r, threshold: o=0, rootMargin: s, once: i=!1} = t
      , a = ae(!1)
      , {stop: l} = aT(e, c => {
        let u = a.value
          , f = 0;
        for (const d of c)
            d.time >= f && (f = d.time,
            u = d.isIntersecting);
        a.value = u,
        i && eT(a, () => {
            l()
        }
        )
    }
    , {
        root: r,
        window: n,
        threshold: o,
        rootMargin: ie(s)
    });
    return a
}
function es(e) {
    return typeof Window < "u" && e instanceof Window ? e.document.documentElement : typeof Document < "u" && e instanceof Document ? e.documentElement : e
}
const Du = 1;
function cT(e, t={}) {
    const {throttle: n=0, idle: r=200, onStop: o=mt, onScroll: s=mt, offset: i={
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
    }, observe: a={
        mutation: !1
    }, eventListenerOptions: l={
        capture: !1,
        passive: !0
    }, behavior: c="auto", window: u=Zt, onError: f=A => {}
    } = t
      , d = typeof a == "boolean" ? {
        mutation: a
    } : a
      , h = ae(0)
      , g = ae(0)
      , m = ne({
        get() {
            return h.value
        },
        set(A) {
            v(A, void 0)
        }
    })
      , E = ne({
        get() {
            return g.value
        },
        set(A) {
            v(void 0, A)
        }
    });
    function v(A, k) {
        var H, j, Y, re;
        if (!u)
            return;
        const Q = ie(e);
        if (!Q)
            return;
        (Y = Q instanceof Document ? u.document.body : Q) == null || Y.scrollTo({
            top: (H = ie(k)) != null ? H : E.value,
            left: (j = ie(A)) != null ? j : m.value,
            behavior: ie(c)
        });
        const B = ((re = Q == null ? void 0 : Q.document) == null ? void 0 : re.documentElement) || (Q == null ? void 0 : Q.documentElement) || Q;
        m != null && (h.value = B.scrollLeft),
        E != null && (g.value = B.scrollTop)
    }
    const y = ae(!1)
      , p = wt({
        left: !0,
        right: !1,
        top: !0,
        bottom: !1
    })
      , _ = wt({
        left: !1,
        right: !1,
        top: !1,
        bottom: !1
    })
      , S = A => {
        y.value && (y.value = !1,
        _.left = !1,
        _.right = !1,
        _.top = !1,
        _.bottom = !1,
        o(A))
    }
      , O = lp(S, n + r)
      , C = A => {
        var k;
        if (!u)
            return;
        const H = ((k = A == null ? void 0 : A.document) == null ? void 0 : k.documentElement) || (A == null ? void 0 : A.documentElement) || ut(A)
          , {display: j, flexDirection: Y, direction: re} = getComputedStyle(H)
          , Q = re === "rtl" ? -1 : 1
          , B = H.scrollLeft;
        _.left = B < h.value,
        _.right = B > h.value;
        const z = Math.abs(B * Q) <= (i.left || 0)
          , q = Math.abs(B * Q) + H.clientWidth >= H.scrollWidth - (i.right || 0) - Du;
        j === "flex" && Y === "row-reverse" ? (p.left = q,
        p.right = z) : (p.left = z,
        p.right = q),
        h.value = B;
        let se = H.scrollTop;
        A === u.document && !se && (se = u.document.body.scrollTop),
        _.top = se < g.value,
        _.bottom = se > g.value;
        const Ue = Math.abs(se) <= (i.top || 0)
          , xe = Math.abs(se) + H.clientHeight >= H.scrollHeight - (i.bottom || 0) - Du;
        j === "flex" && Y === "column-reverse" ? (p.top = xe,
        p.bottom = Ue) : (p.top = Ue,
        p.bottom = xe),
        g.value = se
    }
      , x = A => {
        var k;
        if (!u)
            return;
        const H = (k = A.target.documentElement) != null ? k : A.target;
        C(H),
        y.value = !0,
        O(A),
        s(A)
    }
    ;
    return Ge(e, "scroll", n ? cp(x, n, !0, !1) : x, l),
    $r( () => {
        try {
            const A = ie(e);
            if (!A)
                return;
            C(A)
        } catch (A) {
            f(A)
        }
    }
    ),
    d != null && d.mutation && e != null && e !== u && e !== document && hp(e, () => {
        const A = ie(e);
        A && C(A)
    }
    , {
        attributes: !0,
        childList: !0,
        subtree: !0
    }),
    Ge(e, "scrollend", S, l),
    {
        x: m,
        y: E,
        isScrolling: y,
        arrivedState: p,
        directions: _,
        measure() {
            const A = ie(e);
            u && A && C(A)
        }
    }
}
function gL(e, t, n={}) {
    var r;
    const {direction: o="bottom", interval: s=100, canLoadMore: i= () => !0} = n
      , a = wt(cT(e, {
        ...n,
        offset: {
            [o]: (r = n.distance) != null ? r : 0,
            ...n.offset
        }
    }))
      , l = De()
      , c = ne( () => !!l.value)
      , u = ne( () => es(ie(e)))
      , f = lT(u);
    function d() {
        if (a.measure(),
        !u.value || !f.value || !i(u.value))
            return;
        const {scrollHeight: g, clientHeight: m, scrollWidth: E, clientWidth: v} = u.value
          , y = o === "bottom" || o === "top" ? g <= m : E <= v;
        (a.arrivedState[o] || y) && (l.value || (l.value = Promise.all([t(a), new Promise(p => setTimeout(p, s))]).finally( () => {
            l.value = null,
            kn( () => d())
        }
        )))
    }
    const h = me( () => [a.arrivedState[o], f.value], d, {
        immediate: !0
    });
    return up(h),
    {
        isLoading: c,
        reset() {
            kn( () => d())
        }
    }
}
function _L(e, t=mt, n={}) {
    const {immediate: r=!0, manual: o=!1, type: s="text/javascript", async: i=!0, crossOrigin: a, referrerPolicy: l, noModule: c, defer: u, document: f=tT, attrs: d={}, nonce: h=void 0} = n
      , g = ae(null);
    let m = null;
    const E = p => new Promise( (_, S) => {
        const O = k => (g.value = k,
        _(k),
        k);
        if (!f) {
            _(!1);
            return
        }
        let C = !1
          , x = f.querySelector(`script[src="${ie(e)}"]`);
        x ? x.hasAttribute("data-loaded") && O(x) : (x = f.createElement("script"),
        x.type = s,
        x.async = i,
        x.src = ie(e),
        u && (x.defer = u),
        a && (x.crossOrigin = a),
        c && (x.noModule = c),
        l && (x.referrerPolicy = l),
        h && (x.nonce = h),
        Object.entries(d).forEach( ([k,H]) => x == null ? void 0 : x.setAttribute(k, H)),
        C = !0);
        const A = {
            passive: !0
        };
        Ge(x, "error", k => S(k), A),
        Ge(x, "abort", k => S(k), A),
        Ge(x, "load", () => {
            x.setAttribute("data-loaded", "true"),
            t(x),
            O(x)
        }
        , A),
        C && (x = f.head.appendChild(x)),
        p || O(x)
    }
    )
      , v = (p=!0) => (m || (m = E(p)),
    m)
      , y = () => {
        if (!f)
            return;
        m = null,
        g.value && (g.value = null);
        const p = f.querySelector(`script[src="${ie(e)}"]`);
        p && f.head.removeChild(p)
    }
    ;
    return r && !o && $r(v),
    o || up(y),
    {
        scriptTag: g,
        load: v,
        unload: y
    }
}
function mp(e) {
    const t = window.getComputedStyle(e);
    if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight)
        return !0;
    {
        const n = e.parentNode;
        return !n || n.tagName === "BODY" ? !1 : mp(n)
    }
}
function uT(e) {
    const t = e || window.event
      , n = t.target;
    return mp(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.preventDefault(),
    !1)
}
const Ci = new WeakMap;
function vL(e, t=!1) {
    const n = ae(t);
    let r = null
      , o = "";
    me(sp(e), a => {
        const l = es(ie(a));
        if (l) {
            const c = l;
            if (Ci.get(c) || Ci.set(c, c.style.overflow),
            c.style.overflow !== "hidden" && (o = c.style.overflow),
            c.style.overflow === "hidden")
                return n.value = !0;
            if (n.value)
                return c.style.overflow = "hidden"
        }
    }
    , {
        immediate: !0
    });
    const s = () => {
        const a = es(ie(e));
        !a || n.value || (Rs && (r = Ge(a, "touchmove", l => {
            uT(l)
        }
        , {
            passive: !1
        })),
        a.style.overflow = "hidden",
        n.value = !0)
    }
      , i = () => {
        const a = es(ie(e));
        !a || !n.value || (Rs && (r == null || r()),
        a.style.overflow = o,
        Ci.delete(a),
        n.value = !1)
    }
    ;
    return Nt(i),
    ne({
        get() {
            return n.value
        },
        set(a) {
            a ? s() : i()
        }
    })
}
function fT(e) {
    var t;
    const n = (t = e.rangeCount) != null ? t : 0;
    return Array.from({
        length: n
    }, (r, o) => e.getRangeAt(o))
}
function yL(e={}) {
    const {window: t=Zt} = e
      , n = De(null)
      , r = ne( () => {
        var a, l;
        return (l = (a = n.value) == null ? void 0 : a.toString()) != null ? l : ""
    }
    )
      , o = ne( () => n.value ? fT(n.value) : [])
      , s = ne( () => o.value.map(a => a.getBoundingClientRect()));
    function i() {
        n.value = null,
        t && (n.value = t.getSelection())
    }
    return t && Ge(t.document, "selectionchange", i, {
        passive: !0
    }),
    {
        text: r,
        rects: s,
        ranges: o,
        selection: n
    }
}
function bL(e, t, n, r={}) {
    var o, s, i;
    const {clone: a=!1, passive: l=!1, eventName: c, deep: u=!1, defaultValue: f, shouldEmit: d} = r
      , h = Me()
      , g = n || (h == null ? void 0 : h.emit) || ((o = h == null ? void 0 : h.$emit) == null ? void 0 : o.bind(h)) || ((i = (s = h == null ? void 0 : h.proxy) == null ? void 0 : s.$emit) == null ? void 0 : i.bind(h == null ? void 0 : h.proxy));
    let m = c;
    m = m || `update:${t.toString()}`;
    const E = p => a ? typeof a == "function" ? a(p) : iT(p) : p
      , v = () => Kw(e[t]) ? E(e[t]) : f
      , y = p => {
        d ? d(p) && g(m, p) : g(m, p)
    }
    ;
    if (l) {
        const p = v()
          , _ = De(p);
        let S = !1;
        return me( () => e[t], O => {
            S || (S = !0,
            _.value = E(O),
            kn( () => S = !1))
        }
        ),
        me(_, O => {
            !S && (O !== e[t] || u) && y(O)
        }
        , {
            deep: u
        }),
        _
    } else
        return ne({
            get() {
                return v()
            },
            set(p) {
                y(p)
            }
        })
}
function EL(e={}) {
    const {window: t=Zt, initialWidth: n=Number.POSITIVE_INFINITY, initialHeight: r=Number.POSITIVE_INFINITY, listenOrientation: o=!0, includeScrollbar: s=!0, type: i="inner"} = e
      , a = ae(n)
      , l = ae(r)
      , c = () => {
        if (t)
            if (i === "outer")
                a.value = t.outerWidth,
                l.value = t.outerHeight;
            else if (i === "visual" && t.visualViewport) {
                const {width: f, height: d, scale: h} = t.visualViewport;
                a.value = Math.round(f * h),
                l.value = Math.round(d * h)
            } else
                s ? (a.value = t.innerWidth,
                l.value = t.innerHeight) : (a.value = t.document.documentElement.clientWidth,
                l.value = t.document.documentElement.clientHeight)
    }
    ;
    c(),
    $r(c);
    const u = {
        passive: !0
    };
    if (Ge("resize", c, u),
    t && i === "visual" && t.visualViewport && Ge(t.visualViewport, "resize", c, u),
    o) {
        const f = sT("(orientation: portrait)");
        me(f, () => c())
    }
    return {
        width: a,
        height: l
    }
}
const wL = Mr({
    name: "i18n:plugin:switch-locale-path-ssr",
    dependsOn: ["i18n:plugin"],
    setup(e) {
        const t = be(e._id);
        if (t.$config.public.i18n.experimental.switchLocalePathLinkSSR !== !0)
            return;
        const n = rp()
          , r = new RegExp([`<!--${tu}-\\[(\\w+)\\]-->`, ".+?", `<!--/${tu}-->`].join(""),"g");
        t.hook("app:rendered", o => {
            var s;
            ((s = o.renderResult) == null ? void 0 : s.html) != null && (o.renderResult.html = o.renderResult.html.replaceAll(r, (i, a) => i.replace(/href="([^"]+)"/, `href="${encodeURI(n(a ?? ""))}"`)))
        }
        )
    }
})
  , TL = Mr({
    name: "i18n:plugin:route-locale-detect",
    dependsOn: ["i18n:plugin"],
    async setup(e) {
        let t, n;
        const r = be(e._id)
          , o = r.$router.currentRoute;
        async function s(a) {
            let l = NE(r, a, r._vueI18n.__localeFromRoute(a), Oe(r.$i18n.locale), r.$i18n.getLocaleCookie());
            if (r._vueI18n.__firstAccess) {
                r._vueI18n.__setLocale(l);
                const u = Sh(Oe(r._vueI18n.global.fallbackLocale), [l]);
                await Promise.all(u.map(f => r.$i18n.loadLocaleMessages(f))),
                await r.$i18n.loadLocaleMessages(l)
            }
            return await r.runWithContext( () => Ah(r, l, r._vueI18n.__firstAccess)) && (l = Oe(r.$i18n.locale)),
            l
        }
        [t,n] = Qr( () => s(o.value)),
        await t,
        n(),
        av("locale-changing", async (a, l) => {
            let c, u;
            const f = ([c,u] = Qr( () => r.runWithContext( () => s(a))),
            c = await c,
            u(),
            c)
              , d = ([c,u] = Qr( () => r.runWithContext( () => Rh({
                to: a,
                nuxtApp: r,
                from: l,
                locale: f,
                routeLocale: r._vueI18n.__localeFromRoute(a)
            }, !0))),
            c = await c,
            u(),
            c);
            return r._vueI18n.__firstAccess = !1,
            [c,u] = Qr( () => r.runWithContext( () => Oh({
                nuxt: r,
                redirectPath: d,
                locale: f,
                route: a
            }))),
            c = await c,
            u(),
            c
        }
        , {
            global: !0
        })
    }
});
function dT(e, {extendComposer: t, extendComposerInstance: n}) {
    const r = So()
      , o = e.install.bind(e);
    e.install = (s, ...i) => {
        const a = Ce({}, i[0]);
        a.__composerExtend = c => (n(c, lr(e)),
        () => {}
        ),
        e.mode === "legacy" && (a.__vueI18nExtend = c => (n(c, lr(c)),
        () => {}
        )),
        Reflect.apply(o, e, [s, a]);
        const l = lr(e);
        if (r.run( () => {
            t(l),
            e.mode === "legacy" && wh(e.global) && n(e.global, lr(e.global))
        }
        ),
        e.mode === "composition" && s.config.globalProperties.$i18n != null && n(s.config.globalProperties.$i18n, l),
        s.unmount) {
            const c = s.unmount.bind(s);
            s.unmount = () => {
                r.stop(),
                c()
            }
        }
    }
}
const SL = Mr({
    name: "i18n:plugin",
    parallel: dE,
    async setup(e) {
        var f;
        let t, n;
        const r = be(e._id);
        Object.defineProperty(e.versions, "nuxtI18n", {
            get: () => "9.5.6"
        });
        const o = r.$config.public.i18n
          , s = SE(o);
        TE(o, s),
        r.$config.public.i18n.defaultLocale = s;
        const i = {
            ...o,
            defaultLocale: s,
            baseUrl: jE(r)
        }
          , a = ([t,n] = Qr( () => LE(uE, be())),
        t = await t,
        n(),
        t);
        a.messages || (a.messages = {}),
        a.fallbackLocale ?? (a.fallbackLocale = !1),
        s && (a.locale = s);
        for (const d of Pn)
            (f = a.messages)[d] ?? (f[d] = {});
        const l = Iw(a);
        r._vueI18n = l,
        l.__localeFromRoute = yE(),
        l.__firstAccess = !0,
        l.__setLocale = d => {
            const h = Ls(l);
            ge(h.locale) ? h.locale.value = d : h.locale = d
        }
        ;
        const c = $E()
          , u = Fr();
        return dT(l, {
            extendComposer(d) {
                const h = De(i.locales);
                d.locales = ne( () => h.value);
                const g = De(Pn);
                d.localeCodes = ne( () => g.value);
                const m = De(i.baseUrl());
                d.baseUrl = ne( () => m.value),
                me(d.locale, () => m.value = i.baseUrl()),
                d.strategy = i.strategy,
                d.localeProperties = ne( () => Pr.find(E => E.code === d.locale.value) || {
                    code: d.locale.value
                }),
                d.setLocale = async E => {
                    if (await Ah(r, E, l.__firstAccess),
                    d.strategy === "no_prefix") {
                        await d.loadLocaleMessages(E),
                        l.__setLocale(E);
                        return
                    }
                    const v = r.$router.currentRoute.value
                      , y = await r.runWithContext( () => Rh({
                        to: v,
                        nuxtApp: r,
                        locale: E,
                        routeLocale: l.__localeFromRoute(v)
                    }));
                    await r.runWithContext( () => Oh({
                        nuxt: r,
                        redirectPath: y,
                        locale: E,
                        route: v
                    }, !0))
                }
                ,
                d.loadLocaleMessages = async E => await va(E, ga, d.mergeLocaleMessage.bind(d), r),
                d.differentDomains = i.differentDomains,
                d.defaultLocale = i.defaultLocale,
                d.getBrowserLocale = () => FE(),
                d.getLocaleCookie = () => VE(c, u, d.defaultLocale),
                d.setLocaleCookie = E => {
                    !u || !u.useCookie || (c.value = E)
                }
                ,
                d.onBeforeLanguageSwitch = (E, v, y, p) => r.callHook("i18n:beforeLocaleSwitch", {
                    oldLocale: E,
                    newLocale: v,
                    initialSetup: y,
                    context: p
                }),
                d.onLanguageSwitched = (E, v) => r.callHook("i18n:localeSwitched", {
                    oldLocale: E,
                    newLocale: v
                }),
                d.finalizePendingLocaleChange = async () => {
                    var E;
                    l.__pendingLocale && (l.__setLocale(l.__pendingLocale),
                    (E = l.__resolvePendingLocalePromise) == null || E.call(l),
                    l.__pendingLocale = void 0)
                }
                ,
                d.waitForPendingLocaleChange = async () => {
                    l.__pendingLocale && l.__pendingLocalePromise && await l.__pendingLocalePromise
                }
            },
            extendComposerInstance(d, h) {
                const g = [["locales", () => h.locales], ["localeCodes", () => h.localeCodes], ["baseUrl", () => h.baseUrl], ["strategy", () => h.strategy], ["localeProperties", () => h.localeProperties], ["setLocale", () => async m => Reflect.apply(h.setLocale, h, [m])], ["loadLocaleMessages", () => async m => Reflect.apply(h.loadLocaleMessages, h, [m])], ["differentDomains", () => h.differentDomains], ["defaultLocale", () => h.defaultLocale], ["getBrowserLocale", () => () => Reflect.apply(h.getBrowserLocale, h, [])], ["getLocaleCookie", () => () => Reflect.apply(h.getLocaleCookie, h, [])], ["setLocaleCookie", () => m => Reflect.apply(h.setLocaleCookie, h, [m])], ["onBeforeLanguageSwitch", () => (m, E, v, y) => Reflect.apply(h.onBeforeLanguageSwitch, h, [m, E, v, y])], ["onLanguageSwitched", () => (m, E) => Reflect.apply(h.onLanguageSwitched, h, [m, E])], ["finalizePendingLocaleChange", () => () => Reflect.apply(h.finalizePendingLocaleChange, h, [])], ["waitForPendingLocaleChange", () => () => Reflect.apply(h.waitForPendingLocaleChange, h, [])]];
                for (const [m,E] of g)
                    Object.defineProperty(d, m, {
                        get: E
                    })
            }
        }),
        r.vueApp.use(l),
        Object.defineProperty(r, "$i18n", {
            get: () => Ls(l)
        }),
        {
            provide: {
                localeHead: xn(UE),
                localePath: Uw(),
                localeRoute: Ww(),
                getRouteBaseName: Hw(),
                switchLocalePath: rp(),
                resolveRoute: xn(ul),
                localeLocation: Bw()
            }
        }
    }
});
function hT(e, t) {
    if (e == null)
        return;
    let n = e;
    for (let r = 0; r < t.length; r++) {
        if (n === void 0 || n[t[r]] === void 0)
            return;
        if (n === null || n[t[r]] === null)
            return null;
        n = n[t[r]]
    }
    return n
}
function bl(e, t, n) {
    if (n.length === 0)
        return t;
    const r = n[0];
    return n.length > 1 && (t = bl(typeof e != "object" || e === null || !Object.prototype.hasOwnProperty.call(e, r) ? Number.isInteger(Number(n[1])) ? [] : {} : e[r], t, Array.prototype.slice.call(n, 1))),
    Number.isInteger(Number(r)) && Array.isArray(e) ? e.slice()[r] : Object.assign({}, e, {
        [r]: t
    })
}
function gp(e, t) {
    if (e == null || t.length === 0)
        return e;
    if (t.length === 1) {
        if (e == null)
            return e;
        if (Number.isInteger(t[0]) && Array.isArray(e))
            return Array.prototype.slice.call(e, 0).splice(t[0], 1);
        const n = {};
        for (const r in e)
            n[r] = e[r];
        return delete n[t[0]],
        n
    }
    if (e[t[0]] == null) {
        if (Number.isInteger(t[0]) && Array.isArray(e))
            return Array.prototype.concat.call([], e);
        const n = {};
        for (const r in e)
            n[r] = e[r];
        return n
    }
    return bl(e, gp(e[t[0]], Array.prototype.slice.call(t, 1)), [t[0]])
}
function _p(e, t) {
    return t.map(n => n.split(".")).map(n => [n, hT(e, n)]).filter(n => n[1] !== void 0).reduce( (n, r) => bl(n, r[1], r[0]), {})
}
function vp(e, t) {
    return t.map(n => n.split(".")).reduce( (n, r) => gp(n, r), e)
}
function xu(e, {storage: t, serializer: n, key: r, debug: o, pick: s, omit: i, beforeHydrate: a, afterHydrate: l}, c, u=!0) {
    try {
        u && (a == null || a(c));
        const f = t.getItem(r);
        if (f) {
            const d = n.deserialize(f)
              , h = s ? _p(d, s) : d
              , g = i ? vp(h, i) : h;
            e.$patch(g)
        }
        u && (l == null || l(c))
    } catch {}
}
function ju(e, {storage: t, serializer: n, key: r, debug: o, pick: s, omit: i}) {
    try {
        const a = s ? _p(e, s) : e
          , l = i ? vp(a, i) : a
          , c = n.serialize(l);
        t.setItem(r, c)
    } catch {}
}
function pT(e, t) {
    return typeof e == "function" ? e(t) : typeof e == "string" ? e : t
}
function mT(e, t, n) {
    const {pinia: r, store: o, options: {persist: s=n}} = e;
    if (!s)
        return;
    // v8 ignore if -- @preserve
    if (!(o.$id in r.state.value)) {
        const l = r._s.get(o.$id.replace("__hot:", ""));
        l && Promise.resolve().then( () => l.$persist());
        return
    }
    const a = (Array.isArray(s) ? s : s === !0 ? [{}] : [s]).map(t);
    o.$hydrate = ({runHooks: l=!0}={}) => {
        a.forEach(c => {
            xu(o, c, e, l)
        }
        )
    }
    ,
    o.$persist = () => {
        a.forEach(l => {
            ju(o.$state, l)
        }
        )
    }
    ,
    a.forEach(l => {
        xu(o, l, e),
        o.$subscribe( (c, u) => ju(u, l), {
            detached: !0
        })
    }
    )
}
function gT(e) {
    const n = Dn().public.piniaPluginPersistedstate;
    mT(e, r => {
        const o = pT(r.key, e.store.$id);
        return {
            key: n.key ? n.key.replace(/%id/g, o) : o,
            debug: r.debug ?? n.debug ?? !1,
            serializer: r.serializer ?? {
                serialize: s => JSON.stringify(s),
                deserialize: s => JSON.parse(s)
            },
            storage: r.storage ?? (n.storage ? n.storage === "cookies" ? Si.cookies(n.cookieOptions) : Si[n.storage]() : Si.cookies()),
            beforeHydrate: r.beforeHydrate,
            afterHydrate: r.afterHydrate,
            pick: r.pick,
            omit: r.omit
        }
    }
    , n.auto ?? !1)
}
const LL = Mr({
    name: "pinia-plugin-persistedstate",
    setup({$pinia: e}) {
        e.use(gT)
    }
});
function _T(e, t) {
    const n = e.hooks ?? {};
    let r;
    for (r in n) {
        const o = n[r];
        o !== void 0 && t.addHook(r, o)
    }
}
function yp() {
    return Op()
}
function vT(e={}, t=yp) {
    const n = t();
    _T(e, n);
    const r = function(i) {
        const a = i.value;
        if (i.oldValue === a)
            return;
        const l = `${a}`
          , c = i.arg
          , u = e.namedConfigurations
          , f = e.default ?? {};
        return u && c !== void 0 ? n.sanitize(l, u[c] ?? f) : n.sanitize(l, f)
    }
      , o = function(i, a) {
        const l = r(a);
        l !== void 0 && (i.innerHTML = l)
    }
      , s = {
        mounted: o,
        updated: o
    };
    return e.enableSSRPropsSupport ? {
        ...s,
        getSSRProps(i) {
            return {
                innerHTML: r(i)
            }
        }
    } : s
}
const AL = {
    install(e, t={}, n=yp) {
        e.directive("dompurify-html", vT(t, n))
    }
};
/*!
 * perfect-scrollbar v1.5.6
 * Copyright 2024 Hyunje Jun, MDBootstrap and Contributors
 * Licensed under MIT
 */
function Xt(e) {
    return getComputedStyle(e)
}
function lt(e, t) {
    for (var n in t) {
        var r = t[n];
        typeof r == "number" && (r = r + "px"),
        e.style[n] = r
    }
    return e
}
function Xo(e) {
    var t = document.createElement("div");
    return t.className = e,
    t
}
var Mu = typeof Element < "u" && (Element.prototype.matches || Element.prototype.webkitMatchesSelector || Element.prototype.mozMatchesSelector || Element.prototype.msMatchesSelector);
function Rn(e, t) {
    if (!Mu)
        throw new Error("No element matching method supported");
    return Mu.call(e, t)
}
function cr(e) {
    e.remove ? e.remove() : e.parentNode && e.parentNode.removeChild(e)
}
function Fu(e, t) {
    return Array.prototype.filter.call(e.children, function(n) {
        return Rn(n, t)
    })
}
var Fe = {
    main: "ps",
    rtl: "ps__rtl",
    element: {
        thumb: function(e) {
            return "ps__thumb-" + e
        },
        rail: function(e) {
            return "ps__rail-" + e
        },
        consuming: "ps__child--consume"
    },
    state: {
        focus: "ps--focus",
        clicking: "ps--clicking",
        active: function(e) {
            return "ps--active-" + e
        },
        scrolling: function(e) {
            return "ps--scrolling-" + e
        }
    }
}
  , bp = {
    x: null,
    y: null
};
function Ep(e, t) {
    var n = e.element.classList
      , r = Fe.state.scrolling(t);
    n.contains(r) ? clearTimeout(bp[t]) : n.add(r)
}
function wp(e, t) {
    bp[t] = setTimeout(function() {
        return e.isAlive && e.element.classList.remove(Fe.state.scrolling(t))
    }, e.settings.scrollingThreshold)
}
function yT(e, t) {
    Ep(e, t),
    wp(e, t)
}
var Co = function(t) {
    this.element = t,
    this.handlers = {}
}
  , Tp = {
    isEmpty: {
        configurable: !0
    }
};
Co.prototype.bind = function(t, n) {
    typeof this.handlers[t] > "u" && (this.handlers[t] = []),
    this.handlers[t].push(n),
    this.element.addEventListener(t, n, !1)
}
;
Co.prototype.unbind = function(t, n) {
    var r = this;
    this.handlers[t] = this.handlers[t].filter(function(o) {
        return n && o !== n ? !0 : (r.element.removeEventListener(t, o, !1),
        !1)
    })
}
;
Co.prototype.unbindAll = function() {
    for (var t in this.handlers)
        this.unbind(t)
}
;
Tp.isEmpty.get = function() {
    var e = this;
    return Object.keys(this.handlers).every(function(t) {
        return e.handlers[t].length === 0
    })
}
;
Object.defineProperties(Co.prototype, Tp);
var Hr = function() {
    this.eventElements = []
};
Hr.prototype.eventElement = function(t) {
    var n = this.eventElements.filter(function(r) {
        return r.element === t
    })[0];
    return n || (n = new Co(t),
    this.eventElements.push(n)),
    n
}
;
Hr.prototype.bind = function(t, n, r) {
    this.eventElement(t).bind(n, r)
}
;
Hr.prototype.unbind = function(t, n, r) {
    var o = this.eventElement(t);
    o.unbind(n, r),
    o.isEmpty && this.eventElements.splice(this.eventElements.indexOf(o), 1)
}
;
Hr.prototype.unbindAll = function() {
    this.eventElements.forEach(function(t) {
        return t.unbindAll()
    }),
    this.eventElements = []
}
;
Hr.prototype.once = function(t, n, r) {
    var o = this.eventElement(t)
      , s = function(i) {
        o.unbind(n, s),
        r(i)
    };
    o.bind(n, s)
}
;
function Go(e) {
    if (typeof window.CustomEvent == "function")
        return new CustomEvent(e);
    var t = document.createEvent("CustomEvent");
    return t.initCustomEvent(e, !1, !1, void 0),
    t
}
function Os(e, t, n, r, o) {
    r === void 0 && (r = !0),
    o === void 0 && (o = !1);
    var s;
    if (t === "top")
        s = ["contentHeight", "containerHeight", "scrollTop", "y", "up", "down"];
    else if (t === "left")
        s = ["contentWidth", "containerWidth", "scrollLeft", "x", "left", "right"];
    else
        throw new Error("A proper axis should be provided");
    bT(e, n, s, r, o)
}
function bT(e, t, n, r, o) {
    var s = n[0]
      , i = n[1]
      , a = n[2]
      , l = n[3]
      , c = n[4]
      , u = n[5];
    r === void 0 && (r = !0),
    o === void 0 && (o = !1);
    var f = e.element;
    e.reach[l] = null,
    f[a] < 1 && (e.reach[l] = "start"),
    f[a] > e[s] - e[i] - 1 && (e.reach[l] = "end"),
    t && (f.dispatchEvent(Go("ps-scroll-" + l)),
    t < 0 ? f.dispatchEvent(Go("ps-scroll-" + c)) : t > 0 && f.dispatchEvent(Go("ps-scroll-" + u)),
    r && yT(e, l)),
    e.reach[l] && (t || o) && f.dispatchEvent(Go("ps-" + l + "-reach-" + e.reach[l]))
}
function Pe(e) {
    return parseInt(e, 10) || 0
}
function ET(e) {
    return Rn(e, "input,[contenteditable]") || Rn(e, "select,[contenteditable]") || Rn(e, "textarea,[contenteditable]") || Rn(e, "button,[contenteditable]")
}
function wT(e) {
    var t = Xt(e);
    return Pe(t.width) + Pe(t.paddingLeft) + Pe(t.paddingRight) + Pe(t.borderLeftWidth) + Pe(t.borderRightWidth)
}
var sr = {
    isWebKit: typeof document < "u" && "WebkitAppearance"in document.documentElement.style,
    supportsTouch: typeof window < "u" && ("ontouchstart"in window || "maxTouchPoints"in window.navigator && window.navigator.maxTouchPoints > 0 || window.DocumentTouch && document instanceof window.DocumentTouch),
    supportsIePointer: typeof navigator < "u" && navigator.msMaxTouchPoints,
    isChrome: typeof navigator < "u" && /Chrome/i.test(navigator && navigator.userAgent)
};
function pn(e) {
    var t = e.element
      , n = Math.floor(t.scrollTop)
      , r = t.getBoundingClientRect();
    e.containerWidth = Math.floor(r.width),
    e.containerHeight = Math.floor(r.height),
    e.contentWidth = t.scrollWidth,
    e.contentHeight = t.scrollHeight,
    t.contains(e.scrollbarXRail) || (Fu(t, Fe.element.rail("x")).forEach(function(o) {
        return cr(o)
    }),
    t.appendChild(e.scrollbarXRail)),
    t.contains(e.scrollbarYRail) || (Fu(t, Fe.element.rail("y")).forEach(function(o) {
        return cr(o)
    }),
    t.appendChild(e.scrollbarYRail)),
    !e.settings.suppressScrollX && e.containerWidth + e.settings.scrollXMarginOffset < e.contentWidth ? (e.scrollbarXActive = !0,
    e.railXWidth = e.containerWidth - e.railXMarginWidth,
    e.railXRatio = e.containerWidth / e.railXWidth,
    e.scrollbarXWidth = $u(e, Pe(e.railXWidth * e.containerWidth / e.contentWidth)),
    e.scrollbarXLeft = Pe((e.negativeScrollAdjustment + t.scrollLeft) * (e.railXWidth - e.scrollbarXWidth) / (e.contentWidth - e.containerWidth))) : e.scrollbarXActive = !1,
    !e.settings.suppressScrollY && e.containerHeight + e.settings.scrollYMarginOffset < e.contentHeight ? (e.scrollbarYActive = !0,
    e.railYHeight = e.containerHeight - e.railYMarginHeight,
    e.railYRatio = e.containerHeight / e.railYHeight,
    e.scrollbarYHeight = $u(e, Pe(e.railYHeight * e.containerHeight / e.contentHeight)),
    e.scrollbarYTop = Pe(n * (e.railYHeight - e.scrollbarYHeight) / (e.contentHeight - e.containerHeight))) : e.scrollbarYActive = !1,
    e.scrollbarXLeft >= e.railXWidth - e.scrollbarXWidth && (e.scrollbarXLeft = e.railXWidth - e.scrollbarXWidth),
    e.scrollbarYTop >= e.railYHeight - e.scrollbarYHeight && (e.scrollbarYTop = e.railYHeight - e.scrollbarYHeight),
    TT(t, e),
    e.scrollbarXActive ? t.classList.add(Fe.state.active("x")) : (t.classList.remove(Fe.state.active("x")),
    e.scrollbarXWidth = 0,
    e.scrollbarXLeft = 0,
    t.scrollLeft = e.isRtl === !0 ? e.contentWidth : 0),
    e.scrollbarYActive ? t.classList.add(Fe.state.active("y")) : (t.classList.remove(Fe.state.active("y")),
    e.scrollbarYHeight = 0,
    e.scrollbarYTop = 0,
    t.scrollTop = 0)
}
function $u(e, t) {
    return e.settings.minScrollbarLength && (t = Math.max(t, e.settings.minScrollbarLength)),
    e.settings.maxScrollbarLength && (t = Math.min(t, e.settings.maxScrollbarLength)),
    t
}
function TT(e, t) {
    var n = {
        width: t.railXWidth
    }
      , r = Math.floor(e.scrollTop);
    t.isRtl ? n.left = t.negativeScrollAdjustment + e.scrollLeft + t.containerWidth - t.contentWidth : n.left = e.scrollLeft,
    t.isScrollbarXUsingBottom ? n.bottom = t.scrollbarXBottom - r : n.top = t.scrollbarXTop + r,
    lt(t.scrollbarXRail, n);
    var o = {
        top: r,
        height: t.railYHeight
    };
    t.isScrollbarYUsingRight ? t.isRtl ? o.right = t.contentWidth - (t.negativeScrollAdjustment + e.scrollLeft) - t.scrollbarYRight - t.scrollbarYOuterWidth - 9 : o.right = t.scrollbarYRight - e.scrollLeft : t.isRtl ? o.left = t.negativeScrollAdjustment + e.scrollLeft + t.containerWidth * 2 - t.contentWidth - t.scrollbarYLeft - t.scrollbarYOuterWidth : o.left = t.scrollbarYLeft + e.scrollLeft,
    lt(t.scrollbarYRail, o),
    lt(t.scrollbarX, {
        left: t.scrollbarXLeft,
        width: t.scrollbarXWidth - t.railBorderXWidth
    }),
    lt(t.scrollbarY, {
        top: t.scrollbarYTop,
        height: t.scrollbarYHeight - t.railBorderYWidth
    })
}
function ST(e) {
    e.event.bind(e.scrollbarY, "mousedown", function(t) {
        return t.stopPropagation()
    }),
    e.event.bind(e.scrollbarYRail, "mousedown", function(t) {
        var n = t.pageY - window.pageYOffset - e.scrollbarYRail.getBoundingClientRect().top
          , r = n > e.scrollbarYTop ? 1 : -1;
        e.element.scrollTop += r * e.containerHeight,
        pn(e),
        t.stopPropagation()
    }),
    e.event.bind(e.scrollbarX, "mousedown", function(t) {
        return t.stopPropagation()
    }),
    e.event.bind(e.scrollbarXRail, "mousedown", function(t) {
        var n = t.pageX - window.pageXOffset - e.scrollbarXRail.getBoundingClientRect().left
          , r = n > e.scrollbarXLeft ? 1 : -1;
        e.element.scrollLeft += r * e.containerWidth,
        pn(e),
        t.stopPropagation()
    })
}
var qo = null;
function LT(e) {
    Vu(e, ["containerHeight", "contentHeight", "pageY", "railYHeight", "scrollbarY", "scrollbarYHeight", "scrollTop", "y", "scrollbarYRail"]),
    Vu(e, ["containerWidth", "contentWidth", "pageX", "railXWidth", "scrollbarX", "scrollbarXWidth", "scrollLeft", "x", "scrollbarXRail"])
}
function Vu(e, t) {
    var n = t[0]
      , r = t[1]
      , o = t[2]
      , s = t[3]
      , i = t[4]
      , a = t[5]
      , l = t[6]
      , c = t[7]
      , u = t[8]
      , f = e.element
      , d = null
      , h = null
      , g = null;
    function m(y) {
        y.touches && y.touches[0] && (y[o] = y.touches[0]["page" + c.toUpperCase()]),
        qo === i && (f[l] = d + g * (y[o] - h),
        Ep(e, c),
        pn(e),
        y.stopPropagation(),
        y.preventDefault())
    }
    function E() {
        wp(e, c),
        e[u].classList.remove(Fe.state.clicking),
        document.removeEventListener("mousemove", m),
        document.removeEventListener("mouseup", E),
        document.removeEventListener("touchmove", m),
        document.removeEventListener("touchend", E),
        qo = null
    }
    function v(y) {
        qo === null && (qo = i,
        d = f[l],
        y.touches && (y[o] = y.touches[0]["page" + c.toUpperCase()]),
        h = y[o],
        g = (e[r] - e[n]) / (e[s] - e[a]),
        y.touches ? (document.addEventListener("touchmove", m, {
            passive: !1
        }),
        document.addEventListener("touchend", E)) : (document.addEventListener("mousemove", m),
        document.addEventListener("mouseup", E)),
        e[u].classList.add(Fe.state.clicking)),
        y.stopPropagation(),
        y.cancelable && y.preventDefault()
    }
    e[i].addEventListener("mousedown", v),
    e[i].addEventListener("touchstart", v)
}
function AT(e) {
    var t = e.element
      , n = function() {
        return Rn(t, ":hover")
    }
      , r = function() {
        return Rn(e.scrollbarX, ":focus") || Rn(e.scrollbarY, ":focus")
    };
    function o(s, i) {
        var a = Math.floor(t.scrollTop);
        if (s === 0) {
            if (!e.scrollbarYActive)
                return !1;
            if (a === 0 && i > 0 || a >= e.contentHeight - e.containerHeight && i < 0)
                return !e.settings.wheelPropagation
        }
        var l = t.scrollLeft;
        if (i === 0) {
            if (!e.scrollbarXActive)
                return !1;
            if (l === 0 && s < 0 || l >= e.contentWidth - e.containerWidth && s > 0)
                return !e.settings.wheelPropagation
        }
        return !0
    }
    e.event.bind(e.ownerDocument, "keydown", function(s) {
        if (!(s.isDefaultPrevented && s.isDefaultPrevented() || s.defaultPrevented) && !(!n() && !r())) {
            var i = document.activeElement ? document.activeElement : e.ownerDocument.activeElement;
            if (i) {
                if (i.tagName === "IFRAME")
                    i = i.contentDocument.activeElement;
                else
                    for (; i.shadowRoot; )
                        i = i.shadowRoot.activeElement;
                if (ET(i))
                    return
            }
            var a = 0
              , l = 0;
            switch (s.which) {
            case 37:
                s.metaKey ? a = -e.contentWidth : s.altKey ? a = -e.containerWidth : a = -30;
                break;
            case 38:
                s.metaKey ? l = e.contentHeight : s.altKey ? l = e.containerHeight : l = 30;
                break;
            case 39:
                s.metaKey ? a = e.contentWidth : s.altKey ? a = e.containerWidth : a = 30;
                break;
            case 40:
                s.metaKey ? l = -e.contentHeight : s.altKey ? l = -e.containerHeight : l = -30;
                break;
            case 32:
                s.shiftKey ? l = e.containerHeight : l = -e.containerHeight;
                break;
            case 33:
                l = e.containerHeight;
                break;
            case 34:
                l = -e.containerHeight;
                break;
            case 36:
                l = e.contentHeight;
                break;
            case 35:
                l = -e.contentHeight;
                break;
            default:
                return
            }
            e.settings.suppressScrollX && a !== 0 || e.settings.suppressScrollY && l !== 0 || (t.scrollTop -= l,
            t.scrollLeft += a,
            pn(e),
            o(a, l) && s.preventDefault())
        }
    })
}
function RT(e) {
    var t = e.element;
    function n(i, a) {
        var l = Math.floor(t.scrollTop), c = t.scrollTop === 0, u = l + t.offsetHeight === t.scrollHeight, f = t.scrollLeft === 0, d = t.scrollLeft + t.offsetWidth === t.scrollWidth, h;
        return Math.abs(a) > Math.abs(i) ? h = c || u : h = f || d,
        h ? !e.settings.wheelPropagation : !0
    }
    function r(i) {
        var a = i.deltaX
          , l = -1 * i.deltaY;
        return (typeof a > "u" || typeof l > "u") && (a = -1 * i.wheelDeltaX / 6,
        l = i.wheelDeltaY / 6),
        i.deltaMode && i.deltaMode === 1 && (a *= 10,
        l *= 10),
        a !== a && l !== l && (a = 0,
        l = i.wheelDelta),
        i.shiftKey ? [-l, -a] : [a, l]
    }
    function o(i, a, l) {
        if (!sr.isWebKit && t.querySelector("select:focus"))
            return !0;
        if (!t.contains(i))
            return !1;
        for (var c = i; c && c !== t; ) {
            if (c.classList.contains(Fe.element.consuming))
                return !0;
            var u = Xt(c);
            if (l && u.overflowY.match(/(scroll|auto)/)) {
                var f = c.scrollHeight - c.clientHeight;
                if (f > 0 && (c.scrollTop > 0 && l < 0 || c.scrollTop < f && l > 0))
                    return !0
            }
            if (a && u.overflowX.match(/(scroll|auto)/)) {
                var d = c.scrollWidth - c.clientWidth;
                if (d > 0 && (c.scrollLeft > 0 && a < 0 || c.scrollLeft < d && a > 0))
                    return !0
            }
            c = c.parentNode
        }
        return !1
    }
    function s(i) {
        var a = r(i)
          , l = a[0]
          , c = a[1];
        if (!o(i.target, l, c)) {
            var u = !1;
            e.settings.useBothWheelAxes ? e.scrollbarYActive && !e.scrollbarXActive ? (c ? t.scrollTop -= c * e.settings.wheelSpeed : t.scrollTop += l * e.settings.wheelSpeed,
            u = !0) : e.scrollbarXActive && !e.scrollbarYActive && (l ? t.scrollLeft += l * e.settings.wheelSpeed : t.scrollLeft -= c * e.settings.wheelSpeed,
            u = !0) : (t.scrollTop -= c * e.settings.wheelSpeed,
            t.scrollLeft += l * e.settings.wheelSpeed),
            pn(e),
            u = u || n(l, c),
            u && !i.ctrlKey && (i.stopPropagation(),
            i.preventDefault())
        }
    }
    typeof window.onwheel < "u" ? e.event.bind(t, "wheel", s) : typeof window.onmousewheel < "u" && e.event.bind(t, "mousewheel", s)
}
function OT(e) {
    if (!sr.supportsTouch && !sr.supportsIePointer)
        return;
    var t = e.element
      , n = {
        startOffset: {},
        startTime: 0,
        speed: {},
        easingLoop: null
    };
    function r(f, d) {
        var h = Math.floor(t.scrollTop)
          , g = t.scrollLeft
          , m = Math.abs(f)
          , E = Math.abs(d);
        if (E > m) {
            if (d < 0 && h === e.contentHeight - e.containerHeight || d > 0 && h === 0)
                return window.scrollY === 0 && d > 0 && sr.isChrome
        } else if (m > E && (f < 0 && g === e.contentWidth - e.containerWidth || f > 0 && g === 0))
            return !0;
        return !0
    }
    function o(f, d) {
        t.scrollTop -= d,
        t.scrollLeft -= f,
        pn(e)
    }
    function s(f) {
        return f.targetTouches ? f.targetTouches[0] : f
    }
    function i(f) {
        return f.target === e.scrollbarX || f.target === e.scrollbarY || f.pointerType && f.pointerType === "pen" && f.buttons === 0 ? !1 : !!(f.targetTouches && f.targetTouches.length === 1 || f.pointerType && f.pointerType !== "mouse" && f.pointerType !== f.MSPOINTER_TYPE_MOUSE)
    }
    function a(f) {
        if (i(f)) {
            var d = s(f);
            n.startOffset.pageX = d.pageX,
            n.startOffset.pageY = d.pageY,
            n.startTime = new Date().getTime(),
            n.easingLoop !== null && clearInterval(n.easingLoop)
        }
    }
    function l(f, d, h) {
        if (!t.contains(f))
            return !1;
        for (var g = f; g && g !== t; ) {
            if (g.classList.contains(Fe.element.consuming))
                return !0;
            var m = Xt(g);
            if (h && m.overflowY.match(/(scroll|auto)/)) {
                var E = g.scrollHeight - g.clientHeight;
                if (E > 0 && (g.scrollTop > 0 && h < 0 || g.scrollTop < E && h > 0))
                    return !0
            }
            if (d && m.overflowX.match(/(scroll|auto)/)) {
                var v = g.scrollWidth - g.clientWidth;
                if (v > 0 && (g.scrollLeft > 0 && d < 0 || g.scrollLeft < v && d > 0))
                    return !0
            }
            g = g.parentNode
        }
        return !1
    }
    function c(f) {
        if (i(f)) {
            var d = s(f)
              , h = {
                pageX: d.pageX,
                pageY: d.pageY
            }
              , g = h.pageX - n.startOffset.pageX
              , m = h.pageY - n.startOffset.pageY;
            if (l(f.target, g, m))
                return;
            o(g, m),
            n.startOffset = h;
            var E = new Date().getTime()
              , v = E - n.startTime;
            v > 0 && (n.speed.x = g / v,
            n.speed.y = m / v,
            n.startTime = E),
            r(g, m) && f.cancelable && f.preventDefault()
        }
    }
    function u() {
        e.settings.swipeEasing && (clearInterval(n.easingLoop),
        n.easingLoop = setInterval(function() {
            if (e.isInitialized) {
                clearInterval(n.easingLoop);
                return
            }
            if (!n.speed.x && !n.speed.y) {
                clearInterval(n.easingLoop);
                return
            }
            if (Math.abs(n.speed.x) < .01 && Math.abs(n.speed.y) < .01) {
                clearInterval(n.easingLoop);
                return
            }
            o(n.speed.x * 30, n.speed.y * 30),
            n.speed.x *= .8,
            n.speed.y *= .8
        }, 10))
    }
    sr.supportsTouch ? (e.event.bind(t, "touchstart", a),
    e.event.bind(t, "touchmove", c),
    e.event.bind(t, "touchend", u)) : sr.supportsIePointer && (window.PointerEvent ? (e.event.bind(t, "pointerdown", a),
    e.event.bind(t, "pointermove", c),
    e.event.bind(t, "pointerup", u)) : window.MSPointerEvent && (e.event.bind(t, "MSPointerDown", a),
    e.event.bind(t, "MSPointerMove", c),
    e.event.bind(t, "MSPointerUp", u)))
}
var CT = function() {
    return {
        handlers: ["click-rail", "drag-thumb", "keyboard", "wheel", "touch"],
        maxScrollbarLength: null,
        minScrollbarLength: null,
        scrollingThreshold: 1e3,
        scrollXMarginOffset: 0,
        scrollYMarginOffset: 0,
        suppressScrollX: !1,
        suppressScrollY: !1,
        swipeEasing: !0,
        useBothWheelAxes: !1,
        wheelPropagation: !0,
        wheelSpeed: 1
    }
}
  , PT = {
    "click-rail": ST,
    "drag-thumb": LT,
    keyboard: AT,
    wheel: RT,
    touch: OT
}
  , Po = function(t, n) {
    var r = this;
    if (n === void 0 && (n = {}),
    typeof t == "string" && (t = document.querySelector(t)),
    !t || !t.nodeName)
        throw new Error("no element is specified to initialize PerfectScrollbar");
    this.element = t,
    t.classList.add(Fe.main),
    this.settings = CT();
    for (var o in n)
        this.settings[o] = n[o];
    this.containerWidth = null,
    this.containerHeight = null,
    this.contentWidth = null,
    this.contentHeight = null;
    var s = function() {
        return t.classList.add(Fe.state.focus)
    }
      , i = function() {
        return t.classList.remove(Fe.state.focus)
    };
    this.isRtl = Xt(t).direction === "rtl",
    this.isRtl === !0 && t.classList.add(Fe.rtl),
    this.isNegativeScroll = (function() {
        var c = t.scrollLeft
          , u = null;
        return t.scrollLeft = -1,
        u = t.scrollLeft < 0,
        t.scrollLeft = c,
        u
    }
    )(),
    this.negativeScrollAdjustment = this.isNegativeScroll ? t.scrollWidth - t.clientWidth : 0,
    this.event = new Hr,
    this.ownerDocument = t.ownerDocument || document,
    this.scrollbarXRail = Xo(Fe.element.rail("x")),
    t.appendChild(this.scrollbarXRail),
    this.scrollbarX = Xo(Fe.element.thumb("x")),
    this.scrollbarXRail.appendChild(this.scrollbarX),
    this.scrollbarX.setAttribute("tabindex", 0),
    this.event.bind(this.scrollbarX, "focus", s),
    this.event.bind(this.scrollbarX, "blur", i),
    this.scrollbarXActive = null,
    this.scrollbarXWidth = null,
    this.scrollbarXLeft = null;
    var a = Xt(this.scrollbarXRail);
    this.scrollbarXBottom = parseInt(a.bottom, 10),
    isNaN(this.scrollbarXBottom) ? (this.isScrollbarXUsingBottom = !1,
    this.scrollbarXTop = Pe(a.top)) : this.isScrollbarXUsingBottom = !0,
    this.railBorderXWidth = Pe(a.borderLeftWidth) + Pe(a.borderRightWidth),
    lt(this.scrollbarXRail, {
        display: "block"
    }),
    this.railXMarginWidth = Pe(a.marginLeft) + Pe(a.marginRight),
    lt(this.scrollbarXRail, {
        display: ""
    }),
    this.railXWidth = null,
    this.railXRatio = null,
    this.scrollbarYRail = Xo(Fe.element.rail("y")),
    t.appendChild(this.scrollbarYRail),
    this.scrollbarY = Xo(Fe.element.thumb("y")),
    this.scrollbarYRail.appendChild(this.scrollbarY),
    this.scrollbarY.setAttribute("tabindex", 0),
    this.event.bind(this.scrollbarY, "focus", s),
    this.event.bind(this.scrollbarY, "blur", i),
    this.scrollbarYActive = null,
    this.scrollbarYHeight = null,
    this.scrollbarYTop = null;
    var l = Xt(this.scrollbarYRail);
    this.scrollbarYRight = parseInt(l.right, 10),
    isNaN(this.scrollbarYRight) ? (this.isScrollbarYUsingRight = !1,
    this.scrollbarYLeft = Pe(l.left)) : this.isScrollbarYUsingRight = !0,
    this.scrollbarYOuterWidth = this.isRtl ? wT(this.scrollbarY) : null,
    this.railBorderYWidth = Pe(l.borderTopWidth) + Pe(l.borderBottomWidth),
    lt(this.scrollbarYRail, {
        display: "block"
    }),
    this.railYMarginHeight = Pe(l.marginTop) + Pe(l.marginBottom),
    lt(this.scrollbarYRail, {
        display: ""
    }),
    this.railYHeight = null,
    this.railYRatio = null,
    this.reach = {
        x: t.scrollLeft <= 0 ? "start" : t.scrollLeft >= this.contentWidth - this.containerWidth ? "end" : null,
        y: t.scrollTop <= 0 ? "start" : t.scrollTop >= this.contentHeight - this.containerHeight ? "end" : null
    },
    this.isAlive = !0,
    this.settings.handlers.forEach(function(c) {
        return PT[c](r)
    }),
    this.lastScrollTop = Math.floor(t.scrollTop),
    this.lastScrollLeft = t.scrollLeft,
    this.event.bind(this.element, "scroll", function(c) {
        return r.onScroll(c)
    }),
    pn(this)
};
Po.prototype.update = function() {
    this.isAlive && (this.negativeScrollAdjustment = this.isNegativeScroll ? this.element.scrollWidth - this.element.clientWidth : 0,
    lt(this.scrollbarXRail, {
        display: "block"
    }),
    lt(this.scrollbarYRail, {
        display: "block"
    }),
    this.railXMarginWidth = Pe(Xt(this.scrollbarXRail).marginLeft) + Pe(Xt(this.scrollbarXRail).marginRight),
    this.railYMarginHeight = Pe(Xt(this.scrollbarYRail).marginTop) + Pe(Xt(this.scrollbarYRail).marginBottom),
    lt(this.scrollbarXRail, {
        display: "none"
    }),
    lt(this.scrollbarYRail, {
        display: "none"
    }),
    pn(this),
    Os(this, "top", 0, !1, !0),
    Os(this, "left", 0, !1, !0),
    lt(this.scrollbarXRail, {
        display: ""
    }),
    lt(this.scrollbarYRail, {
        display: ""
    }))
}
;
Po.prototype.onScroll = function(t) {
    this.isAlive && (pn(this),
    Os(this, "top", this.element.scrollTop - this.lastScrollTop),
    Os(this, "left", this.element.scrollLeft - this.lastScrollLeft),
    this.lastScrollTop = Math.floor(this.element.scrollTop),
    this.lastScrollLeft = this.element.scrollLeft)
}
;
Po.prototype.destroy = function() {
    this.isAlive && (this.event.unbindAll(),
    cr(this.scrollbarX),
    cr(this.scrollbarY),
    cr(this.scrollbarXRail),
    cr(this.scrollbarYRail),
    this.removePsClasses(),
    this.element = null,
    this.scrollbarX = null,
    this.scrollbarY = null,
    this.scrollbarXRail = null,
    this.scrollbarYRail = null,
    this.isAlive = !1)
}
;
Po.prototype.removePsClasses = function() {
    this.element.className = this.element.className.split(" ").filter(function(t) {
        return !t.match(/^ps([-_].+|)$/)
    }).join(" ")
}
;
const IT = gn({
    __name: "PerfectScrollbar",
    props: {
        tag: {
            default: "div"
        },
        options: {
            default: () => ({})
        }
    },
    emits: ["scroll", "ps-scroll-y", "ps-scroll-x", "ps-scroll-up", "ps-scroll-down", "ps-scroll-left", "ps-scroll-right", "ps-y-reach-start", "ps-y-reach-end", "ps-x-reach-start", "ps-x-reach-end"],
    setup(e, {expose: t, emit: n}) {
        const r = e
          , o = n
          , s = De(null)
          , i = De(null);
        me( () => r.options, () => {
            l(),
            a()
        }
        , {
            deep: !0
        }),
        Dt( () => {
            s.value && a()
        }
        ),
        xr( () => {
            l()
        }
        );
        function a() {
            s.value && (i.value = new Po(s.value,r.options),
            f())
        }
        function l() {
            i.value && (f(!1),
            i.value.destroy(),
            i.value = null)
        }
        const c = {
            scroll: u("scroll"),
            "ps-scroll-y": u("ps-scroll-y"),
            "ps-scroll-x": u("ps-scroll-x"),
            "ps-scroll-up": u("ps-scroll-up"),
            "ps-scroll-down": u("ps-scroll-down"),
            "ps-scroll-left": u("ps-scroll-left"),
            "ps-scroll-right": u("ps-scroll-right"),
            "ps-y-reach-start": u("ps-y-reach-start"),
            "ps-y-reach-end": u("ps-y-reach-end"),
            "ps-x-reach-start": u("ps-x-reach-start"),
            "ps-x-reach-end": u("ps-x-reach-end")
        };
        function u(d) {
            return function(h) {
                o(d, h)
            }
        }
        function f(d=!0) {
            var h;
            (h = i.value) != null && h.element && Object.entries(c).forEach( ([g,m]) => {
                var E, v;
                d ? (E = i.value) == null || E.element.addEventListener(g, m) : (v = i.value) == null || v.element.removeEventListener(g, m)
            }
            )
        }
        return t({
            ps: i
        }),
        (d, h) => (mo(),
        hs(Vm(d.tag), {
            ref_key: "scrollbar",
            ref: s,
            class: "ps"
        }, {
            default: Tf( () => [Hm(d.$slots, "default")]),
            _: 3
        }, 512))
    }
})
  , kT = {
    componentName: "PerfectScrollbar"
}
  , RL = {
    install(e, t) {
        const n = Object.assign(kT, t);
        e.component(n.componentName, IT)
    }
}
  , OL = Mr({
    name: "i18n:plugin:ssg-detect",
    dependsOn: ["i18n:plugin", "i18n:plugin:route-locale-detect"],
    enforce: "post",
    setup(e) {
        const t = be(e._id);
        if (t.$i18n.strategy !== "no_prefix" || !Fr())
            return;
        const n = t.$i18n.getLocaleCookie();
        t.hook("app:mounted", async () => {
            const r = Ch(t, t.$router.currentRoute.value, n, n || Oe(t.$i18n.defaultLocale));
            await t.$i18n.setLocale(r.locale),
            t._vueI18n.__firstAccess = !1
        }
        )
    }
})
  , El = hn ? window : void 0;
function wl(e) {
    var t;
    const n = ie(e);
    return (t = n == null ? void 0 : n.$el) != null ? t : n
}
function Ca(...e) {
    const t = []
      , n = () => {
        t.forEach(a => a()),
        t.length = 0
    }
      , r = (a, l, c, u) => (a.addEventListener(l, c, u),
    () => a.removeEventListener(l, c, u))
      , o = ne( () => {
        const a = Jt(ie(e[0])).filter(l => l != null);
        return a.every(l => typeof l != "string") ? a : void 0
    }
    )
      , s = fp( () => {
        var a, l;
        return [(l = (a = o.value) == null ? void 0 : a.map(c => wl(c))) != null ? l : [El].filter(c => c != null), Jt(ie(o.value ? e[1] : e[0])), Jt(Oe(o.value ? e[2] : e[1])), ie(o.value ? e[3] : e[2])]
    }
    , ([a,l,c,u]) => {
        if (n(),
        !(a != null && a.length) || !(l != null && l.length) || !(c != null && c.length))
            return;
        const f = op(u) ? {
            ...u
        } : u;
        t.push(...a.flatMap(d => l.flatMap(h => c.map(g => r(d, h, g, f)))))
    }
    , {
        flush: "post"
    })
      , i = () => {
        s(),
        n()
    }
    ;
    return Nt(n),
    i
}
function NT() {
    const e = ae(!1)
      , t = Me();
    return t && Dt( () => {
        e.value = !0
    }
    , t),
    e
}
function DT(e) {
    const t = NT();
    return ne( () => (t.value,
    !!e()))
}
function xT(e, t, n={}) {
    const {window: r=El, ...o} = n;
    let s;
    const i = DT( () => r && "MutationObserver"in r)
      , a = () => {
        s && (s.disconnect(),
        s = void 0)
    }
      , l = ne( () => {
        const d = ie(e)
          , h = Jt(d).map(wl).filter(vl);
        return new Set(h)
    }
    )
      , c = me(l, d => {
        a(),
        i.value && d.size && (s = new MutationObserver(t),
        d.forEach(h => s.observe(h, o)))
    }
    , {
        immediate: !0,
        flush: "post"
    })
      , u = () => s == null ? void 0 : s.takeRecords()
      , f = () => {
        c(),
        a()
    }
    ;
    return Nt(f),
    {
        isSupported: i,
        stop: f,
        takeRecords: u
    }
}
function Pi(e) {
    return typeof Window < "u" && e instanceof Window ? e.document.documentElement : typeof Document < "u" && e instanceof Document ? e.documentElement : e
}
const Hu = 1;
function Uu(e, t={}) {
    const {throttle: n=0, idle: r=200, onStop: o=mt, onScroll: s=mt, offset: i={
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
    }, observe: a={
        mutation: !1
    }, eventListenerOptions: l={
        capture: !1,
        passive: !0
    }, behavior: c="auto", window: u=El, onError: f=A => {}
    } = t
      , d = typeof a == "boolean" ? {
        mutation: a
    } : a
      , h = ae(0)
      , g = ae(0)
      , m = ne({
        get() {
            return h.value
        },
        set(A) {
            v(A, void 0)
        }
    })
      , E = ne({
        get() {
            return g.value
        },
        set(A) {
            v(void 0, A)
        }
    });
    function v(A, k) {
        var H, j, Y, re;
        if (!u)
            return;
        const Q = ie(e);
        if (!Q)
            return;
        (Y = Q instanceof Document ? u.document.body : Q) == null || Y.scrollTo({
            top: (H = ie(k)) != null ? H : E.value,
            left: (j = ie(A)) != null ? j : m.value,
            behavior: ie(c)
        });
        const B = ((re = Q == null ? void 0 : Q.document) == null ? void 0 : re.documentElement) || (Q == null ? void 0 : Q.documentElement) || Q;
        m != null && (h.value = B.scrollLeft),
        E != null && (g.value = B.scrollTop)
    }
    const y = ae(!1)
      , p = wt({
        left: !0,
        right: !1,
        top: !0,
        bottom: !1
    })
      , _ = wt({
        left: !1,
        right: !1,
        top: !1,
        bottom: !1
    })
      , S = A => {
        y.value && (y.value = !1,
        _.left = !1,
        _.right = !1,
        _.top = !1,
        _.bottom = !1,
        o(A))
    }
      , O = lp(S, n + r)
      , C = A => {
        var k;
        if (!u)
            return;
        const H = ((k = A == null ? void 0 : A.document) == null ? void 0 : k.documentElement) || (A == null ? void 0 : A.documentElement) || wl(A)
          , {display: j, flexDirection: Y, direction: re} = getComputedStyle(H)
          , Q = re === "rtl" ? -1 : 1
          , B = H.scrollLeft;
        _.left = B < h.value,
        _.right = B > h.value;
        const z = Math.abs(B * Q) <= (i.left || 0)
          , q = Math.abs(B * Q) + H.clientWidth >= H.scrollWidth - (i.right || 0) - Hu;
        j === "flex" && Y === "row-reverse" ? (p.left = q,
        p.right = z) : (p.left = z,
        p.right = q),
        h.value = B;
        let se = H.scrollTop;
        A === u.document && !se && (se = u.document.body.scrollTop),
        _.top = se < g.value,
        _.bottom = se > g.value;
        const Ue = Math.abs(se) <= (i.top || 0)
          , xe = Math.abs(se) + H.clientHeight >= H.scrollHeight - (i.bottom || 0) - Hu;
        j === "flex" && Y === "column-reverse" ? (p.top = xe,
        p.bottom = Ue) : (p.top = Ue,
        p.bottom = xe),
        g.value = se
    }
      , x = A => {
        var k;
        if (!u)
            return;
        const H = (k = A.target.documentElement) != null ? k : A.target;
        C(H),
        y.value = !0,
        O(A),
        s(A)
    }
    ;
    return Ca(e, "scroll", n ? cp(x, n, !0, !1) : x, l),
    $r( () => {
        try {
            const A = ie(e);
            if (!A)
                return;
            C(A)
        } catch (A) {
            f(A)
        }
    }
    ),
    d != null && d.mutation && e != null && e !== u && e !== document && xT(e, () => {
        const A = ie(e);
        A && C(A)
    }
    , {
        attributes: !0,
        childList: !0,
        subtree: !0
    }),
    Ca(e, "scrollend", S, l),
    {
        x: m,
        y: E,
        isScrolling: y,
        arrivedState: p,
        directions: _,
        measure() {
            const A = ie(e);
            u && A && C(A)
        }
    }
}
const CL = {
    mounted(e, t) {
        if (typeof t.value == "function") {
            const n = t.value
              , r = Uu(e, {
                onScroll() {
                    n(r)
                },
                onStop() {
                    n(r)
                }
            })
        } else {
            const [n,r] = t.value
              , o = Uu(e, {
                ...r,
                onScroll(s) {
                    var i;
                    (i = r.onScroll) == null || i.call(r, s),
                    n(o)
                },
                onStop(s) {
                    var i;
                    (i = r.onStop) == null || i.call(r, s),
                    n(o)
                }
            })
        }
    }
};
function Sp(e) {
    const t = window.getComputedStyle(e);
    if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight)
        return !0;
    {
        const n = e.parentNode;
        return !n || n.tagName === "BODY" ? !1 : Sp(n)
    }
}
function jT(e) {
    const t = e || window.event
      , n = t.target;
    return Sp(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.preventDefault(),
    !1)
}
const Ii = new WeakMap;
function MT(e, t=!1) {
    const n = ae(t);
    let r = null
      , o = "";
    me(sp(e), a => {
        const l = Pi(ie(a));
        if (l) {
            const c = l;
            if (Ii.get(c) || Ii.set(c, c.style.overflow),
            c.style.overflow !== "hidden" && (o = c.style.overflow),
            c.style.overflow === "hidden")
                return n.value = !0;
            if (n.value)
                return c.style.overflow = "hidden"
        }
    }
    , {
        immediate: !0
    });
    const s = () => {
        const a = Pi(ie(e));
        !a || n.value || (Rs && (r = Ca(a, "touchmove", l => {
            jT(l)
        }
        , {
            passive: !1
        })),
        a.style.overflow = "hidden",
        n.value = !0)
    }
      , i = () => {
        const a = Pi(ie(e));
        !a || !n.value || (Rs && (r == null || r()),
        a.style.overflow = o,
        Ii.delete(a),
        n.value = !1)
    }
    ;
    return Nt(i),
    ne({
        get() {
            return n.value
        },
        set(a) {
            a ? s() : i()
        }
    })
}
function FT() {
    let e = !1;
    const t = ae(!1);
    return (n, r) => {
        if (t.value = r.value,
        e)
            return;
        e = !0;
        const o = MT(n, r.value);
        me(t, s => o.value = s)
    }
}
FT();
export {Tg as $, Fs as A, aS as B, $e as C, dS as D, Dm as E, Ye as F, BT as G, ud as H, ge as I, dm as J, ce as K, jf as L, cS as M, Nf as N, Df as O, hs as P, mo as Q, Tf as R, cd as S, Cn as T, ks as U, bg as V, vL as W, Vm as X, iS as Y, qT as Z, F as _, wt as a, ES as a$, GT as a0, XT as a1, vh as a2, sT as a3, Hm as a4, QT as a5, Ns as a6, FS as a7, iL as a8, Up as a9, aL as aA, $a as aB, rL as aC, nS as aD, IS as aE, rS as aF, pL as aG, rp as aH, uS as aI, kd as aJ, _L as aK, dL as aL, fS as aM, lL as aN, cL as aO, be as aP, yL as aQ, bL as aR, mL as aS, EL as aT, CL as aU, ha as aV, hL as aW, YT as aX, _S as aY, Rd as aZ, Qa as a_, oS as aa, fL as ab, MS as ac, _l as ad, Si as ae, tS as af, $l as ag, Ge as ah, cp as ai, ZT as aj, ie as ak, Ma as al, kS as am, Wn as an, XS as ao, Dn as ap, uL as aq, hS as ar, KT as as, gL as at, GS as au, sS as av, lS as aw, eS as ax, nL as ay, lp as az, Gn as b, L_ as b$, OS as b0, JS as b1, Mr as b2, cv as b3, ir as b4, Qr as b5, qS as b6, VS as b7, Fv as b8, $S as b9, Fb as bA, jr as bB, sL as bC, Ys as bD, jS as bE, oL as bF, Za as bG, AL as bH, RL as bI, wL as bJ, TL as bK, SL as bL, LL as bM, OL as bN, Jn as bO, br as bP, iv as bQ, TS as bR, SS as bS, eL as bT, sb as bU, CS as bV, PS as bW, ZS as bX, wS as bY, Fm as bZ, hc as b_, Vv as ba, Ec as bb, HS as bc, KS as bd, WS as be, BS as bf, YS as bg, US as bh, JT as bi, Uw as bj, dn as bk, ma as bl, cT as bm, tL as bn, zS as bo, QS as bp, Vd as bq, DS as br, In as bs, NS as bt, xS as bu, Yt as bv, vS as bw, bS as bx, vn as by, yS as bz, Re as c, HT as c0, gS as c1, mS as c2, AS as c3, RS as c4, LS as c5, gn as d, Ba as e, Ro as f, Me as g, fn as h, nt as i, ne as j, ed as k, xr as l, jg as m, kn as n, Dt as o, ro as p, WT as q, De as r, ae as s, UT as t, Oe as u, zT as v, me as w, zt as x, pS as y, kb as z};
