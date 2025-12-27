import {_ as F} from "./DyinbPIL.js";
import {d as q, ad as E, r as O, V as r, Y as v, Q as t, S as e, a9 as a, c as m, a6 as p, u as o, F as y, a5 as g, P as k, R as c, H as d, a8 as A} from "./Dk59UGQQ.js";
import {c as D} from "./DEdWzwqX.js";
import {b as H} from "./CbDave5S.js";
import "./CAzJCNrT.js";
import "./0wx0dg6T.js";
import "./C991jsUV.js";
import "./BS8H-q6z.js";
const j = {
    key: 0,
    class: "common-mobile-menu"
}
  , z = {
    class: "mobile-menu-items"
}
  , G = {
    class: "mobile-menu-category"
}
  , Q = {
    class: "mobile-menu-label"
}
  , U = {
    class: "mobile-menu-arrow"
}
  , Y = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , J = {
    class: "mobile-menu-category"
}
  , K = {
    class: "mobile-menu-label"
}
  , X = {
    class: "mobile-menu-arrow"
}
  , Z = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , x = {
    class: "mobile-menu-category"
}
  , ee = {
    class: "mobile-menu-label"
}
  , oe = {
    class: "mobile-menu-arrow"
}
  , se = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , te = {
    class: "mobile-menu-category"
}
  , ae = {
    class: "mobile-menu-label"
}
  , ie = {
    class: "mobile-menu-arrow"
}
  , le = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , ne = {
    class: "mobile-menu-category"
}
  , re = {
    class: "mobile-menu-label"
}
  , me = {
    class: "mobile-menu-arrow"
}
  , ue = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , ce = {
    class: "mobile-menu-category"
}
  , de = {
    class: "mobile-menu-label"
}
  , be = {
    class: "mobile-menu-arrow"
}
  , ve = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , _e = {
    class: "mobile-menu-category"
}
  , he = {
    class: "mobile-menu-label"
}
  , pe = {
    class: "mobile-menu-arrow"
}
  , fe = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , ye = {
    class: "mobile-menu-category"
}
  , ge = {
    class: "mobile-menu-header"
}
  , ke = {
    class: "mobile-menu-category"
}
  , $e = {
    class: "mobile-menu-label"
}
  , Ce = {
    class: "mobile-menu-arrow"
}
  , we = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , Pe = ["title", "aria-label"]
  , Me = ["title", "aria-label"]
  , Se = {
    class: "mobile-menu-category"
}
  , Ie = {
    class: "mobile-menu-label"
}
  , Te = {
    class: "mobile-menu-arrow"
}
  , Be = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , Ve = {
    class: "mobile-menu-category"
}
  , Le = {
    class: "mobile-menu-label"
}
  , Ne = {
    class: "mobile-menu-arrow"
}
  , Re = {
    key: 0,
    class: "mobile-menu-subcategories"
}
  , je = q({
    __name: "MobileHeaderMenu",
    props: {
        isOpen: {
            type: Boolean,
            required: !0
        }
    },
    emits: ["closeMenu"],
    setup(C, {emit: w}) {
        const P = w
          , {navigateToLocalePath: b, navigateToPath: M} = H()
          , {t: S} = E()
          , {aiChatMenuItems: I, aiPdfMenuItems: T, aiWriterMenuItems: B, aiStudyMenuItemsExtended: V, aiPhotoMenuItemsFlat: L, aiVideoMenuItemsFlat: N, aiToolsMenuItems: R, pricingMenuItem: $} = D(S)
          , n = O({
            aiChat: !1,
            aiPdf: !1,
            aiWriter: !1,
            aiStudy: !1,
            aiTools: !1,
            aiPhoto: !1,
            company: !1,
            privacy: !1,
            popularTips: !1,
            moreTranslator: !1,
            aiVideo: !1,
            aiBlog: !1
        });
        function _(i) {
            n.value[i] = !n.value[i]
        }
        function f() {
            P("closeMenu")
        }
        function W() {
            M({
                path: "/webapp/chat",
                query: {
                    from: "ai-photo-generator"
                }
            }),
            f()
        }
        return (i, l) => {
            const h = F
              , u = A;
            return C.isOpen ? (t(),
            r("div", j, [e("div", z, [e("div", G, [e("div", {
                class: "mobile-menu-header",
                onClick: l[0] || (l[0] = s => _("aiChat"))
            }, [e("div", Q, a(i.$t("header.nav.aiChat")), 1), e("div", U, [m(h, {
                class: p({
                    "rotate-180": o(n).aiChat
                })
            }, null, 8, ["class"])])]), o(n).aiChat ? (t(),
            r("div", Y, [(t(!0),
            r(y, null, g(o(I), s => (t(),
            k(u, {
                key: s.key,
                to: o(b)(s.path),
                class: "mobile-menu-item",
                onClick: f
            }, {
                default: c( () => [d(a(s.label), 1)]),
                _: 2
            }, 1032, ["to"]))), 128))])) : v("", !0)]), e("div", J, [e("div", {
                class: "mobile-menu-header",
                onClick: l[1] || (l[1] = s => _("aiPdf"))
            }, [e("div", K, a(i.$t("footer.categories.products.aiPdf")), 1), e("div", X, [m(h, {
                class: p({
                    "rotate-180": o(n).aiPdf
                })
            }, null, 8, ["class"])])]), o(n).aiPdf ? (t(),
            r("div", Z, [(t(!0),
            r(y, null, g(o(T), s => (t(),
            k(u, {
                key: s.key,
                to: o(b)(s.path),
                class: "mobile-menu-item",
                onClick: f
            }, {
                default: c( () => [d(a(s.label), 1)]),
                _: 2
            }, 1032, ["to"]))), 128))])) : v("", !0)]), e("div", x, [e("div", {
                class: "mobile-menu-header",
                onClick: l[2] || (l[2] = s => _("aiWriter"))
            }, [e("div", ee, a(i.$t("header.nav.aiwriter")), 1), e("div", oe, [m(h, {
                class: p({
                    "rotate-180": o(n).aiWriter
                })
            }, null, 8, ["class"])])]), o(n).aiWriter ? (t(),
            r("div", se, [(t(!0),
            r(y, null, g(o(B), s => (t(),
            k(u, {
                key: s.key,
                to: o(b)(s.path),
                class: "mobile-menu-item",
                onClick: f
            }, {
                default: c( () => [d(a(s.label), 1)]),
                _: 2
            }, 1032, ["to"]))), 128))])) : v("", !0)]), e("div", te, [e("div", {
                class: "mobile-menu-header",
                onClick: l[3] || (l[3] = s => _("aiStudy"))
            }, [e("div", ae, a(i.$t("header.nav.aiStudy")), 1), e("div", ie, [m(h, {
                class: p({
                    "rotate-180": o(n).aiStudy
                })
            }, null, 8, ["class"])])]), o(n).aiStudy ? (t(),
            r("div", le, [(t(!0),
            r(y, null, g(o(V), s => (t(),
            k(u, {
                key: s.key,
                to: o(b)(s.path),
                class: "mobile-menu-item",
                onClick: f
            }, {
                default: c( () => [d(a(s.label), 1)]),
                _: 2
            }, 1032, ["to"]))), 128))])) : v("", !0)]), e("div", ne, [e("div", {
                class: "mobile-menu-header",
                onClick: l[4] || (l[4] = s => _("aiPhoto"))
            }, [e("div", re, a(i.$t("header.nav.aiPhoto")), 1), e("div", me, [m(h, {
                class: p({
                    "rotate-180": o(n).aiPhoto
                })
            }, null, 8, ["class"])])]), o(n).aiPhoto ? (t(),
            r("div", ue, [(t(!0),
            r(y, null, g(o(L), s => (t(),
            k(u, {
                key: s.key,
                to: o(b)(s.path),
                class: "mobile-menu-item",
                onClick: f
            }, {
                default: c( () => [d(a(s.label), 1)]),
                _: 2
            }, 1032, ["to"]))), 128)), m(u, {
                class: "mobile-menu-item",
                onClick: l[5] || (l[5] = s => W())
            }, {
                default: c( () => [d(a(i.$t("header.nav.moreStyle")), 1)]),
                _: 1
            })])) : v("", !0)]), e("div", ce, [e("div", {
                class: "mobile-menu-header",
                onClick: l[6] || (l[6] = s => _("aiVideo"))
            }, [e("div", de, a(i.$t("header.nav.videoGenerator")), 1), e("div", be, [m(h, {
                class: p({
                    "rotate-180": o(n).aiVideo
                })
            }, null, 8, ["class"])])]), o(n).aiVideo ? (t(),
            r("div", ve, [(t(!0),
            r(y, null, g(o(N), s => (t(),
            k(u, {
                key: s.key,
                to: o(b)(s.path),
                class: "mobile-menu-item",
                onClick: f
            }, {
                default: c( () => [d(a(s.label), 1)]),
                _: 2
            }, 1032, ["to"]))), 128))])) : v("", !0)]), e("div", _e, [e("div", {
                class: "mobile-menu-header",
                onClick: l[7] || (l[7] = s => _("aiTools"))
            }, [e("div", he, a(i.$t("header.nav.aiTools")), 1), e("div", pe, [m(h, {
                class: p({
                    "rotate-180": o(n).aiTools
                })
            }, null, 8, ["class"])])]), o(n).aiTools ? (t(),
            r("div", fe, [(t(!0),
            r(y, null, g(o(R), s => (t(),
            k(u, {
                key: s.key,
                to: o(b)(s.path),
                class: "mobile-menu-item",
                onClick: f
            }, {
                default: c( () => [d(a(s.label), 1)]),
                _: 2
            }, 1032, ["to"]))), 128))])) : v("", !0)]), e("div", ye, [e("div", ge, [m(u, {
                to: o(b)({
                    path: o($).path,
                    query: {
                        user_scene: "basic"
                    }
                }),
                class: "mobile-menu-label",
                onClick: f
            }, {
                default: c( () => [d(a(o($).label), 1)]),
                _: 1
            }, 8, ["to"])])]), e("div", ke, [e("div", {
                class: "mobile-menu-header",
                onClick: l[8] || (l[8] = s => _("aiBlog"))
            }, [e("div", $e, a(i.$t("footer.categories.tips.aiBlogs")), 1), e("div", Ce, [m(h, {
                class: p({
                    "rotate-180": o(n).aiBlog
                })
            }, null, 8, ["class"])])]), o(n).aiBlog ? (t(),
            r("div", we, [e("a", {
                href: "https://www.easemate.ai/ai-pdf-solutions",
                title: i.$t("footer.categories.tips.aiSolutions"),
                "aria-label": i.$t("footer.categories.tips.aiSolutions"),
                class: "mobile-menu-item"
            }, a(i.$t("footer.categories.tips.aiSolutions")), 9, Pe), e("a", {
                href: "https://www.easemate.ai/ai-resources",
                title: i.$t("footer.categories.tips.aiResources"),
                "aria-label": i.$t("footer.categories.tips.aiResources"),
                class: "mobile-menu-item"
            }, a(i.$t("footer.categories.tips.aiResources")), 9, Me)])) : v("", !0)]), l[11] || (l[11] = e("div", {
                class: "mobile-menu-custom-divider"
            }, null, -1)), e("div", Se, [e("div", {
                class: "mobile-menu-header",
                onClick: l[9] || (l[9] = s => _("company"))
            }, [e("div", Ie, a(i.$t("footer.categories.company")), 1), e("div", Te, [m(h, {
                class: p({
                    "rotate-180": o(n).company
                })
            }, null, 8, ["class"])])]), o(n).company ? (t(),
            r("div", Be, [m(u, {
                to: o(b)("/about"),
                rel: "noopener noreferrer nofollow",
                class: "mobile-menu-item"
            }, {
                default: c( () => [d(a(i.$t("footer.categories.companyLinks.aboutEaseMateAI")), 1)]),
                _: 1
            }, 8, ["to"]), m(u, {
                href: "mailto:support@easemate.ai",
                rel: "noopener noreferrer",
                class: "mobile-menu-item"
            }, {
                default: c( () => [d(a(i.$t("footer.categories.companyLinks.contactUs")), 1)]),
                _: 1
            })])) : v("", !0)]), e("div", Ve, [e("div", {
                class: "mobile-menu-header",
                onClick: l[10] || (l[10] = s => _("privacy"))
            }, [e("div", Le, a(i.$t("footer.categories.privacy")), 1), e("div", Ne, [m(h, {
                class: p({
                    "rotate-180": o(n).privacy
                })
            }, null, 8, ["class"])])]), o(n).privacy ? (t(),
            r("div", Re, [m(u, {
                rel: "noopener noreferrer nofollow",
                target: "_blank",
                to: o(b)("/terms"),
                class: "mobile-menu-item"
            }, {
                default: c( () => [d(a(i.$t("footer.categories.privacyLinks.termsOfService")), 1)]),
                _: 1
            }, 8, ["to"]), m(u, {
                rel: "noopener noreferrer nofollow",
                target: "_blank",
                to: o(b)("/privacy"),
                class: "mobile-menu-item"
            }, {
                default: c( () => [d(a(i.$t("footer.categories.privacyLinks.privacyPolicy")), 1)]),
                _: 1
            }, 8, ["to"])])) : v("", !0)])])])) : v("", !0)
        }
    }
});
export {je as default};
