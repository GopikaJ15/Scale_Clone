(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8748], {
        3610: (e, t, n) => {
            "use strict";

            function r() {}

            function a() {}
            n.d(t, {
                HB: () => a,
                ok: () => r
            })
        },
        6725: (e, t, n) => {
            "use strict";
            n.d(t, {
                D: () => N
            });
            var r = n(3610),
                a = n(88367),
                s = n(44483);
            let i = /[#.]/g;
            var o = n(50650),
                l = n(93e3),
                c = n(15444);
            let E = new Set(["button", "menu", "reset", "submit"]),
                h = {}.hasOwnProperty;

            function u(e, t, n) {
                let r = n && function(e) {
                    let t = {},
                        n = -1;
                    for (; ++n < e.length;) t[e[n].toLowerCase()] = e[n];
                    return t
                }(n);
                return function(n, a, ...l) {
                    let u, d = -1;
                    if (null == n) u = {
                        type: "root",
                        children: []
                    }, l.unshift(a);
                    else {
                        var p, m;
                        if ((u = function(e, t) {
                                let n, r, a = e || "",
                                    s = {},
                                    o = 0;
                                for (; o < a.length;) {
                                    i.lastIndex = o;
                                    let e = i.exec(a),
                                        t = a.slice(o, e ? e.index : a.length);
                                    t && (n ? "#" === n ? s.id = t : Array.isArray(s.className) ? s.className.push(t) : s.className = [t] : r = t, o += t.length), e && (n = e[0], o++)
                                }
                                return {
                                    type: "element",
                                    tagName: r || t || "div",
                                    properties: s,
                                    children: []
                                }
                            }(n, t)).tagName = u.tagName.toLowerCase(), r && h.call(r, u.tagName) && (u.tagName = r[u.tagName]), p = a, m = u.tagName, !(null == p || "object" != typeof p || Array.isArray(p)) && ("input" === m || !p.type || "string" != typeof p.type || !("children" in p && Array.isArray(p.children)) && ("button" === m ? E.has(p.type.toLowerCase()) : !("value" in p)))) {
                            let t;
                            for (t in a) h.call(a, t) && function(e, t, n, r) {
                                let a, i = (0, o.I)(e, n),
                                    l = -1;
                                if (null != r) {
                                    if ("number" == typeof r) {
                                        if (Number.isNaN(r)) return;
                                        a = r
                                    } else a = "boolean" == typeof r ? r : "string" == typeof r ? i.spaceSeparated ? (0, c.q)(r) : i.commaSeparated ? (0, s.q)(r) : i.commaOrSpaceSeparated ? (0, c.q)((0, s.q)(r).join(" ")) : T(i, i.property, r) : Array.isArray(r) ? r.concat() : "style" === i.property ? function(e) {
                                        let t, n = [];
                                        for (t in e) h.call(e, t) && n.push([t, e[t]].join(": "));
                                        return n.join("; ")
                                    }(r) : String(r);
                                    if (Array.isArray(a)) {
                                        let e = [];
                                        for (; ++l < a.length;) {
                                            let t = T(i, i.property, a[l]);
                                            e[l] = t
                                        }
                                        a = e
                                    }
                                    if ("className" === i.property && Array.isArray(t.className)) {
                                        let e = a;
                                        a = t.className.concat(e)
                                    }
                                    t[i.property] = a
                                }
                            }(e, u.properties, t, a[t])
                        } else l.unshift(a)
                    }
                    for (; ++d < l.length;) ! function e(t, n) {
                        let r = -1;
                        if (null == n);
                        else if ("string" == typeof n || "number" == typeof n) t.push({
                            type: "text",
                            value: String(n)
                        });
                        else if (Array.isArray(n))
                            for (; ++r < n.length;) e(t, n[r]);
                        else if ("object" == typeof n && "type" in n) "root" === n.type ? e(t, n.children) : t.push(n);
                        else throw Error("Expected node, nodes, or string, got `" + n + "`")
                    }(u.children, l[d]);
                    return "element" === u.type && "template" === u.tagName && (u.content = {
                        type: "root",
                        children: u.children
                    }, u.children = []), u
                }
            }

            function T(e, t, n) {
                if ("string" == typeof n) {
                    if (e.number && n && !Number.isNaN(Number(n))) return Number(n);
                    if ((e.boolean || e.overloadedBoolean) && ("" === n || (0, l.S)(n) === (0, l.S)(t))) return !0
                }
                return n
            }
            let d = u(a.qy, "div"),
                p = u(a.JW, "g", ["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "solidColor", "textArea", "textPath"]),
                m = /\r?\n|\r/g;
            var A = n(52356);
            let _ = {}.hasOwnProperty,
                f = Object.prototype;

            function N(e, t) {
                let n = t || {};
                return C({
                    file: n.file || void 0,
                    location: !1,
                    schema: "svg" === n.space ? a.JW : a.qy,
                    verbose: n.verbose || !1
                }, e)
            }

            function C(e, t) {
                let n;
                switch (t.nodeName) {
                    case "#comment":
                        return n = {
                            type: "comment",
                            value: t.data
                        }, S(e, t, n), n;
                    case "#document":
                    case "#document-fragment":
                        {
                            let a = "mode" in t && ("quirks" === t.mode || "limited-quirks" === t.mode);
                            if (n = {
                                    type: "root",
                                    children: I(e, t.childNodes),
                                    data: {
                                        quirksMode: a
                                    }
                                }, e.file && e.location) {
                                let t = String(e.file),
                                    a = function(e) {
                                        let t = String(e),
                                            n = [];
                                        for (m.lastIndex = 0; m.test(t);) n.push(m.lastIndex);
                                        return n.push(t.length + 1), {
                                            toPoint: function(e) {
                                                let t = -1;
                                                if ("number" == typeof e && e > -1 && e < n[n.length - 1]) {
                                                    for (; ++t < n.length;)
                                                        if (n[t] > e) return {
                                                            line: t + 1,
                                                            column: e - (t > 0 ? n[t - 1] : 0) + 1,
                                                            offset: e
                                                        }
                                                }
                                            },
                                            toOffset: function(e) {
                                                let t = e && e.line,
                                                    r = e && e.column;
                                                if ("number" == typeof t && "number" == typeof r && !Number.isNaN(t) && !Number.isNaN(r) && t - 1 in n) {
                                                    let e = (n[t - 2] || 0) + r - 1 || 0;
                                                    if (e > -1 && e < n[n.length - 1]) return e
                                                }
                                            }
                                        }
                                    }(t),
                                    s = a.toPoint(0),
                                    i = a.toPoint(t.length);
                                (0, r.ok)(s, "expected `start`"), (0, r.ok)(i, "expected `end`"), n.position = {
                                    start: s,
                                    end: i
                                }
                            }
                            return n
                        }
                    case "#documentType":
                        return S(e, t, n = {
                            type: "doctype"
                        }), n;
                    case "#text":
                        return n = {
                            type: "text",
                            value: t.value
                        }, S(e, t, n), n;
                    default:
                        return function(e, t) {
                            let n = e.schema;
                            e.schema = t.namespaceURI === A.t.svg ? a.JW : a.qy;
                            let r = -1,
                                s = {};
                            for (; ++r < t.attrs.length;) {
                                let e = t.attrs[r],
                                    n = (e.prefix ? e.prefix + ":" : "") + e.name;
                                _.call(f, n) || (s[n] = e.value)
                            }
                            let i = ("svg" === e.schema.space ? p : d)(t.tagName, s, I(e, t.childNodes));
                            if (S(e, t, i), "template" === i.tagName) {
                                let n = t.sourceCodeLocation,
                                    r = n && n.startTag && g(n.startTag),
                                    a = n && n.endTag && g(n.endTag),
                                    s = C(e, t.content);
                                r && a && e.file && (s.position = {
                                    start: r.end,
                                    end: a.start
                                }), i.content = s
                            }
                            return e.schema = n, i
                        }(e, t)
                }
            }

            function I(e, t) {
                let n = -1,
                    r = [];
                for (; ++n < t.length;) {
                    let a = C(e, t[n]);
                    r.push(a)
                }
                return r
            }

            function S(e, t, n) {
                if ("sourceCodeLocation" in t && t.sourceCodeLocation && e.file) {
                    let a = function(e, t, n) {
                        let a = g(n);
                        if ("element" === t.type) {
                            let s = t.children[t.children.length - 1];
                            if (a && !n.endTag && s && s.position && s.position.end && (a.end = Object.assign({}, s.position.end)), e.verbose) {
                                let a, s = {};
                                if (n.attrs)
                                    for (a in n.attrs) _.call(n.attrs, a) && (s[(0, o.I)(e.schema, a).property] = g(n.attrs[a]));
                                (0, r.ok)(n.startTag, "a start tag should exist");
                                let i = g(n.startTag),
                                    l = n.endTag ? g(n.endTag) : void 0,
                                    c = {
                                        opening: i
                                    };
                                l && (c.closing = l), c.properties = s, t.data = {
                                    position: c
                                }
                            }
                        }
                        return a
                    }(e, n, t.sourceCodeLocation);
                    a && (e.location = !0, n.position = a)
                }
            }

            function g(e) {
                let t = R({
                        line: e.startLine,
                        column: e.startCol,
                        offset: e.startOffset
                    }),
                    n = R({
                        line: e.endLine,
                        column: e.endCol,
                        offset: e.endOffset
                    });
                return t || n ? {
                    start: t,
                    end: n
                } : void 0
            }

            function R(e) {
                return e.line && e.column ? e : void 0
            }
        },
        11276: (e, t, n) => {
            var r = n(66720);

            function a(e, t) {
                var n, a, s, i = null;
                if (!e || "string" != typeof e) return i;
                for (var o = r(e), l = "function" == typeof t, c = 0, E = o.length; c < E; c++) a = (n = o[c]).property, s = n.value, l ? t(a, s, n) : s && (i || (i = {}), i[a] = s);
                return i
            }
            e.exports = a, e.exports.default = a
        },
        15444: (e, t, n) => {
            "use strict";

            function r(e) {
                let t = String(e || "").trim();
                return t ? t.split(/[ \t\n\r\f]+/g) : []
            }

            function a(e) {
                return e.join(" ").trim()
            }
            n.d(t, {
                A: () => a,
                q: () => r
            })
        },
        17315: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                boolean: () => a,
                booleanish: () => s,
                commaOrSpaceSeparated: () => E,
                commaSeparated: () => c,
                number: () => o,
                overloadedBoolean: () => i,
                spaceSeparated: () => l
            });
            let r = 0,
                a = h(),
                s = h(),
                i = h(),
                o = h(),
                l = h(),
                c = h(),
                E = h();

            function h() {
                return 2 ** ++r
            }
        },
        30649: (e, t, n) => {
            "use strict";

            function r(e) {
                return e && "object" == typeof e ? "position" in e || "type" in e ? s(e.position) : "start" in e || "end" in e ? s(e) : "line" in e || "column" in e ? a(e) : "" : ""
            }

            function a(e) {
                return i(e && e.line) + ":" + i(e && e.column)
            }

            function s(e) {
                return a(e && e.start) + "-" + a(e && e.end)
            }

            function i(e) {
                return e && "number" == typeof e ? e : 1
            }
            n.d(t, {
                L: () => r
            })
        },
        44483: (e, t, n) => {
            "use strict";

            function r(e) {
                let t = [],
                    n = String(e || ""),
                    r = n.indexOf(","),
                    a = 0,
                    s = !1;
                for (; !s;) {
                    -1 === r && (r = n.length, s = !0);
                    let e = n.slice(a, r).trim();
                    (e || !s) && t.push(e), a = r + 1, r = n.indexOf(",", a)
                }
                return t
            }

            function a(e, t) {
                let n = t || {};
                return ("" === e[e.length - 1] ? [...e, ""] : e).join((n.padRight ? " " : "") + "," + (!1 === n.padLeft ? "" : " ")).trim()
            }
            n.d(t, {
                A: () => a,
                q: () => r
            })
        },
        46029: (e, t, n) => {
            "use strict";
            n.d(t, {
                G1: () => i,
                PW: () => a,
                Y: () => r
            });
            let r = s("end"),
                a = s("start");

            function s(e) {
                return function(t) {
                    let n = t && t.position && t.position[e] || {};
                    if ("number" == typeof n.line && n.line > 0 && "number" == typeof n.column && n.column > 0) return {
                        line: n.line,
                        column: n.column,
                        offset: "number" == typeof n.offset && n.offset > -1 ? n.offset : void 0
                    }
                }
            }

            function i(e) {
                let t = a(e),
                    n = r(e);
                if (t && n) return {
                    start: t,
                    end: n
                }
            }
        },
        50650: (e, t, n) => {
            "use strict";
            n.d(t, {
                I: () => c
            });
            var r = n(93e3),
                a = n(77806),
                s = n(79174);
            let i = /^data[-\w.:]+$/i,
                o = /-[a-z]/g,
                l = /[A-Z]/g;

            function c(e, t) {
                let n = (0, r.S)(t),
                    c = t,
                    u = s.R;
                if (n in e.normal) return e.property[e.normal[n]];
                if (n.length > 4 && "data" === n.slice(0, 4) && i.test(t)) {
                    if ("-" === t.charAt(4)) {
                        let e = t.slice(5).replace(o, h);
                        c = "data" + e.charAt(0).toUpperCase() + e.slice(1)
                    } else {
                        let e = t.slice(4);
                        if (!o.test(e)) {
                            let n = e.replace(l, E);
                            "-" !== n.charAt(0) && (n = "-" + n), t = "data" + n
                        }
                    }
                    u = a.E
                }
                return new u(c, t)
            }

            function E(e) {
                return "-" + e.toLowerCase()
            }

            function h(e) {
                return e.charAt(1).toUpperCase()
            }
        },
        51570: (e, t, n) => {
            "use strict";
            n.d(t, {
                H: () => f
            });
            var r = n(44483);
            let a = /[ \t\n\f\r]/g;

            function s(e) {
                return "" === e.replace(a, "")
            }
            var i = n(88367),
                o = n(50650);
            let l = {
                classId: "classID",
                dataType: "datatype",
                itemId: "itemID",
                strokeDashArray: "strokeDasharray",
                strokeDashOffset: "strokeDashoffset",
                strokeLineCap: "strokeLinecap",
                strokeLineJoin: "strokeLinejoin",
                strokeMiterLimit: "strokeMiterlimit",
                typeOf: "typeof",
                xLinkActuate: "xlinkActuate",
                xLinkArcRole: "xlinkArcrole",
                xLinkHref: "xlinkHref",
                xLinkRole: "xlinkRole",
                xLinkShow: "xlinkShow",
                xLinkTitle: "xlinkTitle",
                xLinkType: "xlinkType",
                xmlnsXLink: "xmlnsXlink"
            };
            var c = n(15444),
                E = n(11276),
                h = n(46029),
                u = n(84787);
            let T = {}.hasOwnProperty,
                d = new Map,
                p = /[A-Z]/g,
                m = /-([a-z])/g,
                A = new Set(["table", "tbody", "thead", "tfoot", "tr"]),
                _ = new Set(["td", "th"]);

            function f(e, t) {
                var n, a, f, I, S;
                let g;
                if (!t || void 0 === t.Fragment) throw TypeError("Expected `Fragment` in options");
                let R = t.filePath || void 0;
                if (t.development) {
                    if ("function" != typeof t.jsxDEV) throw TypeError("Expected `jsxDEV` in options when `development: true`");
                    n = R, a = t.jsxDEV, g = function(e, t, r, s) {
                        let i = Array.isArray(r.children),
                            o = (0, h.PW)(e);
                        return a(t, r, s, i, {
                            columnNumber: o ? o.column - 1 : void 0,
                            fileName: n,
                            lineNumber: o ? o.line : void 0
                        }, void 0)
                    }
                } else {
                    if ("function" != typeof t.jsx) throw TypeError("Expected `jsx` in production options");
                    if ("function" != typeof t.jsxs) throw TypeError("Expected `jsxs` in production options");
                    f = 0, I = t.jsx, S = t.jsxs, g = function(e, t, n, r) {
                        let a = Array.isArray(n.children) ? S : I;
                        return r ? a(t, n, r) : a(t, n)
                    }
                }
                let D = {
                        Fragment: t.Fragment,
                        ancestors: [],
                        components: t.components || {},
                        create: g,
                        elementAttributeNameCase: t.elementAttributeNameCase || "react",
                        filePath: R,
                        ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
                        passKeys: !1 !== t.passKeys,
                        passNode: t.passNode || !1,
                        schema: "svg" === t.space ? i.JW : i.qy,
                        stylePropertyNameCase: t.stylePropertyNameCase || "dom",
                        tableCellAlignToStyle: !1 !== t.tableCellAlignToStyle
                    },
                    O = function e(t, n, a) {
                        if ("element" === n.type || "root" === n.type) {
                            let h = t.schema,
                                f = h;
                            "element" === n.type && "svg" === n.tagName.toLowerCase() && "html" === h.space && (t.schema = i.JW), t.ancestors.push(n);
                            let I = function(t, n) {
                                    let r = [],
                                        a = -1,
                                        s = t.passKeys ? new Map : d;
                                    for (; ++a < n.children.length;) {
                                        let i, o = n.children[a];
                                        if (t.passKeys && "element" === o.type) {
                                            let e = s.get(o.tagName) || 0;
                                            i = o.tagName + "-" + e, s.set(o.tagName, e + 1)
                                        }
                                        let l = e(t, o, i);
                                        void 0 !== l && r.push(l)
                                    }
                                    return r
                                }(t, n),
                                S = function(e, t) {
                                    let n, a = t[t.length - 1],
                                        s = {};
                                    if ("properties" in a && a.properties) {
                                        let i;
                                        for (n in a.properties)
                                            if ("children" !== n && T.call(a.properties, n)) {
                                                let h = function(e, t, n, a) {
                                                    let s = (0, o.I)(e.schema, n);
                                                    if (!(null == a || "number" == typeof a && Number.isNaN(a))) {
                                                        if (Array.isArray(a) && (a = s.commaSeparated ? (0, r.A)(a) : (0, c.A)(a)), "style" === s.property) {
                                                            let n = "object" == typeof a ? a : function(e, t, n) {
                                                                let r = {};
                                                                try {
                                                                    E(n, function(e, t) {
                                                                        let n = e;
                                                                        "--" !== n.slice(0, 2) && ("-ms-" === n.slice(0, 4) && (n = "ms-" + n.slice(4)), n = n.replace(m, N)), r[n] = t
                                                                    })
                                                                } catch (n) {
                                                                    if (!e.ignoreInvalidStyle) {
                                                                        let r = new u.o("Cannot parse `style` attribute", {
                                                                            ancestors: t,
                                                                            cause: n,
                                                                            source: "hast-util-to-jsx-runtime",
                                                                            ruleId: "style"
                                                                        });
                                                                        throw r.file = e.filePath || void 0, r.url = "https://github.com/syntax-tree/hast-util-to-jsx-runtime#cannot-parse-style-attribute", r
                                                                    }
                                                                }
                                                                return r
                                                            }(e, t, String(a));
                                                            return "css" === e.stylePropertyNameCase && (n = function(e) {
                                                                let t, n = {};
                                                                for (t in e) T.call(e, t) && (n[function(e) {
                                                                    let t = e.replace(p, C);
                                                                    return "ms-" === t.slice(0, 3) && (t = "-" + t), t
                                                                }(t)] = e[t]);
                                                                return n
                                                            }(n)), ["style", n]
                                                        }
                                                        return ["react" === e.elementAttributeNameCase && s.space ? l[s.property] || s.property : s.attribute, a]
                                                    }
                                                }(e, t, n, a.properties[n]);
                                                if (h) {
                                                    let [t, n] = h;
                                                    e.tableCellAlignToStyle && "align" === t && "string" == typeof n && _.has(a.tagName) ? i = n : s[t] = n
                                                }
                                            }
                                        i && ((s.style || (s.style = {}))["css" === e.stylePropertyNameCase ? "text-align" : "textAlign"] = i)
                                    }
                                    return s
                                }(t, t.ancestors),
                                g = t.Fragment;
                            if (t.ancestors.pop(), "element" === n.type)
                                if (I && A.has(n.tagName) && (I = I.filter(function(e) {
                                        return "string" != typeof e || !("object" == typeof e ? "text" === e.type && s(e.value) : s(e))
                                    })), T.call(t.components, n.tagName)) {
                                    let e = n.tagName;
                                    "string" != typeof(g = t.components[e]) && g !== t.Fragment && t.passNode && (S.node = n)
                                } else g = n.tagName;
                            if (I.length > 0) {
                                let e = I.length > 1 ? I : I[0];
                                e && (S.children = e)
                            }
                            return t.schema = h, t.create(n, g, S, a)
                        }
                        if ("text" === n.type) return n.value
                    }(D, e, void 0);
                return O && "string" != typeof O ? O : D.create(e, D.Fragment, {
                    children: O || void 0
                }, void 0)
            }

            function N(e, t) {
                return t.toUpperCase()
            }

            function C(e) {
                return "-" + e.toLowerCase()
            }
        },
        52356: (e, t, n) => {
            "use strict";
            n.d(t, {
                t: () => r
            });
            let r = {
                html: "http://www.w3.org/1999/xhtml",
                mathml: "http://www.w3.org/1998/Math/MathML",
                svg: "http://www.w3.org/2000/svg",
                xlink: "http://www.w3.org/1999/xlink",
                xml: "http://www.w3.org/XML/1998/namespace",
                xmlns: "http://www.w3.org/2000/xmlns/"
            }
        },
        64552: (e, t, n) => {
            "use strict";

            function r(e) {
                if (e) throw e
            }
            n.d(t, {
                l: () => h
            });
            var a = n(99735),
                s = n(3610);

            function i(e) {
                if ("object" != typeof e || null === e) return !1;
                let t = Object.getPrototypeOf(e);
                return (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e)
            }
            var o = n(65721);
            let l = function(e) {
                    let t = this.constructor.prototype,
                        n = t[e],
                        r = function() {
                            return n.apply(r, arguments)
                        };
                    return Object.setPrototypeOf(r, t), r
                },
                c = {}.hasOwnProperty;
            class E extends l {
                constructor() {
                    super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = function() {
                        let e = [],
                            t = {
                                run: function(...t) {
                                    let n = -1,
                                        r = t.pop();
                                    if ("function" != typeof r) throw TypeError("Expected function as last argument, not " + r);
                                    ! function a(s, ...i) {
                                        let o = e[++n],
                                            l = -1;
                                        if (s) return void r(s);
                                        for (; ++l < t.length;)(null === i[l] || void 0 === i[l]) && (i[l] = t[l]);
                                        t = i, o ? (function(e, t) {
                                            let n;
                                            return function(...t) {
                                                let s, i = e.length > t.length;
                                                i && t.push(r);
                                                try {
                                                    s = e.apply(this, t)
                                                } catch (e) {
                                                    if (i && n) throw e;
                                                    return r(e)
                                                }
                                                i || (s instanceof Promise ? s.then(a, r) : s instanceof Error ? r(s) : a(s))
                                            };

                                            function r(e, ...a) {
                                                n || (n = !0, t(e, ...a))
                                            }

                                            function a(e) {
                                                r(null, e)
                                            }
                                        })(o, a)(...i) : r(null, ...i)
                                    }(null, ...t)
                                },
                                use: function(n) {
                                    if ("function" != typeof n) throw TypeError("Expected `middelware` to be a function, not " + n);
                                    return e.push(n), t
                                }
                            };
                        return t
                    }()
                }
                copy() {
                    let e = new E,
                        t = -1;
                    for (; ++t < this.attachers.length;) {
                        let n = this.attachers[t];
                        e.use(...n)
                    }
                    return e.data(a(!0, {}, this.namespace)), e
                }
                data(e, t) {
                    return "string" == typeof e ? 2 == arguments.length ? (d("data", this.frozen), this.namespace[e] = t, this) : c.call(this.namespace, e) && this.namespace[e] || void 0 : e ? (d("data", this.frozen), this.namespace = e, this) : this.namespace
                }
                freeze() {
                    if (this.frozen) return this;
                    for (; ++this.freezeIndex < this.attachers.length;) {
                        let [e, ...t] = this.attachers[this.freezeIndex];
                        if (!1 === t[0]) continue;
                        !0 === t[0] && (t[0] = void 0);
                        let n = e.call(this, ...t);
                        "function" == typeof n && this.transformers.use(n)
                    }
                    return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this
                }
                parse(e) {
                    this.freeze();
                    let t = A(e),
                        n = this.parser || this.Parser;
                    return u("parse", n), n(String(t), t)
                }
                process(e, t) {
                    let n = this;
                    return this.freeze(), u("process", this.parser || this.Parser), T("process", this.compiler || this.Compiler), t ? r(void 0, t) : new Promise(r);

                    function r(r, a) {
                        let i = A(e),
                            o = n.parse(i);

                        function l(e, n) {
                            e || !n ? a(e) : r ? r(n) : ((0, s.ok)(t, "`done` is defined if `resolve` is not"), t(void 0, n))
                        }
                        n.run(o, i, function(e, t, r) {
                            var a, s;
                            if (e || !t || !r) return l(e);
                            let i = n.stringify(t, r);
                            "string" == typeof(a = i) || (s = a) && "object" == typeof s && "byteLength" in s && "byteOffset" in s ? r.value = i : r.result = i, l(e, r)
                        })
                    }
                }
                processSync(e) {
                    let t, n = !1;
                    return this.freeze(), u("processSync", this.parser || this.Parser), T("processSync", this.compiler || this.Compiler), this.process(e, function(e, a) {
                        n = !0, r(e), t = a
                    }), m("processSync", "process", n), (0, s.ok)(t, "we either bailed on an error or have a tree"), t
                }
                run(e, t, n) {
                    p(e), this.freeze();
                    let r = this.transformers;
                    return n || "function" != typeof t || (n = t, t = void 0), n ? a(void 0, n) : new Promise(a);

                    function a(a, i) {
                        (0, s.ok)("function" != typeof t, "`file` can’t be a `done` anymore, we checked");
                        let o = A(t);
                        r.run(e, o, function(t, r, o) {
                            let l = r || e;
                            t ? i(t) : a ? a(l) : ((0, s.ok)(n, "`done` is defined if `resolve` is not"), n(void 0, l, o))
                        })
                    }
                }
                runSync(e, t) {
                    let n, a = !1;
                    return this.run(e, t, function(e, t) {
                        r(e), n = t, a = !0
                    }), m("runSync", "run", a), (0, s.ok)(n, "we either bailed on an error or have a tree"), n
                }
                stringify(e, t) {
                    this.freeze();
                    let n = A(t),
                        r = this.compiler || this.Compiler;
                    return T("stringify", r), p(e), r(e, n)
                }
                use(e, ...t) {
                    let n = this.attachers,
                        r = this.namespace;
                    if (d("use", this.frozen), null == e);
                    else if ("function" == typeof e) l(e, t);
                    else if ("object" == typeof e) Array.isArray(e) ? o(e) : s(e);
                    else throw TypeError("Expected usable value, not `" + e + "`");
                    return this;

                    function s(e) {
                        if (!("plugins" in e) && !("settings" in e)) throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
                        o(e.plugins), e.settings && (r.settings = a(!0, r.settings, e.settings))
                    }

                    function o(e) {
                        let t = -1;
                        if (null == e);
                        else if (Array.isArray(e))
                            for (; ++t < e.length;) {
                                var n = e[t];
                                if ("function" == typeof n) l(n, []);
                                else if ("object" == typeof n)
                                    if (Array.isArray(n)) {
                                        let [e, ...t] = n;
                                        l(e, t)
                                    } else s(n);
                                else throw TypeError("Expected usable value, not `" + n + "`")
                            } else throw TypeError("Expected a list of plugins, not `" + e + "`")
                    }

                    function l(e, t) {
                        let r = -1,
                            s = -1;
                        for (; ++r < n.length;)
                            if (n[r][0] === e) {
                                s = r;
                                break
                            }
                        if (-1 === s) n.push([e, ...t]);
                        else if (t.length > 0) {
                            let [r, ...o] = t, l = n[s][1];
                            i(l) && i(r) && (r = a(!0, l, r)), n[s] = [e, r, ...o]
                        }
                    }
                }
            }
            let h = new E().freeze();

            function u(e, t) {
                if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `parser`")
            }

            function T(e, t) {
                if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `compiler`")
            }

            function d(e, t) {
                if (t) throw Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")
            }

            function p(e) {
                if (!i(e) || "string" != typeof e.type) throw TypeError("Expected node, got `" + e + "`")
            }

            function m(e, t, n) {
                if (!n) throw Error("`" + e + "` finished async. Use `" + t + "` instead")
            }

            function A(e) {
                var t;
                return (t = e) && "object" == typeof t && "message" in t && "messages" in t ? e : new o.T(e)
            }
        },
        65721: (e, t, n) => {
            "use strict";
            n.d(t, {
                T: () => c
            });
            var r = n(84787);
            let a = {
                basename: function(e, t) {
                    let n;
                    if (void 0 !== t && "string" != typeof t) throw TypeError('"ext" argument must be a string');
                    s(e);
                    let r = 0,
                        a = -1,
                        i = e.length;
                    if (void 0 === t || 0 === t.length || t.length > e.length) {
                        for (; i--;)
                            if (47 === e.codePointAt(i)) {
                                if (n) {
                                    r = i + 1;
                                    break
                                }
                            } else a < 0 && (n = !0, a = i + 1);
                        return a < 0 ? "" : e.slice(r, a)
                    }
                    if (t === e) return "";
                    let o = -1,
                        l = t.length - 1;
                    for (; i--;)
                        if (47 === e.codePointAt(i)) {
                            if (n) {
                                r = i + 1;
                                break
                            }
                        } else o < 0 && (n = !0, o = i + 1), l > -1 && (e.codePointAt(i) === t.codePointAt(l--) ? l < 0 && (a = i) : (l = -1, a = o));
                    return r === a ? a = o : a < 0 && (a = e.length), e.slice(r, a)
                },
                dirname: function(e) {
                    let t;
                    if (s(e), 0 === e.length) return ".";
                    let n = -1,
                        r = e.length;
                    for (; --r;)
                        if (47 === e.codePointAt(r)) {
                            if (t) {
                                n = r;
                                break
                            }
                        } else t || (t = !0);
                    return n < 0 ? 47 === e.codePointAt(0) ? "/" : "." : 1 === n && 47 === e.codePointAt(0) ? "//" : e.slice(0, n)
                },
                extname: function(e) {
                    let t;
                    s(e);
                    let n = e.length,
                        r = -1,
                        a = 0,
                        i = -1,
                        o = 0;
                    for (; n--;) {
                        let s = e.codePointAt(n);
                        if (47 === s) {
                            if (t) {
                                a = n + 1;
                                break
                            }
                            continue
                        }
                        r < 0 && (t = !0, r = n + 1), 46 === s ? i < 0 ? i = n : 1 !== o && (o = 1) : i > -1 && (o = -1)
                    }
                    return i < 0 || r < 0 || 0 === o || 1 === o && i === r - 1 && i === a + 1 ? "" : e.slice(i, r)
                },
                join: function(...e) {
                    let t, n = -1;
                    for (; ++n < e.length;) s(e[n]), e[n] && (t = void 0 === t ? e[n] : t + "/" + e[n]);
                    return void 0 === t ? "." : function(e) {
                        s(e);
                        let t = 47 === e.codePointAt(0),
                            n = function(e, t) {
                                let n, r, a = "",
                                    s = 0,
                                    i = -1,
                                    o = 0,
                                    l = -1;
                                for (; ++l <= e.length;) {
                                    if (l < e.length) n = e.codePointAt(l);
                                    else if (47 === n) break;
                                    else n = 47;
                                    if (47 === n) {
                                        if (i === l - 1 || 1 === o);
                                        else if (i !== l - 1 && 2 === o) {
                                            if (a.length < 2 || 2 !== s || 46 !== a.codePointAt(a.length - 1) || 46 !== a.codePointAt(a.length - 2)) {
                                                if (a.length > 2) {
                                                    if ((r = a.lastIndexOf("/")) !== a.length - 1) {
                                                        r < 0 ? (a = "", s = 0) : s = (a = a.slice(0, r)).length - 1 - a.lastIndexOf("/"), i = l, o = 0;
                                                        continue
                                                    }
                                                } else if (a.length > 0) {
                                                    a = "", s = 0, i = l, o = 0;
                                                    continue
                                                }
                                            }
                                            t && (a = a.length > 0 ? a + "/.." : "..", s = 2)
                                        } else a.length > 0 ? a += "/" + e.slice(i + 1, l) : a = e.slice(i + 1, l), s = l - i - 1;
                                        i = l, o = 0
                                    } else 46 === n && o > -1 ? o++ : o = -1
                                }
                                return a
                            }(e, !t);
                        return 0 !== n.length || t || (n = "."), n.length > 0 && 47 === e.codePointAt(e.length - 1) && (n += "/"), t ? "/" + n : n
                    }(t)
                },
                sep: "/"
            };

            function s(e) {
                if ("string" != typeof e) throw TypeError("Path must be a string. Received " + JSON.stringify(e))
            }
            let i = {
                cwd: function() {
                    return "/"
                }
            };

            function o(e) {
                return !!(null !== e && "object" == typeof e && "href" in e && e.href && "protocol" in e && e.protocol && void 0 === e.auth)
            }
            let l = ["history", "path", "basename", "stem", "extname", "dirname"];
            class c {
                constructor(e) {
                    let t, n;
                    t = e ? o(e) ? {
                        path: e
                    } : "string" == typeof e || function(e) {
                        return !!(e && "object" == typeof e && "byteLength" in e && "byteOffset" in e)
                    }(e) ? {
                        value: e
                    } : e : {}, this.cwd = i.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
                    let r = -1;
                    for (; ++r < l.length;) {
                        let e = l[r];
                        e in t && void 0 !== t[e] && null !== t[e] && (this[e] = "history" === e ? [...t[e]] : t[e])
                    }
                    for (n in t) l.includes(n) || (this[n] = t[n])
                }
                get basename() {
                    return "string" == typeof this.path ? a.basename(this.path) : void 0
                }
                set basename(e) {
                    h(e, "basename"), E(e, "basename"), this.path = a.join(this.dirname || "", e)
                }
                get dirname() {
                    return "string" == typeof this.path ? a.dirname(this.path) : void 0
                }
                set dirname(e) {
                    u(this.basename, "dirname"), this.path = a.join(e || "", this.basename)
                }
                get extname() {
                    return "string" == typeof this.path ? a.extname(this.path) : void 0
                }
                set extname(e) {
                    if (E(e, "extname"), u(this.dirname, "extname"), e) {
                        if (46 !== e.codePointAt(0)) throw Error("`extname` must start with `.`");
                        if (e.includes(".", 1)) throw Error("`extname` cannot contain multiple dots")
                    }
                    this.path = a.join(this.dirname, this.stem + (e || ""))
                }
                get path() {
                    return this.history[this.history.length - 1]
                }
                set path(e) {
                    o(e) && (e = function(e) {
                        if ("string" == typeof e) e = new URL(e);
                        else if (!o(e)) {
                            let t = TypeError('The "path" argument must be of type string or an instance of URL. Received `' + e + "`");
                            throw t.code = "ERR_INVALID_ARG_TYPE", t
                        }
                        if ("file:" !== e.protocol) {
                            let e = TypeError("The URL must be of scheme file");
                            throw e.code = "ERR_INVALID_URL_SCHEME", e
                        }
                        return function(e) {
                            if ("" !== e.hostname) {
                                let e = TypeError('File URL host must be "localhost" or empty on darwin');
                                throw e.code = "ERR_INVALID_FILE_URL_HOST", e
                            }
                            let t = e.pathname,
                                n = -1;
                            for (; ++n < t.length;)
                                if (37 === t.codePointAt(n) && 50 === t.codePointAt(n + 1)) {
                                    let e = t.codePointAt(n + 2);
                                    if (70 === e || 102 === e) {
                                        let e = TypeError("File URL path must not include encoded / characters");
                                        throw e.code = "ERR_INVALID_FILE_URL_PATH", e
                                    }
                                }
                            return decodeURIComponent(t)
                        }(e)
                    }(e)), h(e, "path"), this.path !== e && this.history.push(e)
                }
                get stem() {
                    return "string" == typeof this.path ? a.basename(this.path, this.extname) : void 0
                }
                set stem(e) {
                    h(e, "stem"), E(e, "stem"), this.path = a.join(this.dirname || "", e + (this.extname || ""))
                }
                fail(e, t, n) {
                    let r = this.message(e, t, n);
                    throw r.fatal = !0, r
                }
                info(e, t, n) {
                    let r = this.message(e, t, n);
                    return r.fatal = void 0, r
                }
                message(e, t, n) {
                    let a = new r.o(e, t, n);
                    return this.path && (a.name = this.path + ":" + a.name, a.file = this.path), a.fatal = !1, this.messages.push(a), a
                }
                toString(e) {
                    return void 0 === this.value ? "" : "string" == typeof this.value ? this.value : new TextDecoder(e || void 0).decode(this.value)
                }
            }

            function E(e, t) {
                if (e && e.includes(a.sep)) throw Error("`" + t + "` cannot be a path: did not expect `" + a.sep + "`")
            }

            function h(e, t) {
                if (!e) throw Error("`" + t + "` cannot be empty")
            }

            function u(e, t) {
                if (!e) throw Error("Setting `" + t + "` requires `path` to be set too")
            }
        },
        66720: e => {
            var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
                n = /\n/g,
                r = /^\s*/,
                a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
                s = /^:\s*/,
                i = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
                o = /^[;\s]*/,
                l = /^\s+|\s+$/g;

            function c(e) {
                return e ? e.replace(l, "") : ""
            }
            e.exports = function(e, l) {
                if ("string" != typeof e) throw TypeError("First argument must be a string");
                if (!e) return [];
                l = l || {};
                var E = 1,
                    h = 1;

                function u(e) {
                    var t = e.match(n);
                    t && (E += t.length);
                    var r = e.lastIndexOf("\n");
                    h = ~r ? e.length - r : h + e.length
                }

                function T() {
                    var e = {
                        line: E,
                        column: h
                    };
                    return function(t) {
                        return t.position = new d(e), A(r), t
                    }
                }

                function d(e) {
                    this.start = e, this.end = {
                        line: E,
                        column: h
                    }, this.source = l.source
                }
                d.prototype.content = e;
                var p = [];

                function m(t) {
                    var n = Error(l.source + ":" + E + ":" + h + ": " + t);
                    if (n.reason = t, n.filename = l.source, n.line = E, n.column = h, n.source = e, l.silent) p.push(n);
                    else throw n
                }

                function A(t) {
                    var n = t.exec(e);
                    if (n) {
                        var r = n[0];
                        return u(r), e = e.slice(r.length), n
                    }
                }

                function _(e) {
                    var t;
                    for (e = e || []; t = f();) !1 !== t && e.push(t);
                    return e
                }

                function f() {
                    var t = T();
                    if ("/" == e.charAt(0) && "*" == e.charAt(1)) {
                        for (var n = 2;
                            "" != e.charAt(n) && ("*" != e.charAt(n) || "/" != e.charAt(n + 1));) ++n;
                        if (n += 2, "" === e.charAt(n - 1)) return m("End of comment missing");
                        var r = e.slice(2, n - 2);
                        return h += 2, u(r), e = e.slice(n), h += 2, t({
                            type: "comment",
                            comment: r
                        })
                    }
                }
                A(r);
                var N, C = [];
                for (_(C); N = function() {
                        var e = T(),
                            n = A(a);
                        if (n) {
                            if (f(), !A(s)) return m("property missing ':'");
                            var r = A(i),
                                l = e({
                                    type: "declaration",
                                    property: c(n[0].replace(t, "")),
                                    value: r ? c(r[0].replace(t, "")) : ""
                                });
                            return A(o), l
                        }
                    }();) !1 !== N && (C.push(N), _(C));
                return C
            }
        },
        77806: (e, t, n) => {
            "use strict";
            n.d(t, {
                E: () => i
            });
            var r = n(79174),
                a = n(17315);
            let s = Object.keys(a);
            class i extends r.R {
                constructor(e, t, n, r) {
                    let i = -1;
                    if (super(e, t), function(e, t, n) {
                            n && (e[t] = n)
                        }(this, "space", r), "number" == typeof n)
                        for (; ++i < s.length;) {
                            let e = s[i];
                            ! function(e, t, n) {
                                n && (e[t] = n)
                            }(this, s[i], (n & a[e]) === a[e])
                        }
                }
            }
            i.prototype.defined = !0
        },
        79174: (e, t, n) => {
            "use strict";
            n.d(t, {
                R: () => r
            });
            class r {
                constructor(e, t) {
                    this.property = e, this.attribute = t
                }
            }
            r.prototype.space = null, r.prototype.boolean = !1, r.prototype.booleanish = !1, r.prototype.overloadedBoolean = !1, r.prototype.number = !1, r.prototype.commaSeparated = !1, r.prototype.spaceSeparated = !1, r.prototype.commaOrSpaceSeparated = !1, r.prototype.mustUseProperty = !1, r.prototype.defined = !1
        },
        84787: (e, t, n) => {
            "use strict";
            n.d(t, {
                o: () => a
            });
            var r = n(30649);
            class a extends Error {
                constructor(e, t, n) {
                    super(), "string" == typeof t && (n = t, t = void 0);
                    let a = "",
                        s = {},
                        i = !1;
                    if (t && (s = "line" in t && "column" in t || "start" in t && "end" in t ? {
                            place: t
                        } : "type" in t ? {
                            ancestors: [t],
                            place: t.position
                        } : { ...t
                        }), "string" == typeof e ? a = e : !s.cause && e && (i = !0, a = e.message, s.cause = e), !s.ruleId && !s.source && "string" == typeof n) {
                        let e = n.indexOf(":"); - 1 === e ? s.ruleId = n : (s.source = n.slice(0, e), s.ruleId = n.slice(e + 1))
                    }
                    if (!s.place && s.ancestors && s.ancestors) {
                        let e = s.ancestors[s.ancestors.length - 1];
                        e && (s.place = e.position)
                    }
                    let o = s.place && "start" in s.place ? s.place.start : s.place;
                    this.ancestors = s.ancestors || void 0, this.cause = s.cause || void 0, this.column = o ? o.column : void 0, this.fatal = void 0, this.file, this.message = a, this.line = o ? o.line : void 0, this.name = (0, r.L)(s.place) || "1:1", this.place = s.place || void 0, this.reason = this.message, this.ruleId = s.ruleId || void 0, this.source = s.source || void 0, this.stack = i && s.cause && "string" == typeof s.cause.stack ? s.cause.stack : "", this.actual, this.expected, this.note, this.url
                }
            }
            a.prototype.file = "", a.prototype.name = "", a.prototype.reason = "", a.prototype.message = "", a.prototype.stack = "", a.prototype.column = void 0, a.prototype.line = void 0, a.prototype.ancestors = void 0, a.prototype.cause = void 0, a.prototype.fatal = void 0, a.prototype.place = void 0, a.prototype.ruleId = void 0, a.prototype.source = void 0
        },
        88367: (e, t, n) => {
            "use strict";
            n.d(t, {
                qy: () => _,
                JW: () => f
            });
            class r {
                constructor(e, t, n) {
                    this.property = e, this.normal = t, n && (this.space = n)
                }
            }

            function a(e, t) {
                let n = {},
                    a = {},
                    s = -1;
                for (; ++s < e.length;) Object.assign(n, e[s].property), Object.assign(a, e[s].normal);
                return new r(n, a, t)
            }
            r.prototype.property = {}, r.prototype.normal = {}, r.prototype.space = null;
            var s = n(93e3),
                i = n(77806);
            let o = {}.hasOwnProperty;

            function l(e) {
                let t, n = {},
                    a = {};
                for (t in e.properties)
                    if (o.call(e.properties, t)) {
                        let r = e.properties[t],
                            o = new i.E(t, e.transform(e.attributes || {}, t), r, e.space);
                        e.mustUseProperty && e.mustUseProperty.includes(t) && (o.mustUseProperty = !0), n[t] = o, a[(0, s.S)(t)] = t, a[(0, s.S)(o.attribute)] = t
                    }
                return new r(n, a, e.space)
            }
            let c = l({
                    space: "xlink",
                    transform: (e, t) => "xlink:" + t.slice(5).toLowerCase(),
                    properties: {
                        xLinkActuate: null,
                        xLinkArcRole: null,
                        xLinkHref: null,
                        xLinkRole: null,
                        xLinkShow: null,
                        xLinkTitle: null,
                        xLinkType: null
                    }
                }),
                E = l({
                    space: "xml",
                    transform: (e, t) => "xml:" + t.slice(3).toLowerCase(),
                    properties: {
                        xmlLang: null,
                        xmlBase: null,
                        xmlSpace: null
                    }
                });

            function h(e, t) {
                return t in e ? e[t] : t
            }

            function u(e, t) {
                return h(e, t.toLowerCase())
            }
            let T = l({
                space: "xmlns",
                attributes: {
                    xmlnsxlink: "xmlns:xlink"
                },
                transform: u,
                properties: {
                    xmlns: null,
                    xmlnsXLink: null
                }
            });
            var d = n(17315);
            let p = l({
                    transform: (e, t) => "role" === t ? t : "aria-" + t.slice(4).toLowerCase(),
                    properties: {
                        ariaActiveDescendant: null,
                        ariaAtomic: d.booleanish,
                        ariaAutoComplete: null,
                        ariaBusy: d.booleanish,
                        ariaChecked: d.booleanish,
                        ariaColCount: d.number,
                        ariaColIndex: d.number,
                        ariaColSpan: d.number,
                        ariaControls: d.spaceSeparated,
                        ariaCurrent: null,
                        ariaDescribedBy: d.spaceSeparated,
                        ariaDetails: null,
                        ariaDisabled: d.booleanish,
                        ariaDropEffect: d.spaceSeparated,
                        ariaErrorMessage: null,
                        ariaExpanded: d.booleanish,
                        ariaFlowTo: d.spaceSeparated,
                        ariaGrabbed: d.booleanish,
                        ariaHasPopup: null,
                        ariaHidden: d.booleanish,
                        ariaInvalid: null,
                        ariaKeyShortcuts: null,
                        ariaLabel: null,
                        ariaLabelledBy: d.spaceSeparated,
                        ariaLevel: d.number,
                        ariaLive: null,
                        ariaModal: d.booleanish,
                        ariaMultiLine: d.booleanish,
                        ariaMultiSelectable: d.booleanish,
                        ariaOrientation: null,
                        ariaOwns: d.spaceSeparated,
                        ariaPlaceholder: null,
                        ariaPosInSet: d.number,
                        ariaPressed: d.booleanish,
                        ariaReadOnly: d.booleanish,
                        ariaRelevant: null,
                        ariaRequired: d.booleanish,
                        ariaRoleDescription: d.spaceSeparated,
                        ariaRowCount: d.number,
                        ariaRowIndex: d.number,
                        ariaRowSpan: d.number,
                        ariaSelected: d.booleanish,
                        ariaSetSize: d.number,
                        ariaSort: null,
                        ariaValueMax: d.number,
                        ariaValueMin: d.number,
                        ariaValueNow: d.number,
                        ariaValueText: null,
                        role: null
                    }
                }),
                m = l({
                    space: "html",
                    attributes: {
                        acceptcharset: "accept-charset",
                        classname: "class",
                        htmlfor: "for",
                        httpequiv: "http-equiv"
                    },
                    transform: u,
                    mustUseProperty: ["checked", "multiple", "muted", "selected"],
                    properties: {
                        abbr: null,
                        accept: d.commaSeparated,
                        acceptCharset: d.spaceSeparated,
                        accessKey: d.spaceSeparated,
                        action: null,
                        allow: null,
                        allowFullScreen: d.boolean,
                        allowPaymentRequest: d.boolean,
                        allowUserMedia: d.boolean,
                        alt: null,
                        as: null,
                        async: d.boolean,
                        autoCapitalize: null,
                        autoComplete: d.spaceSeparated,
                        autoFocus: d.boolean,
                        autoPlay: d.boolean,
                        blocking: d.spaceSeparated,
                        capture: d.boolean,
                        charSet: null,
                        checked: d.boolean,
                        cite: null,
                        className: d.spaceSeparated,
                        cols: d.number,
                        colSpan: null,
                        content: null,
                        contentEditable: d.booleanish,
                        controls: d.boolean,
                        controlsList: d.spaceSeparated,
                        coords: d.number | d.commaSeparated,
                        crossOrigin: null,
                        data: null,
                        dateTime: null,
                        decoding: null,
                        default: d.boolean,
                        defer: d.boolean,
                        dir: null,
                        dirName: null,
                        disabled: d.boolean,
                        download: d.overloadedBoolean,
                        draggable: d.booleanish,
                        encType: null,
                        enterKeyHint: null,
                        fetchPriority: null,
                        form: null,
                        formAction: null,
                        formEncType: null,
                        formMethod: null,
                        formNoValidate: d.boolean,
                        formTarget: null,
                        headers: d.spaceSeparated,
                        height: d.number,
                        hidden: d.boolean,
                        high: d.number,
                        href: null,
                        hrefLang: null,
                        htmlFor: d.spaceSeparated,
                        httpEquiv: d.spaceSeparated,
                        id: null,
                        imageSizes: null,
                        imageSrcSet: null,
                        inert: d.boolean,
                        inputMode: null,
                        integrity: null,
                        is: null,
                        isMap: d.boolean,
                        itemId: null,
                        itemProp: d.spaceSeparated,
                        itemRef: d.spaceSeparated,
                        itemScope: d.boolean,
                        itemType: d.spaceSeparated,
                        kind: null,
                        label: null,
                        lang: null,
                        language: null,
                        list: null,
                        loading: null,
                        loop: d.boolean,
                        low: d.number,
                        manifest: null,
                        max: null,
                        maxLength: d.number,
                        media: null,
                        method: null,
                        min: null,
                        minLength: d.number,
                        multiple: d.boolean,
                        muted: d.boolean,
                        name: null,
                        nonce: null,
                        noModule: d.boolean,
                        noValidate: d.boolean,
                        onAbort: null,
                        onAfterPrint: null,
                        onAuxClick: null,
                        onBeforeMatch: null,
                        onBeforePrint: null,
                        onBeforeUnload: null,
                        onBlur: null,
                        onCancel: null,
                        onCanPlay: null,
                        onCanPlayThrough: null,
                        onChange: null,
                        onClick: null,
                        onClose: null,
                        onContextLost: null,
                        onContextMenu: null,
                        onContextRestored: null,
                        onCopy: null,
                        onCueChange: null,
                        onCut: null,
                        onDblClick: null,
                        onDrag: null,
                        onDragEnd: null,
                        onDragEnter: null,
                        onDragExit: null,
                        onDragLeave: null,
                        onDragOver: null,
                        onDragStart: null,
                        onDrop: null,
                        onDurationChange: null,
                        onEmptied: null,
                        onEnded: null,
                        onError: null,
                        onFocus: null,
                        onFormData: null,
                        onHashChange: null,
                        onInput: null,
                        onInvalid: null,
                        onKeyDown: null,
                        onKeyPress: null,
                        onKeyUp: null,
                        onLanguageChange: null,
                        onLoad: null,
                        onLoadedData: null,
                        onLoadedMetadata: null,
                        onLoadEnd: null,
                        onLoadStart: null,
                        onMessage: null,
                        onMessageError: null,
                        onMouseDown: null,
                        onMouseEnter: null,
                        onMouseLeave: null,
                        onMouseMove: null,
                        onMouseOut: null,
                        onMouseOver: null,
                        onMouseUp: null,
                        onOffline: null,
                        onOnline: null,
                        onPageHide: null,
                        onPageShow: null,
                        onPaste: null,
                        onPause: null,
                        onPlay: null,
                        onPlaying: null,
                        onPopState: null,
                        onProgress: null,
                        onRateChange: null,
                        onRejectionHandled: null,
                        onReset: null,
                        onResize: null,
                        onScroll: null,
                        onScrollEnd: null,
                        onSecurityPolicyViolation: null,
                        onSeeked: null,
                        onSeeking: null,
                        onSelect: null,
                        onSlotChange: null,
                        onStalled: null,
                        onStorage: null,
                        onSubmit: null,
                        onSuspend: null,
                        onTimeUpdate: null,
                        onToggle: null,
                        onUnhandledRejection: null,
                        onUnload: null,
                        onVolumeChange: null,
                        onWaiting: null,
                        onWheel: null,
                        open: d.boolean,
                        optimum: d.number,
                        pattern: null,
                        ping: d.spaceSeparated,
                        placeholder: null,
                        playsInline: d.boolean,
                        popover: null,
                        popoverTarget: null,
                        popoverTargetAction: null,
                        poster: null,
                        preload: null,
                        readOnly: d.boolean,
                        referrerPolicy: null,
                        rel: d.spaceSeparated,
                        required: d.boolean,
                        reversed: d.boolean,
                        rows: d.number,
                        rowSpan: d.number,
                        sandbox: d.spaceSeparated,
                        scope: null,
                        scoped: d.boolean,
                        seamless: d.boolean,
                        selected: d.boolean,
                        shape: null,
                        size: d.number,
                        sizes: null,
                        slot: null,
                        span: d.number,
                        spellCheck: d.booleanish,
                        src: null,
                        srcDoc: null,
                        srcLang: null,
                        srcSet: null,
                        start: d.number,
                        step: null,
                        style: null,
                        tabIndex: d.number,
                        target: null,
                        title: null,
                        translate: null,
                        type: null,
                        typeMustMatch: d.boolean,
                        useMap: null,
                        value: d.booleanish,
                        width: d.number,
                        wrap: null,
                        align: null,
                        aLink: null,
                        archive: d.spaceSeparated,
                        axis: null,
                        background: null,
                        bgColor: null,
                        border: d.number,
                        borderColor: null,
                        bottomMargin: d.number,
                        cellPadding: null,
                        cellSpacing: null,
                        char: null,
                        charOff: null,
                        classId: null,
                        clear: null,
                        code: null,
                        codeBase: null,
                        codeType: null,
                        color: null,
                        compact: d.boolean,
                        declare: d.boolean,
                        event: null,
                        face: null,
                        frame: null,
                        frameBorder: null,
                        hSpace: d.number,
                        leftMargin: d.number,
                        link: null,
                        longDesc: null,
                        lowSrc: null,
                        marginHeight: d.number,
                        marginWidth: d.number,
                        noResize: d.boolean,
                        noHref: d.boolean,
                        noShade: d.boolean,
                        noWrap: d.boolean,
                        object: null,
                        profile: null,
                        prompt: null,
                        rev: null,
                        rightMargin: d.number,
                        rules: null,
                        scheme: null,
                        scrolling: d.booleanish,
                        standby: null,
                        summary: null,
                        text: null,
                        topMargin: d.number,
                        valueType: null,
                        version: null,
                        vAlign: null,
                        vLink: null,
                        vSpace: d.number,
                        allowTransparency: null,
                        autoCorrect: null,
                        autoSave: null,
                        disablePictureInPicture: d.boolean,
                        disableRemotePlayback: d.boolean,
                        prefix: null,
                        property: null,
                        results: d.number,
                        security: null,
                        unselectable: null
                    }
                }),
                A = l({
                    space: "svg",
                    attributes: {
                        accentHeight: "accent-height",
                        alignmentBaseline: "alignment-baseline",
                        arabicForm: "arabic-form",
                        baselineShift: "baseline-shift",
                        capHeight: "cap-height",
                        className: "class",
                        clipPath: "clip-path",
                        clipRule: "clip-rule",
                        colorInterpolation: "color-interpolation",
                        colorInterpolationFilters: "color-interpolation-filters",
                        colorProfile: "color-profile",
                        colorRendering: "color-rendering",
                        crossOrigin: "crossorigin",
                        dataType: "datatype",
                        dominantBaseline: "dominant-baseline",
                        enableBackground: "enable-background",
                        fillOpacity: "fill-opacity",
                        fillRule: "fill-rule",
                        floodColor: "flood-color",
                        floodOpacity: "flood-opacity",
                        fontFamily: "font-family",
                        fontSize: "font-size",
                        fontSizeAdjust: "font-size-adjust",
                        fontStretch: "font-stretch",
                        fontStyle: "font-style",
                        fontVariant: "font-variant",
                        fontWeight: "font-weight",
                        glyphName: "glyph-name",
                        glyphOrientationHorizontal: "glyph-orientation-horizontal",
                        glyphOrientationVertical: "glyph-orientation-vertical",
                        hrefLang: "hreflang",
                        horizAdvX: "horiz-adv-x",
                        horizOriginX: "horiz-origin-x",
                        horizOriginY: "horiz-origin-y",
                        imageRendering: "image-rendering",
                        letterSpacing: "letter-spacing",
                        lightingColor: "lighting-color",
                        markerEnd: "marker-end",
                        markerMid: "marker-mid",
                        markerStart: "marker-start",
                        navDown: "nav-down",
                        navDownLeft: "nav-down-left",
                        navDownRight: "nav-down-right",
                        navLeft: "nav-left",
                        navNext: "nav-next",
                        navPrev: "nav-prev",
                        navRight: "nav-right",
                        navUp: "nav-up",
                        navUpLeft: "nav-up-left",
                        navUpRight: "nav-up-right",
                        onAbort: "onabort",
                        onActivate: "onactivate",
                        onAfterPrint: "onafterprint",
                        onBeforePrint: "onbeforeprint",
                        onBegin: "onbegin",
                        onCancel: "oncancel",
                        onCanPlay: "oncanplay",
                        onCanPlayThrough: "oncanplaythrough",
                        onChange: "onchange",
                        onClick: "onclick",
                        onClose: "onclose",
                        onCopy: "oncopy",
                        onCueChange: "oncuechange",
                        onCut: "oncut",
                        onDblClick: "ondblclick",
                        onDrag: "ondrag",
                        onDragEnd: "ondragend",
                        onDragEnter: "ondragenter",
                        onDragExit: "ondragexit",
                        onDragLeave: "ondragleave",
                        onDragOver: "ondragover",
                        onDragStart: "ondragstart",
                        onDrop: "ondrop",
                        onDurationChange: "ondurationchange",
                        onEmptied: "onemptied",
                        onEnd: "onend",
                        onEnded: "onended",
                        onError: "onerror",
                        onFocus: "onfocus",
                        onFocusIn: "onfocusin",
                        onFocusOut: "onfocusout",
                        onHashChange: "onhashchange",
                        onInput: "oninput",
                        onInvalid: "oninvalid",
                        onKeyDown: "onkeydown",
                        onKeyPress: "onkeypress",
                        onKeyUp: "onkeyup",
                        onLoad: "onload",
                        onLoadedData: "onloadeddata",
                        onLoadedMetadata: "onloadedmetadata",
                        onLoadStart: "onloadstart",
                        onMessage: "onmessage",
                        onMouseDown: "onmousedown",
                        onMouseEnter: "onmouseenter",
                        onMouseLeave: "onmouseleave",
                        onMouseMove: "onmousemove",
                        onMouseOut: "onmouseout",
                        onMouseOver: "onmouseover",
                        onMouseUp: "onmouseup",
                        onMouseWheel: "onmousewheel",
                        onOffline: "onoffline",
                        onOnline: "ononline",
                        onPageHide: "onpagehide",
                        onPageShow: "onpageshow",
                        onPaste: "onpaste",
                        onPause: "onpause",
                        onPlay: "onplay",
                        onPlaying: "onplaying",
                        onPopState: "onpopstate",
                        onProgress: "onprogress",
                        onRateChange: "onratechange",
                        onRepeat: "onrepeat",
                        onReset: "onreset",
                        onResize: "onresize",
                        onScroll: "onscroll",
                        onSeeked: "onseeked",
                        onSeeking: "onseeking",
                        onSelect: "onselect",
                        onShow: "onshow",
                        onStalled: "onstalled",
                        onStorage: "onstorage",
                        onSubmit: "onsubmit",
                        onSuspend: "onsuspend",
                        onTimeUpdate: "ontimeupdate",
                        onToggle: "ontoggle",
                        onUnload: "onunload",
                        onVolumeChange: "onvolumechange",
                        onWaiting: "onwaiting",
                        onZoom: "onzoom",
                        overlinePosition: "overline-position",
                        overlineThickness: "overline-thickness",
                        paintOrder: "paint-order",
                        panose1: "panose-1",
                        pointerEvents: "pointer-events",
                        referrerPolicy: "referrerpolicy",
                        renderingIntent: "rendering-intent",
                        shapeRendering: "shape-rendering",
                        stopColor: "stop-color",
                        stopOpacity: "stop-opacity",
                        strikethroughPosition: "strikethrough-position",
                        strikethroughThickness: "strikethrough-thickness",
                        strokeDashArray: "stroke-dasharray",
                        strokeDashOffset: "stroke-dashoffset",
                        strokeLineCap: "stroke-linecap",
                        strokeLineJoin: "stroke-linejoin",
                        strokeMiterLimit: "stroke-miterlimit",
                        strokeOpacity: "stroke-opacity",
                        strokeWidth: "stroke-width",
                        tabIndex: "tabindex",
                        textAnchor: "text-anchor",
                        textDecoration: "text-decoration",
                        textRendering: "text-rendering",
                        transformOrigin: "transform-origin",
                        typeOf: "typeof",
                        underlinePosition: "underline-position",
                        underlineThickness: "underline-thickness",
                        unicodeBidi: "unicode-bidi",
                        unicodeRange: "unicode-range",
                        unitsPerEm: "units-per-em",
                        vAlphabetic: "v-alphabetic",
                        vHanging: "v-hanging",
                        vIdeographic: "v-ideographic",
                        vMathematical: "v-mathematical",
                        vectorEffect: "vector-effect",
                        vertAdvY: "vert-adv-y",
                        vertOriginX: "vert-origin-x",
                        vertOriginY: "vert-origin-y",
                        wordSpacing: "word-spacing",
                        writingMode: "writing-mode",
                        xHeight: "x-height",
                        playbackOrder: "playbackorder",
                        timelineBegin: "timelinebegin"
                    },
                    transform: h,
                    properties: {
                        about: d.commaOrSpaceSeparated,
                        accentHeight: d.number,
                        accumulate: null,
                        additive: null,
                        alignmentBaseline: null,
                        alphabetic: d.number,
                        amplitude: d.number,
                        arabicForm: null,
                        ascent: d.number,
                        attributeName: null,
                        attributeType: null,
                        azimuth: d.number,
                        bandwidth: null,
                        baselineShift: null,
                        baseFrequency: null,
                        baseProfile: null,
                        bbox: null,
                        begin: null,
                        bias: d.number,
                        by: null,
                        calcMode: null,
                        capHeight: d.number,
                        className: d.spaceSeparated,
                        clip: null,
                        clipPath: null,
                        clipPathUnits: null,
                        clipRule: null,
                        color: null,
                        colorInterpolation: null,
                        colorInterpolationFilters: null,
                        colorProfile: null,
                        colorRendering: null,
                        content: null,
                        contentScriptType: null,
                        contentStyleType: null,
                        crossOrigin: null,
                        cursor: null,
                        cx: null,
                        cy: null,
                        d: null,
                        dataType: null,
                        defaultAction: null,
                        descent: d.number,
                        diffuseConstant: d.number,
                        direction: null,
                        display: null,
                        dur: null,
                        divisor: d.number,
                        dominantBaseline: null,
                        download: d.boolean,
                        dx: null,
                        dy: null,
                        edgeMode: null,
                        editable: null,
                        elevation: d.number,
                        enableBackground: null,
                        end: null,
                        event: null,
                        exponent: d.number,
                        externalResourcesRequired: null,
                        fill: null,
                        fillOpacity: d.number,
                        fillRule: null,
                        filter: null,
                        filterRes: null,
                        filterUnits: null,
                        floodColor: null,
                        floodOpacity: null,
                        focusable: null,
                        focusHighlight: null,
                        fontFamily: null,
                        fontSize: null,
                        fontSizeAdjust: null,
                        fontStretch: null,
                        fontStyle: null,
                        fontVariant: null,
                        fontWeight: null,
                        format: null,
                        fr: null,
                        from: null,
                        fx: null,
                        fy: null,
                        g1: d.commaSeparated,
                        g2: d.commaSeparated,
                        glyphName: d.commaSeparated,
                        glyphOrientationHorizontal: null,
                        glyphOrientationVertical: null,
                        glyphRef: null,
                        gradientTransform: null,
                        gradientUnits: null,
                        handler: null,
                        hanging: d.number,
                        hatchContentUnits: null,
                        hatchUnits: null,
                        height: null,
                        href: null,
                        hrefLang: null,
                        horizAdvX: d.number,
                        horizOriginX: d.number,
                        horizOriginY: d.number,
                        id: null,
                        ideographic: d.number,
                        imageRendering: null,
                        initialVisibility: null,
                        in: null,
                        in2: null,
                        intercept: d.number,
                        k: d.number,
                        k1: d.number,
                        k2: d.number,
                        k3: d.number,
                        k4: d.number,
                        kernelMatrix: d.commaOrSpaceSeparated,
                        kernelUnitLength: null,
                        keyPoints: null,
                        keySplines: null,
                        keyTimes: null,
                        kerning: null,
                        lang: null,
                        lengthAdjust: null,
                        letterSpacing: null,
                        lightingColor: null,
                        limitingConeAngle: d.number,
                        local: null,
                        markerEnd: null,
                        markerMid: null,
                        markerStart: null,
                        markerHeight: null,
                        markerUnits: null,
                        markerWidth: null,
                        mask: null,
                        maskContentUnits: null,
                        maskUnits: null,
                        mathematical: null,
                        max: null,
                        media: null,
                        mediaCharacterEncoding: null,
                        mediaContentEncodings: null,
                        mediaSize: d.number,
                        mediaTime: null,
                        method: null,
                        min: null,
                        mode: null,
                        name: null,
                        navDown: null,
                        navDownLeft: null,
                        navDownRight: null,
                        navLeft: null,
                        navNext: null,
                        navPrev: null,
                        navRight: null,
                        navUp: null,
                        navUpLeft: null,
                        navUpRight: null,
                        numOctaves: null,
                        observer: null,
                        offset: null,
                        onAbort: null,
                        onActivate: null,
                        onAfterPrint: null,
                        onBeforePrint: null,
                        onBegin: null,
                        onCancel: null,
                        onCanPlay: null,
                        onCanPlayThrough: null,
                        onChange: null,
                        onClick: null,
                        onClose: null,
                        onCopy: null,
                        onCueChange: null,
                        onCut: null,
                        onDblClick: null,
                        onDrag: null,
                        onDragEnd: null,
                        onDragEnter: null,
                        onDragExit: null,
                        onDragLeave: null,
                        onDragOver: null,
                        onDragStart: null,
                        onDrop: null,
                        onDurationChange: null,
                        onEmptied: null,
                        onEnd: null,
                        onEnded: null,
                        onError: null,
                        onFocus: null,
                        onFocusIn: null,
                        onFocusOut: null,
                        onHashChange: null,
                        onInput: null,
                        onInvalid: null,
                        onKeyDown: null,
                        onKeyPress: null,
                        onKeyUp: null,
                        onLoad: null,
                        onLoadedData: null,
                        onLoadedMetadata: null,
                        onLoadStart: null,
                        onMessage: null,
                        onMouseDown: null,
                        onMouseEnter: null,
                        onMouseLeave: null,
                        onMouseMove: null,
                        onMouseOut: null,
                        onMouseOver: null,
                        onMouseUp: null,
                        onMouseWheel: null,
                        onOffline: null,
                        onOnline: null,
                        onPageHide: null,
                        onPageShow: null,
                        onPaste: null,
                        onPause: null,
                        onPlay: null,
                        onPlaying: null,
                        onPopState: null,
                        onProgress: null,
                        onRateChange: null,
                        onRepeat: null,
                        onReset: null,
                        onResize: null,
                        onScroll: null,
                        onSeeked: null,
                        onSeeking: null,
                        onSelect: null,
                        onShow: null,
                        onStalled: null,
                        onStorage: null,
                        onSubmit: null,
                        onSuspend: null,
                        onTimeUpdate: null,
                        onToggle: null,
                        onUnload: null,
                        onVolumeChange: null,
                        onWaiting: null,
                        onZoom: null,
                        opacity: null,
                        operator: null,
                        order: null,
                        orient: null,
                        orientation: null,
                        origin: null,
                        overflow: null,
                        overlay: null,
                        overlinePosition: d.number,
                        overlineThickness: d.number,
                        paintOrder: null,
                        panose1: null,
                        path: null,
                        pathLength: d.number,
                        patternContentUnits: null,
                        patternTransform: null,
                        patternUnits: null,
                        phase: null,
                        ping: d.spaceSeparated,
                        pitch: null,
                        playbackOrder: null,
                        pointerEvents: null,
                        points: null,
                        pointsAtX: d.number,
                        pointsAtY: d.number,
                        pointsAtZ: d.number,
                        preserveAlpha: null,
                        preserveAspectRatio: null,
                        primitiveUnits: null,
                        propagate: null,
                        property: d.commaOrSpaceSeparated,
                        r: null,
                        radius: null,
                        referrerPolicy: null,
                        refX: null,
                        refY: null,
                        rel: d.commaOrSpaceSeparated,
                        rev: d.commaOrSpaceSeparated,
                        renderingIntent: null,
                        repeatCount: null,
                        repeatDur: null,
                        requiredExtensions: d.commaOrSpaceSeparated,
                        requiredFeatures: d.commaOrSpaceSeparated,
                        requiredFonts: d.commaOrSpaceSeparated,
                        requiredFormats: d.commaOrSpaceSeparated,
                        resource: null,
                        restart: null,
                        result: null,
                        rotate: null,
                        rx: null,
                        ry: null,
                        scale: null,
                        seed: null,
                        shapeRendering: null,
                        side: null,
                        slope: null,
                        snapshotTime: null,
                        specularConstant: d.number,
                        specularExponent: d.number,
                        spreadMethod: null,
                        spacing: null,
                        startOffset: null,
                        stdDeviation: null,
                        stemh: null,
                        stemv: null,
                        stitchTiles: null,
                        stopColor: null,
                        stopOpacity: null,
                        strikethroughPosition: d.number,
                        strikethroughThickness: d.number,
                        string: null,
                        stroke: null,
                        strokeDashArray: d.commaOrSpaceSeparated,
                        strokeDashOffset: null,
                        strokeLineCap: null,
                        strokeLineJoin: null,
                        strokeMiterLimit: d.number,
                        strokeOpacity: d.number,
                        strokeWidth: null,
                        style: null,
                        surfaceScale: d.number,
                        syncBehavior: null,
                        syncBehaviorDefault: null,
                        syncMaster: null,
                        syncTolerance: null,
                        syncToleranceDefault: null,
                        systemLanguage: d.commaOrSpaceSeparated,
                        tabIndex: d.number,
                        tableValues: null,
                        target: null,
                        targetX: d.number,
                        targetY: d.number,
                        textAnchor: null,
                        textDecoration: null,
                        textRendering: null,
                        textLength: null,
                        timelineBegin: null,
                        title: null,
                        transformBehavior: null,
                        type: null,
                        typeOf: d.commaOrSpaceSeparated,
                        to: null,
                        transform: null,
                        transformOrigin: null,
                        u1: null,
                        u2: null,
                        underlinePosition: d.number,
                        underlineThickness: d.number,
                        unicode: null,
                        unicodeBidi: null,
                        unicodeRange: null,
                        unitsPerEm: d.number,
                        values: null,
                        vAlphabetic: d.number,
                        vMathematical: d.number,
                        vectorEffect: null,
                        vHanging: d.number,
                        vIdeographic: d.number,
                        version: null,
                        vertAdvY: d.number,
                        vertOriginX: d.number,
                        vertOriginY: d.number,
                        viewBox: null,
                        viewTarget: null,
                        visibility: null,
                        width: null,
                        widths: null,
                        wordSpacing: null,
                        writingMode: null,
                        x: null,
                        x1: null,
                        x2: null,
                        xChannelSelector: null,
                        xHeight: d.number,
                        y: null,
                        y1: null,
                        y2: null,
                        yChannelSelector: null,
                        z: null,
                        zoomAndPan: null
                    }
                }),
                _ = a([E, c, T, p, m], "html"),
                f = a([E, c, T, p, A], "svg")
        },
        93e3: (e, t, n) => {
            "use strict";

            function r(e) {
                return e.toLowerCase()
            }
            n.d(t, {
                S: () => r
            })
        },
        96606: (e, t, n) => {
            "use strict";
            n.d(t, {
                iX: () => eM,
                ou: () => f,
                V_: () => W,
                qy: () => N,
                qg: () => td,
                oH: () => tp
            });
            var r, a, s, i, o, l, c, E, h, u, T, d, p, m, A, _, f = {};
            n.r(f), n.d(f, {
                k: () => s,
                r: () => O
            });
            var N = {};
            n.r(N), n.d(N, {
                ATTRS: () => u,
                DOCUMENT_MODE: () => T,
                NS: () => h,
                SPECIAL_ELEMENTS: () => v,
                TAG_ID: () => p,
                TAG_NAMES: () => d,
                getTagID: () => F,
                hasUnescapedText: () => Y,
                isNumberedHeader: () => G
            });
            let C = new Set([65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111]);
            ! function(e) {
                e[e.EOF = -1] = "EOF", e[e.NULL = 0] = "NULL", e[e.TABULATION = 9] = "TABULATION", e[e.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", e[e.LINE_FEED = 10] = "LINE_FEED", e[e.FORM_FEED = 12] = "FORM_FEED", e[e.SPACE = 32] = "SPACE", e[e.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", e[e.QUOTATION_MARK = 34] = "QUOTATION_MARK", e[e.NUMBER_SIGN = 35] = "NUMBER_SIGN", e[e.AMPERSAND = 38] = "AMPERSAND", e[e.APOSTROPHE = 39] = "APOSTROPHE", e[e.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", e[e.SOLIDUS = 47] = "SOLIDUS", e[e.DIGIT_0 = 48] = "DIGIT_0", e[e.DIGIT_9 = 57] = "DIGIT_9", e[e.SEMICOLON = 59] = "SEMICOLON", e[e.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", e[e.EQUALS_SIGN = 61] = "EQUALS_SIGN", e[e.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", e[e.QUESTION_MARK = 63] = "QUESTION_MARK", e[e.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", e[e.LATIN_CAPITAL_F = 70] = "LATIN_CAPITAL_F", e[e.LATIN_CAPITAL_X = 88] = "LATIN_CAPITAL_X", e[e.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", e[e.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", e[e.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", e[e.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", e[e.LATIN_SMALL_F = 102] = "LATIN_SMALL_F", e[e.LATIN_SMALL_X = 120] = "LATIN_SMALL_X", e[e.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z", e[e.REPLACEMENT_CHARACTER = 65533] = "REPLACEMENT_CHARACTER"
            }(r = r || (r = {}));
            let I = {
                DASH_DASH: "--",
                CDATA_START: "[CDATA[",
                DOCTYPE: "doctype",
                SCRIPT: "script",
                PUBLIC: "public",
                SYSTEM: "system"
            };

            function S(e) {
                return e >= 55296 && e <= 57343
            }

            function g(e) {
                return 32 !== e && 10 !== e && 13 !== e && 9 !== e && 12 !== e && e >= 1 && e <= 31 || e >= 127 && e <= 159
            }

            function R(e) {
                return e >= 64976 && e <= 65007 || C.has(e)
            }! function(e) {
                e.controlCharacterInInputStream = "control-character-in-input-stream", e.noncharacterInInputStream = "noncharacter-in-input-stream", e.surrogateInInputStream = "surrogate-in-input-stream", e.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", e.endTagWithAttributes = "end-tag-with-attributes", e.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", e.unexpectedSolidusInTag = "unexpected-solidus-in-tag", e.unexpectedNullCharacter = "unexpected-null-character", e.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", e.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", e.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", e.missingEndTagName = "missing-end-tag-name", e.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", e.unknownNamedCharacterReference = "unknown-named-character-reference", e.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", e.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", e.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", e.eofBeforeTagName = "eof-before-tag-name", e.eofInTag = "eof-in-tag", e.missingAttributeValue = "missing-attribute-value", e.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", e.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", e.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", e.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", e.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", e.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", e.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", e.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", e.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", e.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", e.cdataInHtmlContent = "cdata-in-html-content", e.incorrectlyOpenedComment = "incorrectly-opened-comment", e.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", e.eofInDoctype = "eof-in-doctype", e.nestedComment = "nested-comment", e.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", e.eofInComment = "eof-in-comment", e.incorrectlyClosedComment = "incorrectly-closed-comment", e.eofInCdata = "eof-in-cdata", e.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", e.nullCharacterReference = "null-character-reference", e.surrogateCharacterReference = "surrogate-character-reference", e.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", e.controlCharacterReference = "control-character-reference", e.noncharacterCharacterReference = "noncharacter-character-reference", e.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", e.missingDoctypeName = "missing-doctype-name", e.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", e.duplicateAttribute = "duplicate-attribute", e.nonConformingDoctype = "non-conforming-doctype", e.missingDoctype = "missing-doctype", e.misplacedDoctype = "misplaced-doctype", e.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", e.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", e.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", e.openElementsLeftAfterEof = "open-elements-left-after-eof", e.abandonedHeadElementChild = "abandoned-head-element-child", e.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", e.nestedNoscriptInHead = "nested-noscript-in-head", e.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text"
            }(a = a || (a = {}));
            class D {
                constructor(e) {
                    this.handler = e, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = 65536, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1
                }
                get col() {
                    return this.pos - this.lineStartPos + Number(this.lastGapPos !== this.pos)
                }
                get offset() {
                    return this.droppedBufferSize + this.pos
                }
                getError(e) {
                    let {
                        line: t,
                        col: n,
                        offset: r
                    } = this;
                    return {
                        code: e,
                        startLine: t,
                        endLine: t,
                        startCol: n,
                        endCol: n,
                        startOffset: r,
                        endOffset: r
                    }
                }
                _err(e) {
                    this.handler.onParseError && this.lastErrOffset !== this.offset && (this.lastErrOffset = this.offset, this.handler.onParseError(this.getError(e)))
                }
                _addGap() {
                    this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos
                }
                _processSurrogate(e) {
                    if (this.pos !== this.html.length - 1) {
                        let t = this.html.charCodeAt(this.pos + 1);
                        if (t >= 56320 && t <= 57343) return this.pos++, this._addGap(), (e - 55296) * 1024 + 9216 + t
                    } else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, r.EOF;
                    return this._err(a.surrogateInInputStream), e
                }
                willDropParsedChunk() {
                    return this.pos > this.bufferWaterline
                }
                dropParsedChunk() {
                    this.willDropParsedChunk() && (this.html = this.html.substring(this.pos), this.lineStartPos -= this.pos, this.droppedBufferSize += this.pos, this.pos = 0, this.lastGapPos = -2, this.gapStack.length = 0)
                }
                write(e, t) {
                    this.html.length > 0 ? this.html += e : this.html = e, this.endOfChunkHit = !1, this.lastChunkWritten = t
                }
                insertHtmlAtCurrentPos(e) {
                    this.html = this.html.substring(0, this.pos + 1) + e + this.html.substring(this.pos + 1), this.endOfChunkHit = !1
                }
                startsWith(e, t) {
                    if (this.pos + e.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, !1;
                    if (t) return this.html.startsWith(e, this.pos);
                    for (let t = 0; t < e.length; t++)
                        if ((32 | this.html.charCodeAt(this.pos + t)) !== e.charCodeAt(t)) return !1;
                    return !0
                }
                peek(e) {
                    let t = this.pos + e;
                    if (t >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, r.EOF;
                    let n = this.html.charCodeAt(t);
                    return n === r.CARRIAGE_RETURN ? r.LINE_FEED : n
                }
                advance() {
                    if (this.pos++, this.isEol && (this.isEol = !1, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, r.EOF;
                    let e = this.html.charCodeAt(this.pos);
                    return e === r.CARRIAGE_RETURN ? (this.isEol = !0, this.skipNextNewLine = !0, r.LINE_FEED) : e === r.LINE_FEED && (this.isEol = !0, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = !1, this._addGap(), this.advance()) : (this.skipNextNewLine = !1, S(e) && (e = this._processSurrogate(e)), null === this.handler.onParseError || e > 31 && e < 127 || e === r.LINE_FEED || e === r.CARRIAGE_RETURN || e > 159 && e < 64976 || this._checkForProblematicCharacters(e), e)
                }
                _checkForProblematicCharacters(e) {
                    g(e) ? this._err(a.controlCharacterInInputStream) : R(e) && this._err(a.noncharacterInInputStream)
                }
                retreat(e) {
                    for (this.pos -= e; this.pos < this.lastGapPos;) this.lastGapPos = this.gapStack.pop(), this.pos--;
                    this.isEol = !1
                }
            }

            function O(e, t) {
                for (let n = e.attrs.length - 1; n >= 0; n--)
                    if (e.attrs[n].name === t) return e.attrs[n].value;
                return null
            }! function(e) {
                e[e.CHARACTER = 0] = "CHARACTER", e[e.NULL_CHARACTER = 1] = "NULL_CHARACTER", e[e.WHITESPACE_CHARACTER = 2] = "WHITESPACE_CHARACTER", e[e.START_TAG = 3] = "START_TAG", e[e.END_TAG = 4] = "END_TAG", e[e.COMMENT = 5] = "COMMENT", e[e.DOCTYPE = 6] = "DOCTYPE", e[e.EOF = 7] = "EOF", e[e.HIBERNATION = 8] = "HIBERNATION"
            }(s = s || (s = {}));
            let L = new Uint16Array('ᵁ<\xd5ıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms\x7f\x84\x8b\x90\x95\x98\xa6\xb3\xb9\xc8\xcflig耻\xc6䃆P耻&䀦cute耻\xc1䃁reve;䄂Āiyx}rc耻\xc2䃂;䐐r;쀀\ud835\udd04rave耻\xc0䃀pha;䎑acr;䄀d;橓Āgp\x9d\xa1on;䄄f;쀀\ud835\udd38plyFunction;恡ing耻\xc5䃅Ācs\xbe\xc3r;쀀\ud835\udc9cign;扔ilde耻\xc3䃃ml耻\xc4䃄Ѐaceforsu\xe5\xfb\xfeėĜĢħĪĀcr\xea\xf2kslash;或Ŷ\xf6\xf8;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀\ud835\udd05pf;쀀\ud835\udd39eve;䋘c\xf2ēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻\xa9䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻\xc7䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷\xf2ſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀\ud835\udc9epĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀\ud835\udd07Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀\ud835\udd3bƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegra\xecȹoɴ͹\0\0ͻ\xbb͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔e\xe5ˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀\ud835\udc9frok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻\xd0䃐cute耻\xc9䃉ƀaiyӒӗӜron;䄚rc耻\xca䃊;䐭ot;䄖r;쀀\ud835\udd08rave耻\xc8䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀\ud835\udd3csilon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻\xcb䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀\ud835\udd09lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀\ud835\udd3dAll;戀riertrf;愱c\xf2׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀\ud835\udd0a;拙pf;쀀\ud835\udd3eeater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀\ud835\udca2;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅ\xf2کrok;䄦mpńېۘownHum\xf0įqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻\xcd䃍Āiyܓܘrc耻\xce䃎;䐘ot;䄰r;愑rave耻\xcc䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lie\xf3ϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀\ud835\udd40a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻\xcf䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀\ud835\udd0dpf;쀀\ud835\udd41ǣ߇\0ߌr;쀀\ud835\udca5rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀\ud835\udd0epf;쀀\ud835\udd42cr;쀀\ud835\udca6րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ight\xe1Μs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀\ud835\udd0fĀ;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊight\xe1οight\xe1ϊf;쀀\ud835\udd43erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂ\xf2ࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀\ud835\udd10nusPlus;戓pf;쀀\ud835\udd44c\xf2੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘\xeb૙eryThi\xee૙tedĀGL૸ଆreaterGreate\xf2ٳessLes\xf3ੈLine;䀊r;쀀\ud835\udd11ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀\ud835\udca9ilde耻\xd1䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻\xd3䃓Āiy෎ීrc耻\xd4䃔;䐞blac;䅐r;쀀\ud835\udd12rave耻\xd2䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀\ud835\udd46enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀\ud835\udcaaash耻\xd8䃘iŬื฼de耻\xd5䃕es;樷ml耻\xd6䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀\ud835\udd13i;䎦;䎠usMinus;䂱Āipຢອncareplan\xe5ڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀\ud835\udcab;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀\ud835\udd14pf;愚cr;쀀\ud835\udcac؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻\xae䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r\xbbཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀\ud835\udd16ortȀDLRUᄪᄴᄾᅉownArrow\xbbОeftArrow\xbb࢚ightArrow\xbb࿝pArrow;憑gma;䎣allCircle;战pf;쀀\ud835\udd4aɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀\ud835\udcaear;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Th\xe1ྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et\xbbሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻\xde䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀\ud835\udd17Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀\ud835\udd4bipleDot;惛Āctዖዛr;쀀\ud835\udcafrok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻\xda䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻\xdb䃛;䐣blac;䅰r;쀀\ud835\udd18rave耻\xd9䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀\ud835\udd4cЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥own\xe1ϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀\ud835\udcb0ilde;䅨ml耻\xdc䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀\ud835\udd19pf;쀀\ud835\udd4dcr;쀀\ud835\udcb1dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀\ud835\udd1apf;쀀\ud835\udd4ecr;쀀\ud835\udcb2Ȁfiosᓋᓐᓒᓘr;쀀\ud835\udd1b;䎞pf;쀀\ud835\udd4fcr;쀀\ud835\udcb3ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻\xdd䃝Āiyᔉᔍrc;䅶;䐫r;쀀\ud835\udd1cpf;쀀\ud835\udd50cr;쀀\ud835\udcb4ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidt\xe8૙a;䎖r;愨pf;愤cr;쀀\ud835\udcb5௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻\xe1䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻\xe2䃢te肻\xb4̆;䐰lig耻\xe6䃦Ā;r\xb2ᖺ;쀀\ud835\udd1erave耻\xe0䃠ĀepᗊᗖĀfpᗏᗔsym;愵\xe8ᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e\xbbᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢\xbb\xb9arr;捼Āgpᙣᙧon;䄅f;쀀\ud835\udd52΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒ\xf1ᚃing耻\xe5䃥ƀctyᚡᚦᚨr;쀀\ud835\udcb6;䀪mpĀ;e዁ᚯ\xf1ʈilde耻\xe3䃣ml耻\xe4䃤Āciᛂᛈonin\xf4ɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e\xbbᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰s\xe9ᜌno\xf5ēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀\ud835\udd1fg΀costuvwឍឝឳេ៕៛៞ƀaiuបពរ\xf0ݠrc;旯p\xbb፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄e\xe5ᑄ\xe5ᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀\ud835\udd53Ā;tᏋᡣom\xbbᏌtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻\xa6䂦Ȁceioᥑᥖᥚᥠr;쀀\ud835\udcb7mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t\xbb᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁\xeeړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻\xe7䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻\xb8ƭptyv;榲t脀\xa2;eᨭᨮ䂢r\xe4Ʋr;쀀\ud835\udd20ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark\xbbᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟\xbbཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it\xbb᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;q\xc7\xc6ɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁\xeeᅠeĀmx᫱᫶ent\xbb᫩e\xf3ɍǧ᫾\0ᬇĀ;dኻᬂot;橭n\xf4Ɇƀfryᬐᬔᬗ;쀀\ud835\udd54o\xe4ɔ脀\xa9;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀\ud835\udcb8Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒre\xe3᭳u\xe3᭵ee;拎edge;拏en耻\xa4䂤earrowĀlrᯮ᯳eft\xbbᮀight\xbbᮽe\xe4ᯝĀciᰁᰇonin\xf4Ƿnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍r\xf2΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸\xf2ᄳhĀ;vᱚᱛ怐\xbbऊūᱡᱧarow;椏a\xe3̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻\xb0䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀\ud835\udd21arĀlrᲳᲵ\xbbࣜ\xbbသʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀\xf7;o᳧ᳰntimes;拇n\xf8᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀\ud835\udd55ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedg\xe5\xfanƀadhᄮᵝᵧownarrow\xf3ᲃarpoonĀlrᵲᵶef\xf4Ჴigh\xf4ᲶŢᵿᶅkaro\xf7གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀\ud835\udcb9;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃r\xf2Щa\xf2ྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴo\xf4ᲉĀcsḎḔute耻\xe9䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻\xea䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀\ud835\udd22ƀ;rsṐṑṗ檚ave耻\xe8䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et\xbbẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀\ud835\udd56ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on\xbbớ;䏵ȀcsuvỪỳἋἣĀioữḱrc\xbbḮɩỹ\0\0ỻ\xedՈantĀglἂἆtr\xbbṝess\xbbṺƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯o\xf4͒ĀahὉὋ;䎷耻\xf0䃰Āmrὓὗl耻\xeb䃫o;悬ƀcipὡὤὧl;䀡s\xf4ծĀeoὬὴctatio\xeeՙnential\xe5չৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotse\xf1Ṅy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀\ud835\udd23lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀\ud835\udd57ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻\xbd䂽;慓耻\xbc䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻\xbe䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀\ud835\udcbbࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lan\xf4٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀\ud835\udd24Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox\xbbℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀\ud835\udd58Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎pro\xf8₞r;楸qĀlqؿ↖les\xf3₈i\xed٫Āen↣↭rtneqq;쀀≩︀\xc5↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽r\xf2ΠȀilmr⇐⇔⇗⇛rs\xf0ᒄf\xbb․il\xf4کĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it\xbb∊lip;怦con;抹r;쀀\ud835\udd25sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀\ud835\udd59bar;怕ƀclt≯≴≸r;쀀\ud835\udcbdas\xe8⇴rok;䄧Ābp⊂⊇ull;恃hen\xbbᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻\xed䃭ƀ;iyݱ⊰⊵rc耻\xee䃮;䐸Ācx⊼⊿y;䐵cl耻\xa1䂡ĀfrΟ⋉;쀀\ud835\udd26rave耻\xec䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓in\xe5ގar\xf4ܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝do\xf4⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙er\xf3ᕣ\xe3⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀\ud835\udd5aa;䎹uest耻\xbf䂿Āci⎊⎏r;쀀\ud835\udcbenʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻\xef䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀\ud835\udd27ath;䈷pf;쀀\ud835\udd5bǣ⏬\0⏱r;쀀\ud835\udcbfrcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀\ud835\udd28reen;䄸cy;䑅cy;䑜pf;쀀\ud835\udd5ccr;쀀\ud835\udcc0஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼r\xf2৆\xf2Εail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴ra\xeeࡌbda;䎻gƀ;dlࢎⓁⓃ;榑\xe5ࢎ;檅uo耻\xab䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝\xeb≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼\xecࢰ\xe2┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□a\xe9⓶arpoonĀdu▯▴own\xbbњp\xbb०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoon\xf3྘quigarro\xf7⇰hreetimes;拋ƀ;qs▋ও◺lan\xf4বʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋ppro\xf8Ⓠot;拖qĀgq♃♅\xf4উgt\xf2⒌\xf4ছi\xedলƀilr♕࣡♚sht;楼;쀀\ud835\udd29Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖r\xf2◁orne\xf2ᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che\xbb⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox\xbb⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽r\xebࣁgƀlmr⛿✍✔eftĀar০✇ight\xe1৲apsto;柼ight\xe1৽parrowĀlr✥✩ef\xf4⓭ight;憬ƀafl✶✹✽r;榅;쀀\ud835\udd5dus;樭imes;樴š❋❏st;戗\xe1ፎƀ;ef❗❘᠀旊nge\xbb❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇r\xf2ࢨorne\xf2ᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀\ud835\udcc1mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹re\xe5◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀\xc5⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻\xaf䂯Āet⡗⡙;時Ā;e⡞⡟朠se\xbb⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻ow\xeeҌef\xf4ए\xf0Ꮡker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle\xbbᘦr;쀀\ud835\udd2ao;愧ƀcdn⢯⢴⣉ro耻\xb5䂵Ȁ;acdᑤ⢽⣀⣄s\xf4ᚧir;櫰ot肻\xb7Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛\xf2−\xf0ઁĀdp⣩⣮els;抧f;쀀\ud835\udd5eĀct⣸⣽r;쀀\ud835\udcc2pos\xbbᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la\xbb˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉ro\xf8඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xa0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸ui\xf6ୣĀei⩊⩎ar;椨\xed஘istĀ;s஠டr;쀀\ud835\udd2bȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lan\xf4௢i\xed௪Ā;rஶ⪁\xbbஷƀAap⪊⪍⪑r\xf2⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹r\xf2⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro\xf7⫁ightarro\xf7⪐ƀ;qs఻⪺⫪lan\xf4ౕĀ;sౕ⫴\xbbశi\xedౝĀ;rవ⫾iĀ;eచథi\xe4ඐĀpt⬌⬑f;쀀\ud835\udd5f膀\xac;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lle\xec୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳u\xe5ಥĀ;cಘ⭸Ā;eಒ⭽\xf1ಘȀAait⮈⮋⮝⮧r\xf2⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow\xbb⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉u\xe5൅;쀀\ud835\udcc3ortɭ⬅\0\0⯖ar\xe1⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭\xe5೸\xe5ഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗ\xf1സȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇ\xecௗlde耻\xf1䃱\xe7ృiangleĀlrⱒⱜeftĀ;eచⱚ\xf1దightĀ;eೋⱥ\xf1೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻\xf3䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻\xf4䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀\ud835\udd2cͯ⵹\0\0⵼\0ⶂn;䋛ave耻\xf2䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨr\xf2᪀Āir⶝ⶠr;榾oss;榻n\xe5๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀\ud835\udd60ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨r\xf2᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f\xbbⷿ耻\xaa䂪耻\xba䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧\xf2⸁ash耻\xf8䃸l;折iŬⸯ⸴de耻\xf5䃵esĀ;aǛ⸺s;樶ml耻\xf6䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀\xb6;l⹭⹮䂶le\xecЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀\ud835\udd2dƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕ma\xf4੶ne;明ƀ;tv⺿⻀⻈䏀chfork\xbb´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎\xf6⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻\xb1ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀\ud835\udd61nd耻\xa3䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷u\xe5໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾ppro\xf8⽃urlye\xf1໙\xf1໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨i\xedໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺\xf0⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴\xef໻rel;抰Āci⿀⿅r;쀀\ud835\udcc5;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀\ud835\udd2epf;쀀\ud835\udd62rime;恗cr;쀀\ud835\udcc6ƀaeo⿸〉〓tĀei⿾々rnion\xf3ڰnt;樖stĀ;e【】䀿\xf1Ἑ\xf4༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがr\xf2Ⴓ\xf2ϝail;検ar\xf2ᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕i\xe3ᅮmptyv;榳gȀ;del࿑らるろ;榒;榥\xe5࿑uo耻\xbb䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞\xeb≝\xf0✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶al\xf3༞ƀabrョリヮr\xf2៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗\xec࿲\xe2ヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜn\xe5Ⴛar\xf4ྩt;断ƀilrㅩဣㅮsht;楽;쀀\ud835\udd2fĀaoㅷㆆrĀduㅽㅿ\xbbѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭa\xe9トarpoonĀduㆻㆿow\xeeㅾp\xbb႒eftĀah㇊㇐rrow\xf3࿪arpoon\xf3Ցightarrows;應quigarro\xf7ニhreetimes;拌g;䋚ingdotse\xf1ἲƀahm㈍㈐㈓r\xf2࿪a\xf2Ց;怏oustĀ;a㈞㈟掱che\xbb㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾r\xebဃƀafl㉇㉊㉎r;榆;쀀\ud835\udd63us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒ar\xf2㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀\ud835\udcc7Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠re\xe5ㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛qu\xef➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡u\xe5ᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓i\xedሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒\xeb∨Ā;oਸ਼਴t耻\xa7䂧i;䀻war;椩mĀin㍩\xf0nu\xf3\xf1t;朶rĀ;o㍶⁕쀀\ud835\udd30Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜i\xe4ᑤara\xec⹯耻\xad䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲ar\xf2ᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetm\xe9㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀\ud835\udd64aĀdr㑍ЂesĀ;u㑔㑕晠it\xbb㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍\xf1ᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝\xf1ᆮƀ;afᅻ㒦ְrť㒫ֱ\xbbᅼar\xf2ᅈȀcemt㒹㒾㓂㓅r;쀀\ud835\udcc8tm\xee\xf1i\xec㐕ar\xe6ᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psilo\xeeỠh\xe9⺯s\xbb⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦ppro\xf8㋺urlye\xf1ᇾ\xf1ᇳƀaes㖂㖈㌛ppro\xf8㌚q\xf1㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻\xb9䂹耻\xb2䂲耻\xb3䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨\xeb∮Ā;oਫ਩war;椪lig耻\xdf䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄r\xeb๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀\ud835\udd31Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮ppro\xf8዁im\xbbኬs\xf0ኞĀas㚺㚮\xf0዁rn耻\xfe䃾Ǭ̟㛆⋧es膀\xd7;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀\xe1⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀\ud835\udd65rk;櫚\xe1㍢rime;怴ƀaip㜏㜒㝤d\xe5ቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own\xbbᶻeftĀ;e⠀㜾\xf1म;扜ightĀ;e㊪㝋\xf1ၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀\ud835\udcc9;䑆cy;䑛rok;䅧Āio㞋㞎x\xf4᝷headĀlr㞗㞠eftarro\xf7ࡏightarrow\xbbཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶r\xf2ϭar;楣Ācr㟜㟢ute耻\xfa䃺\xf2ᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻\xfb䃻;䑃ƀabh㠃㠆㠋r\xf2Ꭽlac;䅱a\xf2ᏃĀir㠓㠘sht;楾;쀀\ud835\udd32rave耻\xf9䃹š㠧㠱rĀlr㠬㠮\xbbॗ\xbbႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r\xbb㡆op;挏ri;旸Āal㡖㡚cr;䅫肻\xa8͉Āgp㡢㡦on;䅳f;쀀\ud835\udd66̀adhlsuᅋ㡸㡽፲㢑㢠own\xe1ᎳarpoonĀlr㢈㢌ef\xf4㠭igh\xf4㠯iƀ;hl㢙㢚㢜䏅\xbbᏺon\xbb㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r\xbb㢽op;挎ng;䅯ri;旹cr;쀀\ud835\udccaƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨\xbb᠓Āam㣯㣲r\xf2㢨l耻\xfc䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠r\xf2ϷarĀ;v㤦㤧櫨;櫩as\xe8ϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖app\xe1␕othin\xe7ẖƀhir㓫⻈㥙op\xf4⾵Ā;hᎷ㥢\xefㆍĀiu㥩㥭gm\xe1㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟et\xe1㚜iangleĀlr㦪㦯eft\xbbथight\xbbၑy;䐲ash\xbbံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨa\xf2ᑩr;쀀\ud835\udd33tr\xe9㦮suĀbp㧯㧱\xbbജ\xbb൙pf;쀀\ud835\udd67ro\xf0໻tr\xe9㦴Ācu㨆㨋r;쀀\ud835\udccbĀbp㨐㨘nĀEe㦀㨖\xbb㥾nĀEe㦒㨞\xbb㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀\ud835\udd34pf;쀀\ud835\udd68Ā;eᑹ㩦at\xe8ᑹcr;쀀\ud835\udcccૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tr\xe9៑r;쀀\ud835\udd35ĀAa㪔㪗r\xf2σr\xf2৶;䎾ĀAa㪡㪤r\xf2θr\xf2৫a\xf0✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀\ud835\udd69im\xe5ឲĀAa㫇㫊r\xf2ώr\xf2ਁĀcq㫒ីr;쀀\ud835\udccdĀpt៖㫜r\xe9។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻\xfd䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻\xa5䂥r;쀀\ud835\udd36cy;䑗pf;쀀\ud835\udd6acr;쀀\ud835\udcceĀcm㬦㬩y;䑎l耻\xff䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡tr\xe6ᕟa;䎶r;쀀\ud835\udd37cy;䐶grarr;懝pf;쀀\ud835\udd6bcr;쀀\ud835\udccfĀjn㮅㮇;怍j;怌'.split("").map(e => e.charCodeAt(0))),
                b = new Uint16Array("Ȁaglq	\x15\x18\x1bɭ\x0f\0\0\x12p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map(e => e.charCodeAt(0))),
                k = new Map([
                    [0, 65533],
                    [128, 8364],
                    [130, 8218],
                    [131, 402],
                    [132, 8222],
                    [133, 8230],
                    [134, 8224],
                    [135, 8225],
                    [136, 710],
                    [137, 8240],
                    [138, 352],
                    [139, 8249],
                    [140, 338],
                    [142, 381],
                    [145, 8216],
                    [146, 8217],
                    [147, 8220],
                    [148, 8221],
                    [149, 8226],
                    [150, 8211],
                    [151, 8212],
                    [152, 732],
                    [153, 8482],
                    [154, 353],
                    [155, 8250],
                    [156, 339],
                    [158, 382],
                    [159, 376]
                ]),
                M = null != (i = String.fromCodePoint) ? i : function(e) {
                    let t = "";
                    return e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 & 1023 | 55296), e = 56320 | 1023 & e), t += String.fromCharCode(e)
                };

            function P(e) {
                return e >= o.ZERO && e <= o.NINE
            }! function(e) {
                e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_F = 102] = "LOWER_F", e[e.LOWER_X = 120] = "LOWER_X", e[e.LOWER_Z = 122] = "LOWER_Z", e[e.UPPER_A = 65] = "UPPER_A", e[e.UPPER_F = 70] = "UPPER_F", e[e.UPPER_Z = 90] = "UPPER_Z"
            }(o || (o = {})), ! function(e) {
                e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE"
            }(l || (l = {})), ! function(e) {
                e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity"
            }(c || (c = {})),
            function(e) {
                e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute"
            }(E || (E = {}));
            class y {
                constructor(e, t, n) {
                    this.decodeTree = e, this.emitCodePoint = t, this.errors = n, this.state = c.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = E.Strict
                }
                startEntity(e) {
                    this.decodeMode = e, this.state = c.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1
                }
                write(e, t) {
                    switch (this.state) {
                        case c.EntityStart:
                            if (e.charCodeAt(t) === o.NUM) return this.state = c.NumericStart, this.consumed += 1, this.stateNumericStart(e, t + 1);
                            return this.state = c.NamedEntity, this.stateNamedEntity(e, t);
                        case c.NumericStart:
                            return this.stateNumericStart(e, t);
                        case c.NumericDecimal:
                            return this.stateNumericDecimal(e, t);
                        case c.NumericHex:
                            return this.stateNumericHex(e, t);
                        case c.NamedEntity:
                            return this.stateNamedEntity(e, t)
                    }
                }
                stateNumericStart(e, t) {
                    return t >= e.length ? -1 : (32 | e.charCodeAt(t)) === o.LOWER_X ? (this.state = c.NumericHex, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = c.NumericDecimal, this.stateNumericDecimal(e, t))
                }
                addToNumericResult(e, t, n, r) {
                    if (t !== n) {
                        let a = n - t;
                        this.result = this.result * Math.pow(r, a) + parseInt(e.substr(t, a), r), this.consumed += a
                    }
                }
                stateNumericHex(e, t) {
                    let n = t;
                    for (; t < e.length;) {
                        var r;
                        let a = e.charCodeAt(t);
                        if (!P(a) && (!((r = a) >= o.UPPER_A) || !(r <= o.UPPER_F)) && (!(r >= o.LOWER_A) || !(r <= o.LOWER_F))) return this.addToNumericResult(e, n, t, 16), this.emitNumericEntity(a, 3);
                        t += 1
                    }
                    return this.addToNumericResult(e, n, t, 16), -1
                }
                stateNumericDecimal(e, t) {
                    let n = t;
                    for (; t < e.length;) {
                        let r = e.charCodeAt(t);
                        if (!P(r)) return this.addToNumericResult(e, n, t, 10), this.emitNumericEntity(r, 2);
                        t += 1
                    }
                    return this.addToNumericResult(e, n, t, 10), -1
                }
                emitNumericEntity(e, t) {
                    var n, r, a;
                    if (this.consumed <= t) return null == (n = this.errors) || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
                    if (e === o.SEMI) this.consumed += 1;
                    else if (this.decodeMode === E.Strict) return 0;
                    return this.emitCodePoint((r = this.result) >= 55296 && r <= 57343 || r > 1114111 ? 65533 : null != (a = k.get(r)) ? a : r, this.consumed), this.errors && (e !== o.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed
                }
                stateNamedEntity(e, t) {
                    let {
                        decodeTree: n
                    } = this, r = n[this.treeIndex], a = (r & l.VALUE_LENGTH) >> 14;
                    for (; t < e.length; t++, this.excess++) {
                        let s = e.charCodeAt(t);
                        if (this.treeIndex = H(n, r, this.treeIndex + Math.max(1, a), s), this.treeIndex < 0) return 0 === this.result || this.decodeMode === E.Attribute && (0 === a || function(e) {
                            var t;
                            return e === o.EQUALS || (t = e) >= o.UPPER_A && t <= o.UPPER_Z || t >= o.LOWER_A && t <= o.LOWER_Z || P(t)
                        }(s)) ? 0 : this.emitNotTerminatedNamedEntity();
                        if (0 != (a = ((r = n[this.treeIndex]) & l.VALUE_LENGTH) >> 14)) {
                            if (s === o.SEMI) return this.emitNamedEntityData(this.treeIndex, a, this.consumed + this.excess);
                            this.decodeMode !== E.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0)
                        }
                    }
                    return -1
                }
                emitNotTerminatedNamedEntity() {
                    var e;
                    let {
                        result: t,
                        decodeTree: n
                    } = this, r = (n[t] & l.VALUE_LENGTH) >> 14;
                    return this.emitNamedEntityData(t, r, this.consumed), null == (e = this.errors) || e.missingSemicolonAfterCharacterReference(), this.consumed
                }
                emitNamedEntityData(e, t, n) {
                    let {
                        decodeTree: r
                    } = this;
                    return this.emitCodePoint(1 === t ? r[e] & ~l.VALUE_LENGTH : r[e + 1], n), 3 === t && this.emitCodePoint(r[e + 2], n), n
                }
                end() {
                    var e;
                    switch (this.state) {
                        case c.NamedEntity:
                            return 0 !== this.result && (this.decodeMode !== E.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
                        case c.NumericDecimal:
                            return this.emitNumericEntity(0, 2);
                        case c.NumericHex:
                            return this.emitNumericEntity(0, 3);
                        case c.NumericStart:
                            return null == (e = this.errors) || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
                        case c.EntityStart:
                            return 0
                    }
                }
            }

            function B(e) {
                let t = "",
                    n = new y(e, e => t += M(e));
                return function(e, r) {
                    let a = 0,
                        s = 0;
                    for (;
                        (s = e.indexOf("&", s)) >= 0;) {
                        t += e.slice(a, s), n.startEntity(r);
                        let i = n.write(e, s + 1);
                        if (i < 0) {
                            a = s + n.end();
                            break
                        }
                        a = s + i, s = 0 === i ? a + 1 : a
                    }
                    let i = t + e.slice(a);
                    return t = "", i
                }
            }

            function H(e, t, n, r) {
                let a = (t & l.BRANCH_LENGTH) >> 7,
                    s = t & l.JUMP_TABLE;
                if (0 === a) return 0 !== s && r === s ? n : -1;
                if (s) {
                    let t = r - s;
                    return t < 0 || t >= a ? -1 : e[n + t] - 1
                }
                let i = n,
                    o = i + a - 1;
                for (; i <= o;) {
                    let t = i + o >>> 1,
                        n = e[t];
                    if (n < r) i = t + 1;
                    else {
                        if (!(n > r)) return e[t + a];
                        o = t - 1
                    }
                }
                return -1
            }
            B(L), B(b), ! function(e) {
                    e.HTML = "http://www.w3.org/1999/xhtml", e.MATHML = "http://www.w3.org/1998/Math/MathML", e.SVG = "http://www.w3.org/2000/svg", e.XLINK = "http://www.w3.org/1999/xlink", e.XML = "http://www.w3.org/XML/1998/namespace", e.XMLNS = "http://www.w3.org/2000/xmlns/"
                }(h = h || (h = {})),
                function(e) {
                    e.TYPE = "type", e.ACTION = "action", e.ENCODING = "encoding", e.PROMPT = "prompt", e.NAME = "name", e.COLOR = "color", e.FACE = "face", e.SIZE = "size"
                }(u = u || (u = {})),
                function(e) {
                    e.NO_QUIRKS = "no-quirks", e.QUIRKS = "quirks", e.LIMITED_QUIRKS = "limited-quirks"
                }(T = T || (T = {})),
                function(e) {
                    e.A = "a", e.ADDRESS = "address", e.ANNOTATION_XML = "annotation-xml", e.APPLET = "applet", e.AREA = "area", e.ARTICLE = "article", e.ASIDE = "aside", e.B = "b", e.BASE = "base", e.BASEFONT = "basefont", e.BGSOUND = "bgsound", e.BIG = "big", e.BLOCKQUOTE = "blockquote", e.BODY = "body", e.BR = "br", e.BUTTON = "button", e.CAPTION = "caption", e.CENTER = "center", e.CODE = "code", e.COL = "col", e.COLGROUP = "colgroup", e.DD = "dd", e.DESC = "desc", e.DETAILS = "details", e.DIALOG = "dialog", e.DIR = "dir", e.DIV = "div", e.DL = "dl", e.DT = "dt", e.EM = "em", e.EMBED = "embed", e.FIELDSET = "fieldset", e.FIGCAPTION = "figcaption", e.FIGURE = "figure", e.FONT = "font", e.FOOTER = "footer", e.FOREIGN_OBJECT = "foreignObject", e.FORM = "form", e.FRAME = "frame", e.FRAMESET = "frameset", e.H1 = "h1", e.H2 = "h2", e.H3 = "h3", e.H4 = "h4", e.H5 = "h5", e.H6 = "h6", e.HEAD = "head", e.HEADER = "header", e.HGROUP = "hgroup", e.HR = "hr", e.HTML = "html", e.I = "i", e.IMG = "img", e.IMAGE = "image", e.INPUT = "input", e.IFRAME = "iframe", e.KEYGEN = "keygen", e.LABEL = "label", e.LI = "li", e.LINK = "link", e.LISTING = "listing", e.MAIN = "main", e.MALIGNMARK = "malignmark", e.MARQUEE = "marquee", e.MATH = "math", e.MENU = "menu", e.META = "meta", e.MGLYPH = "mglyph", e.MI = "mi", e.MO = "mo", e.MN = "mn", e.MS = "ms", e.MTEXT = "mtext", e.NAV = "nav", e.NOBR = "nobr", e.NOFRAMES = "noframes", e.NOEMBED = "noembed", e.NOSCRIPT = "noscript", e.OBJECT = "object", e.OL = "ol", e.OPTGROUP = "optgroup", e.OPTION = "option", e.P = "p", e.PARAM = "param", e.PLAINTEXT = "plaintext", e.PRE = "pre", e.RB = "rb", e.RP = "rp", e.RT = "rt", e.RTC = "rtc", e.RUBY = "ruby", e.S = "s", e.SCRIPT = "script", e.SECTION = "section", e.SELECT = "select", e.SOURCE = "source", e.SMALL = "small", e.SPAN = "span", e.STRIKE = "strike", e.STRONG = "strong", e.STYLE = "style", e.SUB = "sub", e.SUMMARY = "summary", e.SUP = "sup", e.TABLE = "table", e.TBODY = "tbody", e.TEMPLATE = "template", e.TEXTAREA = "textarea", e.TFOOT = "tfoot", e.TD = "td", e.TH = "th", e.THEAD = "thead", e.TITLE = "title", e.TR = "tr", e.TRACK = "track", e.TT = "tt", e.U = "u", e.UL = "ul", e.SVG = "svg", e.VAR = "var", e.WBR = "wbr", e.XMP = "xmp"
                }(d = d || (d = {})),
                function(e) {
                    e[e.UNKNOWN = 0] = "UNKNOWN", e[e.A = 1] = "A", e[e.ADDRESS = 2] = "ADDRESS", e[e.ANNOTATION_XML = 3] = "ANNOTATION_XML", e[e.APPLET = 4] = "APPLET", e[e.AREA = 5] = "AREA", e[e.ARTICLE = 6] = "ARTICLE", e[e.ASIDE = 7] = "ASIDE", e[e.B = 8] = "B", e[e.BASE = 9] = "BASE", e[e.BASEFONT = 10] = "BASEFONT", e[e.BGSOUND = 11] = "BGSOUND", e[e.BIG = 12] = "BIG", e[e.BLOCKQUOTE = 13] = "BLOCKQUOTE", e[e.BODY = 14] = "BODY", e[e.BR = 15] = "BR", e[e.BUTTON = 16] = "BUTTON", e[e.CAPTION = 17] = "CAPTION", e[e.CENTER = 18] = "CENTER", e[e.CODE = 19] = "CODE", e[e.COL = 20] = "COL", e[e.COLGROUP = 21] = "COLGROUP", e[e.DD = 22] = "DD", e[e.DESC = 23] = "DESC", e[e.DETAILS = 24] = "DETAILS", e[e.DIALOG = 25] = "DIALOG", e[e.DIR = 26] = "DIR", e[e.DIV = 27] = "DIV", e[e.DL = 28] = "DL", e[e.DT = 29] = "DT", e[e.EM = 30] = "EM", e[e.EMBED = 31] = "EMBED", e[e.FIELDSET = 32] = "FIELDSET", e[e.FIGCAPTION = 33] = "FIGCAPTION", e[e.FIGURE = 34] = "FIGURE", e[e.FONT = 35] = "FONT", e[e.FOOTER = 36] = "FOOTER", e[e.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", e[e.FORM = 38] = "FORM", e[e.FRAME = 39] = "FRAME", e[e.FRAMESET = 40] = "FRAMESET", e[e.H1 = 41] = "H1", e[e.H2 = 42] = "H2", e[e.H3 = 43] = "H3", e[e.H4 = 44] = "H4", e[e.H5 = 45] = "H5", e[e.H6 = 46] = "H6", e[e.HEAD = 47] = "HEAD", e[e.HEADER = 48] = "HEADER", e[e.HGROUP = 49] = "HGROUP", e[e.HR = 50] = "HR", e[e.HTML = 51] = "HTML", e[e.I = 52] = "I", e[e.IMG = 53] = "IMG", e[e.IMAGE = 54] = "IMAGE", e[e.INPUT = 55] = "INPUT", e[e.IFRAME = 56] = "IFRAME", e[e.KEYGEN = 57] = "KEYGEN", e[e.LABEL = 58] = "LABEL", e[e.LI = 59] = "LI", e[e.LINK = 60] = "LINK", e[e.LISTING = 61] = "LISTING", e[e.MAIN = 62] = "MAIN", e[e.MALIGNMARK = 63] = "MALIGNMARK", e[e.MARQUEE = 64] = "MARQUEE", e[e.MATH = 65] = "MATH", e[e.MENU = 66] = "MENU", e[e.META = 67] = "META", e[e.MGLYPH = 68] = "MGLYPH", e[e.MI = 69] = "MI", e[e.MO = 70] = "MO", e[e.MN = 71] = "MN", e[e.MS = 72] = "MS", e[e.MTEXT = 73] = "MTEXT", e[e.NAV = 74] = "NAV", e[e.NOBR = 75] = "NOBR", e[e.NOFRAMES = 76] = "NOFRAMES", e[e.NOEMBED = 77] = "NOEMBED", e[e.NOSCRIPT = 78] = "NOSCRIPT", e[e.OBJECT = 79] = "OBJECT", e[e.OL = 80] = "OL", e[e.OPTGROUP = 81] = "OPTGROUP", e[e.OPTION = 82] = "OPTION", e[e.P = 83] = "P", e[e.PARAM = 84] = "PARAM", e[e.PLAINTEXT = 85] = "PLAINTEXT", e[e.PRE = 86] = "PRE", e[e.RB = 87] = "RB", e[e.RP = 88] = "RP", e[e.RT = 89] = "RT", e[e.RTC = 90] = "RTC", e[e.RUBY = 91] = "RUBY", e[e.S = 92] = "S", e[e.SCRIPT = 93] = "SCRIPT", e[e.SECTION = 94] = "SECTION", e[e.SELECT = 95] = "SELECT", e[e.SOURCE = 96] = "SOURCE", e[e.SMALL = 97] = "SMALL", e[e.SPAN = 98] = "SPAN", e[e.STRIKE = 99] = "STRIKE", e[e.STRONG = 100] = "STRONG", e[e.STYLE = 101] = "STYLE", e[e.SUB = 102] = "SUB", e[e.SUMMARY = 103] = "SUMMARY", e[e.SUP = 104] = "SUP", e[e.TABLE = 105] = "TABLE", e[e.TBODY = 106] = "TBODY", e[e.TEMPLATE = 107] = "TEMPLATE", e[e.TEXTAREA = 108] = "TEXTAREA", e[e.TFOOT = 109] = "TFOOT", e[e.TD = 110] = "TD", e[e.TH = 111] = "TH", e[e.THEAD = 112] = "THEAD", e[e.TITLE = 113] = "TITLE", e[e.TR = 114] = "TR", e[e.TRACK = 115] = "TRACK", e[e.TT = 116] = "TT", e[e.U = 117] = "U", e[e.UL = 118] = "UL", e[e.SVG = 119] = "SVG", e[e.VAR = 120] = "VAR", e[e.WBR = 121] = "WBR", e[e.XMP = 122] = "XMP"
                }(p = p || (p = {}));
            let U = new Map([
                [d.A, p.A],
                [d.ADDRESS, p.ADDRESS],
                [d.ANNOTATION_XML, p.ANNOTATION_XML],
                [d.APPLET, p.APPLET],
                [d.AREA, p.AREA],
                [d.ARTICLE, p.ARTICLE],
                [d.ASIDE, p.ASIDE],
                [d.B, p.B],
                [d.BASE, p.BASE],
                [d.BASEFONT, p.BASEFONT],
                [d.BGSOUND, p.BGSOUND],
                [d.BIG, p.BIG],
                [d.BLOCKQUOTE, p.BLOCKQUOTE],
                [d.BODY, p.BODY],
                [d.BR, p.BR],
                [d.BUTTON, p.BUTTON],
                [d.CAPTION, p.CAPTION],
                [d.CENTER, p.CENTER],
                [d.CODE, p.CODE],
                [d.COL, p.COL],
                [d.COLGROUP, p.COLGROUP],
                [d.DD, p.DD],
                [d.DESC, p.DESC],
                [d.DETAILS, p.DETAILS],
                [d.DIALOG, p.DIALOG],
                [d.DIR, p.DIR],
                [d.DIV, p.DIV],
                [d.DL, p.DL],
                [d.DT, p.DT],
                [d.EM, p.EM],
                [d.EMBED, p.EMBED],
                [d.FIELDSET, p.FIELDSET],
                [d.FIGCAPTION, p.FIGCAPTION],
                [d.FIGURE, p.FIGURE],
                [d.FONT, p.FONT],
                [d.FOOTER, p.FOOTER],
                [d.FOREIGN_OBJECT, p.FOREIGN_OBJECT],
                [d.FORM, p.FORM],
                [d.FRAME, p.FRAME],
                [d.FRAMESET, p.FRAMESET],
                [d.H1, p.H1],
                [d.H2, p.H2],
                [d.H3, p.H3],
                [d.H4, p.H4],
                [d.H5, p.H5],
                [d.H6, p.H6],
                [d.HEAD, p.HEAD],
                [d.HEADER, p.HEADER],
                [d.HGROUP, p.HGROUP],
                [d.HR, p.HR],
                [d.HTML, p.HTML],
                [d.I, p.I],
                [d.IMG, p.IMG],
                [d.IMAGE, p.IMAGE],
                [d.INPUT, p.INPUT],
                [d.IFRAME, p.IFRAME],
                [d.KEYGEN, p.KEYGEN],
                [d.LABEL, p.LABEL],
                [d.LI, p.LI],
                [d.LINK, p.LINK],
                [d.LISTING, p.LISTING],
                [d.MAIN, p.MAIN],
                [d.MALIGNMARK, p.MALIGNMARK],
                [d.MARQUEE, p.MARQUEE],
                [d.MATH, p.MATH],
                [d.MENU, p.MENU],
                [d.META, p.META],
                [d.MGLYPH, p.MGLYPH],
                [d.MI, p.MI],
                [d.MO, p.MO],
                [d.MN, p.MN],
                [d.MS, p.MS],
                [d.MTEXT, p.MTEXT],
                [d.NAV, p.NAV],
                [d.NOBR, p.NOBR],
                [d.NOFRAMES, p.NOFRAMES],
                [d.NOEMBED, p.NOEMBED],
                [d.NOSCRIPT, p.NOSCRIPT],
                [d.OBJECT, p.OBJECT],
                [d.OL, p.OL],
                [d.OPTGROUP, p.OPTGROUP],
                [d.OPTION, p.OPTION],
                [d.P, p.P],
                [d.PARAM, p.PARAM],
                [d.PLAINTEXT, p.PLAINTEXT],
                [d.PRE, p.PRE],
                [d.RB, p.RB],
                [d.RP, p.RP],
                [d.RT, p.RT],
                [d.RTC, p.RTC],
                [d.RUBY, p.RUBY],
                [d.S, p.S],
                [d.SCRIPT, p.SCRIPT],
                [d.SECTION, p.SECTION],
                [d.SELECT, p.SELECT],
                [d.SOURCE, p.SOURCE],
                [d.SMALL, p.SMALL],
                [d.SPAN, p.SPAN],
                [d.STRIKE, p.STRIKE],
                [d.STRONG, p.STRONG],
                [d.STYLE, p.STYLE],
                [d.SUB, p.SUB],
                [d.SUMMARY, p.SUMMARY],
                [d.SUP, p.SUP],
                [d.TABLE, p.TABLE],
                [d.TBODY, p.TBODY],
                [d.TEMPLATE, p.TEMPLATE],
                [d.TEXTAREA, p.TEXTAREA],
                [d.TFOOT, p.TFOOT],
                [d.TD, p.TD],
                [d.TH, p.TH],
                [d.THEAD, p.THEAD],
                [d.TITLE, p.TITLE],
                [d.TR, p.TR],
                [d.TRACK, p.TRACK],
                [d.TT, p.TT],
                [d.U, p.U],
                [d.UL, p.UL],
                [d.SVG, p.SVG],
                [d.VAR, p.VAR],
                [d.WBR, p.WBR],
                [d.XMP, p.XMP]
            ]);

            function F(e) {
                var t;
                return null != (t = U.get(e)) ? t : p.UNKNOWN
            }
            let w = p,
                v = {
                    [h.HTML]: new Set([w.ADDRESS, w.APPLET, w.AREA, w.ARTICLE, w.ASIDE, w.BASE, w.BASEFONT, w.BGSOUND, w.BLOCKQUOTE, w.BODY, w.BR, w.BUTTON, w.CAPTION, w.CENTER, w.COL, w.COLGROUP, w.DD, w.DETAILS, w.DIR, w.DIV, w.DL, w.DT, w.EMBED, w.FIELDSET, w.FIGCAPTION, w.FIGURE, w.FOOTER, w.FORM, w.FRAME, w.FRAMESET, w.H1, w.H2, w.H3, w.H4, w.H5, w.H6, w.HEAD, w.HEADER, w.HGROUP, w.HR, w.HTML, w.IFRAME, w.IMG, w.INPUT, w.LI, w.LINK, w.LISTING, w.MAIN, w.MARQUEE, w.MENU, w.META, w.NAV, w.NOEMBED, w.NOFRAMES, w.NOSCRIPT, w.OBJECT, w.OL, w.P, w.PARAM, w.PLAINTEXT, w.PRE, w.SCRIPT, w.SECTION, w.SELECT, w.SOURCE, w.STYLE, w.SUMMARY, w.TABLE, w.TBODY, w.TD, w.TEMPLATE, w.TEXTAREA, w.TFOOT, w.TH, w.THEAD, w.TITLE, w.TR, w.TRACK, w.UL, w.WBR, w.XMP]),
                    [h.MATHML]: new Set([w.MI, w.MO, w.MN, w.MS, w.MTEXT, w.ANNOTATION_XML]),
                    [h.SVG]: new Set([w.TITLE, w.FOREIGN_OBJECT, w.DESC]),
                    [h.XLINK]: new Set,
                    [h.XML]: new Set,
                    [h.XMLNS]: new Set
                };

            function G(e) {
                return e === w.H1 || e === w.H2 || e === w.H3 || e === w.H4 || e === w.H5 || e === w.H6
            }
            let x = new Set([d.STYLE, d.SCRIPT, d.XMP, d.IFRAME, d.NOEMBED, d.NOFRAMES, d.PLAINTEXT]);

            function Y(e, t) {
                return x.has(e) || t && e === d.NOSCRIPT
            }
            let q = new Map([
                [128, 8364],
                [130, 8218],
                [131, 402],
                [132, 8222],
                [133, 8230],
                [134, 8224],
                [135, 8225],
                [136, 710],
                [137, 8240],
                [138, 352],
                [139, 8249],
                [140, 338],
                [142, 381],
                [145, 8216],
                [146, 8217],
                [147, 8220],
                [148, 8221],
                [149, 8226],
                [150, 8211],
                [151, 8212],
                [152, 732],
                [153, 8482],
                [154, 353],
                [155, 8250],
                [156, 339],
                [158, 382],
                [159, 376]
            ]);
            ! function(e) {
                e[e.DATA = 0] = "DATA", e[e.RCDATA = 1] = "RCDATA", e[e.RAWTEXT = 2] = "RAWTEXT", e[e.SCRIPT_DATA = 3] = "SCRIPT_DATA", e[e.PLAINTEXT = 4] = "PLAINTEXT", e[e.TAG_OPEN = 5] = "TAG_OPEN", e[e.END_TAG_OPEN = 6] = "END_TAG_OPEN", e[e.TAG_NAME = 7] = "TAG_NAME", e[e.RCDATA_LESS_THAN_SIGN = 8] = "RCDATA_LESS_THAN_SIGN", e[e.RCDATA_END_TAG_OPEN = 9] = "RCDATA_END_TAG_OPEN", e[e.RCDATA_END_TAG_NAME = 10] = "RCDATA_END_TAG_NAME", e[e.RAWTEXT_LESS_THAN_SIGN = 11] = "RAWTEXT_LESS_THAN_SIGN", e[e.RAWTEXT_END_TAG_OPEN = 12] = "RAWTEXT_END_TAG_OPEN", e[e.RAWTEXT_END_TAG_NAME = 13] = "RAWTEXT_END_TAG_NAME", e[e.SCRIPT_DATA_LESS_THAN_SIGN = 14] = "SCRIPT_DATA_LESS_THAN_SIGN", e[e.SCRIPT_DATA_END_TAG_OPEN = 15] = "SCRIPT_DATA_END_TAG_OPEN", e[e.SCRIPT_DATA_END_TAG_NAME = 16] = "SCRIPT_DATA_END_TAG_NAME", e[e.SCRIPT_DATA_ESCAPE_START = 17] = "SCRIPT_DATA_ESCAPE_START", e[e.SCRIPT_DATA_ESCAPE_START_DASH = 18] = "SCRIPT_DATA_ESCAPE_START_DASH", e[e.SCRIPT_DATA_ESCAPED = 19] = "SCRIPT_DATA_ESCAPED", e[e.SCRIPT_DATA_ESCAPED_DASH = 20] = "SCRIPT_DATA_ESCAPED_DASH", e[e.SCRIPT_DATA_ESCAPED_DASH_DASH = 21] = "SCRIPT_DATA_ESCAPED_DASH_DASH", e[e.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN = 22] = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN", e[e.SCRIPT_DATA_ESCAPED_END_TAG_OPEN = 23] = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN", e[e.SCRIPT_DATA_ESCAPED_END_TAG_NAME = 24] = "SCRIPT_DATA_ESCAPED_END_TAG_NAME", e[e.SCRIPT_DATA_DOUBLE_ESCAPE_START = 25] = "SCRIPT_DATA_DOUBLE_ESCAPE_START", e[e.SCRIPT_DATA_DOUBLE_ESCAPED = 26] = "SCRIPT_DATA_DOUBLE_ESCAPED", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH = 27] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH = 28] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN = 29] = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN", e[e.SCRIPT_DATA_DOUBLE_ESCAPE_END = 30] = "SCRIPT_DATA_DOUBLE_ESCAPE_END", e[e.BEFORE_ATTRIBUTE_NAME = 31] = "BEFORE_ATTRIBUTE_NAME", e[e.ATTRIBUTE_NAME = 32] = "ATTRIBUTE_NAME", e[e.AFTER_ATTRIBUTE_NAME = 33] = "AFTER_ATTRIBUTE_NAME", e[e.BEFORE_ATTRIBUTE_VALUE = 34] = "BEFORE_ATTRIBUTE_VALUE", e[e.ATTRIBUTE_VALUE_DOUBLE_QUOTED = 35] = "ATTRIBUTE_VALUE_DOUBLE_QUOTED", e[e.ATTRIBUTE_VALUE_SINGLE_QUOTED = 36] = "ATTRIBUTE_VALUE_SINGLE_QUOTED", e[e.ATTRIBUTE_VALUE_UNQUOTED = 37] = "ATTRIBUTE_VALUE_UNQUOTED", e[e.AFTER_ATTRIBUTE_VALUE_QUOTED = 38] = "AFTER_ATTRIBUTE_VALUE_QUOTED", e[e.SELF_CLOSING_START_TAG = 39] = "SELF_CLOSING_START_TAG", e[e.BOGUS_COMMENT = 40] = "BOGUS_COMMENT", e[e.MARKUP_DECLARATION_OPEN = 41] = "MARKUP_DECLARATION_OPEN", e[e.COMMENT_START = 42] = "COMMENT_START", e[e.COMMENT_START_DASH = 43] = "COMMENT_START_DASH", e[e.COMMENT = 44] = "COMMENT", e[e.COMMENT_LESS_THAN_SIGN = 45] = "COMMENT_LESS_THAN_SIGN", e[e.COMMENT_LESS_THAN_SIGN_BANG = 46] = "COMMENT_LESS_THAN_SIGN_BANG", e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH = 47] = "COMMENT_LESS_THAN_SIGN_BANG_DASH", e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH = 48] = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH", e[e.COMMENT_END_DASH = 49] = "COMMENT_END_DASH", e[e.COMMENT_END = 50] = "COMMENT_END", e[e.COMMENT_END_BANG = 51] = "COMMENT_END_BANG", e[e.DOCTYPE = 52] = "DOCTYPE", e[e.BEFORE_DOCTYPE_NAME = 53] = "BEFORE_DOCTYPE_NAME", e[e.DOCTYPE_NAME = 54] = "DOCTYPE_NAME", e[e.AFTER_DOCTYPE_NAME = 55] = "AFTER_DOCTYPE_NAME", e[e.AFTER_DOCTYPE_PUBLIC_KEYWORD = 56] = "AFTER_DOCTYPE_PUBLIC_KEYWORD", e[e.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER = 57] = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER", e[e.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED = 58] = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED", e[e.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED = 59] = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED", e[e.AFTER_DOCTYPE_PUBLIC_IDENTIFIER = 60] = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER", e[e.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS = 61] = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS", e[e.AFTER_DOCTYPE_SYSTEM_KEYWORD = 62] = "AFTER_DOCTYPE_SYSTEM_KEYWORD", e[e.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER = 63] = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER", e[e.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED = 64] = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED", e[e.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED = 65] = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED", e[e.AFTER_DOCTYPE_SYSTEM_IDENTIFIER = 66] = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER", e[e.BOGUS_DOCTYPE = 67] = "BOGUS_DOCTYPE", e[e.CDATA_SECTION = 68] = "CDATA_SECTION", e[e.CDATA_SECTION_BRACKET = 69] = "CDATA_SECTION_BRACKET", e[e.CDATA_SECTION_END = 70] = "CDATA_SECTION_END", e[e.CHARACTER_REFERENCE = 71] = "CHARACTER_REFERENCE", e[e.NAMED_CHARACTER_REFERENCE = 72] = "NAMED_CHARACTER_REFERENCE", e[e.AMBIGUOUS_AMPERSAND = 73] = "AMBIGUOUS_AMPERSAND", e[e.NUMERIC_CHARACTER_REFERENCE = 74] = "NUMERIC_CHARACTER_REFERENCE", e[e.HEXADEMICAL_CHARACTER_REFERENCE_START = 75] = "HEXADEMICAL_CHARACTER_REFERENCE_START", e[e.HEXADEMICAL_CHARACTER_REFERENCE = 76] = "HEXADEMICAL_CHARACTER_REFERENCE", e[e.DECIMAL_CHARACTER_REFERENCE = 77] = "DECIMAL_CHARACTER_REFERENCE", e[e.NUMERIC_CHARACTER_REFERENCE_END = 78] = "NUMERIC_CHARACTER_REFERENCE_END"
            }(m || (m = {}));
            let W = {
                DATA: m.DATA,
                RCDATA: m.RCDATA,
                RAWTEXT: m.RAWTEXT,
                SCRIPT_DATA: m.SCRIPT_DATA,
                PLAINTEXT: m.PLAINTEXT,
                CDATA_SECTION: m.CDATA_SECTION
            };

            function Q(e) {
                return e >= r.DIGIT_0 && e <= r.DIGIT_9
            }

            function X(e) {
                return e >= r.LATIN_CAPITAL_A && e <= r.LATIN_CAPITAL_Z
            }

            function V(e) {
                return e >= r.LATIN_SMALL_A && e <= r.LATIN_SMALL_Z || X(e)
            }

            function K(e) {
                return V(e) || Q(e)
            }

            function z(e) {
                return e >= r.LATIN_CAPITAL_A && e <= r.LATIN_CAPITAL_F
            }

            function j(e) {
                return e >= r.LATIN_SMALL_A && e <= r.LATIN_SMALL_F
            }

            function J(e) {
                return e === r.SPACE || e === r.LINE_FEED || e === r.TABULATION || e === r.FORM_FEED
            }

            function Z(e) {
                return J(e) || e === r.SOLIDUS || e === r.GREATER_THAN_SIGN
            }
            class $ {
                constructor(e, t) {
                    this.options = e, this.handler = t, this.paused = !1, this.inLoop = !1, this.inForeignNode = !1, this.lastStartTagName = "", this.active = !1, this.state = m.DATA, this.returnState = m.DATA, this.charRefCode = -1, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = {
                        name: "",
                        value: ""
                    }, this.preprocessor = new D(t), this.currentLocation = this.getCurrentLocation(-1)
                }
                _err(e) {
                    var t, n;
                    null == (n = (t = this.handler).onParseError) || n.call(t, this.preprocessor.getError(e))
                }
                getCurrentLocation(e) {
                    return this.options.sourceCodeLocationInfo ? {
                        startLine: this.preprocessor.line,
                        startCol: this.preprocessor.col - e,
                        startOffset: this.preprocessor.offset - e,
                        endLine: -1,
                        endCol: -1,
                        endOffset: -1
                    } : null
                }
                _runParsingLoop() {
                    if (!this.inLoop) {
                        for (this.inLoop = !0; this.active && !this.paused;) {
                            this.consumedAfterSnapshot = 0;
                            let e = this._consume();
                            this._ensureHibernation() || this._callState(e)
                        }
                        this.inLoop = !1
                    }
                }
                pause() {
                    this.paused = !0
                }
                resume(e) {
                    if (!this.paused) throw Error("Parser was already resumed");
                    this.paused = !1, !this.inLoop && (this._runParsingLoop(), this.paused || null == e || e())
                }
                write(e, t, n) {
                    this.active = !0, this.preprocessor.write(e, t), this._runParsingLoop(), this.paused || null == n || n()
                }
                insertHtmlAtCurrentPos(e) {
                    this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(e), this._runParsingLoop()
                }
                _ensureHibernation() {
                    return !!this.preprocessor.endOfChunkHit && (this._unconsume(this.consumedAfterSnapshot), this.active = !1, !0)
                }
                _consume() {
                    return this.consumedAfterSnapshot++, this.preprocessor.advance()
                }
                _unconsume(e) {
                    this.consumedAfterSnapshot -= e, this.preprocessor.retreat(e)
                }
                _reconsumeInState(e, t) {
                    this.state = e, this._callState(t)
                }
                _advanceBy(e) {
                    this.consumedAfterSnapshot += e;
                    for (let t = 0; t < e; t++) this.preprocessor.advance()
                }
                _consumeSequenceIfMatch(e, t) {
                    return !!this.preprocessor.startsWith(e, t) && (this._advanceBy(e.length - 1), !0)
                }
                _createStartTagToken() {
                    this.currentToken = {
                        type: s.START_TAG,
                        tagName: "",
                        tagID: p.UNKNOWN,
                        selfClosing: !1,
                        ackSelfClosing: !1,
                        attrs: [],
                        location: this.getCurrentLocation(1)
                    }
                }
                _createEndTagToken() {
                    this.currentToken = {
                        type: s.END_TAG,
                        tagName: "",
                        tagID: p.UNKNOWN,
                        selfClosing: !1,
                        ackSelfClosing: !1,
                        attrs: [],
                        location: this.getCurrentLocation(2)
                    }
                }
                _createCommentToken(e) {
                    this.currentToken = {
                        type: s.COMMENT,
                        data: "",
                        location: this.getCurrentLocation(e)
                    }
                }
                _createDoctypeToken(e) {
                    this.currentToken = {
                        type: s.DOCTYPE,
                        name: e,
                        forceQuirks: !1,
                        publicId: null,
                        systemId: null,
                        location: this.currentLocation
                    }
                }
                _createCharacterToken(e, t) {
                    this.currentCharacterToken = {
                        type: e,
                        chars: t,
                        location: this.currentLocation
                    }
                }
                _createAttr(e) {
                    this.currentAttr = {
                        name: e,
                        value: ""
                    }, this.currentLocation = this.getCurrentLocation(0)
                }
                _leaveAttrName() {
                    var e, t;
                    let n = this.currentToken;
                    null === O(n, this.currentAttr.name) ? (n.attrs.push(this.currentAttr), n.location && this.currentLocation && ((null != (e = (t = n.location).attrs) ? e : t.attrs = Object.create(null))[this.currentAttr.name] = this.currentLocation, this._leaveAttrValue())) : this._err(a.duplicateAttribute)
                }
                _leaveAttrValue() {
                    this.currentLocation && (this.currentLocation.endLine = this.preprocessor.line, this.currentLocation.endCol = this.preprocessor.col, this.currentLocation.endOffset = this.preprocessor.offset)
                }
                prepareToken(e) {
                    this._emitCurrentCharacterToken(e.location), this.currentToken = null, e.location && (e.location.endLine = this.preprocessor.line, e.location.endCol = this.preprocessor.col + 1, e.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1)
                }
                emitCurrentTagToken() {
                    let e = this.currentToken;
                    this.prepareToken(e), e.tagID = F(e.tagName), e.type === s.START_TAG ? (this.lastStartTagName = e.tagName, this.handler.onStartTag(e)) : (e.attrs.length > 0 && this._err(a.endTagWithAttributes), e.selfClosing && this._err(a.endTagWithTrailingSolidus), this.handler.onEndTag(e)), this.preprocessor.dropParsedChunk()
                }
                emitCurrentComment(e) {
                    this.prepareToken(e), this.handler.onComment(e), this.preprocessor.dropParsedChunk()
                }
                emitCurrentDoctype(e) {
                    this.prepareToken(e), this.handler.onDoctype(e), this.preprocessor.dropParsedChunk()
                }
                _emitCurrentCharacterToken(e) {
                    if (this.currentCharacterToken) {
                        switch (e && this.currentCharacterToken.location && (this.currentCharacterToken.location.endLine = e.startLine, this.currentCharacterToken.location.endCol = e.startCol, this.currentCharacterToken.location.endOffset = e.startOffset), this.currentCharacterToken.type) {
                            case s.CHARACTER:
                                this.handler.onCharacter(this.currentCharacterToken);
                                break;
                            case s.NULL_CHARACTER:
                                this.handler.onNullCharacter(this.currentCharacterToken);
                                break;
                            case s.WHITESPACE_CHARACTER:
                                this.handler.onWhitespaceCharacter(this.currentCharacterToken)
                        }
                        this.currentCharacterToken = null
                    }
                }
                _emitEOFToken() {
                    let e = this.getCurrentLocation(0);
                    e && (e.endLine = e.startLine, e.endCol = e.startCol, e.endOffset = e.startOffset), this._emitCurrentCharacterToken(e), this.handler.onEof({
                        type: s.EOF,
                        location: e
                    }), this.active = !1
                }
                _appendCharToCurrentCharacterToken(e, t) {
                    if (this.currentCharacterToken)
                        if (this.currentCharacterToken.type !== e) this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
                        else {
                            this.currentCharacterToken.chars += t;
                            return
                        }
                    this._createCharacterToken(e, t)
                }
                _emitCodePoint(e) {
                    let t = J(e) ? s.WHITESPACE_CHARACTER : e === r.NULL ? s.NULL_CHARACTER : s.CHARACTER;
                    this._appendCharToCurrentCharacterToken(t, String.fromCodePoint(e))
                }
                _emitChars(e) {
                    this._appendCharToCurrentCharacterToken(s.CHARACTER, e)
                }
                _matchNamedCharacterReference(e) {
                    let t = null,
                        n = 0,
                        s = !1;
                    for (let a = 0, o = L[0]; a >= 0 && !((a = H(L, o, a + 1, e)) < 0); e = this._consume()) {
                        n += 1;
                        let c = (o = L[a]) & l.VALUE_LENGTH;
                        if (c) {
                            var i;
                            let o = (c >> 14) - 1;
                            if (e !== r.SEMICOLON && this._isCharacterReferenceInAttribute() && ((i = this.preprocessor.peek(1)) === r.EQUALS_SIGN || K(i)) ? (t = [r.AMPERSAND], a += o) : (t = 0 === o ? [L[a] & ~l.VALUE_LENGTH] : 1 === o ? [L[++a]] : [L[++a], L[++a]], n = 0, s = e !== r.SEMICOLON), 0 === o) {
                                this._consume();
                                break
                            }
                        }
                    }
                    return this._unconsume(n), s && !this.preprocessor.endOfChunkHit && this._err(a.missingSemicolonAfterCharacterReference), this._unconsume(1), t
                }
                _isCharacterReferenceInAttribute() {
                    return this.returnState === m.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === m.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === m.ATTRIBUTE_VALUE_UNQUOTED
                }
                _flushCodePointConsumedAsCharacterReference(e) {
                    this._isCharacterReferenceInAttribute() ? this.currentAttr.value += String.fromCodePoint(e) : this._emitCodePoint(e)
                }
                _callState(e) {
                    switch (this.state) {
                        case m.DATA:
                            this._stateData(e);
                            break;
                        case m.RCDATA:
                            this._stateRcdata(e);
                            break;
                        case m.RAWTEXT:
                            this._stateRawtext(e);
                            break;
                        case m.SCRIPT_DATA:
                            this._stateScriptData(e);
                            break;
                        case m.PLAINTEXT:
                            this._statePlaintext(e);
                            break;
                        case m.TAG_OPEN:
                            this._stateTagOpen(e);
                            break;
                        case m.END_TAG_OPEN:
                            this._stateEndTagOpen(e);
                            break;
                        case m.TAG_NAME:
                            this._stateTagName(e);
                            break;
                        case m.RCDATA_LESS_THAN_SIGN:
                            this._stateRcdataLessThanSign(e);
                            break;
                        case m.RCDATA_END_TAG_OPEN:
                            this._stateRcdataEndTagOpen(e);
                            break;
                        case m.RCDATA_END_TAG_NAME:
                            this._stateRcdataEndTagName(e);
                            break;
                        case m.RAWTEXT_LESS_THAN_SIGN:
                            this._stateRawtextLessThanSign(e);
                            break;
                        case m.RAWTEXT_END_TAG_OPEN:
                            this._stateRawtextEndTagOpen(e);
                            break;
                        case m.RAWTEXT_END_TAG_NAME:
                            this._stateRawtextEndTagName(e);
                            break;
                        case m.SCRIPT_DATA_LESS_THAN_SIGN:
                            this._stateScriptDataLessThanSign(e);
                            break;
                        case m.SCRIPT_DATA_END_TAG_OPEN:
                            this._stateScriptDataEndTagOpen(e);
                            break;
                        case m.SCRIPT_DATA_END_TAG_NAME:
                            this._stateScriptDataEndTagName(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPE_START:
                            this._stateScriptDataEscapeStart(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPE_START_DASH:
                            this._stateScriptDataEscapeStartDash(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPED:
                            this._stateScriptDataEscaped(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPED_DASH:
                            this._stateScriptDataEscapedDash(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPED_DASH_DASH:
                            this._stateScriptDataEscapedDashDash(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
                            this._stateScriptDataEscapedLessThanSign(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
                            this._stateScriptDataEscapedEndTagOpen(e);
                            break;
                        case m.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
                            this._stateScriptDataEscapedEndTagName(e);
                            break;
                        case m.SCRIPT_DATA_DOUBLE_ESCAPE_START:
                            this._stateScriptDataDoubleEscapeStart(e);
                            break;
                        case m.SCRIPT_DATA_DOUBLE_ESCAPED:
                            this._stateScriptDataDoubleEscaped(e);
                            break;
                        case m.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
                            this._stateScriptDataDoubleEscapedDash(e);
                            break;
                        case m.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
                            this._stateScriptDataDoubleEscapedDashDash(e);
                            break;
                        case m.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
                            this._stateScriptDataDoubleEscapedLessThanSign(e);
                            break;
                        case m.SCRIPT_DATA_DOUBLE_ESCAPE_END:
                            this._stateScriptDataDoubleEscapeEnd(e);
                            break;
                        case m.BEFORE_ATTRIBUTE_NAME:
                            this._stateBeforeAttributeName(e);
                            break;
                        case m.ATTRIBUTE_NAME:
                            this._stateAttributeName(e);
                            break;
                        case m.AFTER_ATTRIBUTE_NAME:
                            this._stateAfterAttributeName(e);
                            break;
                        case m.BEFORE_ATTRIBUTE_VALUE:
                            this._stateBeforeAttributeValue(e);
                            break;
                        case m.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
                            this._stateAttributeValueDoubleQuoted(e);
                            break;
                        case m.ATTRIBUTE_VALUE_SINGLE_QUOTED:
                            this._stateAttributeValueSingleQuoted(e);
                            break;
                        case m.ATTRIBUTE_VALUE_UNQUOTED:
                            this._stateAttributeValueUnquoted(e);
                            break;
                        case m.AFTER_ATTRIBUTE_VALUE_QUOTED:
                            this._stateAfterAttributeValueQuoted(e);
                            break;
                        case m.SELF_CLOSING_START_TAG:
                            this._stateSelfClosingStartTag(e);
                            break;
                        case m.BOGUS_COMMENT:
                            this._stateBogusComment(e);
                            break;
                        case m.MARKUP_DECLARATION_OPEN:
                            this._stateMarkupDeclarationOpen(e);
                            break;
                        case m.COMMENT_START:
                            this._stateCommentStart(e);
                            break;
                        case m.COMMENT_START_DASH:
                            this._stateCommentStartDash(e);
                            break;
                        case m.COMMENT:
                            this._stateComment(e);
                            break;
                        case m.COMMENT_LESS_THAN_SIGN:
                            this._stateCommentLessThanSign(e);
                            break;
                        case m.COMMENT_LESS_THAN_SIGN_BANG:
                            this._stateCommentLessThanSignBang(e);
                            break;
                        case m.COMMENT_LESS_THAN_SIGN_BANG_DASH:
                            this._stateCommentLessThanSignBangDash(e);
                            break;
                        case m.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
                            this._stateCommentLessThanSignBangDashDash(e);
                            break;
                        case m.COMMENT_END_DASH:
                            this._stateCommentEndDash(e);
                            break;
                        case m.COMMENT_END:
                            this._stateCommentEnd(e);
                            break;
                        case m.COMMENT_END_BANG:
                            this._stateCommentEndBang(e);
                            break;
                        case m.DOCTYPE:
                            this._stateDoctype(e);
                            break;
                        case m.BEFORE_DOCTYPE_NAME:
                            this._stateBeforeDoctypeName(e);
                            break;
                        case m.DOCTYPE_NAME:
                            this._stateDoctypeName(e);
                            break;
                        case m.AFTER_DOCTYPE_NAME:
                            this._stateAfterDoctypeName(e);
                            break;
                        case m.AFTER_DOCTYPE_PUBLIC_KEYWORD:
                            this._stateAfterDoctypePublicKeyword(e);
                            break;
                        case m.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
                            this._stateBeforeDoctypePublicIdentifier(e);
                            break;
                        case m.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
                            this._stateDoctypePublicIdentifierDoubleQuoted(e);
                            break;
                        case m.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
                            this._stateDoctypePublicIdentifierSingleQuoted(e);
                            break;
                        case m.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
                            this._stateAfterDoctypePublicIdentifier(e);
                            break;
                        case m.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
                            this._stateBetweenDoctypePublicAndSystemIdentifiers(e);
                            break;
                        case m.AFTER_DOCTYPE_SYSTEM_KEYWORD:
                            this._stateAfterDoctypeSystemKeyword(e);
                            break;
                        case m.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
                            this._stateBeforeDoctypeSystemIdentifier(e);
                            break;
                        case m.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
                            this._stateDoctypeSystemIdentifierDoubleQuoted(e);
                            break;
                        case m.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
                            this._stateDoctypeSystemIdentifierSingleQuoted(e);
                            break;
                        case m.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
                            this._stateAfterDoctypeSystemIdentifier(e);
                            break;
                        case m.BOGUS_DOCTYPE:
                            this._stateBogusDoctype(e);
                            break;
                        case m.CDATA_SECTION:
                            this._stateCdataSection(e);
                            break;
                        case m.CDATA_SECTION_BRACKET:
                            this._stateCdataSectionBracket(e);
                            break;
                        case m.CDATA_SECTION_END:
                            this._stateCdataSectionEnd(e);
                            break;
                        case m.CHARACTER_REFERENCE:
                            this._stateCharacterReference(e);
                            break;
                        case m.NAMED_CHARACTER_REFERENCE:
                            this._stateNamedCharacterReference(e);
                            break;
                        case m.AMBIGUOUS_AMPERSAND:
                            this._stateAmbiguousAmpersand(e);
                            break;
                        case m.NUMERIC_CHARACTER_REFERENCE:
                            this._stateNumericCharacterReference(e);
                            break;
                        case m.HEXADEMICAL_CHARACTER_REFERENCE_START:
                            this._stateHexademicalCharacterReferenceStart(e);
                            break;
                        case m.HEXADEMICAL_CHARACTER_REFERENCE:
                            this._stateHexademicalCharacterReference(e);
                            break;
                        case m.DECIMAL_CHARACTER_REFERENCE:
                            this._stateDecimalCharacterReference(e);
                            break;
                        case m.NUMERIC_CHARACTER_REFERENCE_END:
                            this._stateNumericCharacterReferenceEnd(e);
                            break;
                        default:
                            throw Error("Unknown state")
                    }
                }
                _stateData(e) {
                    switch (e) {
                        case r.LESS_THAN_SIGN:
                            this.state = m.TAG_OPEN;
                            break;
                        case r.AMPERSAND:
                            this.returnState = m.DATA, this.state = m.CHARACTER_REFERENCE;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._emitCodePoint(e);
                            break;
                        case r.EOF:
                            this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _stateRcdata(e) {
                    switch (e) {
                        case r.AMPERSAND:
                            this.returnState = m.RCDATA, this.state = m.CHARACTER_REFERENCE;
                            break;
                        case r.LESS_THAN_SIGN:
                            this.state = m.RCDATA_LESS_THAN_SIGN;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._emitChars("�");
                            break;
                        case r.EOF:
                            this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _stateRawtext(e) {
                    switch (e) {
                        case r.LESS_THAN_SIGN:
                            this.state = m.RAWTEXT_LESS_THAN_SIGN;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._emitChars("�");
                            break;
                        case r.EOF:
                            this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _stateScriptData(e) {
                    switch (e) {
                        case r.LESS_THAN_SIGN:
                            this.state = m.SCRIPT_DATA_LESS_THAN_SIGN;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._emitChars("�");
                            break;
                        case r.EOF:
                            this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _statePlaintext(e) {
                    switch (e) {
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._emitChars("�");
                            break;
                        case r.EOF:
                            this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _stateTagOpen(e) {
                    if (V(e)) this._createStartTagToken(), this.state = m.TAG_NAME, this._stateTagName(e);
                    else switch (e) {
                        case r.EXCLAMATION_MARK:
                            this.state = m.MARKUP_DECLARATION_OPEN;
                            break;
                        case r.SOLIDUS:
                            this.state = m.END_TAG_OPEN;
                            break;
                        case r.QUESTION_MARK:
                            this._err(a.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = m.BOGUS_COMMENT, this._stateBogusComment(e);
                            break;
                        case r.EOF:
                            this._err(a.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.invalidFirstCharacterOfTagName), this._emitChars("<"), this.state = m.DATA, this._stateData(e)
                    }
                }
                _stateEndTagOpen(e) {
                    if (V(e)) this._createEndTagToken(), this.state = m.TAG_NAME, this._stateTagName(e);
                    else switch (e) {
                        case r.GREATER_THAN_SIGN:
                            this._err(a.missingEndTagName), this.state = m.DATA;
                            break;
                        case r.EOF:
                            this._err(a.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = m.BOGUS_COMMENT, this._stateBogusComment(e)
                    }
                }
                _stateTagName(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this.state = m.BEFORE_ATTRIBUTE_NAME;
                            break;
                        case r.SOLIDUS:
                            this.state = m.SELF_CLOSING_START_TAG;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA, this.emitCurrentTagToken();
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.tagName += "�";
                            break;
                        case r.EOF:
                            this._err(a.eofInTag), this._emitEOFToken();
                            break;
                        default:
                            t.tagName += String.fromCodePoint(X(e) ? e + 32 : e)
                    }
                }
                _stateRcdataLessThanSign(e) {
                    e === r.SOLIDUS ? this.state = m.RCDATA_END_TAG_OPEN : (this._emitChars("<"), this.state = m.RCDATA, this._stateRcdata(e))
                }
                _stateRcdataEndTagOpen(e) {
                    V(e) ? (this.state = m.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(e)) : (this._emitChars("</"), this.state = m.RCDATA, this._stateRcdata(e))
                }
                handleSpecialEndTag(e) {
                    if (!this.preprocessor.startsWith(this.lastStartTagName, !1)) return !this._ensureHibernation();
                    switch (this._createEndTagToken(), this.currentToken.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            return this._advanceBy(this.lastStartTagName.length), this.state = m.BEFORE_ATTRIBUTE_NAME, !1;
                        case r.SOLIDUS:
                            return this._advanceBy(this.lastStartTagName.length), this.state = m.SELF_CLOSING_START_TAG, !1;
                        case r.GREATER_THAN_SIGN:
                            return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = m.DATA, !1;
                        default:
                            return !this._ensureHibernation()
                    }
                }
                _stateRcdataEndTagName(e) {
                    this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = m.RCDATA, this._stateRcdata(e))
                }
                _stateRawtextLessThanSign(e) {
                    e === r.SOLIDUS ? this.state = m.RAWTEXT_END_TAG_OPEN : (this._emitChars("<"), this.state = m.RAWTEXT, this._stateRawtext(e))
                }
                _stateRawtextEndTagOpen(e) {
                    V(e) ? (this.state = m.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(e)) : (this._emitChars("</"), this.state = m.RAWTEXT, this._stateRawtext(e))
                }
                _stateRawtextEndTagName(e) {
                    this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = m.RAWTEXT, this._stateRawtext(e))
                }
                _stateScriptDataLessThanSign(e) {
                    switch (e) {
                        case r.SOLIDUS:
                            this.state = m.SCRIPT_DATA_END_TAG_OPEN;
                            break;
                        case r.EXCLAMATION_MARK:
                            this.state = m.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
                            break;
                        default:
                            this._emitChars("<"), this.state = m.SCRIPT_DATA, this._stateScriptData(e)
                    }
                }
                _stateScriptDataEndTagOpen(e) {
                    V(e) ? (this.state = m.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(e)) : (this._emitChars("</"), this.state = m.SCRIPT_DATA, this._stateScriptData(e))
                }
                _stateScriptDataEndTagName(e) {
                    this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = m.SCRIPT_DATA, this._stateScriptData(e))
                }
                _stateScriptDataEscapeStart(e) {
                    e === r.HYPHEN_MINUS ? (this.state = m.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = m.SCRIPT_DATA, this._stateScriptData(e))
                }
                _stateScriptDataEscapeStartDash(e) {
                    e === r.HYPHEN_MINUS ? (this.state = m.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = m.SCRIPT_DATA, this._stateScriptData(e))
                }
                _stateScriptDataEscaped(e) {
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
                            break;
                        case r.LESS_THAN_SIGN:
                            this.state = m.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._emitChars("�");
                            break;
                        case r.EOF:
                            this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _stateScriptDataEscapedDash(e) {
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
                            break;
                        case r.LESS_THAN_SIGN:
                            this.state = m.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.state = m.SCRIPT_DATA_ESCAPED, this._emitChars("�");
                            break;
                        case r.EOF:
                            this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                            break;
                        default:
                            this.state = m.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e)
                    }
                }
                _stateScriptDataEscapedDashDash(e) {
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this._emitChars("-");
                            break;
                        case r.LESS_THAN_SIGN:
                            this.state = m.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.SCRIPT_DATA, this._emitChars(">");
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.state = m.SCRIPT_DATA_ESCAPED, this._emitChars("�");
                            break;
                        case r.EOF:
                            this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                            break;
                        default:
                            this.state = m.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e)
                    }
                }
                _stateScriptDataEscapedLessThanSign(e) {
                    e === r.SOLIDUS ? this.state = m.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : V(e) ? (this._emitChars("<"), this.state = m.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(e)) : (this._emitChars("<"), this.state = m.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
                }
                _stateScriptDataEscapedEndTagOpen(e) {
                    V(e) ? (this.state = m.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(e)) : (this._emitChars("</"), this.state = m.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
                }
                _stateScriptDataEscapedEndTagName(e) {
                    this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = m.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
                }
                _stateScriptDataDoubleEscapeStart(e) {
                    if (this.preprocessor.startsWith(I.SCRIPT, !1) && Z(this.preprocessor.peek(I.SCRIPT.length))) {
                        this._emitCodePoint(e);
                        for (let e = 0; e < I.SCRIPT.length; e++) this._emitCodePoint(this._consume());
                        this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED
                    } else this._ensureHibernation() || (this.state = m.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e))
                }
                _stateScriptDataDoubleEscaped(e) {
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
                            break;
                        case r.LESS_THAN_SIGN:
                            this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._emitChars("�");
                            break;
                        case r.EOF:
                            this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _stateScriptDataDoubleEscapedDash(e) {
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
                            break;
                        case r.LESS_THAN_SIGN:
                            this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
                            break;
                        case r.EOF:
                            this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                            break;
                        default:
                            this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e)
                    }
                }
                _stateScriptDataDoubleEscapedDashDash(e) {
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this._emitChars("-");
                            break;
                        case r.LESS_THAN_SIGN:
                            this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.SCRIPT_DATA, this._emitChars(">");
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
                            break;
                        case r.EOF:
                            this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                            break;
                        default:
                            this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e)
                    }
                }
                _stateScriptDataDoubleEscapedLessThanSign(e) {
                    e === r.SOLIDUS ? (this.state = m.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e))
                }
                _stateScriptDataDoubleEscapeEnd(e) {
                    if (this.preprocessor.startsWith(I.SCRIPT, !1) && Z(this.preprocessor.peek(I.SCRIPT.length))) {
                        this._emitCodePoint(e);
                        for (let e = 0; e < I.SCRIPT.length; e++) this._emitCodePoint(this._consume());
                        this.state = m.SCRIPT_DATA_ESCAPED
                    } else this._ensureHibernation() || (this.state = m.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e))
                }
                _stateBeforeAttributeName(e) {
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.SOLIDUS:
                        case r.GREATER_THAN_SIGN:
                        case r.EOF:
                            this.state = m.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
                            break;
                        case r.EQUALS_SIGN:
                            this._err(a.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = m.ATTRIBUTE_NAME;
                            break;
                        default:
                            this._createAttr(""), this.state = m.ATTRIBUTE_NAME, this._stateAttributeName(e)
                    }
                }
                _stateAttributeName(e) {
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                        case r.SOLIDUS:
                        case r.GREATER_THAN_SIGN:
                        case r.EOF:
                            this._leaveAttrName(), this.state = m.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
                            break;
                        case r.EQUALS_SIGN:
                            this._leaveAttrName(), this.state = m.BEFORE_ATTRIBUTE_VALUE;
                            break;
                        case r.QUOTATION_MARK:
                        case r.APOSTROPHE:
                        case r.LESS_THAN_SIGN:
                            this._err(a.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(e);
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.currentAttr.name += "�";
                            break;
                        default:
                            this.currentAttr.name += String.fromCodePoint(X(e) ? e + 32 : e)
                    }
                }
                _stateAfterAttributeName(e) {
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.SOLIDUS:
                            this.state = m.SELF_CLOSING_START_TAG;
                            break;
                        case r.EQUALS_SIGN:
                            this.state = m.BEFORE_ATTRIBUTE_VALUE;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA, this.emitCurrentTagToken();
                            break;
                        case r.EOF:
                            this._err(a.eofInTag), this._emitEOFToken();
                            break;
                        default:
                            this._createAttr(""), this.state = m.ATTRIBUTE_NAME, this._stateAttributeName(e)
                    }
                }
                _stateBeforeAttributeValue(e) {
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.QUOTATION_MARK:
                            this.state = m.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
                            break;
                        case r.APOSTROPHE:
                            this.state = m.ATTRIBUTE_VALUE_SINGLE_QUOTED;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.missingAttributeValue), this.state = m.DATA, this.emitCurrentTagToken();
                            break;
                        default:
                            this.state = m.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(e)
                    }
                }
                _stateAttributeValueDoubleQuoted(e) {
                    switch (e) {
                        case r.QUOTATION_MARK:
                            this.state = m.AFTER_ATTRIBUTE_VALUE_QUOTED;
                            break;
                        case r.AMPERSAND:
                            this.returnState = m.ATTRIBUTE_VALUE_DOUBLE_QUOTED, this.state = m.CHARACTER_REFERENCE;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.currentAttr.value += "�";
                            break;
                        case r.EOF:
                            this._err(a.eofInTag), this._emitEOFToken();
                            break;
                        default:
                            this.currentAttr.value += String.fromCodePoint(e)
                    }
                }
                _stateAttributeValueSingleQuoted(e) {
                    switch (e) {
                        case r.APOSTROPHE:
                            this.state = m.AFTER_ATTRIBUTE_VALUE_QUOTED;
                            break;
                        case r.AMPERSAND:
                            this.returnState = m.ATTRIBUTE_VALUE_SINGLE_QUOTED, this.state = m.CHARACTER_REFERENCE;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.currentAttr.value += "�";
                            break;
                        case r.EOF:
                            this._err(a.eofInTag), this._emitEOFToken();
                            break;
                        default:
                            this.currentAttr.value += String.fromCodePoint(e)
                    }
                }
                _stateAttributeValueUnquoted(e) {
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this._leaveAttrValue(), this.state = m.BEFORE_ATTRIBUTE_NAME;
                            break;
                        case r.AMPERSAND:
                            this.returnState = m.ATTRIBUTE_VALUE_UNQUOTED, this.state = m.CHARACTER_REFERENCE;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._leaveAttrValue(), this.state = m.DATA, this.emitCurrentTagToken();
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this.currentAttr.value += "�";
                            break;
                        case r.QUOTATION_MARK:
                        case r.APOSTROPHE:
                        case r.LESS_THAN_SIGN:
                        case r.EQUALS_SIGN:
                        case r.GRAVE_ACCENT:
                            this._err(a.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += String.fromCodePoint(e);
                            break;
                        case r.EOF:
                            this._err(a.eofInTag), this._emitEOFToken();
                            break;
                        default:
                            this.currentAttr.value += String.fromCodePoint(e)
                    }
                }
                _stateAfterAttributeValueQuoted(e) {
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this._leaveAttrValue(), this.state = m.BEFORE_ATTRIBUTE_NAME;
                            break;
                        case r.SOLIDUS:
                            this._leaveAttrValue(), this.state = m.SELF_CLOSING_START_TAG;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._leaveAttrValue(), this.state = m.DATA, this.emitCurrentTagToken();
                            break;
                        case r.EOF:
                            this._err(a.eofInTag), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.missingWhitespaceBetweenAttributes), this.state = m.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e)
                    }
                }
                _stateSelfClosingStartTag(e) {
                    switch (e) {
                        case r.GREATER_THAN_SIGN:
                            this.currentToken.selfClosing = !0, this.state = m.DATA, this.emitCurrentTagToken();
                            break;
                        case r.EOF:
                            this._err(a.eofInTag), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.unexpectedSolidusInTag), this.state = m.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e)
                    }
                }
                _stateBogusComment(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA, this.emitCurrentComment(t);
                            break;
                        case r.EOF:
                            this.emitCurrentComment(t), this._emitEOFToken();
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.data += "�";
                            break;
                        default:
                            t.data += String.fromCodePoint(e)
                    }
                }
                _stateMarkupDeclarationOpen(e) {
                    this._consumeSequenceIfMatch(I.DASH_DASH, !0) ? (this._createCommentToken(I.DASH_DASH.length + 1), this.state = m.COMMENT_START) : this._consumeSequenceIfMatch(I.DOCTYPE, !1) ? (this.currentLocation = this.getCurrentLocation(I.DOCTYPE.length + 1), this.state = m.DOCTYPE) : this._consumeSequenceIfMatch(I.CDATA_START, !0) ? this.inForeignNode ? this.state = m.CDATA_SECTION : (this._err(a.cdataInHtmlContent), this._createCommentToken(I.CDATA_START.length + 1), this.currentToken.data = "[CDATA[", this.state = m.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(a.incorrectlyOpenedComment), this._createCommentToken(2), this.state = m.BOGUS_COMMENT, this._stateBogusComment(e))
                }
                _stateCommentStart(e) {
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.COMMENT_START_DASH;
                            break;
                        case r.GREATER_THAN_SIGN:
                            {
                                this._err(a.abruptClosingOfEmptyComment),
                                this.state = m.DATA;
                                let e = this.currentToken;this.emitCurrentComment(e);
                                break
                            }
                        default:
                            this.state = m.COMMENT, this._stateComment(e)
                    }
                }
                _stateCommentStartDash(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.COMMENT_END;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.abruptClosingOfEmptyComment), this.state = m.DATA, this.emitCurrentComment(t);
                            break;
                        case r.EOF:
                            this._err(a.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                            break;
                        default:
                            t.data += "-", this.state = m.COMMENT, this._stateComment(e)
                    }
                }
                _stateComment(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.COMMENT_END_DASH;
                            break;
                        case r.LESS_THAN_SIGN:
                            t.data += "<", this.state = m.COMMENT_LESS_THAN_SIGN;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.data += "�";
                            break;
                        case r.EOF:
                            this._err(a.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                            break;
                        default:
                            t.data += String.fromCodePoint(e)
                    }
                }
                _stateCommentLessThanSign(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.EXCLAMATION_MARK:
                            t.data += "!", this.state = m.COMMENT_LESS_THAN_SIGN_BANG;
                            break;
                        case r.LESS_THAN_SIGN:
                            t.data += "<";
                            break;
                        default:
                            this.state = m.COMMENT, this._stateComment(e)
                    }
                }
                _stateCommentLessThanSignBang(e) {
                    e === r.HYPHEN_MINUS ? this.state = m.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = m.COMMENT, this._stateComment(e))
                }
                _stateCommentLessThanSignBangDash(e) {
                    e === r.HYPHEN_MINUS ? this.state = m.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = m.COMMENT_END_DASH, this._stateCommentEndDash(e))
                }
                _stateCommentLessThanSignBangDashDash(e) {
                    e !== r.GREATER_THAN_SIGN && e !== r.EOF && this._err(a.nestedComment), this.state = m.COMMENT_END, this._stateCommentEnd(e)
                }
                _stateCommentEndDash(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            this.state = m.COMMENT_END;
                            break;
                        case r.EOF:
                            this._err(a.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                            break;
                        default:
                            t.data += "-", this.state = m.COMMENT, this._stateComment(e)
                    }
                }
                _stateCommentEnd(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA, this.emitCurrentComment(t);
                            break;
                        case r.EXCLAMATION_MARK:
                            this.state = m.COMMENT_END_BANG;
                            break;
                        case r.HYPHEN_MINUS:
                            t.data += "-";
                            break;
                        case r.EOF:
                            this._err(a.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                            break;
                        default:
                            t.data += "--", this.state = m.COMMENT, this._stateComment(e)
                    }
                }
                _stateCommentEndBang(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.HYPHEN_MINUS:
                            t.data += "--!", this.state = m.COMMENT_END_DASH;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.incorrectlyClosedComment), this.state = m.DATA, this.emitCurrentComment(t);
                            break;
                        case r.EOF:
                            this._err(a.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                            break;
                        default:
                            t.data += "--!", this.state = m.COMMENT, this._stateComment(e)
                    }
                }
                _stateDoctype(e) {
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this.state = m.BEFORE_DOCTYPE_NAME;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
                            break;
                        case r.EOF:
                            {
                                this._err(a.eofInDoctype),
                                this._createDoctypeToken(null);
                                let e = this.currentToken;e.forceQuirks = !0,
                                this.emitCurrentDoctype(e),
                                this._emitEOFToken();
                                break
                            }
                        default:
                            this._err(a.missingWhitespaceBeforeDoctypeName), this.state = m.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e)
                    }
                }
                _stateBeforeDoctypeName(e) {
                    if (X(e)) this._createDoctypeToken(String.fromCharCode(e + 32)), this.state = m.DOCTYPE_NAME;
                    else switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), this._createDoctypeToken("�"), this.state = m.DOCTYPE_NAME;
                            break;
                        case r.GREATER_THAN_SIGN:
                            {
                                this._err(a.missingDoctypeName),
                                this._createDoctypeToken(null);
                                let e = this.currentToken;e.forceQuirks = !0,
                                this.emitCurrentDoctype(e),
                                this.state = m.DATA;
                                break
                            }
                        case r.EOF:
                            {
                                this._err(a.eofInDoctype),
                                this._createDoctypeToken(null);
                                let e = this.currentToken;e.forceQuirks = !0,
                                this.emitCurrentDoctype(e),
                                this._emitEOFToken();
                                break
                            }
                        default:
                            this._createDoctypeToken(String.fromCodePoint(e)), this.state = m.DOCTYPE_NAME
                    }
                }
                _stateDoctypeName(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this.state = m.AFTER_DOCTYPE_NAME;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA, this.emitCurrentDoctype(t);
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.name += "�";
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            t.name += String.fromCodePoint(X(e) ? e + 32 : e)
                    }
                }
                _stateAfterDoctypeName(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA, this.emitCurrentDoctype(t);
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._consumeSequenceIfMatch(I.PUBLIC, !1) ? this.state = m.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch(I.SYSTEM, !1) ? this.state = m.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(a.invalidCharacterSequenceAfterDoctypeName), t.forceQuirks = !0, this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e))
                    }
                }
                _stateAfterDoctypePublicKeyword(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this.state = m.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
                            break;
                        case r.QUOTATION_MARK:
                            this._err(a.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = m.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                            break;
                        case r.APOSTROPHE:
                            this._err(a.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = m.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = m.DATA, this.emitCurrentDoctype(t);
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
                    }
                }
                _stateBeforeDoctypePublicIdentifier(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.QUOTATION_MARK:
                            t.publicId = "", this.state = m.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                            break;
                        case r.APOSTROPHE:
                            t.publicId = "", this.state = m.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = m.DATA, this.emitCurrentDoctype(t);
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
                    }
                }
                _stateDoctypePublicIdentifierDoubleQuoted(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.QUOTATION_MARK:
                            this.state = m.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.publicId += "�";
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = m.DATA;
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            t.publicId += String.fromCodePoint(e)
                    }
                }
                _stateDoctypePublicIdentifierSingleQuoted(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.APOSTROPHE:
                            this.state = m.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.publicId += "�";
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = m.DATA;
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            t.publicId += String.fromCodePoint(e)
                    }
                }
                _stateAfterDoctypePublicIdentifier(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this.state = m.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA, this.emitCurrentDoctype(t);
                            break;
                        case r.QUOTATION_MARK:
                            this._err(a.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                            break;
                        case r.APOSTROPHE:
                            this._err(a.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
                    }
                }
                _stateBetweenDoctypePublicAndSystemIdentifiers(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.emitCurrentDoctype(t), this.state = m.DATA;
                            break;
                        case r.QUOTATION_MARK:
                            t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                            break;
                        case r.APOSTROPHE:
                            t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
                    }
                }
                _stateAfterDoctypeSystemKeyword(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            this.state = m.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
                            break;
                        case r.QUOTATION_MARK:
                            this._err(a.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                            break;
                        case r.APOSTROPHE:
                            this._err(a.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = m.DATA, this.emitCurrentDoctype(t);
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
                    }
                }
                _stateBeforeDoctypeSystemIdentifier(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.QUOTATION_MARK:
                            t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                            break;
                        case r.APOSTROPHE:
                            t.systemId = "", this.state = m.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = m.DATA, this.emitCurrentDoctype(t);
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
                    }
                }
                _stateDoctypeSystemIdentifierDoubleQuoted(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.QUOTATION_MARK:
                            this.state = m.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.systemId += "�";
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = m.DATA;
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            t.systemId += String.fromCodePoint(e)
                    }
                }
                _stateDoctypeSystemIdentifierSingleQuoted(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.APOSTROPHE:
                            this.state = m.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter), t.systemId += "�";
                            break;
                        case r.GREATER_THAN_SIGN:
                            this._err(a.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = m.DATA;
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            t.systemId += String.fromCodePoint(e)
                    }
                }
                _stateAfterDoctypeSystemIdentifier(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.SPACE:
                        case r.LINE_FEED:
                        case r.TABULATION:
                        case r.FORM_FEED:
                            break;
                        case r.GREATER_THAN_SIGN:
                            this.emitCurrentDoctype(t), this.state = m.DATA;
                            break;
                        case r.EOF:
                            this._err(a.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                            break;
                        default:
                            this._err(a.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = m.BOGUS_DOCTYPE, this._stateBogusDoctype(e)
                    }
                }
                _stateBogusDoctype(e) {
                    let t = this.currentToken;
                    switch (e) {
                        case r.GREATER_THAN_SIGN:
                            this.emitCurrentDoctype(t), this.state = m.DATA;
                            break;
                        case r.NULL:
                            this._err(a.unexpectedNullCharacter);
                            break;
                        case r.EOF:
                            this.emitCurrentDoctype(t), this._emitEOFToken()
                    }
                }
                _stateCdataSection(e) {
                    switch (e) {
                        case r.RIGHT_SQUARE_BRACKET:
                            this.state = m.CDATA_SECTION_BRACKET;
                            break;
                        case r.EOF:
                            this._err(a.eofInCdata), this._emitEOFToken();
                            break;
                        default:
                            this._emitCodePoint(e)
                    }
                }
                _stateCdataSectionBracket(e) {
                    e === r.RIGHT_SQUARE_BRACKET ? this.state = m.CDATA_SECTION_END : (this._emitChars("]"), this.state = m.CDATA_SECTION, this._stateCdataSection(e))
                }
                _stateCdataSectionEnd(e) {
                    switch (e) {
                        case r.GREATER_THAN_SIGN:
                            this.state = m.DATA;
                            break;
                        case r.RIGHT_SQUARE_BRACKET:
                            this._emitChars("]");
                            break;
                        default:
                            this._emitChars("]]"), this.state = m.CDATA_SECTION, this._stateCdataSection(e)
                    }
                }
                _stateCharacterReference(e) {
                    e === r.NUMBER_SIGN ? this.state = m.NUMERIC_CHARACTER_REFERENCE : K(e) ? (this.state = m.NAMED_CHARACTER_REFERENCE, this._stateNamedCharacterReference(e)) : (this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this._reconsumeInState(this.returnState, e))
                }
                _stateNamedCharacterReference(e) {
                    let t = this._matchNamedCharacterReference(e);
                    if (this._ensureHibernation());
                    else if (t) {
                        for (let e = 0; e < t.length; e++) this._flushCodePointConsumedAsCharacterReference(t[e]);
                        this.state = this.returnState
                    } else this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this.state = m.AMBIGUOUS_AMPERSAND
                }
                _stateAmbiguousAmpersand(e) {
                    K(e) ? this._flushCodePointConsumedAsCharacterReference(e) : (e === r.SEMICOLON && this._err(a.unknownNamedCharacterReference), this._reconsumeInState(this.returnState, e))
                }
                _stateNumericCharacterReference(e) {
                    this.charRefCode = 0, e === r.LATIN_SMALL_X || e === r.LATIN_CAPITAL_X ? this.state = m.HEXADEMICAL_CHARACTER_REFERENCE_START : Q(e) ? (this.state = m.DECIMAL_CHARACTER_REFERENCE, this._stateDecimalCharacterReference(e)) : (this._err(a.absenceOfDigitsInNumericCharacterReference), this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this._flushCodePointConsumedAsCharacterReference(r.NUMBER_SIGN), this._reconsumeInState(this.returnState, e))
                }
                _stateHexademicalCharacterReferenceStart(e) {
                    Q(e) || z(e) || j(e) ? (this.state = m.HEXADEMICAL_CHARACTER_REFERENCE, this._stateHexademicalCharacterReference(e)) : (this._err(a.absenceOfDigitsInNumericCharacterReference), this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this._flushCodePointConsumedAsCharacterReference(r.NUMBER_SIGN), this._unconsume(2), this.state = this.returnState)
                }
                _stateHexademicalCharacterReference(e) {
                    z(e) ? this.charRefCode = 16 * this.charRefCode + e - 55 : j(e) ? this.charRefCode = 16 * this.charRefCode + e - 87 : Q(e) ? this.charRefCode = 16 * this.charRefCode + e - 48 : e === r.SEMICOLON ? this.state = m.NUMERIC_CHARACTER_REFERENCE_END : (this._err(a.missingSemicolonAfterCharacterReference), this.state = m.NUMERIC_CHARACTER_REFERENCE_END, this._stateNumericCharacterReferenceEnd(e))
                }
                _stateDecimalCharacterReference(e) {
                    Q(e) ? this.charRefCode = 10 * this.charRefCode + e - 48 : e === r.SEMICOLON ? this.state = m.NUMERIC_CHARACTER_REFERENCE_END : (this._err(a.missingSemicolonAfterCharacterReference), this.state = m.NUMERIC_CHARACTER_REFERENCE_END, this._stateNumericCharacterReferenceEnd(e))
                }
                _stateNumericCharacterReferenceEnd(e) {
                    if (this.charRefCode === r.NULL) this._err(a.nullCharacterReference), this.charRefCode = r.REPLACEMENT_CHARACTER;
                    else if (this.charRefCode > 1114111) this._err(a.characterReferenceOutsideUnicodeRange), this.charRefCode = r.REPLACEMENT_CHARACTER;
                    else if (S(this.charRefCode)) this._err(a.surrogateCharacterReference), this.charRefCode = r.REPLACEMENT_CHARACTER;
                    else if (R(this.charRefCode)) this._err(a.noncharacterCharacterReference);
                    else if (g(this.charRefCode) || this.charRefCode === r.CARRIAGE_RETURN) {
                        this._err(a.controlCharacterReference);
                        let e = q.get(this.charRefCode);
                        void 0 !== e && (this.charRefCode = e)
                    }
                    this._flushCodePointConsumedAsCharacterReference(this.charRefCode), this._reconsumeInState(this.returnState, e)
                }
            }
            let ee = new Set([p.DD, p.DT, p.LI, p.OPTGROUP, p.OPTION, p.P, p.RB, p.RP, p.RT, p.RTC]),
                et = new Set([...ee, p.CAPTION, p.COLGROUP, p.TBODY, p.TD, p.TFOOT, p.TH, p.THEAD, p.TR]),
                en = new Map([
                    [p.APPLET, h.HTML],
                    [p.CAPTION, h.HTML],
                    [p.HTML, h.HTML],
                    [p.MARQUEE, h.HTML],
                    [p.OBJECT, h.HTML],
                    [p.TABLE, h.HTML],
                    [p.TD, h.HTML],
                    [p.TEMPLATE, h.HTML],
                    [p.TH, h.HTML],
                    [p.ANNOTATION_XML, h.MATHML],
                    [p.MI, h.MATHML],
                    [p.MN, h.MATHML],
                    [p.MO, h.MATHML],
                    [p.MS, h.MATHML],
                    [p.MTEXT, h.MATHML],
                    [p.DESC, h.SVG],
                    [p.FOREIGN_OBJECT, h.SVG],
                    [p.TITLE, h.SVG]
                ]),
                er = [p.H1, p.H2, p.H3, p.H4, p.H5, p.H6],
                ea = [p.TR, p.TEMPLATE, p.HTML],
                es = [p.TBODY, p.TFOOT, p.THEAD, p.TEMPLATE, p.HTML],
                ei = [p.TABLE, p.TEMPLATE, p.HTML],
                eo = [p.TD, p.TH];
            class el {
                get currentTmplContentOrNode() {
                    return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current
                }
                constructor(e, t, n) {
                    this.treeAdapter = t, this.handler = n, this.items = [], this.tagIDs = [], this.stackTop = -1, this.tmplCount = 0, this.currentTagId = p.UNKNOWN, this.current = e
                }
                _indexOf(e) {
                    return this.items.lastIndexOf(e, this.stackTop)
                }
                _isInTemplate() {
                    return this.currentTagId === p.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === h.HTML
                }
                _updateCurrentElement() {
                    this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop]
                }
                push(e, t) {
                    this.stackTop++, this.items[this.stackTop] = e, this.current = e, this.tagIDs[this.stackTop] = t, this.currentTagId = t, this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(e, t, !0)
                }
                pop() {
                    let e = this.current;
                    this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !0)
                }
                replace(e, t) {
                    let n = this._indexOf(e);
                    this.items[n] = t, n === this.stackTop && (this.current = t)
                }
                insertAfter(e, t, n) {
                    let r = this._indexOf(e) + 1;
                    this.items.splice(r, 0, t), this.tagIDs.splice(r, 0, n), this.stackTop++, r === this.stackTop && this._updateCurrentElement(), this.handler.onItemPush(this.current, this.currentTagId, r === this.stackTop)
                }
                popUntilTagNamePopped(e) {
                    let t = this.stackTop + 1;
                    do t = this.tagIDs.lastIndexOf(e, t - 1); while (t > 0 && this.treeAdapter.getNamespaceURI(this.items[t]) !== h.HTML);
                    this.shortenToLength(t < 0 ? 0 : t)
                }
                shortenToLength(e) {
                    for (; this.stackTop >= e;) {
                        let t = this.current;
                        this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(t, this.stackTop < e)
                    }
                }
                popUntilElementPopped(e) {
                    let t = this._indexOf(e);
                    this.shortenToLength(t < 0 ? 0 : t)
                }
                popUntilPopped(e, t) {
                    let n = this._indexOfTagNames(e, t);
                    this.shortenToLength(n < 0 ? 0 : n)
                }
                popUntilNumberedHeaderPopped() {
                    this.popUntilPopped(er, h.HTML)
                }
                popUntilTableCellPopped() {
                    this.popUntilPopped(eo, h.HTML)
                }
                popAllUpToHtmlElement() {
                    this.tmplCount = 0, this.shortenToLength(1)
                }
                _indexOfTagNames(e, t) {
                    for (let n = this.stackTop; n >= 0; n--)
                        if (e.includes(this.tagIDs[n]) && this.treeAdapter.getNamespaceURI(this.items[n]) === t) return n;
                    return -1
                }
                clearBackTo(e, t) {
                    let n = this._indexOfTagNames(e, t);
                    this.shortenToLength(n + 1)
                }
                clearBackToTableContext() {
                    this.clearBackTo(ei, h.HTML)
                }
                clearBackToTableBodyContext() {
                    this.clearBackTo(es, h.HTML)
                }
                clearBackToTableRowContext() {
                    this.clearBackTo(ea, h.HTML)
                }
                remove(e) {
                    let t = this._indexOf(e);
                    t >= 0 && (t === this.stackTop ? this.pop() : (this.items.splice(t, 1), this.tagIDs.splice(t, 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !1)))
                }
                tryPeekProperlyNestedBodyElement() {
                    return this.stackTop >= 1 && this.tagIDs[1] === p.BODY ? this.items[1] : null
                }
                contains(e) {
                    return this._indexOf(e) > -1
                }
                getCommonAncestor(e) {
                    let t = this._indexOf(e) - 1;
                    return t >= 0 ? this.items[t] : null
                }
                isRootHtmlElementCurrent() {
                    return 0 === this.stackTop && this.tagIDs[0] === p.HTML
                }
                hasInScope(e) {
                    for (let t = this.stackTop; t >= 0; t--) {
                        let n = this.tagIDs[t],
                            r = this.treeAdapter.getNamespaceURI(this.items[t]);
                        if (n === e && r === h.HTML) break;
                        if (en.get(n) === r) return !1
                    }
                    return !0
                }
                hasNumberedHeaderInScope() {
                    for (let e = this.stackTop; e >= 0; e--) {
                        let t = this.tagIDs[e],
                            n = this.treeAdapter.getNamespaceURI(this.items[e]);
                        if (G(t) && n === h.HTML) break;
                        if (en.get(t) === n) return !1
                    }
                    return !0
                }
                hasInListItemScope(e) {
                    for (let t = this.stackTop; t >= 0; t--) {
                        let n = this.tagIDs[t],
                            r = this.treeAdapter.getNamespaceURI(this.items[t]);
                        if (n === e && r === h.HTML) break;
                        if ((n === p.UL || n === p.OL) && r === h.HTML || en.get(n) === r) return !1
                    }
                    return !0
                }
                hasInButtonScope(e) {
                    for (let t = this.stackTop; t >= 0; t--) {
                        let n = this.tagIDs[t],
                            r = this.treeAdapter.getNamespaceURI(this.items[t]);
                        if (n === e && r === h.HTML) break;
                        if (n === p.BUTTON && r === h.HTML || en.get(n) === r) return !1
                    }
                    return !0
                }
                hasInTableScope(e) {
                    for (let t = this.stackTop; t >= 0; t--) {
                        let n = this.tagIDs[t];
                        if (this.treeAdapter.getNamespaceURI(this.items[t]) === h.HTML) {
                            if (n === e) return !0;
                            if (n === p.TABLE || n === p.TEMPLATE || n === p.HTML) return !1
                        }
                    }
                    return !0
                }
                hasTableBodyContextInTableScope() {
                    for (let e = this.stackTop; e >= 0; e--) {
                        let t = this.tagIDs[e];
                        if (this.treeAdapter.getNamespaceURI(this.items[e]) === h.HTML) {
                            if (t === p.TBODY || t === p.THEAD || t === p.TFOOT) return !0;
                            if (t === p.TABLE || t === p.HTML) return !1
                        }
                    }
                    return !0
                }
                hasInSelectScope(e) {
                    for (let t = this.stackTop; t >= 0; t--) {
                        let n = this.tagIDs[t];
                        if (this.treeAdapter.getNamespaceURI(this.items[t]) === h.HTML) {
                            if (n === e) return !0;
                            if (n !== p.OPTION && n !== p.OPTGROUP) return !1
                        }
                    }
                    return !0
                }
                generateImpliedEndTags() {
                    for (; ee.has(this.currentTagId);) this.pop()
                }
                generateImpliedEndTagsThoroughly() {
                    for (; et.has(this.currentTagId);) this.pop()
                }
                generateImpliedEndTagsWithExclusion(e) {
                    for (; this.currentTagId !== e && et.has(this.currentTagId);) this.pop()
                }
            }! function(e) {
                e[e.Marker = 0] = "Marker", e[e.Element = 1] = "Element"
            }(A = A || (A = {}));
            let ec = {
                type: A.Marker
            };
            class eE {
                constructor(e) {
                    this.treeAdapter = e, this.entries = [], this.bookmark = null
                }
                _getNoahArkConditionCandidates(e, t) {
                    let n = [],
                        r = t.length,
                        a = this.treeAdapter.getTagName(e),
                        s = this.treeAdapter.getNamespaceURI(e);
                    for (let e = 0; e < this.entries.length; e++) {
                        let t = this.entries[e];
                        if (t.type === A.Marker) break;
                        let {
                            element: i
                        } = t;
                        if (this.treeAdapter.getTagName(i) === a && this.treeAdapter.getNamespaceURI(i) === s) {
                            let t = this.treeAdapter.getAttrList(i);
                            t.length === r && n.push({
                                idx: e,
                                attrs: t
                            })
                        }
                    }
                    return n
                }
                _ensureNoahArkCondition(e) {
                    if (this.entries.length < 3) return;
                    let t = this.treeAdapter.getAttrList(e),
                        n = this._getNoahArkConditionCandidates(e, t);
                    if (n.length < 3) return;
                    let r = new Map(t.map(e => [e.name, e.value])),
                        a = 0;
                    for (let e = 0; e < n.length; e++) {
                        let t = n[e];
                        t.attrs.every(e => r.get(e.name) === e.value) && (a += 1) >= 3 && this.entries.splice(t.idx, 1)
                    }
                }
                insertMarker() {
                    this.entries.unshift(ec)
                }
                pushElement(e, t) {
                    this._ensureNoahArkCondition(e), this.entries.unshift({
                        type: A.Element,
                        element: e,
                        token: t
                    })
                }
                insertElementAfterBookmark(e, t) {
                    let n = this.entries.indexOf(this.bookmark);
                    this.entries.splice(n, 0, {
                        type: A.Element,
                        element: e,
                        token: t
                    })
                }
                removeEntry(e) {
                    let t = this.entries.indexOf(e);
                    t >= 0 && this.entries.splice(t, 1)
                }
                clearToLastMarker() {
                    let e = this.entries.indexOf(ec);
                    e >= 0 ? this.entries.splice(0, e + 1) : this.entries.length = 0
                }
                getElementEntryInScopeWithTagName(e) {
                    let t = this.entries.find(t => t.type === A.Marker || this.treeAdapter.getTagName(t.element) === e);
                    return t && t.type === A.Element ? t : null
                }
                getElementEntry(e) {
                    return this.entries.find(t => t.type === A.Element && t.element === e)
                }
            }

            function eh(e) {
                return {
                    nodeName: "#text",
                    value: e,
                    parentNode: null
                }
            }
            let eu = {
                    createDocument: () => ({
                        nodeName: "#document",
                        mode: T.NO_QUIRKS,
                        childNodes: []
                    }),
                    createDocumentFragment: () => ({
                        nodeName: "#document-fragment",
                        childNodes: []
                    }),
                    createElement: (e, t, n) => ({
                        nodeName: e,
                        tagName: e,
                        attrs: n,
                        namespaceURI: t,
                        childNodes: [],
                        parentNode: null
                    }),
                    createCommentNode: e => ({
                        nodeName: "#comment",
                        data: e,
                        parentNode: null
                    }),
                    appendChild(e, t) {
                        e.childNodes.push(t), t.parentNode = e
                    },
                    insertBefore(e, t, n) {
                        let r = e.childNodes.indexOf(n);
                        e.childNodes.splice(r, 0, t), t.parentNode = e
                    },
                    setTemplateContent(e, t) {
                        e.content = t
                    },
                    getTemplateContent: e => e.content,
                    setDocumentType(e, t, n, r) {
                        let a = e.childNodes.find(e => "#documentType" === e.nodeName);
                        a ? (a.name = t, a.publicId = n, a.systemId = r) : eu.appendChild(e, {
                            nodeName: "#documentType",
                            name: t,
                            publicId: n,
                            systemId: r,
                            parentNode: null
                        })
                    },
                    setDocumentMode(e, t) {
                        e.mode = t
                    },
                    getDocumentMode: e => e.mode,
                    detachNode(e) {
                        if (e.parentNode) {
                            let t = e.parentNode.childNodes.indexOf(e);
                            e.parentNode.childNodes.splice(t, 1), e.parentNode = null
                        }
                    },
                    insertText(e, t) {
                        if (e.childNodes.length > 0) {
                            let n = e.childNodes[e.childNodes.length - 1];
                            if (eu.isTextNode(n)) {
                                n.value += t;
                                return
                            }
                        }
                        eu.appendChild(e, eh(t))
                    },
                    insertTextBefore(e, t, n) {
                        let r = e.childNodes[e.childNodes.indexOf(n) - 1];
                        r && eu.isTextNode(r) ? r.value += t : eu.insertBefore(e, eh(t), n)
                    },
                    adoptAttributes(e, t) {
                        let n = new Set(e.attrs.map(e => e.name));
                        for (let r = 0; r < t.length; r++) n.has(t[r].name) || e.attrs.push(t[r])
                    },
                    getFirstChild: e => e.childNodes[0],
                    getChildNodes: e => e.childNodes,
                    getParentNode: e => e.parentNode,
                    getAttrList: e => e.attrs,
                    getTagName: e => e.tagName,
                    getNamespaceURI: e => e.namespaceURI,
                    getTextNodeContent: e => e.value,
                    getCommentNodeContent: e => e.data,
                    getDocumentTypeNodeName: e => e.name,
                    getDocumentTypeNodePublicId: e => e.publicId,
                    getDocumentTypeNodeSystemId: e => e.systemId,
                    isTextNode: e => "#text" === e.nodeName,
                    isCommentNode: e => "#comment" === e.nodeName,
                    isDocumentTypeNode: e => "#documentType" === e.nodeName,
                    isElementNode: e => Object.prototype.hasOwnProperty.call(e, "tagName"),
                    setNodeSourceCodeLocation(e, t) {
                        e.sourceCodeLocation = t
                    },
                    getNodeSourceCodeLocation: e => e.sourceCodeLocation,
                    updateNodeSourceCodeLocation(e, t) {
                        e.sourceCodeLocation = { ...e.sourceCodeLocation,
                            ...t
                        }
                    }
                },
                eT = "html",
                ed = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"],
                ep = [...ed, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"],
                em = new Set(["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"]),
                eA = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"],
                e_ = [...eA, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"];

            function ef(e, t) {
                return t.some(t => e.startsWith(t))
            }
            let eN = {
                    TEXT_HTML: "text/html",
                    APPLICATION_XML: "application/xhtml+xml"
                },
                eC = new Map(["attributeName", "attributeType", "baseFrequency", "baseProfile", "calcMode", "clipPathUnits", "diffuseConstant", "edgeMode", "filterUnits", "glyphRef", "gradientTransform", "gradientUnits", "kernelMatrix", "kernelUnitLength", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "limitingConeAngle", "markerHeight", "markerUnits", "markerWidth", "maskContentUnits", "maskUnits", "numOctaves", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "refX", "refY", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "specularConstant", "specularExponent", "spreadMethod", "startOffset", "stdDeviation", "stitchTiles", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textLength", "viewBox", "viewTarget", "xChannelSelector", "yChannelSelector", "zoomAndPan"].map(e => [e.toLowerCase(), e])),
                eI = new Map([
                    ["xlink:actuate", {
                        prefix: "xlink",
                        name: "actuate",
                        namespace: h.XLINK
                    }],
                    ["xlink:arcrole", {
                        prefix: "xlink",
                        name: "arcrole",
                        namespace: h.XLINK
                    }],
                    ["xlink:href", {
                        prefix: "xlink",
                        name: "href",
                        namespace: h.XLINK
                    }],
                    ["xlink:role", {
                        prefix: "xlink",
                        name: "role",
                        namespace: h.XLINK
                    }],
                    ["xlink:show", {
                        prefix: "xlink",
                        name: "show",
                        namespace: h.XLINK
                    }],
                    ["xlink:title", {
                        prefix: "xlink",
                        name: "title",
                        namespace: h.XLINK
                    }],
                    ["xlink:type", {
                        prefix: "xlink",
                        name: "type",
                        namespace: h.XLINK
                    }],
                    ["xml:base", {
                        prefix: "xml",
                        name: "base",
                        namespace: h.XML
                    }],
                    ["xml:lang", {
                        prefix: "xml",
                        name: "lang",
                        namespace: h.XML
                    }],
                    ["xml:space", {
                        prefix: "xml",
                        name: "space",
                        namespace: h.XML
                    }],
                    ["xmlns", {
                        prefix: "",
                        name: "xmlns",
                        namespace: h.XMLNS
                    }],
                    ["xmlns:xlink", {
                        prefix: "xmlns",
                        name: "xlink",
                        namespace: h.XMLNS
                    }]
                ]),
                eS = new Map(["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "textPath"].map(e => [e.toLowerCase(), e])),
                eg = new Set([p.B, p.BIG, p.BLOCKQUOTE, p.BODY, p.BR, p.CENTER, p.CODE, p.DD, p.DIV, p.DL, p.DT, p.EM, p.EMBED, p.H1, p.H2, p.H3, p.H4, p.H5, p.H6, p.HEAD, p.HR, p.I, p.IMG, p.LI, p.LISTING, p.MENU, p.META, p.NOBR, p.OL, p.P, p.PRE, p.RUBY, p.S, p.SMALL, p.SPAN, p.STRONG, p.STRIKE, p.SUB, p.SUP, p.TABLE, p.TT, p.U, p.UL, p.VAR]);

            function eR(e) {
                for (let t = 0; t < e.attrs.length; t++)
                    if ("definitionurl" === e.attrs[t].name) {
                        e.attrs[t].name = "definitionURL";
                        break
                    }
            }

            function eD(e) {
                for (let t = 0; t < e.attrs.length; t++) {
                    let n = eC.get(e.attrs[t].name);
                    null != n && (e.attrs[t].name = n)
                }
            }

            function eO(e) {
                for (let t = 0; t < e.attrs.length; t++) {
                    let n = eI.get(e.attrs[t].name);
                    n && (e.attrs[t].prefix = n.prefix, e.attrs[t].name = n.name, e.attrs[t].namespace = n.namespace)
                }
            }! function(e) {
                e[e.INITIAL = 0] = "INITIAL", e[e.BEFORE_HTML = 1] = "BEFORE_HTML", e[e.BEFORE_HEAD = 2] = "BEFORE_HEAD", e[e.IN_HEAD = 3] = "IN_HEAD", e[e.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", e[e.AFTER_HEAD = 5] = "AFTER_HEAD", e[e.IN_BODY = 6] = "IN_BODY", e[e.TEXT = 7] = "TEXT", e[e.IN_TABLE = 8] = "IN_TABLE", e[e.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", e[e.IN_CAPTION = 10] = "IN_CAPTION", e[e.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", e[e.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", e[e.IN_ROW = 13] = "IN_ROW", e[e.IN_CELL = 14] = "IN_CELL", e[e.IN_SELECT = 15] = "IN_SELECT", e[e.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", e[e.IN_TEMPLATE = 17] = "IN_TEMPLATE", e[e.AFTER_BODY = 18] = "AFTER_BODY", e[e.IN_FRAMESET = 19] = "IN_FRAMESET", e[e.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", e[e.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", e[e.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET"
            }(_ || (_ = {}));
            let eL = {
                    startLine: -1,
                    startCol: -1,
                    startOffset: -1,
                    endLine: -1,
                    endCol: -1,
                    endOffset: -1
                },
                eb = new Set([p.TABLE, p.TBODY, p.TFOOT, p.THEAD, p.TR]),
                ek = {
                    scriptingEnabled: !0,
                    sourceCodeLocationInfo: !1,
                    treeAdapter: eu,
                    onParseError: null
                };
            class eM {
                constructor(e, t, n = null, r = null) {
                    this.fragmentContext = n, this.scriptHandler = r, this.currentToken = null, this.stopped = !1, this.insertionMode = _.INITIAL, this.originalInsertionMode = _.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = !1, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1, this.options = { ...ek,
                        ...e
                    }, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = !0), this.document = null != t ? t : this.treeAdapter.createDocument(), this.tokenizer = new $(this.options, this), this.activeFormattingElements = new eE(this.treeAdapter), this.fragmentContextID = n ? F(this.treeAdapter.getTagName(n)) : p.UNKNOWN, this._setContextModes(null != n ? n : this.document, this.fragmentContextID), this.openElements = new el(this.document, this.treeAdapter, this)
                }
                static parse(e, t) {
                    let n = new this(t);
                    return n.tokenizer.write(e, !0), n.document
                }
                static getFragmentParser(e, t) {
                    let n = { ...ek,
                        ...t
                    };
                    null != e || (e = n.treeAdapter.createElement(d.TEMPLATE, h.HTML, []));
                    let r = n.treeAdapter.createElement("documentmock", h.HTML, []),
                        a = new this(n, r, e);
                    return a.fragmentContextID === p.TEMPLATE && a.tmplInsertionModeStack.unshift(_.IN_TEMPLATE), a._initTokenizerForFragmentParsing(), a._insertFakeRootElement(), a._resetInsertionMode(), a._findFormInFragmentContext(), a
                }
                getFragment() {
                    let e = this.treeAdapter.getFirstChild(this.document),
                        t = this.treeAdapter.createDocumentFragment();
                    return this._adoptNodes(e, t), t
                }
                _err(e, t, n) {
                    var r;
                    if (!this.onParseError) return;
                    let a = null != (r = e.location) ? r : eL,
                        s = {
                            code: t,
                            startLine: a.startLine,
                            startCol: a.startCol,
                            startOffset: a.startOffset,
                            endLine: n ? a.startLine : a.endLine,
                            endCol: n ? a.startCol : a.endCol,
                            endOffset: n ? a.startOffset : a.endOffset
                        };
                    this.onParseError(s)
                }
                onItemPush(e, t, n) {
                    var r, a;
                    null == (a = (r = this.treeAdapter).onItemPush) || a.call(r, e), n && this.openElements.stackTop > 0 && this._setContextModes(e, t)
                }
                onItemPop(e, t) {
                    var n, r;
                    if (this.options.sourceCodeLocationInfo && this._setEndLocation(e, this.currentToken), null == (r = (n = this.treeAdapter).onItemPop) || r.call(n, e, this.openElements.current), t) {
                        let e, t;
                        0 === this.openElements.stackTop && this.fragmentContext ? (e = this.fragmentContext, t = this.fragmentContextID) : {
                            current: e,
                            currentTagId: t
                        } = this.openElements, this._setContextModes(e, t)
                    }
                }
                _setContextModes(e, t) {
                    let n = e === this.document || this.treeAdapter.getNamespaceURI(e) === h.HTML;
                    this.currentNotInHTML = !n, this.tokenizer.inForeignNode = !n && !this._isIntegrationPoint(t, e)
                }
                _switchToTextParsing(e, t) {
                    this._insertElement(e, h.HTML), this.tokenizer.state = t, this.originalInsertionMode = this.insertionMode, this.insertionMode = _.TEXT
                }
                switchToPlaintextParsing() {
                    this.insertionMode = _.TEXT, this.originalInsertionMode = _.IN_BODY, this.tokenizer.state = W.PLAINTEXT
                }
                _getAdjustedCurrentElement() {
                    return 0 === this.openElements.stackTop && this.fragmentContext ? this.fragmentContext : this.openElements.current
                }
                _findFormInFragmentContext() {
                    let e = this.fragmentContext;
                    for (; e;) {
                        if (this.treeAdapter.getTagName(e) === d.FORM) {
                            this.formElement = e;
                            break
                        }
                        e = this.treeAdapter.getParentNode(e)
                    }
                }
                _initTokenizerForFragmentParsing() {
                    if (this.fragmentContext && this.treeAdapter.getNamespaceURI(this.fragmentContext) === h.HTML) switch (this.fragmentContextID) {
                        case p.TITLE:
                        case p.TEXTAREA:
                            this.tokenizer.state = W.RCDATA;
                            break;
                        case p.STYLE:
                        case p.XMP:
                        case p.IFRAME:
                        case p.NOEMBED:
                        case p.NOFRAMES:
                        case p.NOSCRIPT:
                            this.tokenizer.state = W.RAWTEXT;
                            break;
                        case p.SCRIPT:
                            this.tokenizer.state = W.SCRIPT_DATA;
                            break;
                        case p.PLAINTEXT:
                            this.tokenizer.state = W.PLAINTEXT
                    }
                }
                _setDocumentType(e) {
                    let t = e.name || "",
                        n = e.publicId || "",
                        r = e.systemId || "";
                    if (this.treeAdapter.setDocumentType(this.document, t, n, r), e.location) {
                        let t = this.treeAdapter.getChildNodes(this.document).find(e => this.treeAdapter.isDocumentTypeNode(e));
                        t && this.treeAdapter.setNodeSourceCodeLocation(t, e.location)
                    }
                }
                _attachElementToTree(e, t) {
                    if (this.options.sourceCodeLocationInfo) {
                        let n = t && { ...t,
                            startTag: t
                        };
                        this.treeAdapter.setNodeSourceCodeLocation(e, n)
                    }
                    if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(e);
                    else {
                        let t = this.openElements.currentTmplContentOrNode;
                        this.treeAdapter.appendChild(t, e)
                    }
                }
                _appendElement(e, t) {
                    let n = this.treeAdapter.createElement(e.tagName, t, e.attrs);
                    this._attachElementToTree(n, e.location)
                }
                _insertElement(e, t) {
                    let n = this.treeAdapter.createElement(e.tagName, t, e.attrs);
                    this._attachElementToTree(n, e.location), this.openElements.push(n, e.tagID)
                }
                _insertFakeElement(e, t) {
                    let n = this.treeAdapter.createElement(e, h.HTML, []);
                    this._attachElementToTree(n, null), this.openElements.push(n, t)
                }
                _insertTemplate(e) {
                    let t = this.treeAdapter.createElement(e.tagName, h.HTML, e.attrs),
                        n = this.treeAdapter.createDocumentFragment();
                    this.treeAdapter.setTemplateContent(t, n), this._attachElementToTree(t, e.location), this.openElements.push(t, e.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, null)
                }
                _insertFakeRootElement() {
                    let e = this.treeAdapter.createElement(d.HTML, h.HTML, []);
                    this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(e, null), this.treeAdapter.appendChild(this.openElements.current, e), this.openElements.push(e, p.HTML)
                }
                _appendCommentNode(e, t) {
                    let n = this.treeAdapter.createCommentNode(e.data);
                    this.treeAdapter.appendChild(t, n), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, e.location)
                }
                _insertCharacters(e) {
                    let t, n;
                    if (this._shouldFosterParentOnInsertion() ? ({
                            parent: t,
                            beforeElement: n
                        } = this._findFosterParentingLocation(), n ? this.treeAdapter.insertTextBefore(t, e.chars, n) : this.treeAdapter.insertText(t, e.chars)) : (t = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(t, e.chars)), !e.location) return;
                    let r = this.treeAdapter.getChildNodes(t),
                        a = n ? r.lastIndexOf(n) : r.length,
                        s = r[a - 1];
                    if (this.treeAdapter.getNodeSourceCodeLocation(s)) {
                        let {
                            endLine: t,
                            endCol: n,
                            endOffset: r
                        } = e.location;
                        this.treeAdapter.updateNodeSourceCodeLocation(s, {
                            endLine: t,
                            endCol: n,
                            endOffset: r
                        })
                    } else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(s, e.location)
                }
                _adoptNodes(e, t) {
                    for (let n = this.treeAdapter.getFirstChild(e); n; n = this.treeAdapter.getFirstChild(e)) this.treeAdapter.detachNode(n), this.treeAdapter.appendChild(t, n)
                }
                _setEndLocation(e, t) {
                    if (this.treeAdapter.getNodeSourceCodeLocation(e) && t.location) {
                        let n = t.location,
                            r = this.treeAdapter.getTagName(e),
                            a = t.type === s.END_TAG && r === t.tagName ? {
                                endTag: { ...n
                                },
                                endLine: n.endLine,
                                endCol: n.endCol,
                                endOffset: n.endOffset
                            } : {
                                endLine: n.startLine,
                                endCol: n.startCol,
                                endOffset: n.startOffset
                            };
                        this.treeAdapter.updateNodeSourceCodeLocation(e, a)
                    }
                }
                shouldProcessStartTagTokenInForeignContent(e) {
                    let t, n;
                    return !!this.currentNotInHTML && (0 === this.openElements.stackTop && this.fragmentContext ? (t = this.fragmentContext, n = this.fragmentContextID) : {
                        current: t,
                        currentTagId: n
                    } = this.openElements, (e.tagID !== p.SVG || this.treeAdapter.getTagName(t) !== d.ANNOTATION_XML || this.treeAdapter.getNamespaceURI(t) !== h.MATHML) && (this.tokenizer.inForeignNode || (e.tagID === p.MGLYPH || e.tagID === p.MALIGNMARK) && !this._isIntegrationPoint(n, t, h.HTML)))
                }
                _processToken(e) {
                    switch (e.type) {
                        case s.CHARACTER:
                            this.onCharacter(e);
                            break;
                        case s.NULL_CHARACTER:
                            this.onNullCharacter(e);
                            break;
                        case s.COMMENT:
                            this.onComment(e);
                            break;
                        case s.DOCTYPE:
                            this.onDoctype(e);
                            break;
                        case s.START_TAG:
                            this._processStartTag(e);
                            break;
                        case s.END_TAG:
                            this.onEndTag(e);
                            break;
                        case s.EOF:
                            this.onEof(e);
                            break;
                        case s.WHITESPACE_CHARACTER:
                            this.onWhitespaceCharacter(e)
                    }
                }
                _isIntegrationPoint(e, t, n) {
                    let r = this.treeAdapter.getNamespaceURI(t),
                        a = this.treeAdapter.getAttrList(t);
                    return (!n || n === h.HTML) && function(e, t, n) {
                        if (t === h.MATHML && e === p.ANNOTATION_XML) {
                            for (let e = 0; e < n.length; e++)
                                if (n[e].name === u.ENCODING) {
                                    let t = n[e].value.toLowerCase();
                                    return t === eN.TEXT_HTML || t === eN.APPLICATION_XML
                                }
                        }
                        return t === h.SVG && (e === p.FOREIGN_OBJECT || e === p.DESC || e === p.TITLE)
                    }(e, r, a) || (!n || n === h.MATHML) && r === h.MATHML && (e === p.MI || e === p.MO || e === p.MN || e === p.MS || e === p.MTEXT)
                }
                _reconstructActiveFormattingElements() {
                    let e = this.activeFormattingElements.entries.length;
                    if (e) {
                        let t = this.activeFormattingElements.entries.findIndex(e => e.type === A.Marker || this.openElements.contains(e.element)),
                            n = t < 0 ? e - 1 : t - 1;
                        for (let e = n; e >= 0; e--) {
                            let t = this.activeFormattingElements.entries[e];
                            this._insertElement(t.token, this.treeAdapter.getNamespaceURI(t.element)), t.element = this.openElements.current
                        }
                    }
                }
                _closeTableCell() {
                    this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = _.IN_ROW
                }
                _closePElement() {
                    this.openElements.generateImpliedEndTagsWithExclusion(p.P), this.openElements.popUntilTagNamePopped(p.P)
                }
                _resetInsertionMode() {
                    for (let e = this.openElements.stackTop; e >= 0; e--) switch (0 === e && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[e]) {
                        case p.TR:
                            this.insertionMode = _.IN_ROW;
                            return;
                        case p.TBODY:
                        case p.THEAD:
                        case p.TFOOT:
                            this.insertionMode = _.IN_TABLE_BODY;
                            return;
                        case p.CAPTION:
                            this.insertionMode = _.IN_CAPTION;
                            return;
                        case p.COLGROUP:
                            this.insertionMode = _.IN_COLUMN_GROUP;
                            return;
                        case p.TABLE:
                            this.insertionMode = _.IN_TABLE;
                            return;
                        case p.BODY:
                            this.insertionMode = _.IN_BODY;
                            return;
                        case p.FRAMESET:
                            this.insertionMode = _.IN_FRAMESET;
                            return;
                        case p.SELECT:
                            return void this._resetInsertionModeForSelect(e);
                        case p.TEMPLATE:
                            this.insertionMode = this.tmplInsertionModeStack[0];
                            return;
                        case p.HTML:
                            this.insertionMode = this.headElement ? _.AFTER_HEAD : _.BEFORE_HEAD;
                            return;
                        case p.TD:
                        case p.TH:
                            if (e > 0) {
                                this.insertionMode = _.IN_CELL;
                                return
                            }
                            break;
                        case p.HEAD:
                            if (e > 0) {
                                this.insertionMode = _.IN_HEAD;
                                return
                            }
                    }
                    this.insertionMode = _.IN_BODY
                }
                _resetInsertionModeForSelect(e) {
                    if (e > 0)
                        for (let t = e - 1; t > 0; t--) {
                            let e = this.openElements.tagIDs[t];
                            if (e === p.TEMPLATE) break;
                            if (e === p.TABLE) {
                                this.insertionMode = _.IN_SELECT_IN_TABLE;
                                return
                            }
                        }
                    this.insertionMode = _.IN_SELECT
                }
                _isElementCausesFosterParenting(e) {
                    return eb.has(e)
                }
                _shouldFosterParentOnInsertion() {
                    return this.fosterParentingEnabled && this._isElementCausesFosterParenting(this.openElements.currentTagId)
                }
                _findFosterParentingLocation() {
                    for (let e = this.openElements.stackTop; e >= 0; e--) {
                        let t = this.openElements.items[e];
                        switch (this.openElements.tagIDs[e]) {
                            case p.TEMPLATE:
                                if (this.treeAdapter.getNamespaceURI(t) === h.HTML) return {
                                    parent: this.treeAdapter.getTemplateContent(t),
                                    beforeElement: null
                                };
                                break;
                            case p.TABLE:
                                {
                                    let n = this.treeAdapter.getParentNode(t);
                                    if (n) return {
                                        parent: n,
                                        beforeElement: t
                                    };
                                    return {
                                        parent: this.openElements.items[e - 1],
                                        beforeElement: null
                                    }
                                }
                        }
                    }
                    return {
                        parent: this.openElements.items[0],
                        beforeElement: null
                    }
                }
                _fosterParentElement(e) {
                    let t = this._findFosterParentingLocation();
                    t.beforeElement ? this.treeAdapter.insertBefore(t.parent, e, t.beforeElement) : this.treeAdapter.appendChild(t.parent, e)
                }
                _isSpecialElement(e, t) {
                    return v[this.treeAdapter.getNamespaceURI(e)].has(t)
                }
                onCharacter(e) {
                    if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
                        var t, n;
                        return void(t = this, n = e, t._insertCharacters(n), t.framesetOk = !1)
                    }
                    switch (this.insertionMode) {
                        case _.INITIAL:
                            eH(this, e);
                            break;
                        case _.BEFORE_HTML:
                            eU(this, e);
                            break;
                        case _.BEFORE_HEAD:
                            eF(this, e);
                            break;
                        case _.IN_HEAD:
                            eG(this, e);
                            break;
                        case _.IN_HEAD_NO_SCRIPT:
                            ex(this, e);
                            break;
                        case _.AFTER_HEAD:
                            eY(this, e);
                            break;
                        case _.IN_BODY:
                        case _.IN_CAPTION:
                        case _.IN_CELL:
                        case _.IN_TEMPLATE:
                            eQ(this, e);
                            break;
                        case _.TEXT:
                        case _.IN_SELECT:
                        case _.IN_SELECT_IN_TABLE:
                            this._insertCharacters(e);
                            break;
                        case _.IN_TABLE:
                        case _.IN_TABLE_BODY:
                        case _.IN_ROW:
                            e0(this, e);
                            break;
                        case _.IN_TABLE_TEXT:
                            e8(this, e);
                            break;
                        case _.IN_COLUMN_GROUP:
                            e9(this, e);
                            break;
                        case _.AFTER_BODY:
                            tl(this, e);
                            break;
                        case _.AFTER_AFTER_BODY:
                            tc(this, e)
                    }
                }
                onNullCharacter(e) {
                    if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
                        var t, n;
                        return void(t = this, (n = e).chars = "�", t._insertCharacters(n))
                    }
                    switch (this.insertionMode) {
                        case _.INITIAL:
                            eH(this, e);
                            break;
                        case _.BEFORE_HTML:
                            eU(this, e);
                            break;
                        case _.BEFORE_HEAD:
                            eF(this, e);
                            break;
                        case _.IN_HEAD:
                            eG(this, e);
                            break;
                        case _.IN_HEAD_NO_SCRIPT:
                            ex(this, e);
                            break;
                        case _.AFTER_HEAD:
                            eY(this, e);
                            break;
                        case _.TEXT:
                            this._insertCharacters(e);
                            break;
                        case _.IN_TABLE:
                        case _.IN_TABLE_BODY:
                        case _.IN_ROW:
                            e0(this, e);
                            break;
                        case _.IN_COLUMN_GROUP:
                            e9(this, e);
                            break;
                        case _.AFTER_BODY:
                            tl(this, e);
                            break;
                        case _.AFTER_AFTER_BODY:
                            tc(this, e)
                    }
                }
                onComment(e) {
                    var t, n, r, a;
                    if (this.skipNextNewLine = !1, this.currentNotInHTML) return void ey(this, e);
                    switch (this.insertionMode) {
                        case _.INITIAL:
                        case _.BEFORE_HTML:
                        case _.BEFORE_HEAD:
                        case _.IN_HEAD:
                        case _.IN_HEAD_NO_SCRIPT:
                        case _.AFTER_HEAD:
                        case _.IN_BODY:
                        case _.IN_TABLE:
                        case _.IN_CAPTION:
                        case _.IN_COLUMN_GROUP:
                        case _.IN_TABLE_BODY:
                        case _.IN_ROW:
                        case _.IN_CELL:
                        case _.IN_SELECT:
                        case _.IN_SELECT_IN_TABLE:
                        case _.IN_TEMPLATE:
                        case _.IN_FRAMESET:
                        case _.AFTER_FRAMESET:
                            ey(this, e);
                            break;
                        case _.IN_TABLE_TEXT:
                            e4(this, e);
                            break;
                        case _.AFTER_BODY:
                            t = this, n = e, t._appendCommentNode(n, t.openElements.items[0]);
                            break;
                        case _.AFTER_AFTER_BODY:
                        case _.AFTER_AFTER_FRAMESET:
                            r = this, a = e, r._appendCommentNode(a, r.document)
                    }
                }
                onDoctype(e) {
                    switch (this.skipNextNewLine = !1, this.insertionMode) {
                        case _.INITIAL:
                            ! function(e, t) {
                                e._setDocumentType(t);
                                let n = t.forceQuirks ? T.QUIRKS : function(e) {
                                    if (e.name !== eT) return T.QUIRKS;
                                    let {
                                        systemId: t
                                    } = e;
                                    if (t && "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd" === t.toLowerCase()) return T.QUIRKS;
                                    let {
                                        publicId: n
                                    } = e;
                                    if (null !== n) {
                                        if (n = n.toLowerCase(), em.has(n)) return T.QUIRKS;
                                        let e = null === t ? ep : ed;
                                        if (ef(n, e)) return T.QUIRKS;
                                        if (ef(n, e = null === t ? eA : e_)) return T.LIMITED_QUIRKS
                                    }
                                    return T.NO_QUIRKS
                                }(t);
                                (t.name !== eT || null !== t.publicId || null !== t.systemId && "about:legacy-compat" !== t.systemId) && e._err(t, a.nonConformingDoctype), e.treeAdapter.setDocumentMode(e.document, n), e.insertionMode = _.BEFORE_HTML
                            }(this, e);
                            break;
                        case _.BEFORE_HEAD:
                        case _.IN_HEAD:
                        case _.IN_HEAD_NO_SCRIPT:
                        case _.AFTER_HEAD:
                            this._err(e, a.misplacedDoctype);
                            break;
                        case _.IN_TABLE_TEXT:
                            e4(this, e)
                    }
                }
                onStartTag(e) {
                    this.skipNextNewLine = !1, this.currentToken = e, this._processStartTag(e), e.selfClosing && !e.ackSelfClosing && this._err(e, a.nonVoidHtmlElementStartTagWithTrailingSolidus)
                }
                _processStartTag(e) {
                    this.shouldProcessStartTagTokenInForeignContent(e) ? function(e, t) {
                        if (function(e) {
                                let t = e.tagID;
                                return t === p.FONT && e.attrs.some(({
                                    name: e
                                }) => e === u.COLOR || e === u.SIZE || e === u.FACE) || eg.has(t)
                            }(t)) tE(e), e._startTagOutsideForeignContent(t);
                        else {
                            let n = e._getAdjustedCurrentElement(),
                                r = e.treeAdapter.getNamespaceURI(n);
                            if (r === h.MATHML) eR(t);
                            else if (r === h.SVG) {
                                let e = eS.get(t.tagName);
                                null != e && (t.tagName = e, t.tagID = F(t.tagName)), eD(t)
                            }
                            eO(t), t.selfClosing ? e._appendElement(t, r) : e._insertElement(t, r), t.ackSelfClosing = !0
                        }
                    }(this, e) : this._startTagOutsideForeignContent(e)
                }
                _startTagOutsideForeignContent(e) {
                    switch (this.insertionMode) {
                        case _.INITIAL:
                            eH(this, e);
                            break;
                        case _.BEFORE_HTML:
                            t = this, (n = e).tagID === p.HTML ? (t._insertElement(n, h.HTML), t.insertionMode = _.BEFORE_HEAD) : eU(t, n);
                            break;
                        case _.BEFORE_HEAD:
                            var t, n, r, s, i, o, l = this,
                                c = e;
                            switch (c.tagID) {
                                case p.HTML:
                                    ej(l, c);
                                    break;
                                case p.HEAD:
                                    l._insertElement(c, h.HTML), l.headElement = l.openElements.current, l.insertionMode = _.IN_HEAD;
                                    break;
                                default:
                                    eF(l, c)
                            }
                            break;
                        case _.IN_HEAD:
                            ew(this, e);
                            break;
                        case _.IN_HEAD_NO_SCRIPT:
                            var E = this,
                                u = e;
                            switch (u.tagID) {
                                case p.HTML:
                                    ej(E, u);
                                    break;
                                case p.BASEFONT:
                                case p.BGSOUND:
                                case p.HEAD:
                                case p.LINK:
                                case p.META:
                                case p.NOFRAMES:
                                case p.STYLE:
                                    ew(E, u);
                                    break;
                                case p.NOSCRIPT:
                                    E._err(u, a.nestedNoscriptInHead);
                                    break;
                                default:
                                    ex(E, u)
                            }
                            break;
                        case _.AFTER_HEAD:
                            var T = this,
                                d = e;
                            switch (d.tagID) {
                                case p.HTML:
                                    ej(T, d);
                                    break;
                                case p.BODY:
                                    T._insertElement(d, h.HTML), T.framesetOk = !1, T.insertionMode = _.IN_BODY;
                                    break;
                                case p.FRAMESET:
                                    T._insertElement(d, h.HTML), T.insertionMode = _.IN_FRAMESET;
                                    break;
                                case p.BASE:
                                case p.BASEFONT:
                                case p.BGSOUND:
                                case p.LINK:
                                case p.META:
                                case p.NOFRAMES:
                                case p.SCRIPT:
                                case p.STYLE:
                                case p.TEMPLATE:
                                case p.TITLE:
                                    T._err(d, a.abandonedHeadElementChild), T.openElements.push(T.headElement, p.HEAD), ew(T, d), T.openElements.remove(T.headElement);
                                    break;
                                case p.HEAD:
                                    T._err(d, a.misplacedStartTagForHeadElement);
                                    break;
                                default:
                                    eY(T, d)
                            }
                            break;
                        case _.IN_BODY:
                            ej(this, e);
                            break;
                        case _.IN_TABLE:
                            e1(this, e);
                            break;
                        case _.IN_TABLE_TEXT:
                            e4(this, e);
                            break;
                        case _.IN_CAPTION:
                            var m = this,
                                A = e;
                            let f = A.tagID;
                            e6.has(f) ? m.openElements.hasInTableScope(p.CAPTION) && (m.openElements.generateImpliedEndTags(), m.openElements.popUntilTagNamePopped(p.CAPTION), m.activeFormattingElements.clearToLastMarker(), m.insertionMode = _.IN_TABLE, e1(m, A)) : ej(m, A);
                            break;
                        case _.IN_COLUMN_GROUP:
                            e7(this, e);
                            break;
                        case _.IN_TABLE_BODY:
                            te(this, e);
                            break;
                        case _.IN_ROW:
                            tn(this, e);
                            break;
                        case _.IN_CELL:
                            var N = this,
                                C = e;
                            let I = C.tagID;
                            e6.has(I) ? (N.openElements.hasInTableScope(p.TD) || N.openElements.hasInTableScope(p.TH)) && (N._closeTableCell(), tn(N, C)) : ej(N, C);
                            break;
                        case _.IN_SELECT:
                            ta(this, e);
                            break;
                        case _.IN_SELECT_IN_TABLE:
                            var S = this,
                                g = e;
                            let R = g.tagID;
                            R === p.CAPTION || R === p.TABLE || R === p.TBODY || R === p.TFOOT || R === p.THEAD || R === p.TR || R === p.TD || R === p.TH ? (S.openElements.popUntilTagNamePopped(p.SELECT), S._resetInsertionMode(), S._processStartTag(g)) : ta(S, g);
                            break;
                        case _.IN_TEMPLATE:
                            var D = this,
                                O = e;
                            switch (O.tagID) {
                                case p.BASE:
                                case p.BASEFONT:
                                case p.BGSOUND:
                                case p.LINK:
                                case p.META:
                                case p.NOFRAMES:
                                case p.SCRIPT:
                                case p.STYLE:
                                case p.TEMPLATE:
                                case p.TITLE:
                                    ew(D, O);
                                    break;
                                case p.CAPTION:
                                case p.COLGROUP:
                                case p.TBODY:
                                case p.TFOOT:
                                case p.THEAD:
                                    D.tmplInsertionModeStack[0] = _.IN_TABLE, D.insertionMode = _.IN_TABLE, e1(D, O);
                                    break;
                                case p.COL:
                                    D.tmplInsertionModeStack[0] = _.IN_COLUMN_GROUP, D.insertionMode = _.IN_COLUMN_GROUP, e7(D, O);
                                    break;
                                case p.TR:
                                    D.tmplInsertionModeStack[0] = _.IN_TABLE_BODY, D.insertionMode = _.IN_TABLE_BODY, te(D, O);
                                    break;
                                case p.TD:
                                case p.TH:
                                    D.tmplInsertionModeStack[0] = _.IN_ROW, D.insertionMode = _.IN_ROW, tn(D, O);
                                    break;
                                default:
                                    D.tmplInsertionModeStack[0] = _.IN_BODY, D.insertionMode = _.IN_BODY, ej(D, O)
                            }
                            break;
                        case _.AFTER_BODY:
                            r = this, (s = e).tagID === p.HTML ? ej(r, s) : tl(r, s);
                            break;
                        case _.IN_FRAMESET:
                            var L = this,
                                b = e;
                            switch (b.tagID) {
                                case p.HTML:
                                    ej(L, b);
                                    break;
                                case p.FRAMESET:
                                    L._insertElement(b, h.HTML);
                                    break;
                                case p.FRAME:
                                    L._appendElement(b, h.HTML), b.ackSelfClosing = !0;
                                    break;
                                case p.NOFRAMES:
                                    ew(L, b)
                            }
                            break;
                        case _.AFTER_FRAMESET:
                            var k = this,
                                M = e;
                            switch (M.tagID) {
                                case p.HTML:
                                    ej(k, M);
                                    break;
                                case p.NOFRAMES:
                                    ew(k, M)
                            }
                            break;
                        case _.AFTER_AFTER_BODY:
                            i = this, (o = e).tagID === p.HTML ? ej(i, o) : tc(i, o);
                            break;
                        case _.AFTER_AFTER_FRAMESET:
                            var P = this,
                                y = e;
                            switch (y.tagID) {
                                case p.HTML:
                                    ej(P, y);
                                    break;
                                case p.NOFRAMES:
                                    ew(P, y)
                            }
                    }
                }
                onEndTag(e) {
                    this.skipNextNewLine = !1, this.currentToken = e, this.currentNotInHTML ? function(e, t) {
                        if (t.tagID === p.P || t.tagID === p.BR) {
                            tE(e), e._endTagOutsideForeignContent(t);
                            return
                        }
                        for (let n = e.openElements.stackTop; n > 0; n--) {
                            let r = e.openElements.items[n];
                            if (e.treeAdapter.getNamespaceURI(r) === h.HTML) {
                                e._endTagOutsideForeignContent(t);
                                break
                            }
                            let a = e.treeAdapter.getTagName(r);
                            if (a.toLowerCase() === t.tagName) {
                                t.tagName = a, e.openElements.shortenToLength(n);
                                break
                            }
                        }
                    }(this, e) : this._endTagOutsideForeignContent(e)
                }
                _endTagOutsideForeignContent(e) {
                    switch (this.insertionMode) {
                        case _.INITIAL:
                            eH(this, e);
                            break;
                        case _.BEFORE_HTML:
                            var t, n, r, s, i, o, l = this,
                                c = e;
                            let E = c.tagID;
                            (E === p.HTML || E === p.HEAD || E === p.BODY || E === p.BR) && eU(l, c);
                            break;
                        case _.BEFORE_HEAD:
                            var h = this,
                                u = e;
                            let T = u.tagID;
                            T === p.HEAD || T === p.BODY || T === p.HTML || T === p.BR ? eF(h, u) : h._err(u, a.endTagWithoutMatchingOpenElement);
                            break;
                        case _.IN_HEAD:
                            var d = this,
                                m = e;
                            switch (m.tagID) {
                                case p.HEAD:
                                    d.openElements.pop(), d.insertionMode = _.AFTER_HEAD;
                                    break;
                                case p.BODY:
                                case p.BR:
                                case p.HTML:
                                    eG(d, m);
                                    break;
                                case p.TEMPLATE:
                                    ev(d, m);
                                    break;
                                default:
                                    d._err(m, a.endTagWithoutMatchingOpenElement)
                            }
                            break;
                        case _.IN_HEAD_NO_SCRIPT:
                            var A = this,
                                f = e;
                            switch (f.tagID) {
                                case p.NOSCRIPT:
                                    A.openElements.pop(), A.insertionMode = _.IN_HEAD;
                                    break;
                                case p.BR:
                                    ex(A, f);
                                    break;
                                default:
                                    A._err(f, a.endTagWithoutMatchingOpenElement)
                            }
                            break;
                        case _.AFTER_HEAD:
                            var N = this,
                                C = e;
                            switch (C.tagID) {
                                case p.BODY:
                                case p.HTML:
                                case p.BR:
                                    eY(N, C);
                                    break;
                                case p.TEMPLATE:
                                    ev(N, C);
                                    break;
                                default:
                                    N._err(C, a.endTagWithoutMatchingOpenElement)
                            }
                            break;
                        case _.IN_BODY:
                            eZ(this, e);
                            break;
                        case _.TEXT:
                            t = this, e.tagID === p.SCRIPT && (null == (n = t.scriptHandler) || n.call(t, t.openElements.current)), t.openElements.pop(), t.insertionMode = t.originalInsertionMode;
                            break;
                        case _.IN_TABLE:
                            e3(this, e);
                            break;
                        case _.IN_TABLE_TEXT:
                            e4(this, e);
                            break;
                        case _.IN_CAPTION:
                            var I = this,
                                S = e;
                            let g = S.tagID;
                            switch (g) {
                                case p.CAPTION:
                                case p.TABLE:
                                    I.openElements.hasInTableScope(p.CAPTION) && (I.openElements.generateImpliedEndTags(), I.openElements.popUntilTagNamePopped(p.CAPTION), I.activeFormattingElements.clearToLastMarker(), I.insertionMode = _.IN_TABLE, g === p.TABLE && e3(I, S));
                                    break;
                                case p.BODY:
                                case p.COL:
                                case p.COLGROUP:
                                case p.HTML:
                                case p.TBODY:
                                case p.TD:
                                case p.TFOOT:
                                case p.TH:
                                case p.THEAD:
                                case p.TR:
                                    break;
                                default:
                                    eZ(I, S)
                            }
                            break;
                        case _.IN_COLUMN_GROUP:
                            var R = this,
                                D = e;
                            switch (D.tagID) {
                                case p.COLGROUP:
                                    R.openElements.currentTagId === p.COLGROUP && (R.openElements.pop(), R.insertionMode = _.IN_TABLE);
                                    break;
                                case p.TEMPLATE:
                                    ev(R, D);
                                    break;
                                case p.COL:
                                    break;
                                default:
                                    e9(R, D)
                            }
                            break;
                        case _.IN_TABLE_BODY:
                            tt(this, e);
                            break;
                        case _.IN_ROW:
                            tr(this, e);
                            break;
                        case _.IN_CELL:
                            var O = this,
                                L = e;
                            let b = L.tagID;
                            switch (b) {
                                case p.TD:
                                case p.TH:
                                    O.openElements.hasInTableScope(b) && (O.openElements.generateImpliedEndTags(), O.openElements.popUntilTagNamePopped(b), O.activeFormattingElements.clearToLastMarker(), O.insertionMode = _.IN_ROW);
                                    break;
                                case p.TABLE:
                                case p.TBODY:
                                case p.TFOOT:
                                case p.THEAD:
                                case p.TR:
                                    O.openElements.hasInTableScope(b) && (O._closeTableCell(), tr(O, L));
                                    break;
                                case p.BODY:
                                case p.CAPTION:
                                case p.COL:
                                case p.COLGROUP:
                                case p.HTML:
                                    break;
                                default:
                                    eZ(O, L)
                            }
                            break;
                        case _.IN_SELECT:
                            ts(this, e);
                            break;
                        case _.IN_SELECT_IN_TABLE:
                            var k = this,
                                M = e;
                            let P = M.tagID;
                            P === p.CAPTION || P === p.TABLE || P === p.TBODY || P === p.TFOOT || P === p.THEAD || P === p.TR || P === p.TD || P === p.TH ? k.openElements.hasInTableScope(P) && (k.openElements.popUntilTagNamePopped(p.SELECT), k._resetInsertionMode(), k.onEndTag(M)) : ts(k, M);
                            break;
                        case _.IN_TEMPLATE:
                            r = this, (s = e).tagID === p.TEMPLATE && ev(r, s);
                            break;
                        case _.AFTER_BODY:
                            to(this, e);
                            break;
                        case _.IN_FRAMESET:
                            i = this, e.tagID === p.FRAMESET && !i.openElements.isRootHtmlElementCurrent() && (i.openElements.pop(), i.fragmentContext || i.openElements.currentTagId === p.FRAMESET || (i.insertionMode = _.AFTER_FRAMESET));
                            break;
                        case _.AFTER_FRAMESET:
                            o = this, e.tagID === p.HTML && (o.insertionMode = _.AFTER_AFTER_FRAMESET);
                            break;
                        case _.AFTER_AFTER_BODY:
                            tc(this, e)
                    }
                }
                onEof(e) {
                    switch (this.insertionMode) {
                        case _.INITIAL:
                            eH(this, e);
                            break;
                        case _.BEFORE_HTML:
                            eU(this, e);
                            break;
                        case _.BEFORE_HEAD:
                            eF(this, e);
                            break;
                        case _.IN_HEAD:
                            eG(this, e);
                            break;
                        case _.IN_HEAD_NO_SCRIPT:
                            ex(this, e);
                            break;
                        case _.AFTER_HEAD:
                            eY(this, e);
                            break;
                        case _.IN_BODY:
                        case _.IN_TABLE:
                        case _.IN_CAPTION:
                        case _.IN_COLUMN_GROUP:
                        case _.IN_TABLE_BODY:
                        case _.IN_ROW:
                        case _.IN_CELL:
                        case _.IN_SELECT:
                        case _.IN_SELECT_IN_TABLE:
                            e$(this, e);
                            break;
                        case _.TEXT:
                            var t, n;
                            t = this, n = e, t._err(n, a.eofInElementThatCanContainOnlyText), t.openElements.pop(), t.insertionMode = t.originalInsertionMode, t.onEof(n);
                            break;
                        case _.IN_TABLE_TEXT:
                            e4(this, e);
                            break;
                        case _.IN_TEMPLATE:
                            ti(this, e);
                            break;
                        case _.AFTER_BODY:
                        case _.IN_FRAMESET:
                        case _.AFTER_FRAMESET:
                        case _.AFTER_AFTER_BODY:
                        case _.AFTER_AFTER_FRAMESET:
                            eB(this, e)
                    }
                }
                onWhitespaceCharacter(e) {
                    if (this.skipNextNewLine && (this.skipNextNewLine = !1, e.chars.charCodeAt(0) === r.LINE_FEED)) {
                        if (1 === e.chars.length) return;
                        e.chars = e.chars.substr(1)
                    }
                    if (this.tokenizer.inForeignNode) return void this._insertCharacters(e);
                    switch (this.insertionMode) {
                        case _.IN_HEAD:
                        case _.IN_HEAD_NO_SCRIPT:
                        case _.AFTER_HEAD:
                        case _.TEXT:
                        case _.IN_COLUMN_GROUP:
                        case _.IN_SELECT:
                        case _.IN_SELECT_IN_TABLE:
                        case _.IN_FRAMESET:
                        case _.AFTER_FRAMESET:
                            this._insertCharacters(e);
                            break;
                        case _.IN_BODY:
                        case _.IN_CAPTION:
                        case _.IN_CELL:
                        case _.IN_TEMPLATE:
                        case _.AFTER_BODY:
                        case _.AFTER_AFTER_BODY:
                        case _.AFTER_AFTER_FRAMESET:
                            eW(this, e);
                            break;
                        case _.IN_TABLE:
                        case _.IN_TABLE_BODY:
                        case _.IN_ROW:
                            e0(this, e);
                            break;
                        case _.IN_TABLE_TEXT:
                            e2(this, e)
                    }
                }
            }

            function eP(e, t) {
                for (let n = 0; n < 8; n++) {
                    let n = function(e, t) {
                        let n = e.activeFormattingElements.getElementEntryInScopeWithTagName(t.tagName);
                        return n ? e.openElements.contains(n.element) ? e.openElements.hasInScope(t.tagID) || (n = null) : (e.activeFormattingElements.removeEntry(n), n = null) : eJ(e, t), n
                    }(e, t);
                    if (!n) break;
                    let r = function(e, t) {
                        let n = null,
                            r = e.openElements.stackTop;
                        for (; r >= 0; r--) {
                            let a = e.openElements.items[r];
                            if (a === t.element) break;
                            e._isSpecialElement(a, e.openElements.tagIDs[r]) && (n = a)
                        }
                        return n || (e.openElements.shortenToLength(r < 0 ? 0 : r), e.activeFormattingElements.removeEntry(t)), n
                    }(e, n);
                    if (!r) break;
                    e.activeFormattingElements.bookmark = n;
                    let a = function(e, t, n) {
                            let r = t,
                                a = e.openElements.getCommonAncestor(t);
                            for (let s = 0, i = a; i !== n; s++, i = a) {
                                a = e.openElements.getCommonAncestor(i);
                                let n = e.activeFormattingElements.getElementEntry(i),
                                    o = n && s >= 3;
                                !n || o ? (o && e.activeFormattingElements.removeEntry(n), e.openElements.remove(i)) : (i = function(e, t) {
                                    let n = e.treeAdapter.getNamespaceURI(t.element),
                                        r = e.treeAdapter.createElement(t.token.tagName, n, t.token.attrs);
                                    return e.openElements.replace(t.element, r), t.element = r, r
                                }(e, n), r === t && (e.activeFormattingElements.bookmark = n), e.treeAdapter.detachNode(r), e.treeAdapter.appendChild(i, r), r = i)
                            }
                            return r
                        }(e, r, n.element),
                        s = e.openElements.getCommonAncestor(n.element);
                    e.treeAdapter.detachNode(a), s && function(e, t, n) {
                        let r = F(e.treeAdapter.getTagName(t));
                        if (e._isElementCausesFosterParenting(r)) e._fosterParentElement(n);
                        else {
                            let a = e.treeAdapter.getNamespaceURI(t);
                            r === p.TEMPLATE && a === h.HTML && (t = e.treeAdapter.getTemplateContent(t)), e.treeAdapter.appendChild(t, n)
                        }
                    }(e, s, a);
                    let i = e.treeAdapter.getNamespaceURI(n.element),
                        {
                            token: o
                        } = n,
                        l = e.treeAdapter.createElement(o.tagName, i, o.attrs);
                    e._adoptNodes(r, l), e.treeAdapter.appendChild(r, l), e.activeFormattingElements.insertElementAfterBookmark(l, o), e.activeFormattingElements.removeEntry(n), e.openElements.remove(n.element), e.openElements.insertAfter(r, l, o.tagID)
                }
            }

            function ey(e, t) {
                e._appendCommentNode(t, e.openElements.currentTmplContentOrNode)
            }

            function eB(e, t) {
                if (e.stopped = !0, t.location) {
                    let n = 2 * !e.fragmentContext;
                    for (let r = e.openElements.stackTop; r >= n; r--) e._setEndLocation(e.openElements.items[r], t);
                    if (!e.fragmentContext && e.openElements.stackTop >= 0) {
                        let n = e.openElements.items[0],
                            r = e.treeAdapter.getNodeSourceCodeLocation(n);
                        if (r && !r.endTag && (e._setEndLocation(n, t), e.openElements.stackTop >= 1)) {
                            let n = e.openElements.items[1],
                                r = e.treeAdapter.getNodeSourceCodeLocation(n);
                            r && !r.endTag && e._setEndLocation(n, t)
                        }
                    }
                }
            }

            function eH(e, t) {
                e._err(t, a.missingDoctype, !0), e.treeAdapter.setDocumentMode(e.document, T.QUIRKS), e.insertionMode = _.BEFORE_HTML, e._processToken(t)
            }

            function eU(e, t) {
                e._insertFakeRootElement(), e.insertionMode = _.BEFORE_HEAD, e._processToken(t)
            }

            function eF(e, t) {
                e._insertFakeElement(d.HEAD, p.HEAD), e.headElement = e.openElements.current, e.insertionMode = _.IN_HEAD, e._processToken(t)
            }

            function ew(e, t) {
                switch (t.tagID) {
                    case p.HTML:
                        ej(e, t);
                        break;
                    case p.BASE:
                    case p.BASEFONT:
                    case p.BGSOUND:
                    case p.LINK:
                    case p.META:
                        e._appendElement(t, h.HTML), t.ackSelfClosing = !0;
                        break;
                    case p.TITLE:
                        e._switchToTextParsing(t, W.RCDATA);
                        break;
                    case p.NOSCRIPT:
                        e.options.scriptingEnabled ? e._switchToTextParsing(t, W.RAWTEXT) : (e._insertElement(t, h.HTML), e.insertionMode = _.IN_HEAD_NO_SCRIPT);
                        break;
                    case p.NOFRAMES:
                    case p.STYLE:
                        e._switchToTextParsing(t, W.RAWTEXT);
                        break;
                    case p.SCRIPT:
                        e._switchToTextParsing(t, W.SCRIPT_DATA);
                        break;
                    case p.TEMPLATE:
                        e._insertTemplate(t), e.activeFormattingElements.insertMarker(), e.framesetOk = !1, e.insertionMode = _.IN_TEMPLATE, e.tmplInsertionModeStack.unshift(_.IN_TEMPLATE);
                        break;
                    case p.HEAD:
                        e._err(t, a.misplacedStartTagForHeadElement);
                        break;
                    default:
                        eG(e, t)
                }
            }

            function ev(e, t) {
                e.openElements.tmplCount > 0 ? (e.openElements.generateImpliedEndTagsThoroughly(), e.openElements.currentTagId !== p.TEMPLATE && e._err(t, a.closingOfElementWithOpenChildElements), e.openElements.popUntilTagNamePopped(p.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode()) : e._err(t, a.endTagWithoutMatchingOpenElement)
            }

            function eG(e, t) {
                e.openElements.pop(), e.insertionMode = _.AFTER_HEAD, e._processToken(t)
            }

            function ex(e, t) {
                let n = t.type === s.EOF ? a.openElementsLeftAfterEof : a.disallowedContentInNoscriptInHead;
                e._err(t, n), e.openElements.pop(), e.insertionMode = _.IN_HEAD, e._processToken(t)
            }

            function eY(e, t) {
                e._insertFakeElement(d.BODY, p.BODY), e.insertionMode = _.IN_BODY, eq(e, t)
            }

            function eq(e, t) {
                switch (t.type) {
                    case s.CHARACTER:
                        eQ(e, t);
                        break;
                    case s.WHITESPACE_CHARACTER:
                        eW(e, t);
                        break;
                    case s.COMMENT:
                        ey(e, t);
                        break;
                    case s.START_TAG:
                        ej(e, t);
                        break;
                    case s.END_TAG:
                        eZ(e, t);
                        break;
                    case s.EOF:
                        e$(e, t)
                }
            }

            function eW(e, t) {
                e._reconstructActiveFormattingElements(), e._insertCharacters(t)
            }

            function eQ(e, t) {
                e._reconstructActiveFormattingElements(), e._insertCharacters(t), e.framesetOk = !1
            }

            function eX(e, t) {
                e._reconstructActiveFormattingElements(), e._appendElement(t, h.HTML), e.framesetOk = !1, t.ackSelfClosing = !0
            }

            function eV(e) {
                let t = O(e, u.TYPE);
                return null != t && "hidden" === t.toLowerCase()
            }

            function eK(e, t) {
                e._switchToTextParsing(t, W.RAWTEXT)
            }

            function ez(e, t) {
                e._reconstructActiveFormattingElements(), e._insertElement(t, h.HTML)
            }

            function ej(e, t) {
                switch (t.tagID) {
                    case p.I:
                    case p.S:
                    case p.B:
                    case p.U:
                    case p.EM:
                    case p.TT:
                    case p.BIG:
                    case p.CODE:
                    case p.FONT:
                    case p.SMALL:
                    case p.STRIKE:
                    case p.STRONG:
                        e._reconstructActiveFormattingElements(), e._insertElement(t, h.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
                        break;
                    case p.A:
                        let n = e.activeFormattingElements.getElementEntryInScopeWithTagName(d.A);
                        n && (eP(e, t), e.openElements.remove(n.element), e.activeFormattingElements.removeEntry(n)), e._reconstructActiveFormattingElements(), e._insertElement(t, h.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
                        break;
                    case p.H1:
                    case p.H2:
                    case p.H3:
                    case p.H4:
                    case p.H5:
                    case p.H6:
                        e.openElements.hasInButtonScope(p.P) && e._closePElement(), G(e.openElements.currentTagId) && e.openElements.pop(), e._insertElement(t, h.HTML);
                        break;
                    case p.P:
                    case p.DL:
                    case p.OL:
                    case p.UL:
                    case p.DIV:
                    case p.DIR:
                    case p.NAV:
                    case p.MAIN:
                    case p.MENU:
                    case p.ASIDE:
                    case p.CENTER:
                    case p.FIGURE:
                    case p.FOOTER:
                    case p.HEADER:
                    case p.HGROUP:
                    case p.DIALOG:
                    case p.DETAILS:
                    case p.ADDRESS:
                    case p.ARTICLE:
                    case p.SECTION:
                    case p.SUMMARY:
                    case p.FIELDSET:
                    case p.BLOCKQUOTE:
                    case p.FIGCAPTION:
                        e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._insertElement(t, h.HTML);
                        break;
                    case p.LI:
                    case p.DD:
                    case p.DT:
                        e.framesetOk = !1;
                        let r = t.tagID;
                        for (let t = e.openElements.stackTop; t >= 0; t--) {
                            let n = e.openElements.tagIDs[t];
                            if (r === p.LI && n === p.LI || (r === p.DD || r === p.DT) && (n === p.DD || n === p.DT)) {
                                e.openElements.generateImpliedEndTagsWithExclusion(n), e.openElements.popUntilTagNamePopped(n);
                                break
                            }
                            if (n !== p.ADDRESS && n !== p.DIV && n !== p.P && e._isSpecialElement(e.openElements.items[t], n)) break
                        }
                        e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._insertElement(t, h.HTML);
                        break;
                    case p.BR:
                    case p.IMG:
                    case p.WBR:
                    case p.AREA:
                    case p.EMBED:
                    case p.KEYGEN:
                        eX(e, t);
                        break;
                    case p.HR:
                        e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._appendElement(t, h.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
                        break;
                    case p.RB:
                    case p.RTC:
                        e.openElements.hasInScope(p.RUBY) && e.openElements.generateImpliedEndTags(), e._insertElement(t, h.HTML);
                        break;
                    case p.RT:
                    case p.RP:
                        e.openElements.hasInScope(p.RUBY) && e.openElements.generateImpliedEndTagsWithExclusion(p.RTC), e._insertElement(t, h.HTML);
                        break;
                    case p.PRE:
                    case p.LISTING:
                        e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._insertElement(t, h.HTML), e.skipNextNewLine = !0, e.framesetOk = !1;
                        break;
                    case p.XMP:
                        e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._reconstructActiveFormattingElements(), e.framesetOk = !1, e._switchToTextParsing(t, W.RAWTEXT);
                        break;
                    case p.SVG:
                        e._reconstructActiveFormattingElements(), eD(t), eO(t), t.selfClosing ? e._appendElement(t, h.SVG) : e._insertElement(t, h.SVG), t.ackSelfClosing = !0;
                        break;
                    case p.HTML:
                        0 === e.openElements.tmplCount && e.treeAdapter.adoptAttributes(e.openElements.items[0], t.attrs);
                        break;
                    case p.BASE:
                    case p.LINK:
                    case p.META:
                    case p.STYLE:
                    case p.TITLE:
                    case p.SCRIPT:
                    case p.BGSOUND:
                    case p.BASEFONT:
                    case p.TEMPLATE:
                        ew(e, t);
                        break;
                    case p.BODY:
                        let a = e.openElements.tryPeekProperlyNestedBodyElement();
                        a && 0 === e.openElements.tmplCount && (e.framesetOk = !1, e.treeAdapter.adoptAttributes(a, t.attrs));
                        break;
                    case p.FORM:
                        let s = e.openElements.tmplCount > 0;
                        (!e.formElement || s) && (e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._insertElement(t, h.HTML), s || (e.formElement = e.openElements.current));
                        break;
                    case p.NOBR:
                        e._reconstructActiveFormattingElements(), e.openElements.hasInScope(p.NOBR) && (eP(e, t), e._reconstructActiveFormattingElements()), e._insertElement(t, h.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
                        break;
                    case p.MATH:
                        e._reconstructActiveFormattingElements(), eR(t), eO(t), t.selfClosing ? e._appendElement(t, h.MATHML) : e._insertElement(t, h.MATHML), t.ackSelfClosing = !0;
                        break;
                    case p.TABLE:
                        e.treeAdapter.getDocumentMode(e.document) !== T.QUIRKS && e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._insertElement(t, h.HTML), e.framesetOk = !1, e.insertionMode = _.IN_TABLE;
                        break;
                    case p.INPUT:
                        e._reconstructActiveFormattingElements(), e._appendElement(t, h.HTML), eV(t) || (e.framesetOk = !1), t.ackSelfClosing = !0;
                        break;
                    case p.PARAM:
                    case p.TRACK:
                    case p.SOURCE:
                        e._appendElement(t, h.HTML), t.ackSelfClosing = !0;
                        break;
                    case p.IMAGE:
                        t.tagName = d.IMG, t.tagID = p.IMG, eX(e, t);
                        break;
                    case p.BUTTON:
                        e.openElements.hasInScope(p.BUTTON) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(p.BUTTON)), e._reconstructActiveFormattingElements(), e._insertElement(t, h.HTML), e.framesetOk = !1;
                        break;
                    case p.APPLET:
                    case p.OBJECT:
                    case p.MARQUEE:
                        e._reconstructActiveFormattingElements(), e._insertElement(t, h.HTML), e.activeFormattingElements.insertMarker(), e.framesetOk = !1;
                        break;
                    case p.IFRAME:
                        e.framesetOk = !1, e._switchToTextParsing(t, W.RAWTEXT);
                        break;
                    case p.SELECT:
                        e._reconstructActiveFormattingElements(), e._insertElement(t, h.HTML), e.framesetOk = !1, e.insertionMode = e.insertionMode === _.IN_TABLE || e.insertionMode === _.IN_CAPTION || e.insertionMode === _.IN_TABLE_BODY || e.insertionMode === _.IN_ROW || e.insertionMode === _.IN_CELL ? _.IN_SELECT_IN_TABLE : _.IN_SELECT;
                        break;
                    case p.OPTION:
                    case p.OPTGROUP:
                        e.openElements.currentTagId === p.OPTION && e.openElements.pop(), e._reconstructActiveFormattingElements(), e._insertElement(t, h.HTML);
                        break;
                    case p.NOEMBED:
                        eK(e, t);
                        break;
                    case p.FRAMESET:
                        let i = e.openElements.tryPeekProperlyNestedBodyElement();
                        e.framesetOk && i && (e.treeAdapter.detachNode(i), e.openElements.popAllUpToHtmlElement(), e._insertElement(t, h.HTML), e.insertionMode = _.IN_FRAMESET);
                        break;
                    case p.TEXTAREA:
                        e._insertElement(t, h.HTML), e.skipNextNewLine = !0, e.tokenizer.state = W.RCDATA, e.originalInsertionMode = e.insertionMode, e.framesetOk = !1, e.insertionMode = _.TEXT;
                        break;
                    case p.NOSCRIPT:
                        e.options.scriptingEnabled ? eK(e, t) : ez(e, t);
                        break;
                    case p.PLAINTEXT:
                        e.openElements.hasInButtonScope(p.P) && e._closePElement(), e._insertElement(t, h.HTML), e.tokenizer.state = W.PLAINTEXT;
                        break;
                    case p.COL:
                    case p.TH:
                    case p.TD:
                    case p.TR:
                    case p.HEAD:
                    case p.FRAME:
                    case p.TBODY:
                    case p.TFOOT:
                    case p.THEAD:
                    case p.CAPTION:
                    case p.COLGROUP:
                        break;
                    default:
                        ez(e, t)
                }
            }

            function eJ(e, t) {
                let n = t.tagName,
                    r = t.tagID;
                for (let t = e.openElements.stackTop; t > 0; t--) {
                    let a = e.openElements.items[t],
                        s = e.openElements.tagIDs[t];
                    if (r === s && (r !== p.UNKNOWN || e.treeAdapter.getTagName(a) === n)) {
                        e.openElements.generateImpliedEndTagsWithExclusion(r), e.openElements.stackTop >= t && e.openElements.shortenToLength(t);
                        break
                    }
                    if (e._isSpecialElement(a, s)) break
                }
            }

            function eZ(e, t) {
                switch (t.tagID) {
                    case p.A:
                    case p.B:
                    case p.I:
                    case p.S:
                    case p.U:
                    case p.EM:
                    case p.TT:
                    case p.BIG:
                    case p.CODE:
                    case p.FONT:
                    case p.NOBR:
                    case p.SMALL:
                    case p.STRIKE:
                    case p.STRONG:
                        eP(e, t);
                        break;
                    case p.P:
                        e.openElements.hasInButtonScope(p.P) || e._insertFakeElement(d.P, p.P), e._closePElement();
                        break;
                    case p.DL:
                    case p.UL:
                    case p.OL:
                    case p.DIR:
                    case p.DIV:
                    case p.NAV:
                    case p.PRE:
                    case p.MAIN:
                    case p.MENU:
                    case p.ASIDE:
                    case p.BUTTON:
                    case p.CENTER:
                    case p.FIGURE:
                    case p.FOOTER:
                    case p.HEADER:
                    case p.HGROUP:
                    case p.DIALOG:
                    case p.ADDRESS:
                    case p.ARTICLE:
                    case p.DETAILS:
                    case p.SECTION:
                    case p.SUMMARY:
                    case p.LISTING:
                    case p.FIELDSET:
                    case p.BLOCKQUOTE:
                    case p.FIGCAPTION:
                        let n = t.tagID;
                        e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n));
                        break;
                    case p.LI:
                        e.openElements.hasInListItemScope(p.LI) && (e.openElements.generateImpliedEndTagsWithExclusion(p.LI), e.openElements.popUntilTagNamePopped(p.LI));
                        break;
                    case p.DD:
                    case p.DT:
                        let r = t.tagID;
                        e.openElements.hasInScope(r) && (e.openElements.generateImpliedEndTagsWithExclusion(r), e.openElements.popUntilTagNamePopped(r));
                        break;
                    case p.H1:
                    case p.H2:
                    case p.H3:
                    case p.H4:
                    case p.H5:
                    case p.H6:
                        e.openElements.hasNumberedHeaderInScope() && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilNumberedHeaderPopped());
                        break;
                    case p.BR:
                        e._reconstructActiveFormattingElements(), e._insertFakeElement(d.BR, p.BR), e.openElements.pop(), e.framesetOk = !1;
                        break;
                    case p.BODY:
                        if (e.openElements.hasInScope(p.BODY) && (e.insertionMode = _.AFTER_BODY, e.options.sourceCodeLocationInfo)) {
                            let n = e.openElements.tryPeekProperlyNestedBodyElement();
                            n && e._setEndLocation(n, t)
                        }
                        break;
                    case p.HTML:
                        e.openElements.hasInScope(p.BODY) && (e.insertionMode = _.AFTER_BODY, to(e, t));
                        break;
                    case p.FORM:
                        let a = e.openElements.tmplCount > 0,
                            {
                                formElement: s
                            } = e;
                        a || (e.formElement = null), (s || a) && e.openElements.hasInScope(p.FORM) && (e.openElements.generateImpliedEndTags(), a ? e.openElements.popUntilTagNamePopped(p.FORM) : s && e.openElements.remove(s));
                        break;
                    case p.APPLET:
                    case p.OBJECT:
                    case p.MARQUEE:
                        let i = t.tagID;
                        e.openElements.hasInScope(i) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(i), e.activeFormattingElements.clearToLastMarker());
                        break;
                    case p.TEMPLATE:
                        ev(e, t);
                        break;
                    default:
                        eJ(e, t)
                }
            }

            function e$(e, t) {
                e.tmplInsertionModeStack.length > 0 ? ti(e, t) : eB(e, t)
            }

            function e0(e, t) {
                if (eb.has(e.openElements.currentTagId)) switch (e.pendingCharacterTokens.length = 0, e.hasNonWhitespacePendingCharacterToken = !1, e.originalInsertionMode = e.insertionMode, e.insertionMode = _.IN_TABLE_TEXT, t.type) {
                    case s.CHARACTER:
                        e8(e, t);
                        break;
                    case s.WHITESPACE_CHARACTER:
                        e2(e, t)
                } else e5(e, t)
            }

            function e1(e, t) {
                switch (t.tagID) {
                    case p.TD:
                    case p.TH:
                    case p.TR:
                        e.openElements.clearBackToTableContext(), e._insertFakeElement(d.TBODY, p.TBODY), e.insertionMode = _.IN_TABLE_BODY, te(e, t);
                        break;
                    case p.STYLE:
                    case p.SCRIPT:
                    case p.TEMPLATE:
                        ew(e, t);
                        break;
                    case p.COL:
                        e.openElements.clearBackToTableContext(), e._insertFakeElement(d.COLGROUP, p.COLGROUP), e.insertionMode = _.IN_COLUMN_GROUP, e7(e, t);
                        break;
                    case p.FORM:
                        e.formElement || 0 !== e.openElements.tmplCount || (e._insertElement(t, h.HTML), e.formElement = e.openElements.current, e.openElements.pop());
                        break;
                    case p.TABLE:
                        e.openElements.hasInTableScope(p.TABLE) && (e.openElements.popUntilTagNamePopped(p.TABLE), e._resetInsertionMode(), e._processStartTag(t));
                        break;
                    case p.TBODY:
                    case p.TFOOT:
                    case p.THEAD:
                        e.openElements.clearBackToTableContext(), e._insertElement(t, h.HTML), e.insertionMode = _.IN_TABLE_BODY;
                        break;
                    case p.INPUT:
                        eV(t) ? e._appendElement(t, h.HTML) : e5(e, t), t.ackSelfClosing = !0;
                        break;
                    case p.CAPTION:
                        e.openElements.clearBackToTableContext(), e.activeFormattingElements.insertMarker(), e._insertElement(t, h.HTML), e.insertionMode = _.IN_CAPTION;
                        break;
                    case p.COLGROUP:
                        e.openElements.clearBackToTableContext(), e._insertElement(t, h.HTML), e.insertionMode = _.IN_COLUMN_GROUP;
                        break;
                    default:
                        e5(e, t)
                }
            }

            function e3(e, t) {
                switch (t.tagID) {
                    case p.TABLE:
                        e.openElements.hasInTableScope(p.TABLE) && (e.openElements.popUntilTagNamePopped(p.TABLE), e._resetInsertionMode());
                        break;
                    case p.TEMPLATE:
                        ev(e, t);
                        break;
                    case p.BODY:
                    case p.CAPTION:
                    case p.COL:
                    case p.COLGROUP:
                    case p.HTML:
                    case p.TBODY:
                    case p.TD:
                    case p.TFOOT:
                    case p.TH:
                    case p.THEAD:
                    case p.TR:
                        break;
                    default:
                        e5(e, t)
                }
            }

            function e5(e, t) {
                let n = e.fosterParentingEnabled;
                e.fosterParentingEnabled = !0, eq(e, t), e.fosterParentingEnabled = n
            }

            function e2(e, t) {
                e.pendingCharacterTokens.push(t)
            }

            function e8(e, t) {
                e.pendingCharacterTokens.push(t), e.hasNonWhitespacePendingCharacterToken = !0
            }

            function e4(e, t) {
                let n = 0;
                if (e.hasNonWhitespacePendingCharacterToken)
                    for (; n < e.pendingCharacterTokens.length; n++) e5(e, e.pendingCharacterTokens[n]);
                else
                    for (; n < e.pendingCharacterTokens.length; n++) e._insertCharacters(e.pendingCharacterTokens[n]);
                e.insertionMode = e.originalInsertionMode, e._processToken(t)
            }
            let e6 = new Set([p.CAPTION, p.COL, p.COLGROUP, p.TBODY, p.TD, p.TFOOT, p.TH, p.THEAD, p.TR]);

            function e7(e, t) {
                switch (t.tagID) {
                    case p.HTML:
                        ej(e, t);
                        break;
                    case p.COL:
                        e._appendElement(t, h.HTML), t.ackSelfClosing = !0;
                        break;
                    case p.TEMPLATE:
                        ew(e, t);
                        break;
                    default:
                        e9(e, t)
                }
            }

            function e9(e, t) {
                e.openElements.currentTagId === p.COLGROUP && (e.openElements.pop(), e.insertionMode = _.IN_TABLE, e._processToken(t))
            }

            function te(e, t) {
                switch (t.tagID) {
                    case p.TR:
                        e.openElements.clearBackToTableBodyContext(), e._insertElement(t, h.HTML), e.insertionMode = _.IN_ROW;
                        break;
                    case p.TH:
                    case p.TD:
                        e.openElements.clearBackToTableBodyContext(), e._insertFakeElement(d.TR, p.TR), e.insertionMode = _.IN_ROW, tn(e, t);
                        break;
                    case p.CAPTION:
                    case p.COL:
                    case p.COLGROUP:
                    case p.TBODY:
                    case p.TFOOT:
                    case p.THEAD:
                        e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE, e1(e, t));
                        break;
                    default:
                        e1(e, t)
                }
            }

            function tt(e, t) {
                let n = t.tagID;
                switch (t.tagID) {
                    case p.TBODY:
                    case p.TFOOT:
                    case p.THEAD:
                        e.openElements.hasInTableScope(n) && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE);
                        break;
                    case p.TABLE:
                        e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE, e3(e, t));
                        break;
                    case p.BODY:
                    case p.CAPTION:
                    case p.COL:
                    case p.COLGROUP:
                    case p.HTML:
                    case p.TD:
                    case p.TH:
                    case p.TR:
                        break;
                    default:
                        e3(e, t)
                }
            }

            function tn(e, t) {
                switch (t.tagID) {
                    case p.TH:
                    case p.TD:
                        e.openElements.clearBackToTableRowContext(), e._insertElement(t, h.HTML), e.insertionMode = _.IN_CELL, e.activeFormattingElements.insertMarker();
                        break;
                    case p.CAPTION:
                    case p.COL:
                    case p.COLGROUP:
                    case p.TBODY:
                    case p.TFOOT:
                    case p.THEAD:
                    case p.TR:
                        e.openElements.hasInTableScope(p.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY, te(e, t));
                        break;
                    default:
                        e1(e, t)
                }
            }

            function tr(e, t) {
                switch (t.tagID) {
                    case p.TR:
                        e.openElements.hasInTableScope(p.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY);
                        break;
                    case p.TABLE:
                        e.openElements.hasInTableScope(p.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY, tt(e, t));
                        break;
                    case p.TBODY:
                    case p.TFOOT:
                    case p.THEAD:
                        (e.openElements.hasInTableScope(t.tagID) || e.openElements.hasInTableScope(p.TR)) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY, tt(e, t));
                        break;
                    case p.BODY:
                    case p.CAPTION:
                    case p.COL:
                    case p.COLGROUP:
                    case p.HTML:
                    case p.TD:
                    case p.TH:
                        break;
                    default:
                        e3(e, t)
                }
            }

            function ta(e, t) {
                switch (t.tagID) {
                    case p.HTML:
                        ej(e, t);
                        break;
                    case p.OPTION:
                        e.openElements.currentTagId === p.OPTION && e.openElements.pop(), e._insertElement(t, h.HTML);
                        break;
                    case p.OPTGROUP:
                        e.openElements.currentTagId === p.OPTION && e.openElements.pop(), e.openElements.currentTagId === p.OPTGROUP && e.openElements.pop(), e._insertElement(t, h.HTML);
                        break;
                    case p.INPUT:
                    case p.KEYGEN:
                    case p.TEXTAREA:
                    case p.SELECT:
                        e.openElements.hasInSelectScope(p.SELECT) && (e.openElements.popUntilTagNamePopped(p.SELECT), e._resetInsertionMode(), t.tagID !== p.SELECT && e._processStartTag(t));
                        break;
                    case p.SCRIPT:
                    case p.TEMPLATE:
                        ew(e, t)
                }
            }

            function ts(e, t) {
                switch (t.tagID) {
                    case p.OPTGROUP:
                        e.openElements.stackTop > 0 && e.openElements.currentTagId === p.OPTION && e.openElements.tagIDs[e.openElements.stackTop - 1] === p.OPTGROUP && e.openElements.pop(), e.openElements.currentTagId === p.OPTGROUP && e.openElements.pop();
                        break;
                    case p.OPTION:
                        e.openElements.currentTagId === p.OPTION && e.openElements.pop();
                        break;
                    case p.SELECT:
                        e.openElements.hasInSelectScope(p.SELECT) && (e.openElements.popUntilTagNamePopped(p.SELECT), e._resetInsertionMode());
                        break;
                    case p.TEMPLATE:
                        ev(e, t)
                }
            }

            function ti(e, t) {
                e.openElements.tmplCount > 0 ? (e.openElements.popUntilTagNamePopped(p.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode(), e.onEof(t)) : eB(e, t)
            }

            function to(e, t) {
                var n;
                if (t.tagID === p.HTML) {
                    if (e.fragmentContext || (e.insertionMode = _.AFTER_AFTER_BODY), e.options.sourceCodeLocationInfo && e.openElements.tagIDs[0] === p.HTML) {
                        e._setEndLocation(e.openElements.items[0], t);
                        let r = e.openElements.items[1];
                        !r || (null == (n = e.treeAdapter.getNodeSourceCodeLocation(r)) ? void 0 : n.endTag) || e._setEndLocation(r, t)
                    }
                } else tl(e, t)
            }

            function tl(e, t) {
                e.insertionMode = _.IN_BODY, eq(e, t)
            }

            function tc(e, t) {
                e.insertionMode = _.IN_BODY, eq(e, t)
            }

            function tE(e) {
                for (; e.treeAdapter.getNamespaceURI(e.openElements.current) !== h.HTML && !e._isIntegrationPoint(e.openElements.currentTagId, e.openElements.current);) e.openElements.pop()
            }
            let th = new Map([
                [34, "&quot;"],
                [38, "&amp;"],
                [39, "&apos;"],
                [60, "&lt;"],
                [62, "&gt;"]
            ]);

            function tu(e, t) {
                return function(n) {
                    let r, a = 0,
                        s = "";
                    for (; r = e.exec(n);) a !== r.index && (s += n.substring(a, r.index)), s += t.get(r[0].charCodeAt(0)), a = r.index + 1;
                    return s + n.substring(a)
                }
            }
            null != String.prototype.codePointAt || ((e, t) => (64512 & e.charCodeAt(t)) == 55296 ? (e.charCodeAt(t) - 55296) * 1024 + e.charCodeAt(t + 1) - 56320 + 65536 : e.charCodeAt(t)), tu(/[&<>'"]/g, th), tu(/["&\u00A0]/g, new Map([
                [34, "&quot;"],
                [38, "&amp;"],
                [160, "&nbsp;"]
            ])), tu(/[&<>\u00A0]/g, new Map([
                [38, "&amp;"],
                [60, "&lt;"],
                [62, "&gt;"],
                [160, "&nbsp;"]
            ]));
            let tT = new Set([d.AREA, d.BASE, d.BASEFONT, d.BGSOUND, d.BR, d.COL, d.EMBED, d.FRAME, d.HR, d.IMG, d.INPUT, d.KEYGEN, d.LINK, d.META, d.PARAM, d.SOURCE, d.TRACK, d.WBR]);

            function td(e, t) {
                return eM.parse(e, t)
            }

            function tp(e, t, n) {
                "string" == typeof e && (n = t, t = e, e = null);
                let r = eM.getFragmentParser(e, n);
                return r.tokenizer.write(t, !0), r.getFragment()
            }
        },
        99735: e => {
            "use strict";
            var t = Object.prototype.hasOwnProperty,
                n = Object.prototype.toString,
                r = Object.defineProperty,
                a = Object.getOwnPropertyDescriptor,
                s = function(e) {
                    return "function" == typeof Array.isArray ? Array.isArray(e) : "[object Array]" === n.call(e)
                },
                i = function(e) {
                    if (!e || "[object Object]" !== n.call(e)) return !1;
                    var r, a = t.call(e, "constructor"),
                        s = e.constructor && e.constructor.prototype && t.call(e.constructor.prototype, "isPrototypeOf");
                    if (e.constructor && !a && !s) return !1;
                    for (r in e);
                    return void 0 === r || t.call(e, r)
                },
                o = function(e, t) {
                    r && "__proto__" === t.name ? r(e, t.name, {
                        enumerable: !0,
                        configurable: !0,
                        value: t.newValue,
                        writable: !0
                    }) : e[t.name] = t.newValue
                },
                l = function(e, n) {
                    if ("__proto__" === n) {
                        if (!t.call(e, n)) return;
                        else if (a) return a(e, n).value
                    }
                    return e[n]
                };
            e.exports = function e() {
                var t, n, r, a, c, E, h = arguments[0],
                    u = 1,
                    T = arguments.length,
                    d = !1;
                for ("boolean" == typeof h && (d = h, h = arguments[1] || {}, u = 2), (null == h || "object" != typeof h && "function" != typeof h) && (h = {}); u < T; ++u)
                    if (t = arguments[u], null != t)
                        for (n in t) r = l(h, n), h !== (a = l(t, n)) && (d && a && (i(a) || (c = s(a))) ? (c ? (c = !1, E = r && s(r) ? r : []) : E = r && i(r) ? r : {}, o(h, {
                            name: n,
                            newValue: e(d, E, a)
                        })) : void 0 !== a && o(h, {
                            name: n,
                            newValue: a
                        }));
                return h
            }
        }
    }
]);