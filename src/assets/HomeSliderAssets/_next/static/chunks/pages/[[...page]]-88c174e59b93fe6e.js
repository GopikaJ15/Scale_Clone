(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7307], {
        2418: (e, t, r) => {
            "use strict";
            r.r(t), r.d(t, {
                __N_SSG: () => l,
                default: () => s,
                dynamicParams: () => o,
                revalidate: () => i
            });
            var n = r(74228),
                a = r(61231),
                l = !0;
            let i = 120,
                o = !0,
                s = (0, a.Ze)({}, n.M)
        },
        3708: (e, t, r) => {
            "use strict";
            var n = Object.create,
                a = Object.defineProperty,
                l = Object.getOwnPropertyDescriptor,
                i = Object.getOwnPropertyNames,
                o = Object.getOwnPropertySymbols,
                s = Object.getPrototypeOf,
                c = Object.prototype.hasOwnProperty,
                u = Object.prototype.propertyIsEnumerable,
                p = (e, t, r) => t in e ? a(e, t, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: r
                }) : e[t] = r,
                d = (e, t) => {
                    for (var r in t || (t = {})) c.call(t, r) && p(e, r, t[r]);
                    if (o)
                        for (var r of o(t)) u.call(t, r) && p(e, r, t[r]);
                    return e
                },
                f = (e, t, r, n) => {
                    if (t && "object" == typeof t || "function" == typeof t)
                        for (let o of i(t)) c.call(e, o) || o === r || a(e, o, {
                            get: () => t[o],
                            enumerable: !(n = l(t, o)) || n.enumerable
                        });
                    return e
                },
                b = {};
            ((e, t) => {
                for (var r in t) a(e, r, {
                    get: t[r],
                    enumerable: !0
                })
            })(b, {
                describeVariation: () => I,
                describeVariationForKey: () => _,
                getActiveVariation: () => O,
                getExternalIds: () => w,
                getSeededRandomFunction: () => g,
                getSplitKey: () => j
            }), e.exports = f(a({}, "__esModule", {
                value: !0
            }), b);
            var g = e => {
                    let t = function(e) {
                        let t = 0x6a09e667,
                            r = 0xbb67ae85,
                            n = 0x3c6ef372,
                            a = 0xa54ff53a;
                        for (let l = 0, i; l < e.length; l++) t = r ^ Math.imul(t ^ (i = e.charCodeAt(l)), 0x239b961b), r = n ^ Math.imul(r ^ i, 0xab0e9789), n = a ^ Math.imul(n ^ i, 0x38b34ae5), a = t ^ Math.imul(a ^ i, 0xa1e38b93);
                        return t = Math.imul(n ^ t >>> 18, 0x239b961b), r = Math.imul(a ^ r >>> 22, 0xab0e9789), n = Math.imul(t ^ n >>> 17, 0x38b34ae5), a = Math.imul(r ^ a >>> 19, 0xa1e38b93), [(t ^ r ^ n ^ a) >>> 0, (r ^ t) >>> 0, (n ^ t) >>> 0, (a ^ t) >>> 0]
                    }(e);
                    return function(e, t, r, n) {
                        return function() {
                            e >>>= 0, t >>>= 0, r >>>= 0, n >>>= 0;
                            let a = e + t | 0;
                            return e = t ^ t >>> 9, t = r + (r << 3) | 0, r = r << 21 | r >>> 11, a = a + (n = n + 1 | 0) | 0, r = r + a | 0, (a >>> 0) / 0x100000000
                        }
                    }(t[0], t[1], t[2], t[3])
                },
                m = ((e, t, r) => (r = null != e ? n(s(e)) : {}, f(!t && e && e.__esModule ? r : a(r, "default", {
                    value: e,
                    enumerable: !0
                }), e)))(r(33130)),
                h = "undefined" != typeof window && null != window && void 0 !== window.document,
                v = "plasmic_seed",
                x = {
                    pageUrl: "unknown"
                },
                y = () => h ? {
                    pageUrl: document.location.href
                } : {},
                j = e => `${"experiment"===e.type?"exp.":"seg."}${e.id}`;

            function O(e) {
                let {
                    splits: t,
                    getKnownValue: r,
                    updateKnownValue: n
                } = e, a = t => {
                    var r;
                    return e.getRandomValue ? e.getRandomValue(t) : e.traits[v] ? g((null != (r = e.traits[v]) ? r : "") + t)() : e.enableUnseededExperiments ? Math.random() : 0
                }, l = {};
                return t.forEach(t => {
                    var i;
                    let o, s = j(t),
                        c = "experiment" === t.type ? null == r ? void 0 : r(s) : void 0;
                    if (c) {
                        l[s] = c;
                        return
                    }
                    let u = t.slices.length;
                    if ("experiment" === t.type)
                        if (e.useSeedBucketing) {
                            let r = e.traits[v],
                                n = [],
                                a = null != (i = e.seedRange) ? i : 1,
                                l = a;
                            for (let e = 0; e < u; e++) {
                                let r = t.slices[e],
                                    i = Math.min(Math.floor(r.prob * a), l);
                                for (let e = 0; e < i; e++) n.push(r.id);
                                l -= i
                            }
                            if (n.length > 0) {
                                let e = g(t.id);
                                for (let t = 0; t < n.length; t++) {
                                    let r = Math.floor(e() * (t + 1));
                                    [n[t], n[r]] = [n[r], n[t]]
                                }
                                let a = (null != r ? r : "0") % n.length;
                                o = t.slices.find(e => e.id === n[a])
                            } else o = t.slices[u - 1]
                        } else {
                            let e = a(t.id);
                            o = t.slices[u - 1];
                            for (let r = 0; r < u; r++) {
                                if (e - t.slices[r].prob <= 0) {
                                    o = t.slices[r];
                                    break
                                }
                                e -= t.slices[r].prob
                            }
                        }
                    else if ("segment" === t.type)
                        for (let r = 0; r < u; r++) m.default.apply(t.slices[r].cond, d(d(d({
                            time: new Date().toISOString()
                        }, x), y()), e.traits)) && (o = t.slices[r]);
                    o && (l[s] = o.id, t.externalId && o.externalId && (l[`ext.${t.externalId}`] = o.externalId), "experiment" === t.type && (null == n || n(s, o.id)))
                }), l
            }

            function w(e, t, r) {
                let n = {};
                return Object.keys(t).forEach(a => {
                    let [, l] = a.split("."), i = t[a], o = e.find(e => e.id === l || e.externalId === l);
                    if (o && o.externalId && (!r || (!r.projectIds || r.projectIds.includes(o.projectId)) && (!r.customFilter || r.customFilter(o)) && 1)) {
                        let e = o.slices.find(e => e.id === i || e.externalId === i);
                        (null == e ? void 0 : e.externalId) && (n[`${o.externalId}`] = e.externalId)
                    }
                }), n
            }

            function _(e, t, r) {
                let [, n] = t.split("."), a = e.find(e => e.id === n || e.externalId === n);
                if (!a) throw Error(`Split not found for key "${t}"`);
                let l = a.slices.findIndex(e => e.id === r || e.externalId === r);
                if (-1 === l) throw Error(`Invalid split value "${r}" for key "${t}"`);
                return {
                    name: a.name,
                    description: a.description,
                    pagesPaths: a.pagesPaths,
                    type: 0 === l ? "original" : "override",
                    chosenValue: r,
                    externalIdGroup: a.externalId,
                    externalIdValue: l >= 0 && a.slices[l].externalId ? a.slices[l].externalId : void 0
                }
            }

            function I(e, t) {
                return Object.fromEntries(Object.entries(t).map(([t, r]) => [t, _(e, t, r)]))
            }
        },
        48280: (e, t, r) => {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/[[...page]]", function() {
                return r(2418)
            }])
        },
        61231: (e, t, r) => {
            "use strict";
            r.d(t, {
                Ze: () => u
            });
            var n = r(37876),
                a = r(14232),
                l = r(21379),
                i = r(88260);
            r(96810);
            var o = r(77328),
                s = r.n(o);
            r(82360);
            var c = r(89099);
            let u = function() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = arguments.length > 1 ? arguments[1] : void 0;
                return r => {
                    let {
                        plasmicData: o,
                        queryCache: u,
                        theme: p,
                        variation: d
                    } = r, {
                        setTheme: f
                    } = (0, l.D)(), b = (0, c.useRouter)();
                    if ((0, a.useEffect)(() => {
                            f(null != p ? p : "dark")
                        }, []), o) {
                        var g, m;
                        let r = o.entryCompMetas[0];
                        return (0, n.jsxs)(i.TD, {
                            loader: t,
                            prefetchedData: o,
                            prefetchedQueryData: u,
                            pageParams: r.params,
                            pageQuery: b.query,
                            variation: d,
                            ...e,
                            children: [(0, n.jsx)(i.dv, {
                                component: r.displayName
                            }), (null == (g = r.pageMetadata) ? void 0 : g.path.includes("[")) && (0, n.jsxs)(s(), {
                                children: [(0, n.jsx)("link", {
                                    rel: "manifest",
                                    href: "/static/global/favicon/site.webmanifest"
                                }), (0, n.jsx)("link", {
                                    rel: "icon",
                                    type: "image/png",
                                    sizes: "32x32",
                                    href: "/static/global/favicon/favicon-32x32.png"
                                }), (0, n.jsx)("link", {
                                    rel: "icon",
                                    type: "image/png",
                                    sizes: "16x16",
                                    href: "/static/global/favicon/favicon-16x16.png"
                                }), (0, n.jsx)("link", {
                                    rel: "shortcut icon",
                                    href: "/static/global/favicon/favicon.ico"
                                }), (0, n.jsx)("link", {
                                    rel: "apple-touch-icon",
                                    sizes: "180x180",
                                    href: "/static/global/favicon/apple-touch-icon.png"
                                }), (0, n.jsx)("link", {
                                    rel: "preconnect",
                                    href: "https://analytics.plasmic.app"
                                }), (0, n.jsx)("meta", {
                                    name: "twitter:image",
                                    content: null == (m = r.pageMetadata) ? void 0 : m.openGraphImageUrl
                                })]
                            })]
                        })
                    }
                }
            }
        },
        74228: (e, t, r) => {
            "use strict";
            r.d(t, {
                M: () => o
            });
            var n = r(88260),
                a = r(93493),
                l = r(19590),
                i = r(65364);
            let o = (0, n.$v)({
                projects: [{
                    id: i.env.PLASMIC_PROJECT_ID,
                    token: i.env.PLASMIC_API_TOKEN
                }],
                preview: "production" !== i.env.VERCEL_ENV
            });
            o.registerGlobalContext(a.V, {
                name: "AnnouncementContextProvider",
                displayName: "Announcement Banner",
                props: {
                    title: "string",
                    image: "imageUrl",
                    label: "string",
                    link: "string",
                    visible: "boolean"
                }
            }), o.registerTrait("country", {
                type: "text",
                label: "country"
            }), l.L.forEach(e => {
                let {
                    component: t,
                    ...r
                } = e;
                o.registerComponent(t, {
                    props: {},
                    ...r
                })
            })
        },
        85208: (e, t, r) => {
            "use strict";
            var n = Object.defineProperty,
                a = Object.defineProperties,
                l = Object.getOwnPropertyDescriptor,
                i = Object.getOwnPropertyDescriptors,
                o = Object.getOwnPropertyNames,
                s = Object.getOwnPropertySymbols,
                c = Object.prototype.hasOwnProperty,
                u = Object.prototype.propertyIsEnumerable,
                p = (e, t, r) => t in e ? n(e, t, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: r
                }) : e[t] = r,
                d = (e, t) => {
                    for (var r in t || (t = {})) c.call(t, r) && p(e, r, t[r]);
                    if (s)
                        for (var r of s(t)) u.call(t, r) && p(e, r, t[r]);
                    return e
                },
                f = (e, t) => a(e, i(t)),
                b = {};
            ((e, t) => {
                for (var r in t) n(e, r, {
                    get: t[r],
                    enumerable: !0
                })
            })(b, {
                describeVariation: () => g.describeVariation,
                generateAllPaths: () => _,
                generateAllPathsWithTraits: () => I,
                getActiveVariation: () => M,
                getMiddlewareResponse: () => P,
                rewriteWithTraits: () => w,
                rewriteWithoutTraits: () => j
            }), e.exports = ((e, t, r, a) => {
                if (t && "object" == typeof t || "function" == typeof t)
                    for (let i of o(t)) c.call(e, i) || i === r || n(e, i, {
                        get: () => t[i],
                        enumerable: !(a = l(t, i)) || a.enumerable
                    });
                return e
            })(n({}, "__esModule", {
                value: !0
            }), b);
            var g = r(3708),
                m = r(3708),
                h = "__pm__",
                v = "plasmic_seed",
                x = 16,
                y = (e = x) => `${Math.floor(Math.random()*e)}`,
                j = e => {
                    let [t, ...r] = e.split(h), n = r.reduce((e, t) => {
                        let [r, n] = t.split("=");
                        return f(d({}, e), {
                            [r]: n
                        })
                    }, {});
                    return {
                        path: "/" === t ? t : t.endsWith("/") ? t.substring(0, t.length - 1) : t,
                        traits: n
                    }
                },
                O = e => Object.keys(e).sort((e, t) => e < t ? -1 : +(e > t)).map(t => `${h}${t}=${e[t]}`).join(""),
                w = (e, t) => 0 === Object.keys(t).length ? e : `${e}${e.endsWith("/")?"":"/"}${O(t)}`,
                _ = (e, t = x) => I(e, {}, t);

            function I(e, t = {}, r = x) {
                let n = [{}];
                for (let [e, a] of (n.push(...Array(r).fill(0).map((e, t) => ({
                        [v]: t
                    }))), Object.entries(t))) {
                    let t = [];
                    for (let r of a)
                        for (let a of n) t.push(f(d({}, a), {
                            [e]: r
                        }));
                    n.push(...t)
                }
                return n.map(t => w(e, t))
            }
            var P = e => {
                    let t = [],
                        r = Number.isInteger(e.seedRange) ? e.seedRange : x,
                        n = e.cookies[v] || y(r),
                        a = e.traits;
                    return r && r > 0 && (a = f(d({}, a), {
                        [v]: n
                    }), e.cookies[v] || t.push({
                        key: v,
                        value: n
                    })), {
                        pathname: w(e.path, a),
                        cookies: t
                    }
                },
                M = e => {
                    let {
                        splits: t,
                        traits: r,
                        path: n,
                        enableUnseededExperiments: a
                    } = e;
                    return (0, m.getActiveVariation)({
                        splits: t,
                        traits: d({
                            pageUrl: n
                        }, r),
                        enableUnseededExperiments: a,
                        getKnownValue: () => void 0,
                        updateKnownValue: () => null,
                        getRandomValue: e => {
                            var t;
                            return (0, m.getSeededRandomFunction)((null != (t = r[v]) ? t : "") + e)()
                        }
                    })
                }
        },
        96810: (e, t, r) => {
            "use strict";
            var n = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                l = Object.getOwnPropertyNames,
                i = Object.prototype.hasOwnProperty,
                o = (e, t, r, o) => {
                    if (t && "object" == typeof t || "function" == typeof t)
                        for (let s of l(t)) i.call(e, s) || s === r || n(e, s, {
                            get: () => t[s],
                            enumerable: !(o = a(t, s)) || o.enumerable
                        });
                    return e
                },
                s = {};
            e.exports = o(n({}, "__esModule", {
                value: !0
            }), s), ((e, t, r) => (o(e, t, "default"), r && o(r, t, "default")))(s, r(85208), e.exports)
        }
    },
    e => {
        var t = t => e(e.s = t);
        e.O(0, [6593, 3716, 6742, 7086, 2867, 322, 1300, 9528, 4378, 3428, 5824, 8748, 6941, 5716, 1328, 8028, 1397, 4085, 995, 724, 9121, 647, 9042, 1118, 5870, 636, 8792], () => t(48280)), _N_E = e.O()
    }
]);