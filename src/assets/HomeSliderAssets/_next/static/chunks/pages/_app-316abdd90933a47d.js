(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [636], {
        1860: (e, t, r) => {
            "use strict";
            r.d(t, {
                m: () => o
            });
            var n = r(29382),
                s = r(15154);
            class i extends n.Q {
                constructor() {
                    super(), this.setup = e => {
                        if (!s.S$ && window.addEventListener) {
                            let t = () => e();
                            return window.addEventListener("visibilitychange", t, !1), window.addEventListener("focus", t, !1), () => {
                                window.removeEventListener("visibilitychange", t), window.removeEventListener("focus", t)
                            }
                        }
                    }
                }
                onSubscribe() {
                    this.cleanup || this.setEventListener(this.setup)
                }
                onUnsubscribe() {
                    if (!this.hasListeners()) {
                        var e;
                        null == (e = this.cleanup) || e.call(this), this.cleanup = void 0
                    }
                }
                setEventListener(e) {
                    var t;
                    this.setup = e, null == (t = this.cleanup) || t.call(this), this.cleanup = e(e => {
                        "boolean" == typeof e ? this.setFocused(e) : this.onFocus()
                    })
                }
                setFocused(e) {
                    this.focused !== e && (this.focused = e, this.onFocus())
                }
                onFocus() {
                    this.listeners.forEach(({
                        listener: e
                    }) => {
                        e()
                    })
                }
                isFocused() {
                    return "boolean" == typeof this.focused ? this.focused : "undefined" == typeof document || [void 0, "visible", "prerender"].includes(document.visibilityState)
                }
            }
            let o = new i
        },
        2544: (e, t, r) => {
            "use strict";
            var n = r(87711),
                s = r(49794),
                i = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/,
                o = /[\n\r\t]/g,
                a = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//,
                u = /:\d+$/,
                l = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i,
                c = /^[a-zA-Z]:/;

            function h(e) {
                return (e || "").toString().replace(i, "")
            }
            var d = [
                    ["#", "hash"],
                    ["?", "query"],
                    function(e, t) {
                        return m(t.protocol) ? e.replace(/\\/g, "/") : e
                    },
                    ["/", "pathname"],
                    ["@", "auth", 1],
                    [NaN, "host", void 0, 1, 1],
                    [/:(\d*)$/, "port", void 0, 1],
                    [NaN, "hostname", void 0, 1, 1]
                ],
                f = {
                    hash: 1,
                    query: 1
                };

            function p(e) {
                var t, n, s = ("undefined" != typeof window ? window : void 0 !== r.g ? r.g : "undefined" != typeof self ? self : {}).location || {},
                    i = {},
                    o = typeof(e = e || s);
                if ("blob:" === e.protocol) i = new v(unescape(e.pathname), {});
                else if ("string" === o)
                    for (n in i = new v(e, {}), f) delete i[n];
                else if ("object" === o) {
                    for (n in e) n in f || (i[n] = e[n]);
                    void 0 === i.slashes && (i.slashes = a.test(e.href))
                }
                return i
            }

            function m(e) {
                return "file:" === e || "ftp:" === e || "http:" === e || "https:" === e || "ws:" === e || "wss:" === e
            }

            function y(e, t) {
                e = (e = h(e)).replace(o, ""), t = t || {};
                var r, n = l.exec(e),
                    s = n[1] ? n[1].toLowerCase() : "",
                    i = !!n[2],
                    a = !!n[3],
                    u = 0;
                return i ? a ? (r = n[2] + n[3] + n[4], u = n[2].length + n[3].length) : (r = n[2] + n[4], u = n[2].length) : a ? (r = n[3] + n[4], u = n[3].length) : r = n[4], "file:" === s ? u >= 2 && (r = r.slice(2)) : m(s) ? r = n[4] : s ? i && (r = r.slice(2)) : u >= 2 && m(t.protocol) && (r = n[4]), {
                    protocol: s,
                    slashes: i || m(s),
                    slashesCount: u,
                    rest: r
                }
            }

            function v(e, t, r) {
                if (e = (e = h(e)).replace(o, ""), !(this instanceof v)) return new v(e, t, r);
                var i, a, u, l, f, b, g = d.slice(),
                    _ = typeof t,
                    w = 0;
                for ("object" !== _ && "string" !== _ && (r = t, t = null), r && "function" != typeof r && (r = s.parse), i = !(a = y(e || "", t = p(t))).protocol && !a.slashes, this.slashes = a.slashes || i && t.slashes, this.protocol = a.protocol || t.protocol || "", e = a.rest, ("file:" === a.protocol && (2 !== a.slashesCount || c.test(e)) || !a.slashes && (a.protocol || a.slashesCount < 2 || !m(this.protocol))) && (g[3] = [/(.*)/, "pathname"]); w < g.length; w++) {
                    if ("function" == typeof(l = g[w])) {
                        e = l(e, this);
                        continue
                    }
                    u = l[0], b = l[1], u != u ? this[b] = e : "string" == typeof u ? ~(f = "@" === u ? e.lastIndexOf(u) : e.indexOf(u)) && ("number" == typeof l[2] ? (this[b] = e.slice(0, f), e = e.slice(f + l[2])) : (this[b] = e.slice(f), e = e.slice(0, f))) : (f = u.exec(e)) && (this[b] = f[1], e = e.slice(0, f.index)), this[b] = this[b] || i && l[3] && t[b] || "", l[4] && (this[b] = this[b].toLowerCase())
                }
                r && (this.query = r(this.query)), i && t.slashes && "/" !== this.pathname.charAt(0) && ("" !== this.pathname || "" !== t.pathname) && (this.pathname = function(e, t) {
                    if ("" === e) return t;
                    for (var r = (t || "/").split("/").slice(0, -1).concat(e.split("/")), n = r.length, s = r[n - 1], i = !1, o = 0; n--;) "." === r[n] ? r.splice(n, 1) : ".." === r[n] ? (r.splice(n, 1), o++) : o && (0 === n && (i = !0), r.splice(n, 1), o--);
                    return i && r.unshift(""), ("." === s || ".." === s) && r.push(""), r.join("/")
                }(this.pathname, t.pathname)), "/" !== this.pathname.charAt(0) && m(this.protocol) && (this.pathname = "/" + this.pathname), n(this.port, this.protocol) || (this.host = this.hostname, this.port = ""), this.username = this.password = "", this.auth && (~(f = this.auth.indexOf(":")) ? (this.username = this.auth.slice(0, f), this.username = encodeURIComponent(decodeURIComponent(this.username)), this.password = this.auth.slice(f + 1), this.password = encodeURIComponent(decodeURIComponent(this.password))) : this.username = encodeURIComponent(decodeURIComponent(this.auth)), this.auth = this.password ? this.username + ":" + this.password : this.username), this.origin = "file:" !== this.protocol && m(this.protocol) && this.host ? this.protocol + "//" + this.host : "null", this.href = this.toString()
            }
            v.prototype = {
                set: function(e, t, r) {
                    switch (e) {
                        case "query":
                            "string" == typeof t && t.length && (t = (r || s.parse)(t)), this[e] = t;
                            break;
                        case "port":
                            this[e] = t, n(t, this.protocol) ? t && (this.host = this.hostname + ":" + t) : (this.host = this.hostname, this[e] = "");
                            break;
                        case "hostname":
                            this[e] = t, this.port && (t += ":" + this.port), this.host = t;
                            break;
                        case "host":
                            this[e] = t, u.test(t) ? (t = t.split(":"), this.port = t.pop(), this.hostname = t.join(":")) : (this.hostname = t, this.port = "");
                            break;
                        case "protocol":
                            this.protocol = t.toLowerCase(), this.slashes = !r;
                            break;
                        case "pathname":
                        case "hash":
                            if (t) {
                                var i = "pathname" === e ? "/" : "#";
                                this[e] = t.charAt(0) !== i ? i + t : t
                            } else this[e] = t;
                            break;
                        case "username":
                        case "password":
                            this[e] = encodeURIComponent(t);
                            break;
                        case "auth":
                            var o = t.indexOf(":");
                            ~o ? (this.username = t.slice(0, o), this.username = encodeURIComponent(decodeURIComponent(this.username)), this.password = t.slice(o + 1), this.password = encodeURIComponent(decodeURIComponent(this.password))) : this.username = encodeURIComponent(decodeURIComponent(t))
                    }
                    for (var a = 0; a < d.length; a++) {
                        var l = d[a];
                        l[4] && (this[l[1]] = this[l[1]].toLowerCase())
                    }
                    return this.auth = this.password ? this.username + ":" + this.password : this.username, this.origin = "file:" !== this.protocol && m(this.protocol) && this.host ? this.protocol + "//" + this.host : "null", this.href = this.toString(), this
                },
                toString: function(e) {
                    e && "function" == typeof e || (e = s.stringify);
                    var t, r = this.host,
                        n = this.protocol;
                    n && ":" !== n.charAt(n.length - 1) && (n += ":");
                    var i = n + (this.protocol && this.slashes || m(this.protocol) ? "//" : "");
                    return this.username ? (i += this.username, this.password && (i += ":" + this.password), i += "@") : this.password ? (i += ":" + this.password, i += "@") : "file:" !== this.protocol && m(this.protocol) && !r && "/" !== this.pathname && (i += "@"), (":" === r[r.length - 1] || u.test(this.hostname) && !this.port) && (r += ":"), i += r + this.pathname, (t = "object" == typeof this.query ? e(this.query) : this.query) && (i += "?" !== t.charAt(0) ? "?" + t : t), this.hash && (i += this.hash), i
                }
            }, v.extractProtocol = y, v.location = p, v.trimLeft = h, v.qs = s, e.exports = v
        },
        12202: (e, t, r) => {
            "use strict";

            function n() {
                throw Object.defineProperty(Error("`forbidden()` is experimental and only allowed to be enabled when `experimental.authInterrupts` is enabled."), "__NEXT_ERROR_CODE", {
                    value: "E488",
                    enumerable: !1,
                    configurable: !0
                })
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "forbidden", {
                enumerable: !0,
                get: function() {
                    return n
                }
            }), r(3794).HTTP_ERROR_FALLBACK_ERROR_CODE, ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        12647: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "notFound", {
                enumerable: !0,
                get: function() {
                    return s
                }
            });
            let n = "" + r(3794).HTTP_ERROR_FALLBACK_ERROR_CODE + ";404";

            function s() {
                let e = Object.defineProperty(Error(n), "__NEXT_ERROR_CODE", {
                    value: "E394",
                    enumerable: !1,
                    configurable: !0
                });
                throw e.digest = n, e
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        14e3: (e, t, r) => {
            e.exports = r(74895)
        },
        14167: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "unstable_rethrow", {
                enumerable: !0,
                get: function() {
                    return n
                }
            });
            let n = r(54685).unstable_rethrow;
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        15154: (e, t, r) => {
            "use strict";
            r.d(t, {
                Cp: () => p,
                F$: () => d,
                G6: () => S,
                MK: () => c,
                Od: () => f,
                S$: () => n,
                Zw: () => i,
                b_: () => l,
                f8: () => y,
                gn: () => o,
                j3: () => a,
                jY: () => C,
                lQ: () => s,
                nJ: () => h,
                pl: () => O,
                vh: () => u,
                yy: () => w
            });
            let n = "undefined" == typeof window || "Deno" in window;

            function s() {}

            function i(e, t) {
                return "function" == typeof e ? e(t) : e
            }

            function o(e) {
                return "number" == typeof e && e >= 0 && e !== 1 / 0
            }

            function a(e, t) {
                return Math.max(e + (t || 0) - Date.now(), 0)
            }

            function u(e, t, r) {
                return _(e) ? "function" == typeof t ? { ...r,
                    queryKey: e,
                    queryFn: t
                } : { ...t,
                    queryKey: e
                } : e
            }

            function l(e, t, r) {
                return _(e) ? [{ ...t,
                    queryKey: e
                }, r] : [e || {}, t]
            }

            function c(e, t) {
                let {
                    type: r = "all",
                    exact: n,
                    fetchStatus: s,
                    predicate: i,
                    queryKey: o,
                    stale: a
                } = e;
                if (_(o))
                    if (n) {
                        if (t.queryHash !== d(o, t.options)) return !1
                    } else {
                        var u;
                        if (u = t.queryKey, !m(u, o)) return !1
                    }
                if ("all" !== r) {
                    let e = t.isActive();
                    if ("active" === r && !e || "inactive" === r && e) return !1
                }
                return ("boolean" != typeof a || t.isStale() === a) && (void 0 === s || s === t.state.fetchStatus) && (!i || !!i(t))
            }

            function h(e, t) {
                let {
                    exact: r,
                    fetching: n,
                    predicate: s,
                    mutationKey: i
                } = e;
                if (_(i)) {
                    if (!t.options.mutationKey) return !1;
                    if (r) {
                        if (f(t.options.mutationKey) !== f(i)) return !1
                    } else {
                        var o;
                        if (o = t.options.mutationKey, !m(o, i)) return !1
                    }
                }
                return ("boolean" != typeof n || "loading" === t.state.status === n) && (!s || !!s(t))
            }

            function d(e, t) {
                return ((null == t ? void 0 : t.queryKeyHashFn) || f)(e)
            }

            function f(e) {
                return JSON.stringify(e, (e, t) => b(t) ? Object.keys(t).sort().reduce((e, r) => (e[r] = t[r], e), {}) : t)
            }

            function p(e, t) {
                return m(e, t)
            }

            function m(e, t) {
                return e === t || typeof e == typeof t && !!e && !!t && "object" == typeof e && "object" == typeof t && !Object.keys(t).some(r => !m(e[r], t[r]))
            }

            function y(e, t) {
                if (e && !t || t && !e) return !1;
                for (let r in e)
                    if (e[r] !== t[r]) return !1;
                return !0
            }

            function v(e) {
                return Array.isArray(e) && e.length === Object.keys(e).length
            }

            function b(e) {
                if (!g(e)) return !1;
                let t = e.constructor;
                if (void 0 === t) return !0;
                let r = t.prototype;
                return !!g(r) && !!r.hasOwnProperty("isPrototypeOf")
            }

            function g(e) {
                return "[object Object]" === Object.prototype.toString.call(e)
            }

            function _(e) {
                return Array.isArray(e)
            }

            function w(e) {
                return new Promise(t => {
                    setTimeout(t, e)
                })
            }

            function S(e) {
                w(0).then(e)
            }

            function C() {
                if ("function" == typeof AbortController) return new AbortController
            }

            function O(e, t, r) {
                return null != r.isDataEqual && r.isDataEqual(e, t) ? e : "function" == typeof r.structuralSharing ? r.structuralSharing(e, t) : !1 !== r.structuralSharing ? function e(t, r) {
                    if (t === r) return t;
                    let n = v(t) && v(r);
                    if (n || b(t) && b(r)) {
                        let s = n ? t.length : Object.keys(t).length,
                            i = n ? r : Object.keys(r),
                            o = i.length,
                            a = n ? [] : {},
                            u = 0;
                        for (let s = 0; s < o; s++) {
                            let o = n ? s : i[s];
                            a[o] = e(t[o], r[o]), a[o] === t[o] && u++
                        }
                        return s === o && u === s ? t : a
                    }
                    return r
                }(e, t) : t
            }
        },
        16691: (e, t, r) => {
            "use strict";
            r.r(t), r.d(t, {
                default: () => en
            });
            var n = r(37876),
                s = r(94250),
                i = r.n(s),
                o = r(14232),
                a = r(2544),
                u = r.n(a),
                l = r(45009),
                c = r.n(l),
                h = r(17806),
                d = r.n(h),
                f = r(24337),
                p = r.n(f);
            r(89704);
            var m = r(21379),
                y = r(65364),
                v = () => {
                    window.va || (window.va = function(...e) {
                        (window.vaq = window.vaq || []).push(e)
                    })
                };

            function b() {
                return "undefined" != typeof window
            }

            function g() {
                return "production"
            }

            function _() {
                return (b() ? window.vam : g()) || "production"
            }

            function w() {
                return "development" === _()
            }

            function S(e) {
                return (0, o.useEffect)(() => {
                    var t;
                    e.beforeSend && (null == (t = window.va) || t.call(window, "beforeSend", e.beforeSend))
                }, [e.beforeSend]), (0, o.useEffect)(() => {
                    ! function(e = {
                        debug: !0
                    }) {
                        var t;
                        if (!b()) return;
                        ! function(e = "auto") {
                            if ("auto" === e) {
                                window.vam = g();
                                return
                            }
                            window.vam = e
                        }(e.mode), v(), e.beforeSend && (null == (t = window.va) || t.call(window, "beforeSend", e.beforeSend));
                        let r = e.scriptSrc ? e.scriptSrc : w() ? "https://va.vercel-scripts.com/v1/script.debug.js" : e.basePath ? `${e.basePath}/insights/script.js` : "/_vercel/insights/script.js";
                        if (document.head.querySelector(`script[src*="${r}"]`)) return;
                        let n = document.createElement("script");
                        n.src = r, n.defer = !0, n.dataset.sdkn = "@vercel/analytics" + (e.framework ? `/${e.framework}` : ""), n.dataset.sdkv = "1.5.0", e.disableAutoTrack && (n.dataset.disableAutoTrack = "1"), e.endpoint ? n.dataset.endpoint = e.endpoint : e.basePath && (n.dataset.endpoint = `${e.basePath}/insights`), e.dsn && (n.dataset.dsn = e.dsn), n.onerror = () => {
                            let e = w() ? "Please check if any ad blockers are enabled and try again." : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
                            console.log(`[Vercel Web Analytics] Failed to load script from ${r}. ${e}`)
                        }, w() && !1 === e.debug && (n.dataset.debug = "false"), document.head.appendChild(n)
                    }({
                        framework: e.framework || "react",
                        basePath: e.basePath ? ? function() {
                            if (void 0 !== y && void 0 !== y.env) return y.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH
                        }(),
                        ...void 0 !== e.route && {
                            disableAutoTrack: !0
                        },
                        ...e
                    })
                }, []), (0, o.useEffect)(() => {
                    e.route && e.path && function({
                        route: e,
                        path: t
                    }) {
                        var r;
                        null == (r = window.va) || r.call(window, "pageview", {
                            route: e,
                            path: t
                        })
                    }({
                        route: e.route,
                        path: e.path
                    })
                }, [e.route, e.path]), null
            }
            var C = r(89099);
            let O = {
                    source: "utm_source",
                    medium: "utm_medium",
                    url: "utm_url"
                },
                R = e => {
                    let t = document.referrer.toLowerCase(),
                        r = new URLSearchParams(window.location.search).get("utm_medium");
                    return t.includes(e) && "paid-search" === r ? "paid-search" : "organic-search"
                },
                E = e => {
                    let t = document.referrer.toLowerCase(),
                        r = new URLSearchParams(window.location.search).get("utm_medium");
                    return t.includes(e) && "paid-social" === r ? "paid-social" : "organic-social"
                },
                P = [{
                    keyword: "google",
                    medium: R("google"),
                    source: "google"
                }, {
                    keyword: "bing",
                    medium: R("bing"),
                    source: "bing"
                }, {
                    keyword: "yahoo",
                    medium: R("yahoo"),
                    source: "yahoo"
                }, {
                    keyword: "linkedin",
                    medium: E("linkedin"),
                    source: "linkedin"
                }, {
                    keyword: "facebook",
                    medium: E("facebook"),
                    source: "facebook"
                }, {
                    keyword: "twitter",
                    medium: E("twitter"),
                    source: "twitter"
                }, {
                    keyword: "youtube",
                    medium: "organic-social",
                    source: "youtube"
                }],
                j = () => {
                    let e = (0, C.useRouter)();
                    (0, o.useEffect)(() => {
                        let {
                            query: t
                        } = e, r = document.referrer.toLowerCase(), n = !1, s = P.find(e => {
                            let {
                                keyword: t
                            } = e;
                            return r.includes(t)
                        });
                        s && !n && (localStorage.setItem("utm_medium", s.medium), localStorage.setItem("utm_source", s.source), n = !0);
                        let i = window.location.href;
                        localStorage.setItem("utm_url", i), Object.entries(t).forEach(e => {
                            let [t, r] = e;
                            !Array.isArray(r) && (O[t] ? (localStorage.setItem(O[t], r), n = !0) : t.startsWith("utm") && (localStorage.setItem(t, r), n = !0))
                        }), !n && (localStorage.getItem("utm_medium") || localStorage.setItem("utm_medium", "direct"), localStorage.getItem("utm_source") || localStorage.setItem("utm_source", "website"))
                    }, [e.query]), (0, o.useEffect)(() => {
                        let e = e => {
                            "hsFormCallback" === e.data.type && "onReady" === e.data.eventName && Object.entries(localStorage).filter(e => {
                                let [t] = e;
                                return t.startsWith("utm")
                            }).forEach(e => {
                                let [t, r] = e, n = document.querySelector("input[name=".concat(t, "]"));
                                n && (n.value = r)
                            })
                        };
                        return window.addEventListener("message", e), () => {
                            window.removeEventListener("message", e)
                        }
                    }, [])
                };
            var F = r(82360),
                x = r(15154);
            let A = console;
            var T = r(68941),
                q = r(64650);
            class k {
                destroy() {
                    this.clearGcTimeout()
                }
                scheduleGc() {
                    this.clearGcTimeout(), (0, x.gn)(this.cacheTime) && (this.gcTimeout = setTimeout(() => {
                        this.optionalRemove()
                    }, this.cacheTime))
                }
                updateCacheTime(e) {
                    this.cacheTime = Math.max(this.cacheTime || 0, null != e ? e : x.S$ ? 1 / 0 : 3e5)
                }
                clearGcTimeout() {
                    this.gcTimeout && (clearTimeout(this.gcTimeout), this.gcTimeout = void 0)
                }
            }
            class M extends k {
                constructor(e) {
                    super(), this.abortSignalConsumed = !1, this.defaultOptions = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.cache = e.cache, this.logger = e.logger || A, this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.initialState = e.state || function(e) {
                        let t = "function" == typeof e.initialData ? e.initialData() : e.initialData,
                            r = void 0 !== t,
                            n = r ? "function" == typeof e.initialDataUpdatedAt ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
                        return {
                            data: t,
                            dataUpdateCount: 0,
                            dataUpdatedAt: r ? null != n ? n : Date.now() : 0,
                            error: null,
                            errorUpdateCount: 0,
                            errorUpdatedAt: 0,
                            fetchFailureCount: 0,
                            fetchFailureReason: null,
                            fetchMeta: null,
                            isInvalidated: !1,
                            status: r ? "success" : "loading",
                            fetchStatus: "idle"
                        }
                    }(this.options), this.state = this.initialState, this.scheduleGc()
                }
                get meta() {
                    return this.options.meta
                }
                setOptions(e) {
                    this.options = { ...this.defaultOptions,
                        ...e
                    }, this.updateCacheTime(this.options.cacheTime)
                }
                optionalRemove() {
                    this.observers.length || "idle" !== this.state.fetchStatus || this.cache.remove(this)
                }
                setData(e, t) {
                    let r = (0, x.pl)(this.state.data, e, this.options);
                    return this.dispatch({
                        data: r,
                        type: "success",
                        dataUpdatedAt: null == t ? void 0 : t.updatedAt,
                        manual: null == t ? void 0 : t.manual
                    }), r
                }
                setState(e, t) {
                    this.dispatch({
                        type: "setState",
                        state: e,
                        setStateOptions: t
                    })
                }
                cancel(e) {
                    var t;
                    let r = this.promise;
                    return null == (t = this.retryer) || t.cancel(e), r ? r.then(x.lQ).catch(x.lQ) : Promise.resolve()
                }
                destroy() {
                    super.destroy(), this.cancel({
                        silent: !0
                    })
                }
                reset() {
                    this.destroy(), this.setState(this.initialState)
                }
                isActive() {
                    return this.observers.some(e => !1 !== e.options.enabled)
                }
                isDisabled() {
                    return this.getObserversCount() > 0 && !this.isActive()
                }
                isStale() {
                    return this.state.isInvalidated || !this.state.dataUpdatedAt || this.observers.some(e => e.getCurrentResult().isStale)
                }
                isStaleByTime(e = 0) {
                    return this.state.isInvalidated || !this.state.dataUpdatedAt || !(0, x.j3)(this.state.dataUpdatedAt, e)
                }
                onFocus() {
                    var e;
                    let t = this.observers.find(e => e.shouldFetchOnWindowFocus());
                    t && t.refetch({
                        cancelRefetch: !1
                    }), null == (e = this.retryer) || e.continue()
                }
                onOnline() {
                    var e;
                    let t = this.observers.find(e => e.shouldFetchOnReconnect());
                    t && t.refetch({
                        cancelRefetch: !1
                    }), null == (e = this.retryer) || e.continue()
                }
                addObserver(e) {
                    this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.cache.notify({
                        type: "observerAdded",
                        query: this,
                        observer: e
                    }))
                }
                removeObserver(e) {
                    this.observers.includes(e) && (this.observers = this.observers.filter(t => t !== e), this.observers.length || (this.retryer && (this.abortSignalConsumed ? this.retryer.cancel({
                        revert: !0
                    }) : this.retryer.cancelRetry()), this.scheduleGc()), this.cache.notify({
                        type: "observerRemoved",
                        query: this,
                        observer: e
                    }))
                }
                getObserversCount() {
                    return this.observers.length
                }
                invalidate() {
                    this.state.isInvalidated || this.dispatch({
                        type: "invalidate"
                    })
                }
                fetch(e, t) {
                    var r, n, s, i;
                    if ("idle" !== this.state.fetchStatus) {
                        if (this.state.dataUpdatedAt && null != t && t.cancelRefetch) this.cancel({
                            silent: !0
                        });
                        else if (this.promise) return null == (s = this.retryer) || s.continueRetry(), this.promise
                    }
                    if (e && this.setOptions(e), !this.options.queryFn) {
                        let e = this.observers.find(e => e.options.queryFn);
                        e && this.setOptions(e.options)
                    }
                    let o = (0, x.jY)(),
                        a = {
                            queryKey: this.queryKey,
                            pageParam: void 0,
                            meta: this.meta
                        },
                        u = e => {
                            Object.defineProperty(e, "signal", {
                                enumerable: !0,
                                get: () => {
                                    if (o) return this.abortSignalConsumed = !0, o.signal
                                }
                            })
                        };
                    u(a);
                    let l = {
                        fetchOptions: t,
                        options: this.options,
                        queryKey: this.queryKey,
                        state: this.state,
                        fetchFn: () => this.options.queryFn ? (this.abortSignalConsumed = !1, this.options.queryFn(a)) : Promise.reject("Missing queryFn for queryKey '" + this.options.queryHash + "'")
                    };
                    u(l), null == (r = this.options.behavior) || r.onFetch(l), this.revertState = this.state, ("idle" === this.state.fetchStatus || this.state.fetchMeta !== (null == (n = l.fetchOptions) ? void 0 : n.meta)) && this.dispatch({
                        type: "fetch",
                        meta: null == (i = l.fetchOptions) ? void 0 : i.meta
                    });
                    let c = e => {
                        if ((0, q.wm)(e) && e.silent || this.dispatch({
                                type: "error",
                                error: e
                            }), !(0, q.wm)(e)) {
                            var t, r, n, s;
                            null == (t = (r = this.cache.config).onError) || t.call(r, e, this), null == (n = (s = this.cache.config).onSettled) || n.call(s, this.state.data, e, this)
                        }
                        this.isFetchingOptimistic || this.scheduleGc(), this.isFetchingOptimistic = !1
                    };
                    return this.retryer = (0, q.II)({
                        fn: l.fetchFn,
                        abort: null == o ? void 0 : o.abort.bind(o),
                        onSuccess: e => {
                            var t, r, n, s;
                            if (void 0 === e) return void c(Error(this.queryHash + " data is undefined"));
                            this.setData(e), null == (t = (r = this.cache.config).onSuccess) || t.call(r, e, this), null == (n = (s = this.cache.config).onSettled) || n.call(s, e, this.state.error, this), this.isFetchingOptimistic || this.scheduleGc(), this.isFetchingOptimistic = !1
                        },
                        onError: c,
                        onFail: (e, t) => {
                            this.dispatch({
                                type: "failed",
                                failureCount: e,
                                error: t
                            })
                        },
                        onPause: () => {
                            this.dispatch({
                                type: "pause"
                            })
                        },
                        onContinue: () => {
                            this.dispatch({
                                type: "continue"
                            })
                        },
                        retry: l.options.retry,
                        retryDelay: l.options.retryDelay,
                        networkMode: l.options.networkMode
                    }), this.promise = this.retryer.promise, this.promise
                }
                dispatch(e) {
                    this.state = (t => {
                        var r, n;
                        switch (e.type) {
                            case "failed":
                                return { ...t,
                                    fetchFailureCount: e.failureCount,
                                    fetchFailureReason: e.error
                                };
                            case "pause":
                                return { ...t,
                                    fetchStatus: "paused"
                                };
                            case "continue":
                                return { ...t,
                                    fetchStatus: "fetching"
                                };
                            case "fetch":
                                return { ...t,
                                    fetchFailureCount: 0,
                                    fetchFailureReason: null,
                                    fetchMeta: null != (r = e.meta) ? r : null,
                                    fetchStatus: (0, q.v_)(this.options.networkMode) ? "fetching" : "paused",
                                    ...!t.dataUpdatedAt && {
                                        error: null,
                                        status: "loading"
                                    }
                                };
                            case "success":
                                return { ...t,
                                    data: e.data,
                                    dataUpdateCount: t.dataUpdateCount + 1,
                                    dataUpdatedAt: null != (n = e.dataUpdatedAt) ? n : Date.now(),
                                    error: null,
                                    isInvalidated: !1,
                                    status: "success",
                                    ...!e.manual && {
                                        fetchStatus: "idle",
                                        fetchFailureCount: 0,
                                        fetchFailureReason: null
                                    }
                                };
                            case "error":
                                let s = e.error;
                                if ((0, q.wm)(s) && s.revert && this.revertState) return { ...this.revertState,
                                    fetchStatus: "idle"
                                };
                                return { ...t,
                                    error: s,
                                    errorUpdateCount: t.errorUpdateCount + 1,
                                    errorUpdatedAt: Date.now(),
                                    fetchFailureCount: t.fetchFailureCount + 1,
                                    fetchFailureReason: s,
                                    fetchStatus: "idle",
                                    status: "error"
                                };
                            case "invalidate":
                                return { ...t,
                                    isInvalidated: !0
                                };
                            case "setState":
                                return { ...t,
                                    ...e.state
                                }
                        }
                    })(this.state), T.j.batch(() => {
                        this.observers.forEach(t => {
                            t.onQueryUpdate(e)
                        }), this.cache.notify({
                            query: this,
                            type: "updated",
                            action: e
                        })
                    })
                }
            }
            var I = r(29382);
            class L extends I.Q {
                constructor(e) {
                    super(), this.config = e || {}, this.queries = [], this.queriesMap = {}
                }
                build(e, t, r) {
                    var n;
                    let s = t.queryKey,
                        i = null != (n = t.queryHash) ? n : (0, x.F$)(s, t),
                        o = this.get(i);
                    return o || (o = new M({
                        cache: this,
                        logger: e.getLogger(),
                        queryKey: s,
                        queryHash: i,
                        options: e.defaultQueryOptions(t),
                        state: r,
                        defaultOptions: e.getQueryDefaults(s)
                    }), this.add(o)), o
                }
                add(e) {
                    this.queriesMap[e.queryHash] || (this.queriesMap[e.queryHash] = e, this.queries.push(e), this.notify({
                        type: "added",
                        query: e
                    }))
                }
                remove(e) {
                    let t = this.queriesMap[e.queryHash];
                    t && (e.destroy(), this.queries = this.queries.filter(t => t !== e), t === e && delete this.queriesMap[e.queryHash], this.notify({
                        type: "removed",
                        query: e
                    }))
                }
                clear() {
                    T.j.batch(() => {
                        this.queries.forEach(e => {
                            this.remove(e)
                        })
                    })
                }
                get(e) {
                    return this.queriesMap[e]
                }
                getAll() {
                    return this.queries
                }
                find(e, t) {
                    let [r] = (0, x.b_)(e, t);
                    return void 0 === r.exact && (r.exact = !0), this.queries.find(e => (0, x.MK)(r, e))
                }
                findAll(e, t) {
                    let [r] = (0, x.b_)(e, t);
                    return Object.keys(r).length > 0 ? this.queries.filter(e => (0, x.MK)(r, e)) : this.queries
                }
                notify(e) {
                    T.j.batch(() => {
                        this.listeners.forEach(({
                            listener: t
                        }) => {
                            t(e)
                        })
                    })
                }
                onFocus() {
                    T.j.batch(() => {
                        this.queries.forEach(e => {
                            e.onFocus()
                        })
                    })
                }
                onOnline() {
                    T.j.batch(() => {
                        this.queries.forEach(e => {
                            e.onOnline()
                        })
                    })
                }
            }
            class D extends k {
                constructor(e) {
                    super(), this.defaultOptions = e.defaultOptions, this.mutationId = e.mutationId, this.mutationCache = e.mutationCache, this.logger = e.logger || A, this.observers = [], this.state = e.state || {
                        context: void 0,
                        data: void 0,
                        error: null,
                        failureCount: 0,
                        failureReason: null,
                        isPaused: !1,
                        status: "idle",
                        variables: void 0
                    }, this.setOptions(e.options), this.scheduleGc()
                }
                setOptions(e) {
                    this.options = { ...this.defaultOptions,
                        ...e
                    }, this.updateCacheTime(this.options.cacheTime)
                }
                get meta() {
                    return this.options.meta
                }
                setState(e) {
                    this.dispatch({
                        type: "setState",
                        state: e
                    })
                }
                addObserver(e) {
                    this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.mutationCache.notify({
                        type: "observerAdded",
                        mutation: this,
                        observer: e
                    }))
                }
                removeObserver(e) {
                    this.observers = this.observers.filter(t => t !== e), this.scheduleGc(), this.mutationCache.notify({
                        type: "observerRemoved",
                        mutation: this,
                        observer: e
                    })
                }
                optionalRemove() {
                    this.observers.length || ("loading" === this.state.status ? this.scheduleGc() : this.mutationCache.remove(this))
                }
                continue () {
                    var e, t;
                    return null != (e = null == (t = this.retryer) ? void 0 : t.continue()) ? e : this.execute()
                }
                async execute() {
                    var e, t, r, n, s, i, o, a, u, l, c, h, d, f, p, m, y, v, b, g, _;
                    let w = "loading" === this.state.status;
                    try {
                        if (!w) {
                            this.dispatch({
                                type: "loading",
                                variables: this.options.variables
                            }), await (null == (u = (l = this.mutationCache.config).onMutate) ? void 0 : u.call(l, this.state.variables, this));
                            let e = await (null == (c = (h = this.options).onMutate) ? void 0 : c.call(h, this.state.variables));
                            e !== this.state.context && this.dispatch({
                                type: "loading",
                                context: e,
                                variables: this.state.variables
                            })
                        }
                        let d = await (this.retryer = (0, q.II)({
                            fn: () => this.options.mutationFn ? this.options.mutationFn(this.state.variables) : Promise.reject("No mutationFn found"),
                            onFail: (e, t) => {
                                this.dispatch({
                                    type: "failed",
                                    failureCount: e,
                                    error: t
                                })
                            },
                            onPause: () => {
                                this.dispatch({
                                    type: "pause"
                                })
                            },
                            onContinue: () => {
                                this.dispatch({
                                    type: "continue"
                                })
                            },
                            retry: null != (_ = this.options.retry) ? _ : 0,
                            retryDelay: this.options.retryDelay,
                            networkMode: this.options.networkMode
                        }), this.retryer.promise);
                        return await (null == (e = (t = this.mutationCache.config).onSuccess) ? void 0 : e.call(t, d, this.state.variables, this.state.context, this)), await (null == (r = (n = this.options).onSuccess) ? void 0 : r.call(n, d, this.state.variables, this.state.context)), await (null == (s = (i = this.mutationCache.config).onSettled) ? void 0 : s.call(i, d, null, this.state.variables, this.state.context, this)), await (null == (o = (a = this.options).onSettled) ? void 0 : o.call(a, d, null, this.state.variables, this.state.context)), this.dispatch({
                            type: "success",
                            data: d
                        }), d
                    } catch (e) {
                        try {
                            throw await (null == (d = (f = this.mutationCache.config).onError) ? void 0 : d.call(f, e, this.state.variables, this.state.context, this)), await (null == (p = (m = this.options).onError) ? void 0 : p.call(m, e, this.state.variables, this.state.context)), await (null == (y = (v = this.mutationCache.config).onSettled) ? void 0 : y.call(v, void 0, e, this.state.variables, this.state.context, this)), await (null == (b = (g = this.options).onSettled) ? void 0 : b.call(g, void 0, e, this.state.variables, this.state.context)), e
                        } finally {
                            this.dispatch({
                                type: "error",
                                error: e
                            })
                        }
                    }
                }
                dispatch(e) {
                    this.state = (t => {
                        switch (e.type) {
                            case "failed":
                                return { ...t,
                                    failureCount: e.failureCount,
                                    failureReason: e.error
                                };
                            case "pause":
                                return { ...t,
                                    isPaused: !0
                                };
                            case "continue":
                                return { ...t,
                                    isPaused: !1
                                };
                            case "loading":
                                return { ...t,
                                    context: e.context,
                                    data: void 0,
                                    failureCount: 0,
                                    failureReason: null,
                                    error: null,
                                    isPaused: !(0, q.v_)(this.options.networkMode),
                                    status: "loading",
                                    variables: e.variables
                                };
                            case "success":
                                return { ...t,
                                    data: e.data,
                                    failureCount: 0,
                                    failureReason: null,
                                    error: null,
                                    status: "success",
                                    isPaused: !1
                                };
                            case "error":
                                return { ...t,
                                    data: void 0,
                                    error: e.error,
                                    failureCount: t.failureCount + 1,
                                    failureReason: e.error,
                                    isPaused: !1,
                                    status: "error"
                                };
                            case "setState":
                                return { ...t,
                                    ...e.state
                                }
                        }
                    })(this.state), T.j.batch(() => {
                        this.observers.forEach(t => {
                            t.onMutationUpdate(e)
                        }), this.mutationCache.notify({
                            mutation: this,
                            type: "updated",
                            action: e
                        })
                    })
                }
            }
            class N extends I.Q {
                constructor(e) {
                    super(), this.config = e || {}, this.mutations = [], this.mutationId = 0
                }
                build(e, t, r) {
                    let n = new D({
                        mutationCache: this,
                        logger: e.getLogger(),
                        mutationId: ++this.mutationId,
                        options: e.defaultMutationOptions(t),
                        state: r,
                        defaultOptions: t.mutationKey ? e.getMutationDefaults(t.mutationKey) : void 0
                    });
                    return this.add(n), n
                }
                add(e) {
                    this.mutations.push(e), this.notify({
                        type: "added",
                        mutation: e
                    })
                }
                remove(e) {
                    this.mutations = this.mutations.filter(t => t !== e), this.notify({
                        type: "removed",
                        mutation: e
                    })
                }
                clear() {
                    T.j.batch(() => {
                        this.mutations.forEach(e => {
                            this.remove(e)
                        })
                    })
                }
                getAll() {
                    return this.mutations
                }
                find(e) {
                    return void 0 === e.exact && (e.exact = !0), this.mutations.find(t => (0, x.nJ)(e, t))
                }
                findAll(e) {
                    return this.mutations.filter(t => (0, x.nJ)(e, t))
                }
                notify(e) {
                    T.j.batch(() => {
                        this.listeners.forEach(({
                            listener: t
                        }) => {
                            t(e)
                        })
                    })
                }
                resumePausedMutations() {
                    var e;
                    return this.resuming = (null != (e = this.resuming) ? e : Promise.resolve()).then(() => {
                        let e = this.mutations.filter(e => e.state.isPaused);
                        return T.j.batch(() => e.reduce((e, t) => e.then(() => t.continue().catch(x.lQ)), Promise.resolve()))
                    }).then(() => {
                        this.resuming = void 0
                    }), this.resuming
                }
            }
            var Q = r(1860),
                U = r(97555);

            function K(e, t) {
                return null == e.getNextPageParam ? void 0 : e.getNextPageParam(t[t.length - 1], t)
            }
            class z {
                constructor(e = {}) {
                    this.queryCache = e.queryCache || new L, this.mutationCache = e.mutationCache || new N, this.logger = e.logger || A, this.defaultOptions = e.defaultOptions || {}, this.queryDefaults = [], this.mutationDefaults = [], this.mountCount = 0
                }
                mount() {
                    this.mountCount++, 1 === this.mountCount && (this.unsubscribeFocus = Q.m.subscribe(() => {
                        Q.m.isFocused() && (this.resumePausedMutations(), this.queryCache.onFocus())
                    }), this.unsubscribeOnline = U.t.subscribe(() => {
                        U.t.isOnline() && (this.resumePausedMutations(), this.queryCache.onOnline())
                    }))
                }
                unmount() {
                    var e, t;
                    this.mountCount--, 0 === this.mountCount && (null == (e = this.unsubscribeFocus) || e.call(this), this.unsubscribeFocus = void 0, null == (t = this.unsubscribeOnline) || t.call(this), this.unsubscribeOnline = void 0)
                }
                isFetching(e, t) {
                    let [r] = (0, x.b_)(e, t);
                    return r.fetchStatus = "fetching", this.queryCache.findAll(r).length
                }
                isMutating(e) {
                    return this.mutationCache.findAll({ ...e,
                        fetching: !0
                    }).length
                }
                getQueryData(e, t) {
                    var r;
                    return null == (r = this.queryCache.find(e, t)) ? void 0 : r.state.data
                }
                ensureQueryData(e, t, r) {
                    let n = (0, x.vh)(e, t, r),
                        s = this.getQueryData(n.queryKey);
                    return s ? Promise.resolve(s) : this.fetchQuery(n)
                }
                getQueriesData(e) {
                    return this.getQueryCache().findAll(e).map(({
                        queryKey: e,
                        state: t
                    }) => [e, t.data])
                }
                setQueryData(e, t, r) {
                    let n = this.queryCache.find(e),
                        s = null == n ? void 0 : n.state.data,
                        i = (0, x.Zw)(t, s);
                    if (void 0 === i) return;
                    let o = (0, x.vh)(e),
                        a = this.defaultQueryOptions(o);
                    return this.queryCache.build(this, a).setData(i, { ...r,
                        manual: !0
                    })
                }
                setQueriesData(e, t, r) {
                    return T.j.batch(() => this.getQueryCache().findAll(e).map(({
                        queryKey: e
                    }) => [e, this.setQueryData(e, t, r)]))
                }
                getQueryState(e, t) {
                    var r;
                    return null == (r = this.queryCache.find(e, t)) ? void 0 : r.state
                }
                removeQueries(e, t) {
                    let [r] = (0, x.b_)(e, t), n = this.queryCache;
                    T.j.batch(() => {
                        n.findAll(r).forEach(e => {
                            n.remove(e)
                        })
                    })
                }
                resetQueries(e, t, r) {
                    let [n, s] = (0, x.b_)(e, t, r), i = this.queryCache, o = {
                        type: "active",
                        ...n
                    };
                    return T.j.batch(() => (i.findAll(n).forEach(e => {
                        e.reset()
                    }), this.refetchQueries(o, s)))
                }
                cancelQueries(e, t, r) {
                    let [n, s = {}] = (0, x.b_)(e, t, r);
                    return void 0 === s.revert && (s.revert = !0), Promise.all(T.j.batch(() => this.queryCache.findAll(n).map(e => e.cancel(s)))).then(x.lQ).catch(x.lQ)
                }
                invalidateQueries(e, t, r) {
                    let [n, s] = (0, x.b_)(e, t, r);
                    return T.j.batch(() => {
                        var e, t;
                        if (this.queryCache.findAll(n).forEach(e => {
                                e.invalidate()
                            }), "none" === n.refetchType) return Promise.resolve();
                        let r = { ...n,
                            type: null != (e = null != (t = n.refetchType) ? t : n.type) ? e : "active"
                        };
                        return this.refetchQueries(r, s)
                    })
                }
                refetchQueries(e, t, r) {
                    let [n, s] = (0, x.b_)(e, t, r), i = Promise.all(T.j.batch(() => this.queryCache.findAll(n).filter(e => !e.isDisabled()).map(e => {
                        var t;
                        return e.fetch(void 0, { ...s,
                            cancelRefetch: null == (t = null == s ? void 0 : s.cancelRefetch) || t,
                            meta: {
                                refetchPage: n.refetchPage
                            }
                        })
                    }))).then(x.lQ);
                    return null != s && s.throwOnError || (i = i.catch(x.lQ)), i
                }
                fetchQuery(e, t, r) {
                    let n = (0, x.vh)(e, t, r),
                        s = this.defaultQueryOptions(n);
                    void 0 === s.retry && (s.retry = !1);
                    let i = this.queryCache.build(this, s);
                    return i.isStaleByTime(s.staleTime) ? i.fetch(s) : Promise.resolve(i.state.data)
                }
                prefetchQuery(e, t, r) {
                    return this.fetchQuery(e, t, r).then(x.lQ).catch(x.lQ)
                }
                fetchInfiniteQuery(e, t, r) {
                    let n = (0, x.vh)(e, t, r);
                    return n.behavior = {
                        onFetch: e => {
                            e.fetchFn = () => {
                                var t, r, n, s, i, o, a, u;
                                let l, c = null == (t = e.fetchOptions) || null == (r = t.meta) ? void 0 : r.refetchPage,
                                    h = null == (n = e.fetchOptions) || null == (s = n.meta) ? void 0 : s.fetchMore,
                                    d = null == h ? void 0 : h.pageParam,
                                    f = (null == h ? void 0 : h.direction) === "forward",
                                    p = (null == h ? void 0 : h.direction) === "backward",
                                    m = (null == (i = e.state.data) ? void 0 : i.pages) || [],
                                    y = (null == (o = e.state.data) ? void 0 : o.pageParams) || [],
                                    v = y,
                                    b = !1,
                                    g = t => {
                                        Object.defineProperty(t, "signal", {
                                            enumerable: !0,
                                            get: () => {
                                                var t, r;
                                                return null != (t = e.signal) && t.aborted ? b = !0 : null == (r = e.signal) || r.addEventListener("abort", () => {
                                                    b = !0
                                                }), e.signal
                                            }
                                        })
                                    },
                                    _ = e.options.queryFn || (() => Promise.reject("Missing queryFn for queryKey '" + e.options.queryHash + "'")),
                                    w = (e, t, r, n) => (v = n ? [t, ...v] : [...v, t], n ? [r, ...e] : [...e, r]),
                                    S = (t, r, n, s) => {
                                        if (b) return Promise.reject("Cancelled");
                                        if (void 0 === n && !r && t.length) return Promise.resolve(t);
                                        let i = {
                                            queryKey: e.queryKey,
                                            pageParam: n,
                                            meta: e.options.meta
                                        };
                                        return g(i), Promise.resolve(_(i)).then(e => w(t, n, e, s))
                                    };
                                if (m.length)
                                    if (f) {
                                        let t = void 0 !== d,
                                            r = t ? d : K(e.options, m);
                                        l = S(m, t, r)
                                    } else if (p) {
                                    let t = void 0 !== d,
                                        r = t ? d : (a = e.options, u = m, null == a.getPreviousPageParam ? void 0 : a.getPreviousPageParam(u[0], u));
                                    l = S(m, t, r, !0)
                                } else {
                                    v = [];
                                    let t = void 0 === e.options.getNextPageParam;
                                    l = !c || !m[0] || c(m[0], 0, m) ? S([], t, y[0]) : Promise.resolve(w([], y[0], m[0]));
                                    for (let r = 1; r < m.length; r++) l = l.then(n => {
                                        if (!c || !m[r] || c(m[r], r, m)) {
                                            let s = t ? y[r] : K(e.options, n);
                                            return S(n, t, s)
                                        }
                                        return Promise.resolve(w(n, y[r], m[r]))
                                    })
                                } else l = S([]);
                                return l.then(e => ({
                                    pages: e,
                                    pageParams: v
                                }))
                            }
                        }
                    }, this.fetchQuery(n)
                }
                prefetchInfiniteQuery(e, t, r) {
                    return this.fetchInfiniteQuery(e, t, r).then(x.lQ).catch(x.lQ)
                }
                resumePausedMutations() {
                    return this.mutationCache.resumePausedMutations()
                }
                getQueryCache() {
                    return this.queryCache
                }
                getMutationCache() {
                    return this.mutationCache
                }
                getLogger() {
                    return this.logger
                }
                getDefaultOptions() {
                    return this.defaultOptions
                }
                setDefaultOptions(e) {
                    this.defaultOptions = e
                }
                setQueryDefaults(e, t) {
                    let r = this.queryDefaults.find(t => (0, x.Od)(e) === (0, x.Od)(t.queryKey));
                    r ? r.defaultOptions = t : this.queryDefaults.push({
                        queryKey: e,
                        defaultOptions: t
                    })
                }
                getQueryDefaults(e) {
                    if (!e) return;
                    let t = this.queryDefaults.find(t => (0, x.Cp)(e, t.queryKey));
                    return null == t ? void 0 : t.defaultOptions
                }
                setMutationDefaults(e, t) {
                    let r = this.mutationDefaults.find(t => (0, x.Od)(e) === (0, x.Od)(t.mutationKey));
                    r ? r.defaultOptions = t : this.mutationDefaults.push({
                        mutationKey: e,
                        defaultOptions: t
                    })
                }
                getMutationDefaults(e) {
                    if (!e) return;
                    let t = this.mutationDefaults.find(t => (0, x.Cp)(e, t.mutationKey));
                    return null == t ? void 0 : t.defaultOptions
                }
                defaultQueryOptions(e) {
                    if (null != e && e._defaulted) return e;
                    let t = { ...this.defaultOptions.queries,
                        ...this.getQueryDefaults(null == e ? void 0 : e.queryKey),
                        ...e,
                        _defaulted: !0
                    };
                    return !t.queryHash && t.queryKey && (t.queryHash = (0, x.F$)(t.queryKey, t)), void 0 === t.refetchOnReconnect && (t.refetchOnReconnect = "always" !== t.networkMode), void 0 === t.useErrorBoundary && (t.useErrorBoundary = !!t.suspense), t
                }
                defaultMutationOptions(e) {
                    return null != e && e._defaulted ? e : { ...this.defaultOptions.mutations,
                        ...this.getMutationDefaults(null == e ? void 0 : e.mutationKey),
                        ...e,
                        _defaulted: !0
                    }
                }
                clear() {
                    this.queryCache.clear(), this.mutationCache.clear()
                }
            }
            var H = r(85461),
                $ = r(69241),
                B = r(14e3),
                G = r(65364),
                V = () => {
                    window.si || (window.si = function(...e) {
                        (window.siq = window.siq || []).push(e)
                    })
                };

            function X() {
                return "development" === function() {
                    return "production"
                }()
            }

            function W(e) {
                return RegExp(`/${e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?=[/?#]|$)`)
            }

            function Y(e) {
                (0, o.useEffect)(() => {
                    var t;
                    e.beforeSend && (null == (t = window.si) || t.call(window, "beforeSend", e.beforeSend))
                }, [e.beforeSend]);
                let t = (0, o.useRef)(null);
                return (0, o.useEffect)(() => {
                    if (t.current) e.route && t.current(e.route);
                    else {
                        let r = function(e = {}) {
                            var t;
                            if ("undefined" == typeof window || null === e.route) return null;
                            V();
                            let r = e.scriptSrc ? e.scriptSrc : X() ? "https://va.vercel-scripts.com/v1/speed-insights/script.debug.js" : e.dsn ? "https://va.vercel-scripts.com/v1/speed-insights/script.js" : e.basePath ? `${e.basePath}/speed-insights/script.js` : "/_vercel/speed-insights/script.js";
                            if (document.head.querySelector(`script[src*="${r}"]`)) return null;
                            e.beforeSend && (null == (t = window.si) || t.call(window, "beforeSend", e.beforeSend));
                            let n = document.createElement("script");
                            return n.src = r, n.defer = !0, n.dataset.sdkn = "@vercel/speed-insights" + (e.framework ? `/${e.framework}` : ""), n.dataset.sdkv = "1.2.0", e.sampleRate && (n.dataset.sampleRate = e.sampleRate.toString()), e.route && (n.dataset.route = e.route), e.endpoint ? n.dataset.endpoint = e.endpoint : e.basePath && (n.dataset.endpoint = `${e.basePath}/speed-insights/vitals`), e.dsn && (n.dataset.dsn = e.dsn), X() && !1 === e.debug && (n.dataset.debug = "false"), n.onerror = () => {
                                console.log(`[Vercel Speed Insights] Failed to load script from ${r}. Please check if any content blockers are enabled and try again.`)
                            }, document.head.appendChild(n), {
                                setRoute: e => {
                                    n.dataset.route = e ? ? void 0
                                }
                            }
                        }({
                            framework: e.framework ? ? "react",
                            basePath: e.basePath ? ? function() {
                                if (void 0 !== G && void 0 !== G.env) return G.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH
                            }(),
                            ...e
                        });
                        r && (t.current = r.setRoute)
                    }
                }, [e.route]), null
            }
            var J = () => {
                let e = (0, B.useParams)(),
                    t = (0, B.useSearchParams)() || new URLSearchParams,
                    r = (0, B.usePathname)();
                return e ? function(e, t) {
                    if (!e || !t) return e;
                    let r = e;
                    try {
                        let e = Object.entries(t);
                        for (let [t, n] of e)
                            if (!Array.isArray(n)) {
                                let e = W(n);
                                e.test(r) && (r = r.replace(e, `/[${t}]`))
                            }
                        for (let [t, n] of e)
                            if (Array.isArray(n)) {
                                let e = W(n.join("/"));
                                e.test(r) && (r = r.replace(e, `/[...${t}]`))
                            }
                        return r
                    } catch (t) {
                        return e
                    }
                }(r, Object.keys(e).length ? e : Object.fromEntries(t.entries())) : null
            };

            function Z(e) {
                let t = J();
                return o.createElement(Y, {
                    route: t,
                    ...e,
                    framework: "next",
                    basePath: function() {
                        if (void 0 !== G && void 0 !== G.env) return G.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH
                    }()
                })
            }

            function ee(e) {
                return o.createElement(o.Suspense, {
                    fallback: null
                }, o.createElement(Z, { ...e
                }))
            }
            var et = r(34181);
            let er = new z;

            function en(e) {
                let {
                    Component: t,
                    pageProps: r
                } = e;
                j(), (0, o.useEffect)(() => {
                    {
                        let {
                            query: o
                        } = u()(window.location.href, !0);
                        try {
                            if (o.utm_campaign || o.utm_source || o.utm_medium || o.utm_term || o.utm_url || o.utm_url) {
                                var e, t, r, n, s, i;
                                window.sessionStorage.setItem("utm_params", JSON.stringify({
                                    utm_campaign: null != (e = o.utm_campaign) ? e : window.sessionStorage.utm_campaign,
                                    utm_source: null != (t = o.utm_source) ? t : window.sessionStorage.utm_source,
                                    utm_medium: null != (r = o.utm_medium) ? r : window.sessionStorage.utm_medium,
                                    utm_term: null != (n = o.utm_term) ? n : window.sessionStorage.utm_term,
                                    utm_content: null != (s = o.utm_content) ? s : window.sessionStorage.utm_content,
                                    utm_url: null != (i = o.utm_url) ? i : window.sessionStorage.utm_url
                                }))
                            }
                        } catch (e) {}
                    }
                }, []);
                let {
                    getLayout: s
                } = t;
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(i(), {
                        id: "5cddd1d6c6da23c2",
                        dynamic: [c().style.fontFamily, d().style.fontFamily, p().style.fontFamily],
                        children: ":root{--font-inter:".concat(c().style.fontFamily, ";--font-aeonik:").concat(d().style.fontFamily, ";--font-geist-mono:").concat(p().style.fontFamily, "}")
                    }), (0, n.jsx)(m.N, {
                        defaultTheme: "dark",
                        forcedTheme: t.theme || null,
                        enableSystem: !1,
                        enableColorScheme: !1,
                        children: (0, n.jsx)(F.Q, {
                            children: (0, n.jsxs)(H.Ht, {
                                client: er,
                                children: [(0, n.jsx)(et.H, {
                                    children: (0, n.jsx)("main", {
                                        className: i().dynamic([
                                            ["5cddd1d6c6da23c2", [c().style.fontFamily, d().style.fontFamily, p().style.fontFamily]]
                                        ]) + " " + ((0, $.A)(d().variable, c().variable, p().variable, "font-sans") || ""),
                                        children: s ? s((0, n.jsx)(t, { ...r,
                                            className: i().dynamic([
                                                ["5cddd1d6c6da23c2", [c().style.fontFamily, d().style.fontFamily, p().style.fontFamily]]
                                            ]) + " " + (r && null != r.className && r.className || "")
                                        })) : (0, n.jsx)(t, { ...r,
                                            className: i().dynamic([
                                                ["5cddd1d6c6da23c2", [c().style.fontFamily, d().style.fontFamily, p().style.fontFamily]]
                                            ]) + " " + (r && null != r.className && r.className || "")
                                        })
                                    })
                                }), (0, n.jsx)(S, {}), (0, n.jsx)(ee, {})]
                            })
                        })
                    })]
                })
            }
        },
        17806: e => {
            e.exports = {
                style: {
                    fontFamily: "'aeonik', 'aeonik Fallback'"
                },
                className: "__className_c0182b",
                variable: "__variable_c0182b"
            }
        },
        21379: (e, t, r) => {
            "use strict";
            r.d(t, {
                D: () => c,
                N: () => h
            });
            var n = r(14232),
                s = (e, t, r, n, s, i, o, a) => {
                    let u = document.documentElement,
                        l = ["light", "dark"];

                    function c(t) {
                        var r;
                        (Array.isArray(e) ? e : [e]).forEach(e => {
                            let r = "class" === e,
                                n = r && i ? s.map(e => i[e] || e) : s;
                            r ? (u.classList.remove(...n), u.classList.add(i && i[t] ? i[t] : t)) : u.setAttribute(e, t)
                        }), r = t, a && l.includes(r) && (u.style.colorScheme = r)
                    }
                    if (n) c(n);
                    else try {
                        let e = localStorage.getItem(t) || r,
                            n = o && "system" === e ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : e;
                        c(n)
                    } catch (e) {}
                },
                i = ["light", "dark"],
                o = "(prefers-color-scheme: dark)",
                a = "undefined" == typeof window,
                u = n.createContext(void 0),
                l = {
                    setTheme: e => {},
                    themes: []
                },
                c = () => {
                    var e;
                    return null != (e = n.useContext(u)) ? e : l
                },
                h = e => n.useContext(u) ? n.createElement(n.Fragment, null, e.children) : n.createElement(f, { ...e
                }),
                d = ["light", "dark"],
                f = ({
                    forcedTheme: e,
                    disableTransitionOnChange: t = !1,
                    enableSystem: r = !0,
                    enableColorScheme: s = !0,
                    storageKey: a = "theme",
                    themes: l = d,
                    defaultTheme: c = r ? "system" : "light",
                    attribute: h = "data-theme",
                    value: f,
                    children: b,
                    nonce: g,
                    scriptProps: _
                }) => {
                    let [w, S] = n.useState(() => m(a, c)), [C, O] = n.useState(() => "system" === w ? v() : w), R = f ? Object.values(f) : l, E = n.useCallback(e => {
                        let n = e;
                        if (!n) return;
                        "system" === e && r && (n = v());
                        let o = f ? f[n] : n,
                            a = t ? y(g) : null,
                            u = document.documentElement,
                            l = e => {
                                "class" === e ? (u.classList.remove(...R), o && u.classList.add(o)) : e.startsWith("data-") && (o ? u.setAttribute(e, o) : u.removeAttribute(e))
                            };
                        if (Array.isArray(h) ? h.forEach(l) : l(h), s) {
                            let e = i.includes(c) ? c : null,
                                t = i.includes(n) ? n : e;
                            u.style.colorScheme = t
                        }
                        null == a || a()
                    }, [g]), P = n.useCallback(e => {
                        let t = "function" == typeof e ? e(w) : e;
                        S(t);
                        try {
                            localStorage.setItem(a, t)
                        } catch (e) {}
                    }, [w]), j = n.useCallback(t => {
                        O(v(t)), "system" === w && r && !e && E("system")
                    }, [w, e]);
                    n.useEffect(() => {
                        let e = window.matchMedia(o);
                        return e.addListener(j), j(e), () => e.removeListener(j)
                    }, [j]), n.useEffect(() => {
                        let e = e => {
                            e.key === a && (e.newValue ? S(e.newValue) : P(c))
                        };
                        return window.addEventListener("storage", e), () => window.removeEventListener("storage", e)
                    }, [P]), n.useEffect(() => {
                        E(null != e ? e : w)
                    }, [e, w]);
                    let F = n.useMemo(() => ({
                        theme: w,
                        setTheme: P,
                        forcedTheme: e,
                        resolvedTheme: "system" === w ? C : w,
                        themes: r ? [...l, "system"] : l,
                        systemTheme: r ? C : void 0
                    }), [w, P, e, C, r, l]);
                    return n.createElement(u.Provider, {
                        value: F
                    }, n.createElement(p, {
                        forcedTheme: e,
                        storageKey: a,
                        attribute: h,
                        enableSystem: r,
                        enableColorScheme: s,
                        defaultTheme: c,
                        value: f,
                        themes: l,
                        nonce: g,
                        scriptProps: _
                    }), b)
                },
                p = n.memo(({
                    forcedTheme: e,
                    storageKey: t,
                    attribute: r,
                    enableSystem: i,
                    enableColorScheme: o,
                    defaultTheme: a,
                    value: u,
                    themes: l,
                    nonce: c,
                    scriptProps: h
                }) => {
                    let d = JSON.stringify([r, t, a, e, l, u, i, o]).slice(1, -1);
                    return n.createElement("script", { ...h,
                        suppressHydrationWarning: !0,
                        nonce: "undefined" == typeof window ? c : "",
                        dangerouslySetInnerHTML: {
                            __html: `(${s.toString()})(${d})`
                        }
                    })
                }),
                m = (e, t) => {
                    let r;
                    if (!a) {
                        try {
                            r = localStorage.getItem(e) || void 0
                        } catch (e) {}
                        return r || t
                    }
                },
                y = e => {
                    let t = document.createElement("style");
                    return e && t.setAttribute("nonce", e), t.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(t), () => {
                        window.getComputedStyle(document.body), setTimeout(() => {
                            document.head.removeChild(t)
                        }, 1)
                    }
                },
                v = e => (e || (e = window.matchMedia(o)), e.matches ? "dark" : "light")
        },
        24337: e => {
            e.exports = {
                style: {
                    fontFamily: "'geist', 'geist Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_37a3a3",
                variable: "__variable_37a3a3"
            }
        },
        28817: (e, t, r) => {
            "use strict";
            var n = r(65364);
            r(72552);
            var s = r(14232),
                i = function(e) {
                    return e && "object" == typeof e && "default" in e ? e : {
                        default: e
                    }
                }(s),
                o = void 0 !== n && n.env && !0,
                a = function(e) {
                    return "[object String]" === Object.prototype.toString.call(e)
                },
                u = function() {
                    function e(e) {
                        var t = void 0 === e ? {} : e,
                            r = t.name,
                            n = void 0 === r ? "stylesheet" : r,
                            s = t.optimizeForSpeed,
                            i = void 0 === s ? o : s;
                        l(a(n), "`name` must be a string"), this._name = n, this._deletedRulePlaceholder = "#" + n + "-deleted-rule____{}", l("boolean" == typeof i, "`optimizeForSpeed` must be a boolean"), this._optimizeForSpeed = i, this._serverSheet = void 0, this._tags = [], this._injected = !1, this._rulesCount = 0;
                        var u = document.querySelector('meta[property="csp-nonce"]');
                        this._nonce = u ? u.getAttribute("content") : null
                    }
                    var t, r = e.prototype;
                    return r.setOptimizeForSpeed = function(e) {
                            l("boolean" == typeof e, "`setOptimizeForSpeed` accepts a boolean"), l(0 === this._rulesCount, "optimizeForSpeed cannot be when rules have already been inserted"), this.flush(), this._optimizeForSpeed = e, this.inject()
                        }, r.isOptimizeForSpeed = function() {
                            return this._optimizeForSpeed
                        }, r.inject = function() {
                            var e = this;
                            if (l(!this._injected, "sheet already injected"), this._injected = !0, this._optimizeForSpeed) {
                                this._tags[0] = this.makeStyleTag(this._name), this._optimizeForSpeed = "insertRule" in this.getSheet(), this._optimizeForSpeed || (this.flush(), this._injected = !0);
                                return
                            }
                            this._serverSheet = {
                                cssRules: [],
                                insertRule: function(t, r) {
                                    return "number" == typeof r ? e._serverSheet.cssRules[r] = {
                                        cssText: t
                                    } : e._serverSheet.cssRules.push({
                                        cssText: t
                                    }), r
                                },
                                deleteRule: function(t) {
                                    e._serverSheet.cssRules[t] = null
                                }
                            }
                        }, r.getSheetForTag = function(e) {
                            if (e.sheet) return e.sheet;
                            for (var t = 0; t < document.styleSheets.length; t++)
                                if (document.styleSheets[t].ownerNode === e) return document.styleSheets[t]
                        }, r.getSheet = function() {
                            return this.getSheetForTag(this._tags[this._tags.length - 1])
                        }, r.insertRule = function(e, t) {
                            if (l(a(e), "`insertRule` accepts only strings"), this._optimizeForSpeed) {
                                var r = this.getSheet();
                                "number" != typeof t && (t = r.cssRules.length);
                                try {
                                    r.insertRule(e, t)
                                } catch (e) {
                                    return -1
                                }
                            } else {
                                var n = this._tags[t];
                                this._tags.push(this.makeStyleTag(this._name, e, n))
                            }
                            return this._rulesCount++
                        }, r.replaceRule = function(e, t) {
                            if (this._optimizeForSpeed) {
                                var r = this.getSheet();
                                if (t.trim() || (t = this._deletedRulePlaceholder), !r.cssRules[e]) return e;
                                r.deleteRule(e);
                                try {
                                    r.insertRule(t, e)
                                } catch (t) {
                                    r.insertRule(this._deletedRulePlaceholder, e)
                                }
                            } else {
                                var n = this._tags[e];
                                l(n, "old rule at index `" + e + "` not found"), n.textContent = t
                            }
                            return e
                        }, r.deleteRule = function(e) {
                            if (this._optimizeForSpeed) this.replaceRule(e, "");
                            else {
                                var t = this._tags[e];
                                l(t, "rule at index `" + e + "` not found"), t.parentNode.removeChild(t), this._tags[e] = null
                            }
                        }, r.flush = function() {
                            this._injected = !1, this._rulesCount = 0, this._tags.forEach(function(e) {
                                return e && e.parentNode.removeChild(e)
                            }), this._tags = []
                        }, r.cssRules = function() {
                            var e = this;
                            return this._tags.reduce(function(t, r) {
                                return r ? t = t.concat(Array.prototype.map.call(e.getSheetForTag(r).cssRules, function(t) {
                                    return t.cssText === e._deletedRulePlaceholder ? null : t
                                })) : t.push(null), t
                            }, [])
                        }, r.makeStyleTag = function(e, t, r) {
                            t && l(a(t), "makeStyleTag accepts only strings as second parameter");
                            var n = document.createElement("style");
                            this._nonce && n.setAttribute("nonce", this._nonce), n.type = "text/css", n.setAttribute("data-" + e, ""), t && n.appendChild(document.createTextNode(t));
                            var s = document.head || document.getElementsByTagName("head")[0];
                            return r ? s.insertBefore(n, r) : s.appendChild(n), n
                        }, t = [{
                            key: "length",
                            get: function() {
                                return this._rulesCount
                            }
                        }],
                        function(e, t) {
                            for (var r = 0; r < t.length; r++) {
                                var n = t[r];
                                n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                            }
                        }(e.prototype, t), e
                }();

            function l(e, t) {
                if (!e) throw Error("StyleSheet: " + t + ".")
            }
            var c = function(e) {
                    for (var t = 5381, r = e.length; r;) t = 33 * t ^ e.charCodeAt(--r);
                    return t >>> 0
                },
                h = {};

            function d(e, t) {
                if (!t) return "jsx-" + e;
                var r = String(t),
                    n = e + r;
                return h[n] || (h[n] = "jsx-" + c(e + "-" + r)), h[n]
            }

            function f(e, t) {
                var r = e + t;
                return h[r] || (h[r] = t.replace(/__jsx-style-dynamic-selector/g, e)), h[r]
            }
            var p = function() {
                    function e(e) {
                        var t = void 0 === e ? {} : e,
                            r = t.styleSheet,
                            n = void 0 === r ? null : r,
                            s = t.optimizeForSpeed,
                            i = void 0 !== s && s;
                        this._sheet = n || new u({
                            name: "styled-jsx",
                            optimizeForSpeed: i
                        }), this._sheet.inject(), n && "boolean" == typeof i && (this._sheet.setOptimizeForSpeed(i), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
                    }
                    var t = e.prototype;
                    return t.add = function(e) {
                        var t = this;
                        void 0 === this._optimizeForSpeed && (this._optimizeForSpeed = Array.isArray(e.children), this._sheet.setOptimizeForSpeed(this._optimizeForSpeed), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), this._fromServer || (this._fromServer = this.selectFromServer(), this._instancesCounts = Object.keys(this._fromServer).reduce(function(e, t) {
                            return e[t] = 0, e
                        }, {}));
                        var r = this.getIdAndRules(e),
                            n = r.styleId,
                            s = r.rules;
                        if (n in this._instancesCounts) {
                            this._instancesCounts[n] += 1;
                            return
                        }
                        var i = s.map(function(e) {
                            return t._sheet.insertRule(e)
                        }).filter(function(e) {
                            return -1 !== e
                        });
                        this._indices[n] = i, this._instancesCounts[n] = 1
                    }, t.remove = function(e) {
                        var t = this,
                            r = this.getIdAndRules(e).styleId;
                        if (function(e, t) {
                                if (!e) throw Error("StyleSheetRegistry: " + t + ".")
                            }(r in this._instancesCounts, "styleId: `" + r + "` not found"), this._instancesCounts[r] -= 1, this._instancesCounts[r] < 1) {
                            var n = this._fromServer && this._fromServer[r];
                            n ? (n.parentNode.removeChild(n), delete this._fromServer[r]) : (this._indices[r].forEach(function(e) {
                                return t._sheet.deleteRule(e)
                            }), delete this._indices[r]), delete this._instancesCounts[r]
                        }
                    }, t.update = function(e, t) {
                        this.add(t), this.remove(e)
                    }, t.flush = function() {
                        this._sheet.flush(), this._sheet.inject(), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
                    }, t.cssRules = function() {
                        var e = this,
                            t = this._fromServer ? Object.keys(this._fromServer).map(function(t) {
                                return [t, e._fromServer[t]]
                            }) : [],
                            r = this._sheet.cssRules();
                        return t.concat(Object.keys(this._indices).map(function(t) {
                            return [t, e._indices[t].map(function(e) {
                                return r[e].cssText
                            }).join(e._optimizeForSpeed ? "" : "\n")]
                        }).filter(function(e) {
                            return !!e[1]
                        }))
                    }, t.styles = function(e) {
                        var t, r;
                        return t = this.cssRules(), void 0 === (r = e) && (r = {}), t.map(function(e) {
                            var t = e[0],
                                n = e[1];
                            return i.default.createElement("style", {
                                id: "__" + t,
                                key: "__" + t,
                                nonce: r.nonce ? r.nonce : void 0,
                                dangerouslySetInnerHTML: {
                                    __html: n
                                }
                            })
                        })
                    }, t.getIdAndRules = function(e) {
                        var t = e.children,
                            r = e.dynamic,
                            n = e.id;
                        if (r) {
                            var s = d(n, r);
                            return {
                                styleId: s,
                                rules: Array.isArray(t) ? t.map(function(e) {
                                    return f(s, e)
                                }) : [f(s, t)]
                            }
                        }
                        return {
                            styleId: d(n),
                            rules: Array.isArray(t) ? t : [t]
                        }
                    }, t.selectFromServer = function() {
                        return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(e, t) {
                            return e[t.id.slice(2)] = t, e
                        }, {})
                    }, e
                }(),
                m = s.createContext(null);
            m.displayName = "StyleSheetContext";
            var y = i.default.useInsertionEffect || i.default.useLayoutEffect,
                v = new p;

            function b(e) {
                var t = v || s.useContext(m);
                return t && y(function() {
                    return t.add(e),
                        function() {
                            t.remove(e)
                        }
                }, [e.id, String(e.dynamic)]), null
            }
            b.dynamic = function(e) {
                return e.map(function(e) {
                    return d(e[0], e[1])
                }).join(" ")
            }, t.style = b
        },
        29382: (e, t, r) => {
            "use strict";
            r.d(t, {
                Q: () => n
            });
            class n {
                constructor() {
                    this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
                }
                subscribe(e) {
                    let t = {
                        listener: e
                    };
                    return this.listeners.add(t), this.onSubscribe(), () => {
                        this.listeners.delete(t), this.onUnsubscribe()
                    }
                }
                hasListeners() {
                    return this.listeners.size > 0
                }
                onSubscribe() {}
                onUnsubscribe() {}
            }
        },
        34181: (e, t, r) => {
            "use strict";
            r.d(t, {
                H: () => o,
                T: () => a
            });
            var n = r(37876),
                s = r(14232);
            let i = (0, s.createContext)(void 0),
                o = e => {
                    let {
                        children: t
                    } = e, [r, o] = (0, s.useState)([]), a = (0, s.useCallback)(e => {
                        e && e.id && o(t => t.some(t => t.id === e.id) ? t : [...t, e])
                    }, []), u = (0, s.useCallback)(e => {
                        e && Array.isArray(e) && 0 !== e.length && o(t => {
                            let r = e.filter(e => !t.some(t => t.id === e.id));
                            return 0 === r.length ? t : [...t, ...r]
                        })
                    }, []), l = s.useMemo(() => ({
                        allLeaderboards: r,
                        addLeaderboard: a,
                        initializeWithHomepageData: u
                    }), [r, a, u]);
                    return (0, n.jsx)(i.Provider, {
                        value: l,
                        children: t
                    })
                },
                a = () => {
                    let e = (0, s.useContext)(i);
                    if (void 0 === e) throw Error("useLeaderboardData must be used within a LeaderboardDataProvider");
                    return e
                }
        },
        35172: (e, t) => {
            "use strict";

            function r(e) {
                return Array.isArray(e) ? e[1] : e
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "getSegmentValue", {
                enumerable: !0,
                get: function() {
                    return r
                }
            }), ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        45009: e => {
            e.exports = {
                style: {
                    fontFamily: "'Inter', 'Inter Fallback'",
                    fontStyle: "normal"
                },
                className: "__className_e8ce0c",
                variable: "__variable_e8ce0c"
            }
        },
        49794: (e, t) => {
            "use strict";
            var r, n = Object.prototype.hasOwnProperty;

            function s(e) {
                try {
                    return decodeURIComponent(e.replace(/\+/g, " "))
                } catch (e) {
                    return null
                }
            }

            function i(e) {
                try {
                    return encodeURIComponent(e)
                } catch (e) {
                    return null
                }
            }
            t.stringify = function(e, t) {
                var s, o, a = [];
                for (o in "string" != typeof(t = t || "") && (t = "?"), e)
                    if (n.call(e, o)) {
                        if (!(s = e[o]) && (null === s || s === r || isNaN(s)) && (s = ""), o = i(o), s = i(s), null === o || null === s) continue;
                        a.push(o + "=" + s)
                    }
                return a.length ? t + a.join("&") : ""
            }, t.parse = function(e) {
                for (var t, r = /([^=?#&]+)=?([^&]*)/g, n = {}; t = r.exec(e);) {
                    var i = s(t[1]),
                        o = s(t[2]);
                    null === i || null === o || i in n || (n[i] = o)
                }
                return n
            }
        },
        54685: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "unstable_rethrow", {
                enumerable: !0,
                get: function() {
                    return function e(t) {
                        if ((0, s.isNextRouterError)(t) || (0, n.isBailoutToCSRError)(t)) throw t;
                        t instanceof Error && "cause" in t && e(t.cause)
                    }
                }
            });
            let n = r(55346),
                s = r(41670);
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        56556: (e, t, r) => {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/_app", function() {
                return r(16691)
            }])
        },
        58475: (e, t, r) => {
            "use strict";

            function n() {
                throw Object.defineProperty(Error("`unauthorized()` is experimental and only allowed to be used when `experimental.authInterrupts` is enabled."), "__NEXT_ERROR_CODE", {
                    value: "E411",
                    enumerable: !1,
                    configurable: !0
                })
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "unauthorized", {
                enumerable: !0,
                get: function() {
                    return n
                }
            }), r(3794).HTTP_ERROR_FALLBACK_ERROR_CODE, ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        64512: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var r in t) Object.defineProperty(e, r, {
                    enumerable: !0,
                    get: t[r]
                })
            }(t, {
                ServerInsertedHTMLContext: function() {
                    return s
                },
                useServerInsertedHTML: function() {
                    return i
                }
            });
            let n = r(88365)._(r(14232)),
                s = n.default.createContext(null);

            function i(e) {
                let t = (0, n.useContext)(s);
                t && t(e)
            }
        },
        64650: (e, t, r) => {
            "use strict";
            r.d(t, {
                II: () => c,
                v_: () => a,
                wm: () => l
            });
            var n = r(1860),
                s = r(97555),
                i = r(15154);

            function o(e) {
                return Math.min(1e3 * 2 ** e, 3e4)
            }

            function a(e) {
                return (null != e ? e : "online") !== "online" || s.t.isOnline()
            }
            class u {
                constructor(e) {
                    this.revert = null == e ? void 0 : e.revert, this.silent = null == e ? void 0 : e.silent
                }
            }

            function l(e) {
                return e instanceof u
            }

            function c(e) {
                let t, r, l, c = !1,
                    h = 0,
                    d = !1,
                    f = new Promise((e, t) => {
                        r = e, l = t
                    }),
                    p = () => !n.m.isFocused() || "always" !== e.networkMode && !s.t.isOnline(),
                    m = n => {
                        d || (d = !0, null == e.onSuccess || e.onSuccess(n), null == t || t(), r(n))
                    },
                    y = r => {
                        d || (d = !0, null == e.onError || e.onError(r), null == t || t(), l(r))
                    },
                    v = () => new Promise(r => {
                        t = e => {
                            let t = d || !p();
                            return t && r(e), t
                        }, null == e.onPause || e.onPause()
                    }).then(() => {
                        t = void 0, d || null == e.onContinue || e.onContinue()
                    }),
                    b = () => {
                        let t;
                        if (!d) {
                            try {
                                t = e.fn()
                            } catch (e) {
                                t = Promise.reject(e)
                            }
                            Promise.resolve(t).then(m).catch(t => {
                                var r, n;
                                if (d) return;
                                let s = null != (r = e.retry) ? r : 3,
                                    a = null != (n = e.retryDelay) ? n : o,
                                    u = "function" == typeof a ? a(h, t) : a,
                                    l = !0 === s || "number" == typeof s && h < s || "function" == typeof s && s(h, t);
                                if (c || !l) return void y(t);
                                h++, null == e.onFail || e.onFail(h, t), (0, i.yy)(u).then(() => {
                                    if (p()) return v()
                                }).then(() => {
                                    c ? y(t) : b()
                                })
                            })
                        }
                    };
                return a(e.networkMode) ? b() : v().then(b), {
                    promise: f,
                    cancel: t => {
                        d || (y(new u(t)), null == e.abort || e.abort())
                    },
                    continue: () => (null == t ? void 0 : t()) ? f : Promise.resolve(),
                    cancelRetry: () => {
                        c = !0
                    },
                    continueRetry: () => {
                        c = !1
                    }
                }
            }
        },
        68941: (e, t, r) => {
            "use strict";
            r.d(t, {
                j: () => s
            });
            var n = r(15154);
            let s = function() {
                let e = [],
                    t = 0,
                    r = e => {
                        e()
                    },
                    s = e => {
                        e()
                    },
                    i = s => {
                        t ? e.push(s) : (0, n.G6)(() => {
                            r(s)
                        })
                    },
                    o = () => {
                        let t = e;
                        e = [], t.length && (0, n.G6)(() => {
                            s(() => {
                                t.forEach(e => {
                                    r(e)
                                })
                            })
                        })
                    };
                return {
                    batch: e => {
                        let r;
                        t++;
                        try {
                            r = e()
                        } finally {
                            --t || o()
                        }
                        return r
                    },
                    batchCalls: e => (...t) => {
                        i(() => {
                            e(...t)
                        })
                    },
                    schedule: i,
                    setNotifyFunction: e => {
                        r = e
                    },
                    setBatchNotifyFunction: e => {
                        s = e
                    }
                }
            }()
        },
        69241: (e, t, r) => {
            "use strict";

            function n() {
                for (var e, t, r = 0, n = "", s = arguments.length; r < s; r++)(e = arguments[r]) && (t = function e(t) {
                    var r, n, s = "";
                    if ("string" == typeof t || "number" == typeof t) s += t;
                    else if ("object" == typeof t)
                        if (Array.isArray(t)) {
                            var i = t.length;
                            for (r = 0; r < i; r++) t[r] && (n = e(t[r])) && (s && (s += " "), s += n)
                        } else
                            for (n in t) t[n] && (s && (s += " "), s += n);
                    return s
                }(e)) && (n && (n += " "), n += t);
                return n
            }
            r.d(t, {
                $: () => n,
                A: () => s
            });
            let s = n
        },
        72552: () => {},
        74895: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var r in t) Object.defineProperty(e, r, {
                    enumerable: !0,
                    get: t[r]
                })
            }(t, {
                ReadonlyURLSearchParams: function() {
                    return u.ReadonlyURLSearchParams
                },
                RedirectType: function() {
                    return u.RedirectType
                },
                ServerInsertedHTMLContext: function() {
                    return l.ServerInsertedHTMLContext
                },
                forbidden: function() {
                    return u.forbidden
                },
                notFound: function() {
                    return u.notFound
                },
                permanentRedirect: function() {
                    return u.permanentRedirect
                },
                redirect: function() {
                    return u.redirect
                },
                unauthorized: function() {
                    return u.unauthorized
                },
                unstable_rethrow: function() {
                    return u.unstable_rethrow
                },
                useParams: function() {
                    return p
                },
                usePathname: function() {
                    return d
                },
                useRouter: function() {
                    return f
                },
                useSearchParams: function() {
                    return h
                },
                useSelectedLayoutSegment: function() {
                    return y
                },
                useSelectedLayoutSegments: function() {
                    return m
                },
                useServerInsertedHTML: function() {
                    return l.useServerInsertedHTML
                }
            });
            let n = r(14232),
                s = r(2875),
                i = r(6394),
                o = r(35172),
                a = r(42835),
                u = r(96382),
                l = r(64512),
                c = void 0;

            function h() {
                let e = (0, n.useContext)(i.SearchParamsContext);
                return (0, n.useMemo)(() => e ? new u.ReadonlyURLSearchParams(e) : null, [e])
            }

            function d() {
                return null == c || c("usePathname()"), (0, n.useContext)(i.PathnameContext)
            }

            function f() {
                let e = (0, n.useContext)(s.AppRouterContext);
                if (null === e) throw Object.defineProperty(Error("invariant expected app router to be mounted"), "__NEXT_ERROR_CODE", {
                    value: "E238",
                    enumerable: !1,
                    configurable: !0
                });
                return e
            }

            function p() {
                return null == c || c("useParams()"), (0, n.useContext)(i.PathParamsContext)
            }

            function m(e) {
                void 0 === e && (e = "children"), null == c || c("useSelectedLayoutSegments()");
                let t = (0, n.useContext)(s.LayoutRouterContext);
                return t ? function e(t, r, n, s) {
                    let i;
                    if (void 0 === n && (n = !0), void 0 === s && (s = []), n) i = t[1][r];
                    else {
                        var u;
                        let e = t[1];
                        i = null != (u = e.children) ? u : Object.values(e)[0]
                    }
                    if (!i) return s;
                    let l = i[0],
                        c = (0, o.getSegmentValue)(l);
                    return !c || c.startsWith(a.PAGE_SEGMENT_KEY) ? s : (s.push(c), e(i, r, !1, s))
                }(t.parentTree, e) : null
            }

            function y(e) {
                void 0 === e && (e = "children"), null == c || c("useSelectedLayoutSegment()");
                let t = m(e);
                if (!t || 0 === t.length) return null;
                let r = "children" === e ? t[0] : t[t.length - 1];
                return r === a.DEFAULT_SEGMENT_KEY ? null : r
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        82360: (e, t, r) => {
            "use strict";
            r.d(t, {
                Q: () => o
            });
            var n = r(37876),
                s = r(14232);
            let i = s.createContext(void 0),
                o = e => {
                    let {
                        children: t
                    } = e, [r, o] = s.useState(!1), [a, u] = s.useState(!1);
                    return s.useEffect(() => {
                        try {
                            document.fonts.ready.then(() => {
                                o(!0)
                            }).catch(e => {
                                console.error(e), o(!0)
                            })
                        } catch (e) {
                            console.error(e), o(!0)
                        }
                    }, []), (0, n.jsx)(i.Provider, {
                        value: {
                            fontsLoaded: r,
                            animated: a,
                            setAnimated: u
                        },
                        children: t
                    })
                }
        },
        84269: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var r in t) Object.defineProperty(e, r, {
                    enumerable: !0,
                    get: t[r]
                })
            }(t, {
                getRedirectError: function() {
                    return o
                },
                getRedirectStatusCodeFromError: function() {
                    return h
                },
                getRedirectTypeFromError: function() {
                    return c
                },
                getURLFromRedirectError: function() {
                    return l
                },
                permanentRedirect: function() {
                    return u
                },
                redirect: function() {
                    return a
                }
            });
            let n = r(48316),
                s = r(65318),
                i = void 0;

            function o(e, t, r) {
                void 0 === r && (r = n.RedirectStatusCode.TemporaryRedirect);
                let i = Object.defineProperty(Error(s.REDIRECT_ERROR_CODE), "__NEXT_ERROR_CODE", {
                    value: "E394",
                    enumerable: !1,
                    configurable: !0
                });
                return i.digest = s.REDIRECT_ERROR_CODE + ";" + t + ";" + e + ";" + r + ";", i
            }

            function a(e, t) {
                var r;
                throw null != t || (t = (null == i || null == (r = i.getStore()) ? void 0 : r.isAction) ? s.RedirectType.push : s.RedirectType.replace), o(e, t, n.RedirectStatusCode.TemporaryRedirect)
            }

            function u(e, t) {
                throw void 0 === t && (t = s.RedirectType.replace), o(e, t, n.RedirectStatusCode.PermanentRedirect)
            }

            function l(e) {
                return (0, s.isRedirectError)(e) ? e.digest.split(";").slice(2, -2).join(";") : null
            }

            function c(e) {
                if (!(0, s.isRedirectError)(e)) throw Object.defineProperty(Error("Not a redirect error"), "__NEXT_ERROR_CODE", {
                    value: "E260",
                    enumerable: !1,
                    configurable: !0
                });
                return e.digest.split(";", 2)[1]
            }

            function h(e) {
                if (!(0, s.isRedirectError)(e)) throw Object.defineProperty(Error("Not a redirect error"), "__NEXT_ERROR_CODE", {
                    value: "E260",
                    enumerable: !1,
                    configurable: !0
                });
                return Number(e.digest.split(";").at(-2))
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        85461: (e, t, r) => {
            "use strict";
            r.d(t, {
                Ht: () => u,
                jE: () => a
            });
            var n = r(14232);
            let s = n.createContext(void 0),
                i = n.createContext(!1);

            function o(e, t) {
                return e || (t && "undefined" != typeof window ? (window.ReactQueryClientContext || (window.ReactQueryClientContext = s), window.ReactQueryClientContext) : s)
            }
            let a = ({
                    context: e
                } = {}) => {
                    let t = n.useContext(o(e, n.useContext(i)));
                    if (!t) throw Error("No QueryClient set, use QueryClientProvider to set one");
                    return t
                },
                u = ({
                    client: e,
                    children: t,
                    context: r,
                    contextSharing: s = !1
                }) => {
                    n.useEffect(() => (e.mount(), () => {
                        e.unmount()
                    }), [e]);
                    let a = o(r, s);
                    return n.createElement(i.Provider, {
                        value: !r && s
                    }, n.createElement(a.Provider, {
                        value: e
                    }, t))
                }
        },
        87711: e => {
            "use strict";
            e.exports = function(e, t) {
                if (t = t.split(":")[0], !(e *= 1)) return !1;
                switch (t) {
                    case "http":
                    case "ws":
                        return 80 !== e;
                    case "https":
                    case "wss":
                        return 443 !== e;
                    case "ftp":
                        return 21 !== e;
                    case "gopher":
                        return 70 !== e;
                    case "file":
                        return !1
                }
                return 0 !== e
            }
        },
        89099: (e, t, r) => {
            e.exports = r(48253)
        },
        89704: () => {},
        94250: (e, t, r) => {
            "use strict";
            e.exports = r(28817).style
        },
        96382: (e, t, r) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), ! function(e, t) {
                for (var r in t) Object.defineProperty(e, r, {
                    enumerable: !0,
                    get: t[r]
                })
            }(t, {
                ReadonlyURLSearchParams: function() {
                    return c
                },
                RedirectType: function() {
                    return s.RedirectType
                },
                forbidden: function() {
                    return o.forbidden
                },
                notFound: function() {
                    return i.notFound
                },
                permanentRedirect: function() {
                    return n.permanentRedirect
                },
                redirect: function() {
                    return n.redirect
                },
                unauthorized: function() {
                    return a.unauthorized
                },
                unstable_rethrow: function() {
                    return u.unstable_rethrow
                }
            });
            let n = r(84269),
                s = r(65318),
                i = r(12647),
                o = r(12202),
                a = r(58475),
                u = r(14167);
            class l extends Error {
                constructor() {
                    super("Method unavailable on `ReadonlyURLSearchParams`. Read more: https://nextjs.org/docs/app/api-reference/functions/use-search-params#updating-searchparams")
                }
            }
            class c extends URLSearchParams {
                append() {
                    throw new l
                }
                delete() {
                    throw new l
                }
                set() {
                    throw new l
                }
                sort() {
                    throw new l
                }
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        97555: (e, t, r) => {
            "use strict";
            r.d(t, {
                t: () => a
            });
            var n = r(29382),
                s = r(15154);
            let i = ["online", "offline"];
            class o extends n.Q {
                constructor() {
                    super(), this.setup = e => {
                        if (!s.S$ && window.addEventListener) {
                            let t = () => e();
                            return i.forEach(e => {
                                window.addEventListener(e, t, !1)
                            }), () => {
                                i.forEach(e => {
                                    window.removeEventListener(e, t)
                                })
                            }
                        }
                    }
                }
                onSubscribe() {
                    this.cleanup || this.setEventListener(this.setup)
                }
                onUnsubscribe() {
                    if (!this.hasListeners()) {
                        var e;
                        null == (e = this.cleanup) || e.call(this), this.cleanup = void 0
                    }
                }
                setEventListener(e) {
                    var t;
                    this.setup = e, null == (t = this.cleanup) || t.call(this), this.cleanup = e(e => {
                        "boolean" == typeof e ? this.setOnline(e) : this.onOnline()
                    })
                }
                setOnline(e) {
                    this.online !== e && (this.online = e, this.onOnline())
                }
                onOnline() {
                    this.listeners.forEach(({
                        listener: e
                    }) => {
                        e()
                    })
                }
                isOnline() {
                    return "boolean" == typeof this.online ? this.online : "undefined" == typeof navigator || void 0 === navigator.onLine || navigator.onLine
                }
            }
            let a = new o
        }
    },
    e => {
        var t = t => e(e.s = t);
        e.O(0, [6593, 8792], () => (t(56556), t(48253))), _N_E = e.O()
    }
]);