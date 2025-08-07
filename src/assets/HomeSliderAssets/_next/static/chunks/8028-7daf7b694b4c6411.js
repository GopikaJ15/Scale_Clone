"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8028], {
        982: (e, t, n) => {
            n.d(t, {
                dc: () => o,
                VG: () => l
            });
            var r = n(64642);
            let i = [],
                o = !1;

            function l(e, t, n, l) {
                let a;
                "function" == typeof t && "function" != typeof n ? (l = n, n = t) : a = t;
                let c = (0, r.C)(a),
                    u = l ? -1 : 1;
                (function e(r, a, s) {
                    let f = r && "object" == typeof r ? r : {};
                    if ("string" == typeof f.type) {
                        let e = "string" == typeof f.tagName ? f.tagName : "string" == typeof f.name ? f.name : void 0;
                        Object.defineProperty(p, "name", {
                            value: "node (" + r.type + (e ? "<" + e + ">" : "") + ")"
                        })
                    }
                    return p;

                    function p() {
                        var f;
                        let p, d, h, m = i;
                        if ((!t || c(r, a, s[s.length - 1] || void 0)) && (m = Array.isArray(f = n(r, s)) ? f : "number" == typeof f ? [!0, f] : null == f ? i : [f])[0] === o) return m;
                        if ("children" in r && r.children && r.children && "skip" !== m[0])
                            for (d = (l ? r.children.length : -1) + u, h = s.concat(r); d > -1 && d < r.children.length;) {
                                if ((p = e(r.children[d], d, h)())[0] === o) return p;
                                d = "number" == typeof p[1] ? p[1] : d + u
                            }
                        return m
                    }
                })(e, void 0, [])()
            }
        },
        14455: (e, t, n) => {
            n.d(t, {
                Ay: () => p
            });
            let r = "object" == typeof self ? self : globalThis,
                i = (e, t) => {
                    let n = (t, n) => (e.set(n, t), t),
                        i = o => {
                            if (e.has(o)) return e.get(o);
                            let [l, a] = t[o];
                            switch (l) {
                                case 0:
                                case -1:
                                    return n(a, o);
                                case 1:
                                    {
                                        let e = n([], o);
                                        for (let t of a) e.push(i(t));
                                        return e
                                    }
                                case 2:
                                    {
                                        let e = n({}, o);
                                        for (let [t, n] of a) e[i(t)] = i(n);
                                        return e
                                    }
                                case 3:
                                    return n(new Date(a), o);
                                case 4:
                                    {
                                        let {
                                            source: e,
                                            flags: t
                                        } = a;
                                        return n(new RegExp(e, t), o)
                                    }
                                case 5:
                                    {
                                        let e = n(new Map, o);
                                        for (let [t, n] of a) e.set(i(t), i(n));
                                        return e
                                    }
                                case 6:
                                    {
                                        let e = n(new Set, o);
                                        for (let t of a) e.add(i(t));
                                        return e
                                    }
                                case 7:
                                    {
                                        let {
                                            name: e,
                                            message: t
                                        } = a;
                                        return n(new r[e](t), o)
                                    }
                                case 8:
                                    return n(BigInt(a), o);
                                case "BigInt":
                                    return n(Object(BigInt(a)), o)
                            }
                            return n(new r[l](a), o)
                        };
                    return i
                },
                o = e => i(new Map, e)(0),
                {
                    toString: l
                } = {},
                {
                    keys: a
                } = Object,
                c = e => {
                    let t = typeof e;
                    if ("object" !== t || !e) return [0, t];
                    let n = l.call(e).slice(8, -1);
                    switch (n) {
                        case "Array":
                            return [1, ""];
                        case "Object":
                            return [2, ""];
                        case "Date":
                            return [3, ""];
                        case "RegExp":
                            return [4, ""];
                        case "Map":
                            return [5, ""];
                        case "Set":
                            return [6, ""]
                    }
                    return n.includes("Array") ? [1, n] : n.includes("Error") ? [7, n] : [2, n]
                },
                u = ([e, t]) => 0 === e && ("function" === t || "symbol" === t),
                s = (e, t, n, r) => {
                    let i = (e, t) => {
                            let i = r.push(e) - 1;
                            return n.set(t, i), i
                        },
                        o = r => {
                            if (n.has(r)) return n.get(r);
                            let [l, s] = c(r);
                            switch (l) {
                                case 0:
                                    {
                                        let t = r;
                                        switch (s) {
                                            case "bigint":
                                                l = 8, t = r.toString();
                                                break;
                                            case "function":
                                            case "symbol":
                                                if (e) throw TypeError("unable to serialize " + s);
                                                t = null;
                                                break;
                                            case "undefined":
                                                return i([-1], r)
                                        }
                                        return i([l, t], r)
                                    }
                                case 1:
                                    {
                                        if (s) return i([s, [...r]], r);
                                        let e = [],
                                            t = i([l, e], r);
                                        for (let t of r) e.push(o(t));
                                        return t
                                    }
                                case 2:
                                    {
                                        if (s) switch (s) {
                                            case "BigInt":
                                                return i([s, r.toString()], r);
                                            case "Boolean":
                                            case "Number":
                                            case "String":
                                                return i([s, r.valueOf()], r)
                                        }
                                        if (t && "toJSON" in r) return o(r.toJSON());
                                        let n = [],
                                            f = i([l, n], r);
                                        for (let t of a(r))(e || !u(c(r[t]))) && n.push([o(t), o(r[t])]);
                                        return f
                                    }
                                case 3:
                                    return i([l, r.toISOString()], r);
                                case 4:
                                    {
                                        let {
                                            source: e,
                                            flags: t
                                        } = r;
                                        return i([l, {
                                            source: e,
                                            flags: t
                                        }], r)
                                    }
                                case 5:
                                    {
                                        let t = [],
                                            n = i([l, t], r);
                                        for (let [n, i] of r)(e || !(u(c(n)) || u(c(i)))) && t.push([o(n), o(i)]);
                                        return n
                                    }
                                case 6:
                                    {
                                        let t = [],
                                            n = i([l, t], r);
                                        for (let n of r)(e || !u(c(n))) && t.push(o(n));
                                        return n
                                    }
                            }
                            let {
                                message: f
                            } = r;
                            return i([l, {
                                name: s,
                                message: f
                            }], r)
                        };
                    return o
                },
                f = (e, {
                    json: t,
                    lossy: n
                } = {}) => {
                    let r = [];
                    return s(!(t || n), !!t, new Map, r)(e), r
                },
                p = "function" == typeof structuredClone ? (e, t) => t && ("json" in t || "lossy" in t) ? o(f(e, t)) : structuredClone(e) : (e, t) => o(f(e, t))
        },
        15711: (e, t, n) => {
            n.d(t, {
                BM: () => c,
                CW: () => i,
                Ee: () => p,
                HP: () => f,
                JQ: () => a,
                Ny: () => m,
                On: () => d,
                cx: () => l,
                es: () => h,
                lV: () => o,
                ok: () => u,
                ol: () => s
            });
            let r = g(/\p{P}/u),
                i = g(/[A-Za-z]/),
                o = g(/[\dA-Za-z]/),
                l = g(/[#-'*+\--9=?A-Z^-~]/);

            function a(e) {
                return null !== e && (e < 32 || 127 === e)
            }
            let c = g(/\d/),
                u = g(/[\dA-Fa-f]/),
                s = g(/[!-/:-@[-`{-~]/);

            function f(e) {
                return null !== e && e < -2
            }

            function p(e) {
                return null !== e && (e < 0 || 32 === e)
            }

            function d(e) {
                return -2 === e || -1 === e || 32 === e
            }

            function h(e) {
                return s(e) || r(e)
            }
            let m = g(/\s/);

            function g(e) {
                return function(t) {
                    return null !== t && t > -1 && e.test(String.fromCharCode(t))
                }
            }
        },
        30311: (e, t, n) => {
            n.d(t, {
                d: () => i
            });
            let r = {};

            function i(e, t) {
                let n = t || r;
                return o(e, "boolean" != typeof n.includeImageAlt || n.includeImageAlt, "boolean" != typeof n.includeHtml || n.includeHtml)
            }

            function o(e, t, n) {
                var r;
                if ((r = e) && "object" == typeof r) {
                    if ("value" in e) return "html" !== e.type || n ? e.value : "";
                    if (t && "alt" in e && e.alt) return e.alt;
                    if ("children" in e) return l(e.children, t, n)
                }
                return Array.isArray(e) ? l(e, t, n) : ""
            }

            function l(e, t, n) {
                let r = [],
                    i = -1;
                for (; ++i < e.length;) r[i] = o(e[i], t, n);
                return r.join("")
            }
        },
        33338: (e, t, n) => {
            n.d(t, {
                W: () => r
            });

            function r(e, t, n) {
                let r = [],
                    i = -1;
                for (; ++i < e.length;) {
                    let o = e[i].resolveAll;
                    o && !r.includes(o) && (t = o(t, n), r.push(o))
                }
                return t
            }
        },
        36968: (e, t, n) => {
            n.d(t, {
                A: () => _
            });
            var r = n(14455),
                i = n(6725),
                o = n(44483),
                l = n(3610),
                a = n(88367),
                c = n(50650),
                u = n(15444),
                s = n(52356);
            let f = {}.hasOwnProperty;

            function p(e, t) {
                let n = t || {};

                function r(t, ...n) {
                    let i = r.invalid,
                        o = r.handlers;
                    if (t && f.call(t, e)) {
                        let n = String(t[e]);
                        i = f.call(o, n) ? o[n] : r.unknown
                    }
                    if (i) return i.call(this, t, ...n)
                }
                return r.handlers = n.handlers || {}, r.invalid = n.invalid, r.unknown = n.unknown, r
            }
            let d = {}.hasOwnProperty,
                h = p("type", {
                    handlers: {
                        root: function(e, t) {
                            let n = {
                                nodeName: "#document",
                                mode: (e.data || {}).quirksMode ? "quirks" : "no-quirks",
                                childNodes: []
                            };
                            return n.childNodes = m(e.children, n, t), g(e, n), n
                        },
                        element: function(e, t) {
                            let n, r = t;
                            "element" === e.type && "svg" === e.tagName.toLowerCase() && "html" === t.space && (r = a.JW);
                            let i = [];
                            if (e.properties) {
                                for (n in e.properties)
                                    if ("children" !== n && d.call(e.properties, n)) {
                                        let t = function(e, t, n) {
                                            let r = (0, c.I)(e, t);
                                            if (!1 === n || null == n || "number" == typeof n && Number.isNaN(n) || !n && r.boolean) return;
                                            Array.isArray(n) && (n = r.commaSeparated ? (0, o.A)(n) : (0, u.A)(n));
                                            let i = {
                                                name: r.attribute,
                                                value: !0 === n ? "" : String(n)
                                            };
                                            if (r.space && "html" !== r.space && "svg" !== r.space) {
                                                let e = i.name.indexOf(":");
                                                e < 0 ? i.prefix = "" : (i.name = i.name.slice(e + 1), i.prefix = r.attribute.slice(0, e)), i.namespace = s.t[r.space]
                                            }
                                            return i
                                        }(r, n, e.properties[n]);
                                        t && i.push(t)
                                    }
                            }
                            let f = r.space;
                            (0, l.ok)(f);
                            let p = {
                                nodeName: e.tagName,
                                tagName: e.tagName,
                                attrs: i,
                                namespaceURI: s.t[f],
                                childNodes: [],
                                parentNode: null
                            };
                            return p.childNodes = m(e.children, p, r), g(e, p), "template" === e.tagName && e.content && (p.content = function(e, t) {
                                let n = {
                                    nodeName: "#document-fragment",
                                    childNodes: []
                                };
                                return n.childNodes = m(e.children, n, t), g(e, n), n
                            }(e.content, r)), p
                        },
                        text: function(e) {
                            let t = {
                                nodeName: "#text",
                                value: e.value,
                                parentNode: null
                            };
                            return g(e, t), t
                        },
                        comment: function(e) {
                            let t = {
                                nodeName: "#comment",
                                data: e.value,
                                parentNode: null
                            };
                            return g(e, t), t
                        },
                        doctype: function(e) {
                            let t = {
                                nodeName: "#documentType",
                                name: "html",
                                publicId: "",
                                systemId: "",
                                parentNode: null
                            };
                            return g(e, t), t
                        }
                    }
                });

            function m(e, t, n) {
                let r = -1,
                    i = [];
                if (e)
                    for (; ++r < e.length;) {
                        let o = h(e[r], n);
                        o.parentNode = t, i.push(o)
                    }
                return i
            }

            function g(e, t) {
                let n = e.position;
                n && n.start && n.end && ((0, l.ok)("number" == typeof n.start.offset), (0, l.ok)("number" == typeof n.end.offset), t.sourceCodeLocation = {
                    startLine: n.start.line,
                    startCol: n.start.column,
                    startOffset: n.start.offset,
                    endLine: n.end.line,
                    endCol: n.end.column,
                    endOffset: n.end.offset
                })
            }
            let k = ["area", "base", "basefont", "bgsound", "br", "col", "command", "embed", "frame", "hr", "image", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"];
            var y = n(96606),
                x = n(46029),
                v = n(73435);
            let b = new Set(["mdxFlowExpression", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxTextExpression", "mdxjsEsm"]),
                S = {
                    sourceCodeLocationInfo: !0,
                    scriptingEnabled: !1
                };

            function w(e, t) {
                let n = function(e) {
                        let t = "root" === e.type ? e.children[0] : e;
                        return !!(t && ("doctype" === t.type || "element" === t.type && "html" === t.tagName))
                    }(e),
                    r = p("type", {
                        handlers: {
                            root: N,
                            element: P,
                            text: C,
                            comment: E,
                            doctype: I,
                            raw: z
                        },
                        unknown: O
                    }),
                    o = {
                        parser: n ? new y.iX(S) : y.iX.getFragmentParser(void 0, S),
                        handle(e) {
                            r(e, o)
                        },
                        stitches: !1,
                        options: t || {}
                    };
                r(e, o), A(o, (0, x.PW)());
                let l = n ? o.parser.document : o.parser.getFragment(),
                    a = (0, i.D)(l, {
                        file: o.options.file
                    });
                return (o.stitches && (0, v.YR)(a, "comment", function(e, t, n) {
                    if (e.value.stitch && n && void 0 !== t) return n.children[t] = e.value.stitch, t
                }), "root" === a.type && 1 === a.children.length && a.children[0].type === e.type) ? a.children[0] : a
            }

            function T(e, t) {
                let n = -1;
                if (e)
                    for (; ++n < e.length;) t.handle(e[n])
            }

            function N(e, t) {
                T(e.children, t)
            }

            function P(e, t) {
                (function(e, t) {
                    if (t.parser.tokenizer.state === y.V_.PLAINTEXT) return;
                    A(t, (0, x.PW)(e));
                    let n = t.parser.openElements.current,
                        r = "namespaceURI" in n ? n.namespaceURI : s.t.html;
                    r === s.t.html && "svg" === e.tagName && (r = s.t.svg);
                    let i = h({ ...e,
                            children: []
                        }, "svg" === ({
                            space: r === s.t.svg ? "svg" : "html"
                        }).space ? a.JW : a.qy),
                        o = "attrs" in i ? i.attrs : [],
                        l = {
                            type: y.ou.k.START_TAG,
                            tagName: e.tagName,
                            tagID: y.qy.getTagID(e.tagName),
                            selfClosing: !1,
                            ackSelfClosing: !1,
                            attrs: o,
                            location: H(e)
                        };
                    t.parser.currentToken = l, t.parser._processToken(t.parser.currentToken), t.parser.tokenizer.lastStartTagName = e.tagName
                })(e, t), T(e.children, t),
                    function(e, t) {
                        if (!t.parser.tokenizer.inForeignNode && k.includes(e.tagName) || t.parser.tokenizer.state === y.V_.PLAINTEXT) return;
                        A(t, (0, x.Y)(e));
                        let n = {
                            type: y.ou.k.END_TAG,
                            tagName: e.tagName,
                            tagID: y.qy.getTagID(e.tagName),
                            selfClosing: !1,
                            ackSelfClosing: !1,
                            attrs: [],
                            location: H(e)
                        };
                        t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken), n.tagName === t.parser.tokenizer.lastStartTagName && (t.parser.tokenizer.state === y.V_.RCDATA || t.parser.tokenizer.state === y.V_.RAWTEXT || t.parser.tokenizer.state === y.V_.SCRIPT_DATA) && (t.parser.tokenizer.state = y.V_.DATA)
                    }(e, t)
            }

            function C(e, t) {
                let n = {
                    type: y.ou.k.CHARACTER,
                    chars: e.value,
                    location: H(e)
                };
                A(t, (0, x.PW)(e)), t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken)
            }

            function I(e, t) {
                let n = {
                    type: y.ou.k.DOCTYPE,
                    name: "html",
                    forceQuirks: !1,
                    publicId: "",
                    systemId: "",
                    location: H(e)
                };
                A(t, (0, x.PW)(e)), t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken)
            }

            function E(e, t) {
                let n = e.value,
                    r = {
                        type: y.ou.k.COMMENT,
                        data: n,
                        location: H(e)
                    };
                A(t, (0, x.PW)(e)), t.parser.currentToken = r, t.parser._processToken(t.parser.currentToken)
            }

            function z(e, t) {
                if (t.parser.tokenizer.preprocessor.html = "", t.parser.tokenizer.preprocessor.pos = -1, t.parser.tokenizer.preprocessor.lastGapPos = -2, t.parser.tokenizer.preprocessor.gapStack = [], t.parser.tokenizer.preprocessor.skipNextNewLine = !1, t.parser.tokenizer.preprocessor.lastChunkWritten = !1, t.parser.tokenizer.preprocessor.endOfChunkHit = !1, t.parser.tokenizer.preprocessor.isEol = !1, F(t, (0, x.PW)(e)), t.parser.tokenizer.write(e.value, !1), t.parser.tokenizer._runParsingLoop(), 72 === t.parser.tokenizer.state || 78 === t.parser.tokenizer.state) {
                    t.parser.tokenizer.preprocessor.lastChunkWritten = !0;
                    let e = t.parser.tokenizer._consume();
                    t.parser.tokenizer._callState(e)
                }
            }

            function O(e, t) {
                if (t.options.passThrough && t.options.passThrough.includes(e.type)) {
                    var n;
                    t.stitches = !0;
                    let i = "children" in (n = e) ? (0, r.Ay)({ ...n,
                        children: []
                    }) : (0, r.Ay)(n);
                    "children" in e && "children" in i && (i.children = w({
                        type: "root",
                        children: e.children
                    }, t.options).children), E({
                        type: "comment",
                        value: {
                            stitch: i
                        }
                    }, t)
                } else {
                    let t = "";
                    throw b.has(e.type) && (t = ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"), Error("Cannot compile `" + e.type + "` node" + t)
                }
            }

            function A(e, t) {
                F(e, t);
                let n = e.parser.tokenizer.currentCharacterToken;
                n && n.location && (n.location.endLine = e.parser.tokenizer.preprocessor.line, n.location.endCol = e.parser.tokenizer.preprocessor.col + 1, n.location.endOffset = e.parser.tokenizer.preprocessor.offset + 1, e.parser.currentToken = n, e.parser._processToken(e.parser.currentToken)), e.parser.tokenizer.paused = !1, e.parser.tokenizer.inLoop = !1, e.parser.tokenizer.active = !1, e.parser.tokenizer.returnState = y.V_.DATA, e.parser.tokenizer.charRefCode = -1, e.parser.tokenizer.consumedAfterSnapshot = -1, e.parser.tokenizer.currentLocation = null, e.parser.tokenizer.currentCharacterToken = null, e.parser.tokenizer.currentToken = null, e.parser.tokenizer.currentAttr = {
                    name: "",
                    value: ""
                }
            }

            function F(e, t) {
                if (t && void 0 !== t.offset) {
                    let n = {
                        startLine: t.line,
                        startCol: t.column,
                        startOffset: t.offset,
                        endLine: -1,
                        endCol: -1,
                        endOffset: -1
                    };
                    e.parser.tokenizer.preprocessor.lineStartPos = -t.column + 1, e.parser.tokenizer.preprocessor.droppedBufferSize = t.offset, e.parser.tokenizer.preprocessor.line = t.line, e.parser.tokenizer.currentLocation = n
                }
            }

            function H(e) {
                let t = (0, x.PW)(e) || {
                        line: void 0,
                        column: void 0,
                        offset: void 0
                    },
                    n = (0, x.Y)(e) || {
                        line: void 0,
                        column: void 0,
                        offset: void 0
                    };
                return {
                    startLine: t.line,
                    startCol: t.column,
                    startOffset: t.offset,
                    endLine: n.line,
                    endCol: n.column,
                    endOffset: n.offset
                }
            }

            function _(e) {
                return function(t, n) {
                    return w(t, { ...e,
                        file: n
                    })
                }
            }
        },
        39895: (e, t, n) => {
            n.d(t, {
                B: () => r
            });

            function r(e) {
                return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase()
            }
        },
        64642: (e, t, n) => {
            n.d(t, {
                C: () => r
            });
            let r = function(e) {
                var t, n;
                if (null == e) return o;
                if ("function" == typeof e) return i(e);
                if ("object" == typeof e) {
                    return Array.isArray(e) ? function(e) {
                        let t = [],
                            n = -1;
                        for (; ++n < e.length;) t[n] = r(e[n]);
                        return i(function(...e) {
                            let n = -1;
                            for (; ++n < t.length;)
                                if (t[n].apply(this, e)) return !0;
                            return !1
                        })
                    }(e) : (t = e, i(function(e) {
                        let n;
                        for (n in t)
                            if (e[n] !== t[n]) return !1;
                        return !0
                    }))
                }
                if ("string" == typeof e) {
                    return n = e, i(function(e) {
                        return e && e.type === n
                    })
                }
                throw Error("Expected function, string, or object as test")
            };

            function i(e) {
                return function(t, n, r) {
                    return !!(function(e) {
                        return null !== e && "object" == typeof e && "type" in e
                    }(t) && e.call(this, t, "number" == typeof n ? n : void 0, r || void 0))
                }
            }

            function o() {
                return !0
            }
        },
        67776: (e, t, n) => {
            function r(e, t, n, r) {
                let i, o = e.length,
                    l = 0;
                if (t = t < 0 ? -t > o ? 0 : o + t : t > o ? o : t, n = n > 0 ? n : 0, r.length < 1e4)(i = Array.from(r)).unshift(t, n), e.splice(...i);
                else
                    for (n && e.splice(t, n); l < r.length;)(i = r.slice(l, l + 1e4)).unshift(t, 0), e.splice(...i), l += 1e4, t += 1e4
            }

            function i(e, t) {
                return e.length > 0 ? (r(e, e.length, 0, t), e) : t
            }
            n.d(t, {
                V: () => i,
                m: () => r
            })
        },
        69782: (e, t, n) => {
            n.d(t, {
                B: () => o
            });
            var r = n(71368),
                i = n(15711);
            let o = {
                tokenize: function(e, t, n) {
                    return function(t) {
                        return (0, i.On)(t) ? (0, r.N)(e, o, "linePrefix")(t) : o(t)
                    };

                    function o(e) {
                        return null === e || (0, i.HP)(e) ? t(e) : n(e)
                    }
                },
                partial: !0
            }
        },
        71368: (e, t, n) => {
            n.d(t, {
                N: () => i
            });
            var r = n(15711);

            function i(e, t, n, i) {
                let o = i ? i - 1 : Number.POSITIVE_INFINITY,
                    l = 0;
                return function(i) {
                    return (0, r.On)(i) ? (e.enter(n), function i(a) {
                        return (0, r.On)(a) && l++ < o ? (e.consume(a), i) : (e.exit(n), t(a))
                    }(i)) : t(i)
                }
            }
        },
        73435: (e, t, n) => {
            n.d(t, {
                YR: () => i
            });
            var r = n(982);

            function i(e, t, n, i) {
                let o, l, a;
                "function" == typeof t && "function" != typeof n ? (l = void 0, a = t, o = n) : (l = t, a = n, o = i), (0, r.VG)(e, l, function(e, t) {
                    let n = t[t.length - 1],
                        r = n ? n.children.indexOf(e) : void 0;
                    return a(e, r, n)
                }, o)
            }
        },
        74358: (e, t, n) => {
            n.d(t, {
                S: () => i
            });
            var r = n(15711);

            function i(e) {
                return null === e || (0, r.Ee)(e) || (0, r.Ny)(e) ? 1 : (0, r.es)(e) ? 2 : void 0
            }
        },
        77333: (e, t, n) => {
            n.d(t, {
                o: () => e$,
                L: () => eZ
            });
            var r = {};
            n.r(r), n.d(r, {
                attentionMarkers: () => em,
                contentInitial: () => eu,
                disable: () => eg,
                document: () => ec,
                flow: () => ef,
                flowInitial: () => es,
                insideSpan: () => eh,
                string: () => ep,
                text: () => ed
            });
            var i = n(3610),
                o = n(51570);
            let l = {
                action: ["form"],
                cite: ["blockquote", "del", "ins", "q"],
                data: ["object"],
                formAction: ["button", "input"],
                href: ["a", "area", "base", "link"],
                icon: ["menuitem"],
                itemId: null,
                manifest: ["html"],
                ping: ["a", "area"],
                poster: ["video"],
                src: ["audio", "embed", "iframe", "img", "input", "script", "source", "track", "video"]
            };
            var a = n(37876),
                c = n(30311),
                u = n(67776);

            function s(e) {
                let t, n, r, i, o, l, a, c = {},
                    s = -1;
                for (; ++s < e.length;) {
                    for (; s in c;) s = c[s];
                    if (t = e[s], s && "chunkFlow" === t[1].type && "listItemPrefix" === e[s - 1][1].type && ((r = 0) < (l = t[1]._tokenizer.events).length && "lineEndingBlank" === l[r][1].type && (r += 2), r < l.length && "content" === l[r][1].type))
                        for (; ++r < l.length && "content" !== l[r][1].type;) "chunkText" === l[r][1].type && (l[r][1]._isInFirstContentOfListItem = !0, r++);
                    if ("enter" === t[0]) t[1].contentType && (Object.assign(c, function(e, t) {
                        let n, r, i = e[t][1],
                            o = e[t][2],
                            l = t - 1,
                            a = [],
                            c = i._tokenizer || o.parser[i.contentType](i.start),
                            s = c.events,
                            f = [],
                            p = {},
                            d = -1,
                            h = i,
                            m = 0,
                            g = 0,
                            k = [0];
                        for (; h;) {
                            for (; e[++l][1] !== h;);
                            a.push(l), !h._tokenizer && (n = o.sliceStream(h), h.next || n.push(null), r && c.defineSkip(h.start), h._isInFirstContentOfListItem && (c._gfmTasklistFirstContentOfListItem = !0), c.write(n), h._isInFirstContentOfListItem && (c._gfmTasklistFirstContentOfListItem = void 0)), r = h, h = h.next
                        }
                        for (h = i; ++d < s.length;) "exit" === s[d][0] && "enter" === s[d - 1][0] && s[d][1].type === s[d - 1][1].type && s[d][1].start.line !== s[d][1].end.line && (g = d + 1, k.push(g), h._tokenizer = void 0, h.previous = void 0, h = h.next);
                        for (c.events = [], h ? (h._tokenizer = void 0, h.previous = void 0) : k.pop(), d = k.length; d--;) {
                            let t = s.slice(k[d], k[d + 1]),
                                n = a.pop();
                            f.unshift([n, n + t.length - 1]), (0, u.m)(e, n, 2, t)
                        }
                        for (d = -1; ++d < f.length;) p[m + f[d][0]] = m + f[d][1], m += f[d][1] - f[d][0] - 1;
                        return p
                    }(e, s)), s = c[s], a = !0);
                    else if (t[1]._container) {
                        for (r = s, n = void 0; r--;)
                            if ("lineEnding" === (i = e[r])[1].type || "lineEndingBlank" === i[1].type) "enter" === i[0] && (n && (e[n][1].type = "lineEndingBlank"), i[1].type = "lineEnding", n = r);
                            else break;
                        n && (t[1].end = Object.assign({}, e[n][1].start), (o = e.slice(n, s)).unshift(t), (0, u.m)(e, n, s - n + 1, o))
                    }
                }
                return !a
            }
            var f = n(94988),
                p = n(71368),
                d = n(15711);
            let h = {
                    tokenize: function(e) {
                        let t, n = e.attempt(this.parser.constructs.contentInitial, function(t) {
                            return null === t ? void e.consume(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), (0, p.N)(e, n, "linePrefix"))
                        }, function(n) {
                            return e.enter("paragraph"),
                                function n(r) {
                                    let i = e.enter("chunkText", {
                                        contentType: "text",
                                        previous: t
                                    });
                                    return t && (t.next = i), t = i,
                                        function t(r) {
                                            if (null === r) {
                                                e.exit("chunkText"), e.exit("paragraph"), e.consume(r);
                                                return
                                            }
                                            return (0, d.HP)(r) ? (e.consume(r), e.exit("chunkText"), n) : (e.consume(r), t)
                                        }(r)
                                }(n)
                        });
                        return n
                    }
                },
                m = {
                    tokenize: function(e) {
                        let t, n, r, i = this,
                            o = [],
                            l = 0;
                        return a;

                        function a(t) {
                            if (l < o.length) {
                                let n = o[l];
                                return i.containerState = n[1], e.attempt(n[0].continuation, c, s)(t)
                            }
                            return s(t)
                        }

                        function c(e) {
                            if (l++, i.containerState._closeFlow) {
                                let n;
                                i.containerState._closeFlow = void 0, t && v();
                                let r = i.events.length,
                                    o = r;
                                for (; o--;)
                                    if ("exit" === i.events[o][0] && "chunkFlow" === i.events[o][1].type) {
                                        n = i.events[o][1].end;
                                        break
                                    }
                                x(l);
                                let a = r;
                                for (; a < i.events.length;) i.events[a][1].end = Object.assign({}, n), a++;
                                return (0, u.m)(i.events, o + 1, 0, i.events.slice(r)), i.events.length = a, s(e)
                            }
                            return a(e)
                        }

                        function s(n) {
                            if (l === o.length) {
                                if (!t) return h(n);
                                if (t.currentConstruct && t.currentConstruct.concrete) return k(n);
                                i.interrupt = !!(t.currentConstruct && !t._gfmTableDynamicInterruptHack)
                            }
                            return i.containerState = {}, e.check(g, f, p)(n)
                        }

                        function f(e) {
                            return t && v(), x(l), h(e)
                        }

                        function p(e) {
                            return i.parser.lazy[i.now().line] = l !== o.length, r = i.now().offset, k(e)
                        }

                        function h(t) {
                            return i.containerState = {}, e.attempt(g, m, k)(t)
                        }

                        function m(e) {
                            return l++, o.push([i.currentConstruct, i.containerState]), h(e)
                        }

                        function k(r) {
                            if (null === r) {
                                t && v(), x(0), e.consume(r);
                                return
                            }
                            return t = t || i.parser.flow(i.now()), e.enter("chunkFlow", {
                                    contentType: "flow",
                                    previous: n,
                                    _tokenizer: t
                                }),
                                function t(n) {
                                    if (null === n) {
                                        y(e.exit("chunkFlow"), !0), x(0), e.consume(n);
                                        return
                                    }
                                    return (0, d.HP)(n) ? (e.consume(n), y(e.exit("chunkFlow")), l = 0, i.interrupt = void 0, a) : (e.consume(n), t)
                                }(r)
                        }

                        function y(e, o) {
                            let a = i.sliceStream(e);
                            if (o && a.push(null), e.previous = n, n && (n.next = e), n = e, t.defineSkip(e.start), t.write(a), i.parser.lazy[e.start.line]) {
                                let e, n, o = t.events.length;
                                for (; o--;)
                                    if (t.events[o][1].start.offset < r && (!t.events[o][1].end || t.events[o][1].end.offset > r)) return;
                                let a = i.events.length,
                                    c = a;
                                for (; c--;)
                                    if ("exit" === i.events[c][0] && "chunkFlow" === i.events[c][1].type) {
                                        if (e) {
                                            n = i.events[c][1].end;
                                            break
                                        }
                                        e = !0
                                    }
                                for (x(l), o = a; o < i.events.length;) i.events[o][1].end = Object.assign({}, n), o++;
                                (0, u.m)(i.events, c + 1, 0, i.events.slice(a)), i.events.length = o
                            }
                        }

                        function x(t) {
                            let n = o.length;
                            for (; n-- > t;) {
                                let t = o[n];
                                i.containerState = t[1], t[0].exit.call(i, e)
                            }
                            o.length = t
                        }

                        function v() {
                            t.write([null]), n = void 0, t = void 0, i.containerState._closeFlow = void 0
                        }
                    }
                },
                g = {
                    tokenize: function(e, t, n) {
                        return (0, p.N)(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)
                    }
                };
            var k = n(69782);
            let y = {
                    tokenize: function(e, t) {
                        let n;
                        return function(t) {
                            return e.enter("content"), n = e.enter("chunkContent", {
                                contentType: "content"
                            }), r(t)
                        };

                        function r(t) {
                            return null === t ? i(t) : (0, d.HP)(t) ? e.check(x, o, i)(t) : (e.consume(t), r)
                        }

                        function i(n) {
                            return e.exit("chunkContent"), e.exit("content"), t(n)
                        }

                        function o(t) {
                            return e.consume(t), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
                                contentType: "content",
                                previous: n
                            }), n = n.next, r
                        }
                    },
                    resolve: function(e) {
                        return s(e), e
                    }
                },
                x = {
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), (0, p.N)(e, i, "linePrefix")
                        };

                        function i(i) {
                            if (null === i || (0, d.HP)(i)) return n(i);
                            let o = r.events[r.events.length - 1];
                            return !r.parser.constructs.disable.null.includes("codeIndented") && o && "linePrefix" === o[1].type && o[2].sliceSerialize(o[1], !0).length >= 4 ? t(i) : e.interrupt(r.parser.constructs.flow, n, t)(i)
                        }
                    },
                    partial: !0
                },
                v = {
                    tokenize: function(e) {
                        let t = this,
                            n = e.attempt(k.B, function(r) {
                                return null === r ? void e.consume(r) : (e.enter("lineEndingBlank"), e.consume(r), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n)
                            }, e.attempt(this.parser.constructs.flowInitial, r, (0, p.N)(e, e.attempt(this.parser.constructs.flow, r, e.attempt(y, r)), "linePrefix")));
                        return n;

                        function r(r) {
                            return null === r ? void e.consume(r) : (e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), t.currentConstruct = void 0, n)
                        }
                    }
                },
                b = {
                    resolveAll: N()
                },
                S = T("string"),
                w = T("text");

            function T(e) {
                return {
                    tokenize: function(t) {
                        let n = this,
                            r = this.parser.constructs[e],
                            i = t.attempt(r, o, l);
                        return o;

                        function o(e) {
                            return c(e) ? i(e) : l(e)
                        }

                        function l(e) {
                            return null === e ? void t.consume(e) : (t.enter("data"), t.consume(e), a)
                        }

                        function a(e) {
                            return c(e) ? (t.exit("data"), i(e)) : (t.consume(e), a)
                        }

                        function c(e) {
                            if (null === e) return !0;
                            let t = r[e],
                                i = -1;
                            if (t)
                                for (; ++i < t.length;) {
                                    let e = t[i];
                                    if (!e.previous || e.previous.call(n, n.previous)) return !0
                                }
                            return !1
                        }
                    },
                    resolveAll: N("text" === e ? P : void 0)
                }
            }

            function N(e) {
                return function(t, n) {
                    let r, i = -1;
                    for (; ++i <= t.length;) void 0 === r ? t[i] && "data" === t[i][1].type && (r = i, i++) : t[i] && "data" === t[i][1].type || (i !== r + 2 && (t[r][1].end = t[i - 1][1].end, t.splice(r + 2, i - r - 2), i = r + 2), r = void 0);
                    return e ? e(t, n) : t
                }
            }

            function P(e, t) {
                let n = 0;
                for (; ++n <= e.length;)
                    if ((n === e.length || "lineEnding" === e[n][1].type) && "data" === e[n - 1][1].type) {
                        let r, i = e[n - 1][1],
                            o = t.sliceStream(i),
                            l = o.length,
                            a = -1,
                            c = 0;
                        for (; l--;) {
                            let e = o[l];
                            if ("string" == typeof e) {
                                for (a = e.length; 32 === e.charCodeAt(a - 1);) c++, a--;
                                if (a) break;
                                a = -1
                            } else if (-2 === e) r = !0, c++;
                            else if (-1 === e);
                            else {
                                l++;
                                break
                            }
                        }
                        if (c) {
                            let o = {
                                type: n === e.length || r || c < 2 ? "lineSuffix" : "hardBreakTrailing",
                                start: {
                                    line: i.end.line,
                                    column: i.end.column - c,
                                    offset: i.end.offset - c,
                                    _index: i.start._index + l,
                                    _bufferIndex: l ? a : i.start._bufferIndex + a
                                },
                                end: Object.assign({}, i.end)
                            };
                            i.end = Object.assign({}, o.start), i.start.offset === i.end.offset ? Object.assign(i, o) : (e.splice(n, 0, ["enter", o, t], ["exit", o, t]), n += 2)
                        }
                        n++
                    }
                return e
            }
            var C = n(33338);
            let I = {
                    name: "thematicBreak",
                    tokenize: function(e, t, n) {
                        let r, i = 0;
                        return function(o) {
                            var l;
                            return e.enter("thematicBreak"), r = l = o,
                                function o(l) {
                                    return l === r ? (e.enter("thematicBreakSequence"), function t(n) {
                                        return n === r ? (e.consume(n), i++, t) : (e.exit("thematicBreakSequence"), (0, d.On)(n) ? (0, p.N)(e, o, "whitespace")(n) : o(n))
                                    }(l)) : i >= 3 && (null === l || (0, d.HP)(l)) ? (e.exit("thematicBreak"), t(l)) : n(l)
                                }(l)
                        }
                    }
                },
                E = {
                    name: "list",
                    tokenize: function(e, t, n) {
                        let r = this,
                            i = r.events[r.events.length - 1],
                            o = i && "linePrefix" === i[1].type ? i[2].sliceSerialize(i[1], !0).length : 0,
                            l = 0;
                        return function(t) {
                            let i = r.containerState.type || (42 === t || 43 === t || 45 === t ? "listUnordered" : "listOrdered");
                            if ("listUnordered" === i ? !r.containerState.marker || t === r.containerState.marker : (0, d.BM)(t)) {
                                if (r.containerState.type || (r.containerState.type = i, e.enter(i, {
                                        _container: !0
                                    })), "listUnordered" === i) return e.enter("listItemPrefix"), 42 === t || 45 === t ? e.check(I, n, a)(t) : a(t);
                                if (!r.interrupt || 49 === t) return e.enter("listItemPrefix"), e.enter("listItemValue"),
                                    function t(i) {
                                        return (0, d.BM)(i) && ++l < 10 ? (e.consume(i), t) : (!r.interrupt || l < 2) && (r.containerState.marker ? i === r.containerState.marker : 41 === i || 46 === i) ? (e.exit("listItemValue"), a(i)) : n(i)
                                    }(t)
                            }
                            return n(t)
                        };

                        function a(t) {
                            return e.enter("listItemMarker"), e.consume(t), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || t, e.check(k.B, r.interrupt ? n : c, e.attempt(z, s, u))
                        }

                        function c(e) {
                            return r.containerState.initialBlankLine = !0, o++, s(e)
                        }

                        function u(t) {
                            return (0, d.On)(t) ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), s) : n(t)
                        }

                        function s(n) {
                            return r.containerState.size = o + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(n)
                        }
                    },
                    continuation: {
                        tokenize: function(e, t, n) {
                            let r = this;
                            return r.containerState._closeFlow = void 0, e.check(k.B, function(n) {
                                return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, (0, p.N)(e, t, "listItemIndent", r.containerState.size + 1)(n)
                            }, function(n) {
                                return r.containerState.furtherBlankLines || !(0, d.On)(n) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, i(n)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(O, t, i)(n))
                            });

                            function i(i) {
                                return r.containerState._closeFlow = !0, r.interrupt = void 0, (0, p.N)(e, e.attempt(E, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(i)
                            }
                        }
                    },
                    exit: function(e) {
                        e.exit(this.containerState.type)
                    }
                },
                z = {
                    tokenize: function(e, t, n) {
                        let r = this;
                        return (0, p.N)(e, function(e) {
                            let i = r.events[r.events.length - 1];
                            return !(0, d.On)(e) && i && "listItemPrefixWhitespace" === i[1].type ? t(e) : n(e)
                        }, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5)
                    },
                    partial: !0
                },
                O = {
                    tokenize: function(e, t, n) {
                        let r = this;
                        return (0, p.N)(e, function(e) {
                            let i = r.events[r.events.length - 1];
                            return i && "listItemIndent" === i[1].type && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e)
                        }, "listItemIndent", r.containerState.size + 1)
                    },
                    partial: !0
                },
                A = {
                    name: "blockQuote",
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            if (62 === t) {
                                let n = r.containerState;
                                return n.open || (e.enter("blockQuote", {
                                    _container: !0
                                }), n.open = !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(t), e.exit("blockQuoteMarker"), i
                            }
                            return n(t)
                        };

                        function i(n) {
                            return (0, d.On)(n) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(n), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(n))
                        }
                    },
                    continuation: {
                        tokenize: function(e, t, n) {
                            let r = this;
                            return function(t) {
                                return (0, d.On)(t) ? (0, p.N)(e, i, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : i(t)
                            };

                            function i(r) {
                                return e.attempt(A, t, n)(r)
                            }
                        }
                    },
                    exit: function(e) {
                        e.exit("blockQuote")
                    }
                };

            function F(e, t, n, r, i, o, l, a, c) {
                let u = c || Number.POSITIVE_INFINITY,
                    s = 0;
                return function(t) {
                    return 60 === t ? (e.enter(r), e.enter(i), e.enter(o), e.consume(t), e.exit(o), f) : null === t || 32 === t || 41 === t || (0, d.JQ)(t) ? n(t) : (e.enter(r), e.enter(l), e.enter(a), e.enter("chunkString", {
                        contentType: "string"
                    }), m(t))
                };

                function f(n) {
                    return 62 === n ? (e.enter(o), e.consume(n), e.exit(o), e.exit(i), e.exit(r), t) : (e.enter(a), e.enter("chunkString", {
                        contentType: "string"
                    }), p(n))
                }

                function p(t) {
                    return 62 === t ? (e.exit("chunkString"), e.exit(a), f(t)) : null === t || 60 === t || (0, d.HP)(t) ? n(t) : (e.consume(t), 92 === t ? h : p)
                }

                function h(t) {
                    return 60 === t || 62 === t || 92 === t ? (e.consume(t), p) : p(t)
                }

                function m(i) {
                    return !s && (null === i || 41 === i || (0, d.Ee)(i)) ? (e.exit("chunkString"), e.exit(a), e.exit(l), e.exit(r), t(i)) : s < u && 40 === i ? (e.consume(i), s++, m) : 41 === i ? (e.consume(i), s--, m) : null === i || 32 === i || 40 === i || (0, d.JQ)(i) ? n(i) : (e.consume(i), 92 === i ? g : m)
                }

                function g(t) {
                    return 40 === t || 41 === t || 92 === t ? (e.consume(t), m) : m(t)
                }
            }

            function H(e, t, n, r, i, o) {
                let l, a = this,
                    c = 0;
                return function(t) {
                    return e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(o), u
                };

                function u(f) {
                    return c > 999 || null === f || 91 === f || 93 === f && !l || 94 === f && !c && "_hiddenFootnoteSupport" in a.parser.constructs ? n(f) : 93 === f ? (e.exit(o), e.enter(i), e.consume(f), e.exit(i), e.exit(r), t) : (0, d.HP)(f) ? (e.enter("lineEnding"), e.consume(f), e.exit("lineEnding"), u) : (e.enter("chunkString", {
                        contentType: "string"
                    }), s(f))
                }

                function s(t) {
                    return null === t || 91 === t || 93 === t || (0, d.HP)(t) || c++ > 999 ? (e.exit("chunkString"), u(t)) : (e.consume(t), l || (l = !(0, d.On)(t)), 92 === t ? f : s)
                }

                function f(t) {
                    return 91 === t || 92 === t || 93 === t ? (e.consume(t), c++, s) : s(t)
                }
            }

            function _(e, t, n, r, i, o) {
                let l;
                return function(t) {
                    return 34 === t || 39 === t || 40 === t ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), l = 40 === t ? 41 : t, a) : n(t)
                };

                function a(n) {
                    return n === l ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(o), c(n))
                }

                function c(t) {
                    return t === l ? (e.exit(o), a(l)) : null === t ? n(t) : (0, d.HP)(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), (0, p.N)(e, c, "linePrefix")) : (e.enter("chunkString", {
                        contentType: "string"
                    }), u(t))
                }

                function u(t) {
                    return t === l || null === t || (0, d.HP)(t) ? (e.exit("chunkString"), c(t)) : (e.consume(t), 92 === t ? s : u)
                }

                function s(t) {
                    return t === l || 92 === t ? (e.consume(t), u) : u(t)
                }
            }

            function D(e, t) {
                let n;
                return function r(i) {
                    return (0, d.HP)(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), n = !0, r) : (0, d.On)(i) ? (0, p.N)(e, r, n ? "linePrefix" : "lineSuffix")(i) : t(i)
                }
            }
            var L = n(39895);
            let M = {
                    tokenize: function(e, t, n) {
                        return function(t) {
                            return (0, d.Ee)(t) ? D(e, r)(t) : n(t)
                        };

                        function r(t) {
                            return _(e, i, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t)
                        }

                        function i(t) {
                            return (0, d.On)(t) ? (0, p.N)(e, o, "whitespace")(t) : o(t)
                        }

                        function o(e) {
                            return null === e || (0, d.HP)(e) ? t(e) : n(e)
                        }
                    },
                    partial: !0
                },
                B = {
                    name: "codeIndented",
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            return e.enter("codeIndented"), (0, p.N)(e, i, "linePrefix", 5)(t)
                        };

                        function i(t) {
                            let i = r.events[r.events.length - 1];
                            return i && "linePrefix" === i[1].type && i[2].sliceSerialize(i[1], !0).length >= 4 ? function t(n) {
                                return null === n ? o(n) : (0, d.HP)(n) ? e.attempt(j, t, o)(n) : (e.enter("codeFlowValue"), function n(r) {
                                    return null === r || (0, d.HP)(r) ? (e.exit("codeFlowValue"), t(r)) : (e.consume(r), n)
                                }(n))
                            }(t) : n(t)
                        }

                        function o(n) {
                            return e.exit("codeIndented"), t(n)
                        }
                    }
                },
                j = {
                    tokenize: function(e, t, n) {
                        let r = this;
                        return i;

                        function i(t) {
                            return r.parser.lazy[r.now().line] ? n(t) : (0, d.HP)(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i) : (0, p.N)(e, o, "linePrefix", 5)(t)
                        }

                        function o(e) {
                            let o = r.events[r.events.length - 1];
                            return o && "linePrefix" === o[1].type && o[2].sliceSerialize(o[1], !0).length >= 4 ? t(e) : (0, d.HP)(e) ? i(e) : n(e)
                        }
                    },
                    partial: !0
                },
                V = {
                    name: "setextUnderline",
                    tokenize: function(e, t, n) {
                        let r, i = this;
                        return function(t) {
                            var l;
                            let a, c = i.events.length;
                            for (; c--;)
                                if ("lineEnding" !== i.events[c][1].type && "linePrefix" !== i.events[c][1].type && "content" !== i.events[c][1].type) {
                                    a = "paragraph" === i.events[c][1].type;
                                    break
                                }
                            return !i.parser.lazy[i.now().line] && (i.interrupt || a) ? (e.enter("setextHeadingLine"), r = t, l = t, e.enter("setextHeadingLineSequence"), function t(n) {
                                return n === r ? (e.consume(n), t) : (e.exit("setextHeadingLineSequence"), (0, d.On)(n) ? (0, p.N)(e, o, "lineSuffix")(n) : o(n))
                            }(l)) : n(t)
                        };

                        function o(r) {
                            return null === r || (0, d.HP)(r) ? (e.exit("setextHeadingLine"), t(r)) : n(r)
                        }
                    },
                    resolveTo: function(e, t) {
                        let n, r, i, o = e.length;
                        for (; o--;)
                            if ("enter" === e[o][0]) {
                                if ("content" === e[o][1].type) {
                                    n = o;
                                    break
                                }
                                "paragraph" === e[o][1].type && (r = o)
                            } else "content" === e[o][1].type && e.splice(o, 1), i || "definition" !== e[o][1].type || (i = o);
                        let l = {
                            type: "setextHeading",
                            start: Object.assign({}, e[r][1].start),
                            end: Object.assign({}, e[e.length - 1][1].end)
                        };
                        return e[r][1].type = "setextHeadingText", i ? (e.splice(r, 0, ["enter", l, t]), e.splice(i + 1, 0, ["exit", e[n][1], t]), e[n][1].end = Object.assign({}, e[i][1].end)) : e[n][1] = l, e.push(["exit", l, t]), e
                    }
                },
                R = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"],
                q = ["pre", "script", "style", "textarea"],
                W = {
                    tokenize: function(e, t, n) {
                        return function(r) {
                            return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(k.B, t, n)
                        }
                    },
                    partial: !0
                },
                U = {
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            return (0, d.HP)(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i) : n(t)
                        };

                        function i(e) {
                            return r.parser.lazy[r.now().line] ? n(e) : t(e)
                        }
                    },
                    partial: !0
                },
                Q = {
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            return null === t ? n(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
                        };

                        function i(e) {
                            return r.parser.lazy[r.now().line] ? n(e) : t(e)
                        }
                    },
                    partial: !0
                },
                J = {
                    name: "codeFenced",
                    tokenize: function(e, t, n) {
                        let r, i = this,
                            o = {
                                tokenize: function(e, t, n) {
                                    let o = 0;
                                    return function(t) {
                                        return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), l
                                    };

                                    function l(t) {
                                        return e.enter("codeFencedFence"), (0, d.On)(t) ? (0, p.N)(e, c, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : c(t)
                                    }

                                    function c(t) {
                                        return t === r ? (e.enter("codeFencedFenceSequence"), function t(i) {
                                            return i === r ? (o++, e.consume(i), t) : o >= a ? (e.exit("codeFencedFenceSequence"), (0, d.On)(i) ? (0, p.N)(e, u, "whitespace")(i) : u(i)) : n(i)
                                        }(t)) : n(t)
                                    }

                                    function u(r) {
                                        return null === r || (0, d.HP)(r) ? (e.exit("codeFencedFence"), t(r)) : n(r)
                                    }
                                },
                                partial: !0
                            },
                            l = 0,
                            a = 0;
                        return function(t) {
                            var o = t;
                            let u = i.events[i.events.length - 1];
                            return l = u && "linePrefix" === u[1].type ? u[2].sliceSerialize(u[1], !0).length : 0, r = o, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"),
                                function t(i) {
                                    return i === r ? (a++, e.consume(i), t) : a < 3 ? n(i) : (e.exit("codeFencedFenceSequence"), (0, d.On)(i) ? (0, p.N)(e, c, "whitespace")(i) : c(i))
                                }(o)
                        };

                        function c(o) {
                            return null === o || (0, d.HP)(o) ? (e.exit("codeFencedFence"), i.interrupt ? t(o) : e.check(Q, s, g)(o)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", {
                                contentType: "string"
                            }), function t(i) {
                                return null === i || (0, d.HP)(i) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), c(i)) : (0, d.On)(i) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), (0, p.N)(e, u, "whitespace")(i)) : 96 === i && i === r ? n(i) : (e.consume(i), t)
                            }(o))
                        }

                        function u(t) {
                            return null === t || (0, d.HP)(t) ? c(t) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", {
                                contentType: "string"
                            }), function t(i) {
                                return null === i || (0, d.HP)(i) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), c(i)) : 96 === i && i === r ? n(i) : (e.consume(i), t)
                            }(t))
                        }

                        function s(t) {
                            return e.attempt(o, g, f)(t)
                        }

                        function f(t) {
                            return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), h
                        }

                        function h(t) {
                            return l > 0 && (0, d.On)(t) ? (0, p.N)(e, m, "linePrefix", l + 1)(t) : m(t)
                        }

                        function m(t) {
                            return null === t || (0, d.HP)(t) ? e.check(Q, s, g)(t) : (e.enter("codeFlowValue"), function t(n) {
                                return null === n || (0, d.HP)(n) ? (e.exit("codeFlowValue"), m(n)) : (e.consume(n), t)
                            }(t))
                        }

                        function g(n) {
                            return e.exit("codeFenced"), t(n)
                        }
                    },
                    concrete: !0
                },
                Y = document.createElement("i");

            function X(e) {
                let t = "&" + e + ";";
                Y.innerHTML = t;
                let n = Y.textContent;
                return (59 !== n.charCodeAt(n.length - 1) || "semi" === e) && n !== t && n
            }
            let G = {
                    name: "characterReference",
                    tokenize: function(e, t, n) {
                        let r, i, o = this,
                            l = 0;
                        return function(t) {
                            return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(t), e.exit("characterReferenceMarker"), a
                        };

                        function a(t) {
                            return 35 === t ? (e.enter("characterReferenceMarkerNumeric"), e.consume(t), e.exit("characterReferenceMarkerNumeric"), c) : (e.enter("characterReferenceValue"), r = 31, i = d.lV, u(t))
                        }

                        function c(t) {
                            return 88 === t || 120 === t ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(t), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), r = 6, i = d.ok, u) : (e.enter("characterReferenceValue"), r = 7, i = d.BM, u(t))
                        }

                        function u(a) {
                            if (59 === a && l) {
                                let r = e.exit("characterReferenceValue");
                                return i !== d.lV || X(o.sliceSerialize(r)) ? (e.enter("characterReferenceMarker"), e.consume(a), e.exit("characterReferenceMarker"), e.exit("characterReference"), t) : n(a)
                            }
                            return i(a) && l++ < r ? (e.consume(a), u) : n(a)
                        }
                    }
                },
                $ = {
                    name: "characterEscape",
                    tokenize: function(e, t, n) {
                        return function(t) {
                            return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(t), e.exit("escapeMarker"), r
                        };

                        function r(r) {
                            return (0, d.ol)(r) ? (e.enter("characterEscapeValue"), e.consume(r), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(r)
                        }
                    }
                },
                Z = {
                    name: "lineEnding",
                    tokenize: function(e, t) {
                        return function(n) {
                            return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), (0, p.N)(e, t, "linePrefix")
                        }
                    }
                },
                K = {
                    name: "labelEnd",
                    tokenize: function(e, t, n) {
                        let r, i, o = this,
                            l = o.events.length;
                        for (; l--;)
                            if (("labelImage" === o.events[l][1].type || "labelLink" === o.events[l][1].type) && !o.events[l][1]._balanced) {
                                r = o.events[l][1];
                                break
                            }
                        return function(t) {
                            return r ? r._inactive ? s(t) : (i = o.parser.defined.includes((0, L.B)(o.sliceSerialize({
                                start: r.end,
                                end: o.now()
                            }))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelEnd"), a) : n(t)
                        };

                        function a(t) {
                            return 40 === t ? e.attempt(ee, u, i ? u : s)(t) : 91 === t ? e.attempt(et, u, i ? c : s)(t) : i ? u(t) : s(t)
                        }

                        function c(t) {
                            return e.attempt(en, u, s)(t)
                        }

                        function u(e) {
                            return t(e)
                        }

                        function s(e) {
                            return r._balanced = !0, n(e)
                        }
                    },
                    resolveTo: function(e, t) {
                        let n, r, i, o, l = e.length,
                            a = 0;
                        for (; l--;)
                            if (n = e[l][1], r) {
                                if ("link" === n.type || "labelLink" === n.type && n._inactive) break;
                                "enter" === e[l][0] && "labelLink" === n.type && (n._inactive = !0)
                            } else if (i) {
                            if ("enter" === e[l][0] && ("labelImage" === n.type || "labelLink" === n.type) && !n._balanced && (r = l, "labelLink" !== n.type)) {
                                a = 2;
                                break
                            }
                        } else "labelEnd" === n.type && (i = l);
                        let c = {
                                type: "labelLink" === e[r][1].type ? "link" : "image",
                                start: Object.assign({}, e[r][1].start),
                                end: Object.assign({}, e[e.length - 1][1].end)
                            },
                            s = {
                                type: "label",
                                start: Object.assign({}, e[r][1].start),
                                end: Object.assign({}, e[i][1].end)
                            },
                            f = {
                                type: "labelText",
                                start: Object.assign({}, e[r + a + 2][1].end),
                                end: Object.assign({}, e[i - 2][1].start)
                            };
                        return o = [
                            ["enter", c, t],
                            ["enter", s, t]
                        ], o = (0, u.V)(o, e.slice(r + 1, r + a + 3)), o = (0, u.V)(o, [
                            ["enter", f, t]
                        ]), o = (0, u.V)(o, (0, C.W)(t.parser.constructs.insideSpan.null, e.slice(r + a + 4, i - 3), t)), o = (0, u.V)(o, [
                            ["exit", f, t], e[i - 2], e[i - 1],
                            ["exit", s, t]
                        ]), o = (0, u.V)(o, e.slice(i + 1)), o = (0, u.V)(o, [
                            ["exit", c, t]
                        ]), (0, u.m)(e, r, e.length, o), e
                    },
                    resolveAll: function(e) {
                        let t = -1;
                        for (; ++t < e.length;) {
                            let n = e[t][1];
                            ("labelImage" === n.type || "labelLink" === n.type || "labelEnd" === n.type) && (e.splice(t + 1, "labelImage" === n.type ? 4 : 2), n.type = "data", t++)
                        }
                        return e
                    }
                },
                ee = {
                    tokenize: function(e, t, n) {
                        return function(t) {
                            return e.enter("resource"), e.enter("resourceMarker"), e.consume(t), e.exit("resourceMarker"), r
                        };

                        function r(t) {
                            return (0, d.Ee)(t) ? D(e, i)(t) : i(t)
                        }

                        function i(t) {
                            return 41 === t ? u(t) : F(e, o, l, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(t)
                        }

                        function o(t) {
                            return (0, d.Ee)(t) ? D(e, a)(t) : u(t)
                        }

                        function l(e) {
                            return n(e)
                        }

                        function a(t) {
                            return 34 === t || 39 === t || 40 === t ? _(e, c, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t) : u(t)
                        }

                        function c(t) {
                            return (0, d.Ee)(t) ? D(e, u)(t) : u(t)
                        }

                        function u(r) {
                            return 41 === r ? (e.enter("resourceMarker"), e.consume(r), e.exit("resourceMarker"), e.exit("resource"), t) : n(r)
                        }
                    }
                },
                et = {
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            return H.call(r, e, i, o, "reference", "referenceMarker", "referenceString")(t)
                        };

                        function i(e) {
                            return r.parser.defined.includes((0, L.B)(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e)
                        }

                        function o(e) {
                            return n(e)
                        }
                    }
                },
                en = {
                    tokenize: function(e, t, n) {
                        return function(t) {
                            return e.enter("reference"), e.enter("referenceMarker"), e.consume(t), e.exit("referenceMarker"), r
                        };

                        function r(r) {
                            return 93 === r ? (e.enter("referenceMarker"), e.consume(r), e.exit("referenceMarker"), e.exit("reference"), t) : n(r)
                        }
                    }
                },
                er = {
                    name: "labelStartImage",
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(t), e.exit("labelImageMarker"), i
                        };

                        function i(t) {
                            return 91 === t ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelImage"), o) : n(t)
                        }

                        function o(e) {
                            return 94 === e && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e)
                        }
                    },
                    resolveAll: K.resolveAll
                };
            var ei = n(74358);
            let eo = {
                name: "attention",
                tokenize: function(e, t) {
                    let n, r = this.parser.constructs.attentionMarkers.null,
                        i = this.previous,
                        o = (0, ei.S)(i);
                    return function(l) {
                        return n = l, e.enter("attentionSequence"),
                            function l(a) {
                                if (a === n) return e.consume(a), l;
                                let c = e.exit("attentionSequence"),
                                    u = (0, ei.S)(a),
                                    s = !u || 2 === u && o || r.includes(a),
                                    f = !o || 2 === o && u || r.includes(i);
                                return c._open = !!(42 === n ? s : s && (o || !f)), c._close = !!(42 === n ? f : f && (u || !s)), t(a)
                            }(l)
                    }
                },
                resolveAll: function(e, t) {
                    let n, r, i, o, l, a, c, s, f = -1;
                    for (; ++f < e.length;)
                        if ("enter" === e[f][0] && "attentionSequence" === e[f][1].type && e[f][1]._close) {
                            for (n = f; n--;)
                                if ("exit" === e[n][0] && "attentionSequence" === e[n][1].type && e[n][1]._open && t.sliceSerialize(e[n][1]).charCodeAt(0) === t.sliceSerialize(e[f][1]).charCodeAt(0)) {
                                    if ((e[n][1]._close || e[f][1]._open) && (e[f][1].end.offset - e[f][1].start.offset) % 3 && !((e[n][1].end.offset - e[n][1].start.offset + e[f][1].end.offset - e[f][1].start.offset) % 3)) continue;
                                    a = e[n][1].end.offset - e[n][1].start.offset > 1 && e[f][1].end.offset - e[f][1].start.offset > 1 ? 2 : 1;
                                    let p = Object.assign({}, e[n][1].end),
                                        d = Object.assign({}, e[f][1].start);
                                    el(p, -a), el(d, a), o = {
                                        type: a > 1 ? "strongSequence" : "emphasisSequence",
                                        start: p,
                                        end: Object.assign({}, e[n][1].end)
                                    }, l = {
                                        type: a > 1 ? "strongSequence" : "emphasisSequence",
                                        start: Object.assign({}, e[f][1].start),
                                        end: d
                                    }, i = {
                                        type: a > 1 ? "strongText" : "emphasisText",
                                        start: Object.assign({}, e[n][1].end),
                                        end: Object.assign({}, e[f][1].start)
                                    }, r = {
                                        type: a > 1 ? "strong" : "emphasis",
                                        start: Object.assign({}, o.start),
                                        end: Object.assign({}, l.end)
                                    }, e[n][1].end = Object.assign({}, o.start), e[f][1].start = Object.assign({}, l.end), c = [], e[n][1].end.offset - e[n][1].start.offset && (c = (0, u.V)(c, [
                                        ["enter", e[n][1], t],
                                        ["exit", e[n][1], t]
                                    ])), c = (0, u.V)(c, [
                                        ["enter", r, t],
                                        ["enter", o, t],
                                        ["exit", o, t],
                                        ["enter", i, t]
                                    ]), c = (0, u.V)(c, (0, C.W)(t.parser.constructs.insideSpan.null, e.slice(n + 1, f), t)), c = (0, u.V)(c, [
                                        ["exit", i, t],
                                        ["enter", l, t],
                                        ["exit", l, t],
                                        ["exit", r, t]
                                    ]), e[f][1].end.offset - e[f][1].start.offset ? (s = 2, c = (0, u.V)(c, [
                                        ["enter", e[f][1], t],
                                        ["exit", e[f][1], t]
                                    ])) : s = 0, (0, u.m)(e, n - 1, f - n + 3, c), f = n + c.length - s - 2;
                                    break
                                }
                        }
                    for (f = -1; ++f < e.length;) "attentionSequence" === e[f][1].type && (e[f][1].type = "data");
                    return e
                }
            };

            function el(e, t) {
                e.column += t, e.offset += t, e._bufferIndex += t
            }
            let ea = {
                    name: "labelStartLink",
                    tokenize: function(e, t, n) {
                        let r = this;
                        return function(t) {
                            return e.enter("labelLink"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelLink"), i
                        };

                        function i(e) {
                            return 94 === e && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e)
                        }
                    },
                    resolveAll: K.resolveAll
                },
                ec = {
                    42: E,
                    43: E,
                    45: E,
                    48: E,
                    49: E,
                    50: E,
                    51: E,
                    52: E,
                    53: E,
                    54: E,
                    55: E,
                    56: E,
                    57: E,
                    62: A
                },
                eu = {
                    91: {
                        name: "definition",
                        tokenize: function(e, t, n) {
                            let r, i = this;
                            return function(t) {
                                var r;
                                return e.enter("definition"), r = t, H.call(i, e, o, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(r)
                            };

                            function o(t) {
                                return (r = (0, L.B)(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1)), 58 === t) ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), l) : n(t)
                            }

                            function l(t) {
                                return (0, d.Ee)(t) ? D(e, a)(t) : a(t)
                            }

                            function a(t) {
                                return F(e, c, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(t)
                            }

                            function c(t) {
                                return e.attempt(M, u, u)(t)
                            }

                            function u(t) {
                                return (0, d.On)(t) ? (0, p.N)(e, s, "whitespace")(t) : s(t)
                            }

                            function s(o) {
                                return null === o || (0, d.HP)(o) ? (e.exit("definition"), i.parser.defined.push(r), t(o)) : n(o)
                            }
                        }
                    }
                },
                es = {
                    [-2]: B,
                    [-1]: B,
                    32: B
                },
                ef = {
                    35: {
                        name: "headingAtx",
                        tokenize: function(e, t, n) {
                            let r = 0;
                            return function(i) {
                                var o;
                                return e.enter("atxHeading"), o = i, e.enter("atxHeadingSequence"),
                                    function i(o) {
                                        return 35 === o && r++ < 6 ? (e.consume(o), i) : null === o || (0, d.Ee)(o) ? (e.exit("atxHeadingSequence"), function n(r) {
                                            return 35 === r ? (e.enter("atxHeadingSequence"), function t(r) {
                                                return 35 === r ? (e.consume(r), t) : (e.exit("atxHeadingSequence"), n(r))
                                            }(r)) : null === r || (0, d.HP)(r) ? (e.exit("atxHeading"), t(r)) : (0, d.On)(r) ? (0, p.N)(e, n, "whitespace")(r) : (e.enter("atxHeadingText"), function t(r) {
                                                return null === r || 35 === r || (0, d.Ee)(r) ? (e.exit("atxHeadingText"), n(r)) : (e.consume(r), t)
                                            }(r))
                                        }(o)) : n(o)
                                    }(o)
                            }
                        },
                        resolve: function(e, t) {
                            let n, r, i = e.length - 2,
                                o = 3;
                            return "whitespace" === e[3][1].type && (o += 2), i - 2 > o && "whitespace" === e[i][1].type && (i -= 2), "atxHeadingSequence" === e[i][1].type && (o === i - 1 || i - 4 > o && "whitespace" === e[i - 2][1].type) && (i -= o + 1 === i ? 2 : 4), i > o && (n = {
                                type: "atxHeadingText",
                                start: e[o][1].start,
                                end: e[i][1].end
                            }, r = {
                                type: "chunkText",
                                start: e[o][1].start,
                                end: e[i][1].end,
                                contentType: "text"
                            }, (0, u.m)(e, o, i - o + 1, [
                                ["enter", n, t],
                                ["enter", r, t],
                                ["exit", r, t],
                                ["exit", n, t]
                            ])), e
                        }
                    },
                    42: I,
                    45: [V, I],
                    60: {
                        name: "htmlFlow",
                        tokenize: function(e, t, n) {
                            let r, i, o, l, a, c = this;
                            return function(t) {
                                var n;
                                return n = t, e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(n), u
                            };

                            function u(l) {
                                return 33 === l ? (e.consume(l), s) : 47 === l ? (e.consume(l), i = !0, h) : 63 === l ? (e.consume(l), r = 3, c.interrupt ? t : F) : (0, d.CW)(l) ? (e.consume(l), o = String.fromCharCode(l), m) : n(l)
                            }

                            function s(i) {
                                return 45 === i ? (e.consume(i), r = 2, f) : 91 === i ? (e.consume(i), r = 5, l = 0, p) : (0, d.CW)(i) ? (e.consume(i), r = 4, c.interrupt ? t : F) : n(i)
                            }

                            function f(r) {
                                return 45 === r ? (e.consume(r), c.interrupt ? t : F) : n(r)
                            }

                            function p(r) {
                                let i = "CDATA[";
                                return r === i.charCodeAt(l++) ? (e.consume(r), l === i.length) ? c.interrupt ? t : N : p : n(r)
                            }

                            function h(t) {
                                return (0, d.CW)(t) ? (e.consume(t), o = String.fromCharCode(t), m) : n(t)
                            }

                            function m(l) {
                                if (null === l || 47 === l || 62 === l || (0, d.Ee)(l)) {
                                    let a = 47 === l,
                                        u = o.toLowerCase();
                                    return !a && !i && q.includes(u) ? (r = 1, c.interrupt ? t(l) : N(l)) : R.includes(o.toLowerCase()) ? (r = 6, a) ? (e.consume(l), g) : c.interrupt ? t(l) : N(l) : (r = 7, c.interrupt && !c.parser.lazy[c.now().line] ? n(l) : i ? function t(n) {
                                        return (0, d.On)(n) ? (e.consume(n), t) : w(n)
                                    }(l) : k(l))
                                }
                                return 45 === l || (0, d.lV)(l) ? (e.consume(l), o += String.fromCharCode(l), m) : n(l)
                            }

                            function g(r) {
                                return 62 === r ? (e.consume(r), c.interrupt ? t : N) : n(r)
                            }

                            function k(t) {
                                return 47 === t ? (e.consume(t), w) : 58 === t || 95 === t || (0, d.CW)(t) ? (e.consume(t), y) : (0, d.On)(t) ? (e.consume(t), k) : w(t)
                            }

                            function y(t) {
                                return 45 === t || 46 === t || 58 === t || 95 === t || (0, d.lV)(t) ? (e.consume(t), y) : x(t)
                            }

                            function x(t) {
                                return 61 === t ? (e.consume(t), v) : (0, d.On)(t) ? (e.consume(t), x) : k(t)
                            }

                            function v(t) {
                                return null === t || 60 === t || 61 === t || 62 === t || 96 === t ? n(t) : 34 === t || 39 === t ? (e.consume(t), a = t, b) : (0, d.On)(t) ? (e.consume(t), v) : function t(n) {
                                    return null === n || 34 === n || 39 === n || 47 === n || 60 === n || 61 === n || 62 === n || 96 === n || (0, d.Ee)(n) ? x(n) : (e.consume(n), t)
                                }(t)
                            }

                            function b(t) {
                                return t === a ? (e.consume(t), a = null, S) : null === t || (0, d.HP)(t) ? n(t) : (e.consume(t), b)
                            }

                            function S(e) {
                                return 47 === e || 62 === e || (0, d.On)(e) ? k(e) : n(e)
                            }

                            function w(t) {
                                return 62 === t ? (e.consume(t), T) : n(t)
                            }

                            function T(t) {
                                return null === t || (0, d.HP)(t) ? N(t) : (0, d.On)(t) ? (e.consume(t), T) : n(t)
                            }

                            function N(t) {
                                return 45 === t && 2 === r ? (e.consume(t), E) : 60 === t && 1 === r ? (e.consume(t), z) : 62 === t && 4 === r ? (e.consume(t), H) : 63 === t && 3 === r ? (e.consume(t), F) : 93 === t && 5 === r ? (e.consume(t), A) : (0, d.HP)(t) && (6 === r || 7 === r) ? (e.exit("htmlFlowData"), e.check(W, _, P)(t)) : null === t || (0, d.HP)(t) ? (e.exit("htmlFlowData"), P(t)) : (e.consume(t), N)
                            }

                            function P(t) {
                                return e.check(U, C, _)(t)
                            }

                            function C(t) {
                                return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), I
                            }

                            function I(t) {
                                return null === t || (0, d.HP)(t) ? P(t) : (e.enter("htmlFlowData"), N(t))
                            }

                            function E(t) {
                                return 45 === t ? (e.consume(t), F) : N(t)
                            }

                            function z(t) {
                                return 47 === t ? (e.consume(t), o = "", O) : N(t)
                            }

                            function O(t) {
                                if (62 === t) {
                                    let n = o.toLowerCase();
                                    return q.includes(n) ? (e.consume(t), H) : N(t)
                                }
                                return (0, d.CW)(t) && o.length < 8 ? (e.consume(t), o += String.fromCharCode(t), O) : N(t)
                            }

                            function A(t) {
                                return 93 === t ? (e.consume(t), F) : N(t)
                            }

                            function F(t) {
                                return 62 === t ? (e.consume(t), H) : 45 === t && 2 === r ? (e.consume(t), F) : N(t)
                            }

                            function H(t) {
                                return null === t || (0, d.HP)(t) ? (e.exit("htmlFlowData"), _(t)) : (e.consume(t), H)
                            }

                            function _(n) {
                                return e.exit("htmlFlow"), t(n)
                            }
                        },
                        resolveTo: function(e) {
                            let t = e.length;
                            for (; t-- && ("enter" !== e[t][0] || "htmlFlow" !== e[t][1].type););
                            return t > 1 && "linePrefix" === e[t - 2][1].type && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e
                        },
                        concrete: !0
                    },
                    61: V,
                    95: I,
                    96: J,
                    126: J
                },
                ep = {
                    38: G,
                    92: $
                },
                ed = {
                    [-5]: Z,
                    [-4]: Z,
                    [-3]: Z,
                    33: er,
                    38: G,
                    42: eo,
                    60: [{
                        name: "autolink",
                        tokenize: function(e, t, n) {
                            let r = 0;
                            return function(t) {
                                return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), i
                            };

                            function i(t) {
                                return (0, d.CW)(t) ? (e.consume(t), o) : a(t)
                            }

                            function o(t) {
                                return 43 === t || 45 === t || 46 === t || (0, d.lV)(t) ? (r = 1, function t(n) {
                                    return 58 === n ? (e.consume(n), r = 0, l) : (43 === n || 45 === n || 46 === n || (0, d.lV)(n)) && r++ < 32 ? (e.consume(n), t) : (r = 0, a(n))
                                }(t)) : a(t)
                            }

                            function l(r) {
                                return 62 === r ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(r), e.exit("autolinkMarker"), e.exit("autolink"), t) : null === r || 32 === r || 60 === r || (0, d.JQ)(r) ? n(r) : (e.consume(r), l)
                            }

                            function a(t) {
                                return 64 === t ? (e.consume(t), c) : (0, d.cx)(t) ? (e.consume(t), a) : n(t)
                            }

                            function c(i) {
                                return (0, d.lV)(i) ? function i(o) {
                                    return 46 === o ? (e.consume(o), r = 0, c) : 62 === o ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(o), e.exit("autolinkMarker"), e.exit("autolink"), t) : function t(o) {
                                        if ((45 === o || (0, d.lV)(o)) && r++ < 63) {
                                            let n = 45 === o ? t : i;
                                            return e.consume(o), n
                                        }
                                        return n(o)
                                    }(o)
                                }(i) : n(i)
                            }
                        }
                    }, {
                        name: "htmlText",
                        tokenize: function(e, t, n) {
                            let r, i, o, l = this;
                            return function(t) {
                                return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), a
                            };

                            function a(t) {
                                return 33 === t ? (e.consume(t), c) : 47 === t ? (e.consume(t), S) : 63 === t ? (e.consume(t), v) : (0, d.CW)(t) ? (e.consume(t), T) : n(t)
                            }

                            function c(t) {
                                return 45 === t ? (e.consume(t), u) : 91 === t ? (e.consume(t), i = 0, m) : (0, d.CW)(t) ? (e.consume(t), x) : n(t)
                            }

                            function u(t) {
                                return 45 === t ? (e.consume(t), h) : n(t)
                            }

                            function s(t) {
                                return null === t ? n(t) : 45 === t ? (e.consume(t), f) : (0, d.HP)(t) ? (o = s, A(t)) : (e.consume(t), s)
                            }

                            function f(t) {
                                return 45 === t ? (e.consume(t), h) : s(t)
                            }

                            function h(e) {
                                return 62 === e ? O(e) : 45 === e ? f(e) : s(e)
                            }

                            function m(t) {
                                let r = "CDATA[";
                                return t === r.charCodeAt(i++) ? (e.consume(t), i === r.length ? g : m) : n(t)
                            }

                            function g(t) {
                                return null === t ? n(t) : 93 === t ? (e.consume(t), k) : (0, d.HP)(t) ? (o = g, A(t)) : (e.consume(t), g)
                            }

                            function k(t) {
                                return 93 === t ? (e.consume(t), y) : g(t)
                            }

                            function y(t) {
                                return 62 === t ? O(t) : 93 === t ? (e.consume(t), y) : g(t)
                            }

                            function x(t) {
                                return null === t || 62 === t ? O(t) : (0, d.HP)(t) ? (o = x, A(t)) : (e.consume(t), x)
                            }

                            function v(t) {
                                return null === t ? n(t) : 63 === t ? (e.consume(t), b) : (0, d.HP)(t) ? (o = v, A(t)) : (e.consume(t), v)
                            }

                            function b(e) {
                                return 62 === e ? O(e) : v(e)
                            }

                            function S(t) {
                                return (0, d.CW)(t) ? (e.consume(t), w) : n(t)
                            }

                            function w(t) {
                                return 45 === t || (0, d.lV)(t) ? (e.consume(t), w) : function t(n) {
                                    return (0, d.HP)(n) ? (o = t, A(n)) : (0, d.On)(n) ? (e.consume(n), t) : O(n)
                                }(t)
                            }

                            function T(t) {
                                return 45 === t || (0, d.lV)(t) ? (e.consume(t), T) : 47 === t || 62 === t || (0, d.Ee)(t) ? N(t) : n(t)
                            }

                            function N(t) {
                                return 47 === t ? (e.consume(t), O) : 58 === t || 95 === t || (0, d.CW)(t) ? (e.consume(t), P) : (0, d.HP)(t) ? (o = N, A(t)) : (0, d.On)(t) ? (e.consume(t), N) : O(t)
                            }

                            function P(t) {
                                return 45 === t || 46 === t || 58 === t || 95 === t || (0, d.lV)(t) ? (e.consume(t), P) : function t(n) {
                                    return 61 === n ? (e.consume(n), C) : (0, d.HP)(n) ? (o = t, A(n)) : (0, d.On)(n) ? (e.consume(n), t) : N(n)
                                }(t)
                            }

                            function C(t) {
                                return null === t || 60 === t || 61 === t || 62 === t || 96 === t ? n(t) : 34 === t || 39 === t ? (e.consume(t), r = t, I) : (0, d.HP)(t) ? (o = C, A(t)) : (0, d.On)(t) ? (e.consume(t), C) : (e.consume(t), E)
                            }

                            function I(t) {
                                return t === r ? (e.consume(t), r = void 0, z) : null === t ? n(t) : (0, d.HP)(t) ? (o = I, A(t)) : (e.consume(t), I)
                            }

                            function E(t) {
                                return null === t || 34 === t || 39 === t || 60 === t || 61 === t || 96 === t ? n(t) : 47 === t || 62 === t || (0, d.Ee)(t) ? N(t) : (e.consume(t), E)
                            }

                            function z(e) {
                                return 47 === e || 62 === e || (0, d.Ee)(e) ? N(e) : n(e)
                            }

                            function O(r) {
                                return 62 === r ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(r)
                            }

                            function A(t) {
                                return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), F
                            }

                            function F(t) {
                                return (0, d.On)(t) ? (0, p.N)(e, H, "linePrefix", l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : H(t)
                            }

                            function H(t) {
                                return e.enter("htmlTextData"), o(t)
                            }
                        }
                    }],
                    91: ea,
                    92: [{
                        name: "hardBreakEscape",
                        tokenize: function(e, t, n) {
                            return function(t) {
                                return e.enter("hardBreakEscape"), e.consume(t), r
                            };

                            function r(r) {
                                return (0, d.HP)(r) ? (e.exit("hardBreakEscape"), t(r)) : n(r)
                            }
                        }
                    }, $],
                    93: K,
                    95: eo,
                    96: {
                        name: "codeText",
                        tokenize: function(e, t, n) {
                            let r, i, o = 0;
                            return function(t) {
                                return e.enter("codeText"), e.enter("codeTextSequence"),
                                    function t(n) {
                                        return 96 === n ? (e.consume(n), o++, t) : (e.exit("codeTextSequence"), l(n))
                                    }(t)
                            };

                            function l(c) {
                                return null === c ? n(c) : 32 === c ? (e.enter("space"), e.consume(c), e.exit("space"), l) : 96 === c ? (i = e.enter("codeTextSequence"), r = 0, function n(l) {
                                    return 96 === l ? (e.consume(l), r++, n) : r === o ? (e.exit("codeTextSequence"), e.exit("codeText"), t(l)) : (i.type = "codeTextData", a(l))
                                }(c)) : (0, d.HP)(c) ? (e.enter("lineEnding"), e.consume(c), e.exit("lineEnding"), l) : (e.enter("codeTextData"), a(c))
                            }

                            function a(t) {
                                return null === t || 32 === t || 96 === t || (0, d.HP)(t) ? (e.exit("codeTextData"), l(t)) : (e.consume(t), a)
                            }
                        },
                        resolve: function(e) {
                            let t, n, r = e.length - 4,
                                i = 3;
                            if (("lineEnding" === e[3][1].type || "space" === e[i][1].type) && ("lineEnding" === e[r][1].type || "space" === e[r][1].type)) {
                                for (t = i; ++t < r;)
                                    if ("codeTextData" === e[t][1].type) {
                                        e[i][1].type = "codeTextPadding", e[r][1].type = "codeTextPadding", i += 2, r -= 2;
                                        break
                                    }
                            }
                            for (t = i - 1, r++; ++t <= r;) void 0 === n ? t !== r && "lineEnding" !== e[t][1].type && (n = t) : (t === r || "lineEnding" === e[t][1].type) && (e[n][1].type = "codeTextData", t !== n + 2 && (e[n][1].end = e[t - 1][1].end, e.splice(n + 2, t - n - 2), r -= t - n - 2, t = n + 2), n = void 0);
                            return e
                        },
                        previous: function(e) {
                            return 96 !== e || "characterEscape" === this.events[this.events.length - 1][1].type
                        }
                    }
                },
                eh = {
                    null: [eo, b]
                },
                em = {
                    null: [42, 95]
                },
                eg = {
                    null: []
                },
                ek = /[\0\t\n\r]/g;

            function ey(e, t) {
                let n = Number.parseInt(e, t);
                return n < 9 || 11 === n || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (65535 & n) == 65535 || (65535 & n) == 65534 || n > 1114111 ? "�" : String.fromCodePoint(n)
            }
            let ex = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;

            function ev(e, t, n) {
                if (t) return t;
                if (35 === n.charCodeAt(0)) {
                    let e = n.charCodeAt(1),
                        t = 120 === e || 88 === e;
                    return ey(n.slice(t ? 2 : 1), t ? 16 : 10)
                }
                return X(n) || e
            }
            var eb = n(30649);
            let eS = {}.hasOwnProperty;

            function ew(e) {
                return {
                    line: e.line,
                    column: e.column,
                    offset: e.offset
                }
            }

            function eT(e, t) {
                if (e) throw Error("Cannot close `" + e.type + "` (" + (0, eb.L)({
                    start: e.start,
                    end: e.end
                }) + "): a different token (`" + t.type + "`, " + (0, eb.L)({
                    start: t.start,
                    end: t.end
                }) + ") is open");
                throw Error("Cannot close document, a token (`" + t.type + "`, " + (0, eb.L)({
                    start: t.start,
                    end: t.end
                }) + ") is still open")
            }

            function eN(e) {
                let t = this;
                t.parser = function(n) {
                    var i, o;
                    let l, a, p, g;
                    return "string" != typeof(i = { ...t.data("settings"),
                        ...e,
                        extensions: t.data("micromarkExtensions") || [],
                        mdastExtensions: t.data("fromMarkdownExtensions") || []
                    }) && (o = i, i = void 0), (function(e) {
                        let t = {
                            transforms: [],
                            canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
                            enter: {
                                autolink: r(y),
                                autolinkProtocol: s,
                                autolinkEmail: s,
                                atxHeading: r(m),
                                blockQuote: r(function() {
                                    return {
                                        type: "blockquote",
                                        children: []
                                    }
                                }),
                                characterEscape: s,
                                characterReference: s,
                                codeFenced: r(h),
                                codeFencedFenceInfo: i,
                                codeFencedFenceMeta: i,
                                codeIndented: r(h, i),
                                codeText: r(function() {
                                    return {
                                        type: "inlineCode",
                                        value: ""
                                    }
                                }, i),
                                codeTextData: s,
                                data: s,
                                codeFlowValue: s,
                                definition: r(function() {
                                    return {
                                        type: "definition",
                                        identifier: "",
                                        label: null,
                                        title: null,
                                        url: ""
                                    }
                                }),
                                definitionDestinationString: i,
                                definitionLabelString: i,
                                definitionTitleString: i,
                                emphasis: r(function() {
                                    return {
                                        type: "emphasis",
                                        children: []
                                    }
                                }),
                                hardBreakEscape: r(g),
                                hardBreakTrailing: r(g),
                                htmlFlow: r(k, i),
                                htmlFlowData: s,
                                htmlText: r(k, i),
                                htmlTextData: s,
                                image: r(function() {
                                    return {
                                        type: "image",
                                        title: null,
                                        url: "",
                                        alt: null
                                    }
                                }),
                                label: i,
                                link: r(y),
                                listItem: r(function(e) {
                                    return {
                                        type: "listItem",
                                        spread: e._spread,
                                        checked: null,
                                        children: []
                                    }
                                }),
                                listItemValue: function(e) {
                                    this.data.expectingFirstListItemValue && (this.stack[this.stack.length - 2].start = Number.parseInt(this.sliceSerialize(e), 10), this.data.expectingFirstListItemValue = void 0)
                                },
                                listOrdered: r(x, function() {
                                    this.data.expectingFirstListItemValue = !0
                                }),
                                listUnordered: r(x),
                                paragraph: r(function() {
                                    return {
                                        type: "paragraph",
                                        children: []
                                    }
                                }),
                                reference: function() {
                                    this.data.referenceType = "collapsed"
                                },
                                referenceString: i,
                                resourceDestinationString: i,
                                resourceTitleString: i,
                                setextHeading: r(m),
                                strong: r(function() {
                                    return {
                                        type: "strong",
                                        children: []
                                    }
                                }),
                                thematicBreak: r(function() {
                                    return {
                                        type: "thematicBreak"
                                    }
                                })
                            },
                            exit: {
                                atxHeading: l(),
                                atxHeadingSequence: function(e) {
                                    let t = this.stack[this.stack.length - 1];
                                    t.depth || (t.depth = this.sliceSerialize(e).length)
                                },
                                autolink: l(),
                                autolinkEmail: function(e) {
                                    f.call(this, e), this.stack[this.stack.length - 1].url = "mailto:" + this.sliceSerialize(e)
                                },
                                autolinkProtocol: function(e) {
                                    f.call(this, e), this.stack[this.stack.length - 1].url = this.sliceSerialize(e)
                                },
                                blockQuote: l(),
                                characterEscapeValue: f,
                                characterReferenceMarkerHexadecimal: d,
                                characterReferenceMarkerNumeric: d,
                                characterReferenceValue: function(e) {
                                    let t, n = this.sliceSerialize(e),
                                        r = this.data.characterReferenceType;
                                    r ? (t = ey(n, "characterReferenceMarkerNumeric" === r ? 10 : 16), this.data.characterReferenceType = void 0) : t = X(n);
                                    let i = this.stack.pop();
                                    i.value += t, i.position.end = ew(e.end)
                                },
                                codeFenced: l(function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0
                                }),
                                codeFencedFence: function() {
                                    this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0)
                                },
                                codeFencedFenceInfo: function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].lang = e
                                },
                                codeFencedFenceMeta: function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].meta = e
                                },
                                codeFlowValue: f,
                                codeIndented: l(function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].value = e.replace(/(\r?\n|\r)$/g, "")
                                }),
                                codeText: l(function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].value = e
                                }),
                                codeTextData: f,
                                data: f,
                                definition: l(),
                                definitionDestinationString: function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].url = e
                                },
                                definitionLabelString: function(e) {
                                    let t = this.resume(),
                                        n = this.stack[this.stack.length - 1];
                                    n.label = t, n.identifier = (0, L.B)(this.sliceSerialize(e)).toLowerCase()
                                },
                                definitionTitleString: function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].title = e
                                },
                                emphasis: l(),
                                hardBreakEscape: l(p),
                                hardBreakTrailing: l(p),
                                htmlFlow: l(function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].value = e
                                }),
                                htmlFlowData: f,
                                htmlText: l(function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].value = e
                                }),
                                htmlTextData: f,
                                image: l(function() {
                                    let e = this.stack[this.stack.length - 1];
                                    if (this.data.inReference) {
                                        let t = this.data.referenceType || "shortcut";
                                        e.type += "Reference", e.referenceType = t, delete e.url, delete e.title
                                    } else delete e.identifier, delete e.label;
                                    this.data.referenceType = void 0
                                }),
                                label: function() {
                                    let e = this.stack[this.stack.length - 1],
                                        t = this.resume(),
                                        n = this.stack[this.stack.length - 1];
                                    this.data.inReference = !0, "link" === n.type ? n.children = e.children : n.alt = t
                                },
                                labelText: function(e) {
                                    let t = this.sliceSerialize(e),
                                        n = this.stack[this.stack.length - 2];
                                    n.label = t.replace(ex, ev), n.identifier = (0, L.B)(t).toLowerCase()
                                },
                                lineEnding: function(e) {
                                    let n = this.stack[this.stack.length - 1];
                                    if (this.data.atHardBreak) {
                                        n.children[n.children.length - 1].position.end = ew(e.end), this.data.atHardBreak = void 0;
                                        return
                                    }!this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(n.type) && (s.call(this, e), f.call(this, e))
                                },
                                link: l(function() {
                                    let e = this.stack[this.stack.length - 1];
                                    if (this.data.inReference) {
                                        let t = this.data.referenceType || "shortcut";
                                        e.type += "Reference", e.referenceType = t, delete e.url, delete e.title
                                    } else delete e.identifier, delete e.label;
                                    this.data.referenceType = void 0
                                }),
                                listItem: l(),
                                listOrdered: l(),
                                listUnordered: l(),
                                paragraph: l(),
                                referenceString: function(e) {
                                    let t = this.resume(),
                                        n = this.stack[this.stack.length - 1];
                                    n.label = t, n.identifier = (0, L.B)(this.sliceSerialize(e)).toLowerCase(), this.data.referenceType = "full"
                                },
                                resourceDestinationString: function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].url = e
                                },
                                resourceTitleString: function() {
                                    let e = this.resume();
                                    this.stack[this.stack.length - 1].title = e
                                },
                                resource: function() {
                                    this.data.inReference = void 0
                                },
                                setextHeading: l(function() {
                                    this.data.setextHeadingSlurpLineEnding = void 0
                                }),
                                setextHeadingLineSequence: function(e) {
                                    this.stack[this.stack.length - 1].depth = 61 === this.sliceSerialize(e).codePointAt(0) ? 1 : 2
                                },
                                setextHeadingText: function() {
                                    this.data.setextHeadingSlurpLineEnding = !0
                                },
                                strong: l(),
                                thematicBreak: l()
                            }
                        };
                        ! function e(t, n) {
                            let r = -1;
                            for (; ++r < n.length;) {
                                let i = n[r];
                                Array.isArray(i) ? e(t, i) : function(e, t) {
                                    let n;
                                    for (n in t)
                                        if (eS.call(t, n)) switch (n) {
                                            case "canContainEols":
                                                {
                                                    let r = t[n];r && e[n].push(...r);
                                                    break
                                                }
                                            case "transforms":
                                                {
                                                    let r = t[n];r && e[n].push(...r);
                                                    break
                                                }
                                            case "enter":
                                            case "exit":
                                                {
                                                    let r = t[n];r && Object.assign(e[n], r)
                                                }
                                        }
                                }(t, i)
                            }
                        }(t, (e || {}).mdastExtensions || []);
                        let n = {};
                        return function(e) {
                            let r = {
                                    type: "root",
                                    children: []
                                },
                                l = {
                                    stack: [r],
                                    tokenStack: [],
                                    config: t,
                                    enter: o,
                                    exit: a,
                                    buffer: i,
                                    resume: u,
                                    data: n
                                },
                                c = [],
                                s = -1;
                            for (; ++s < e.length;)("listOrdered" === e[s][1].type || "listUnordered" === e[s][1].type) && ("enter" === e[s][0] ? c.push(s) : s = function(e, t, n) {
                                let r, i, o, l, a = t - 1,
                                    c = -1,
                                    u = !1;
                                for (; ++a <= n;) {
                                    let t = e[a];
                                    switch (t[1].type) {
                                        case "listUnordered":
                                        case "listOrdered":
                                        case "blockQuote":
                                            "enter" === t[0] ? c++ : c--, l = void 0;
                                            break;
                                        case "lineEndingBlank":
                                            "enter" === t[0] && (!r || l || c || o || (o = a), l = void 0);
                                            break;
                                        case "linePrefix":
                                        case "listItemValue":
                                        case "listItemMarker":
                                        case "listItemPrefix":
                                        case "listItemPrefixWhitespace":
                                            break;
                                        default:
                                            l = void 0
                                    }
                                    if (!c && "enter" === t[0] && "listItemPrefix" === t[1].type || -1 === c && "exit" === t[0] && ("listUnordered" === t[1].type || "listOrdered" === t[1].type)) {
                                        if (r) {
                                            let l = a;
                                            for (i = void 0; l--;) {
                                                let t = e[l];
                                                if ("lineEnding" === t[1].type || "lineEndingBlank" === t[1].type) {
                                                    if ("exit" === t[0]) continue;
                                                    i && (e[i][1].type = "lineEndingBlank", u = !0), t[1].type = "lineEnding", i = l
                                                } else if ("linePrefix" === t[1].type || "blockQuotePrefix" === t[1].type || "blockQuotePrefixWhitespace" === t[1].type || "blockQuoteMarker" === t[1].type || "listItemIndent" === t[1].type);
                                                else break
                                            }
                                            o && (!i || o < i) && (r._spread = !0), r.end = Object.assign({}, i ? e[i][1].start : t[1].end), e.splice(i || a, 0, ["exit", r, t[2]]), a++, n++
                                        }
                                        if ("listItemPrefix" === t[1].type) {
                                            let i = {
                                                type: "listItem",
                                                _spread: !1,
                                                start: Object.assign({}, t[1].start),
                                                end: void 0
                                            };
                                            r = i, e.splice(a, 0, ["enter", i, t[2]]), a++, n++, o = void 0, l = !0
                                        }
                                    }
                                }
                                return e[t][1]._spread = u, n
                            }(e, c.pop(), s));
                            for (s = -1; ++s < e.length;) {
                                let n = t[e[s][0]];
                                eS.call(n, e[s][1].type) && n[e[s][1].type].call(Object.assign({
                                    sliceSerialize: e[s][2].sliceSerialize
                                }, l), e[s][1])
                            }
                            if (l.tokenStack.length > 0) {
                                let e = l.tokenStack[l.tokenStack.length - 1];
                                (e[1] || eT).call(l, void 0, e[0])
                            }
                            for (r.position = {
                                    start: ew(e.length > 0 ? e[0][1].start : {
                                        line: 1,
                                        column: 1,
                                        offset: 0
                                    }),
                                    end: ew(e.length > 0 ? e[e.length - 2][1].end : {
                                        line: 1,
                                        column: 1,
                                        offset: 0
                                    })
                                }, s = -1; ++s < t.transforms.length;) r = t.transforms[s](r) || r;
                            return r
                        };

                        function r(e, t) {
                            return function(n) {
                                o.call(this, e(n), n), t && t.call(this, n)
                            }
                        }

                        function i() {
                            this.stack.push({
                                type: "fragment",
                                children: []
                            })
                        }

                        function o(e, t, n) {
                            this.stack[this.stack.length - 1].children.push(e), this.stack.push(e), this.tokenStack.push([t, n]), e.position = {
                                start: ew(t.start),
                                end: void 0
                            }
                        }

                        function l(e) {
                            return function(t) {
                                e && e.call(this, t), a.call(this, t)
                            }
                        }

                        function a(e, t) {
                            let n = this.stack.pop(),
                                r = this.tokenStack.pop();
                            if (r) r[0].type !== e.type && (t ? t.call(this, e, r[0]) : (r[1] || eT).call(this, e, r[0]));
                            else throw Error("Cannot close `" + e.type + "` (" + (0, eb.L)({
                                start: e.start,
                                end: e.end
                            }) + "): it’s not open");
                            n.position.end = ew(e.end)
                        }

                        function u() {
                            return (0, c.d)(this.stack.pop())
                        }

                        function s(e) {
                            let t = this.stack[this.stack.length - 1].children,
                                n = t[t.length - 1];
                            n && "text" === n.type || ((n = {
                                type: "text",
                                value: ""
                            }).position = {
                                start: ew(e.start),
                                end: void 0
                            }, t.push(n)), this.stack.push(n)
                        }

                        function f(e) {
                            let t = this.stack.pop();
                            t.value += this.sliceSerialize(e), t.position.end = ew(e.end)
                        }

                        function p() {
                            this.data.atHardBreak = !0
                        }

                        function d(e) {
                            this.data.characterReferenceType = e.type
                        }

                        function h() {
                            return {
                                type: "code",
                                lang: null,
                                meta: null,
                                value: ""
                            }
                        }

                        function m() {
                            return {
                                type: "heading",
                                depth: 0,
                                children: []
                            }
                        }

                        function g() {
                            return {
                                type: "break"
                            }
                        }

                        function k() {
                            return {
                                type: "html",
                                value: ""
                            }
                        }

                        function y() {
                            return {
                                type: "link",
                                title: null,
                                url: "",
                                children: []
                            }
                        }

                        function x(e) {
                            return {
                                type: "list",
                                ordered: "listOrdered" === e.type,
                                start: null,
                                spread: e._spread,
                                children: []
                            }
                        }
                    })(o)(function(e) {
                        for (; !s(e););
                        return e
                    }((function(e) {
                        let t = {
                            defined: [],
                            lazy: {},
                            constructs: (0, f.y)([r, ...(e || {}).extensions || []]),
                            content: n(h),
                            document: n(m),
                            flow: n(v),
                            string: n(S),
                            text: n(w)
                        };
                        return t;

                        function n(e) {
                            return function(n) {
                                return function(e, t, n) {
                                    let r = Object.assign(n ? Object.assign({}, n) : {
                                            line: 1,
                                            column: 1,
                                            offset: 0
                                        }, {
                                            _index: 0,
                                            _bufferIndex: -1
                                        }),
                                        i = {},
                                        o = [],
                                        l = [],
                                        a = [],
                                        c = {
                                            consume: function(e) {
                                                (0, d.HP)(e) ? (r.line++, r.column = 1, r.offset += -3 === e ? 2 : 1, y()) : -1 !== e && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === l[r._index].length && (r._bufferIndex = -1, r._index++)), s.previous = e
                                            },
                                            enter: function(e, t) {
                                                let n = t || {};
                                                return n.type = e, n.start = h(), s.events.push(["enter", n, s]), a.push(n), n
                                            },
                                            exit: function(e) {
                                                let t = a.pop();
                                                return t.end = h(), s.events.push(["exit", t, s]), t
                                            },
                                            attempt: g(function(e, t) {
                                                k(e, t.from)
                                            }),
                                            check: g(m),
                                            interrupt: g(m, {
                                                interrupt: !0
                                            })
                                        },
                                        s = {
                                            previous: null,
                                            code: null,
                                            containerState: {},
                                            events: [],
                                            parser: e,
                                            sliceStream: p,
                                            sliceSerialize: function(e, t) {
                                                return function(e, t) {
                                                    let n, r = -1,
                                                        i = [];
                                                    for (; ++r < e.length;) {
                                                        let o, l = e[r];
                                                        if ("string" == typeof l) o = l;
                                                        else switch (l) {
                                                            case -5:
                                                                o = "\r";
                                                                break;
                                                            case -4:
                                                                o = "\n";
                                                                break;
                                                            case -3:
                                                                o = "\r\n";
                                                                break;
                                                            case -2:
                                                                o = t ? " " : "	";
                                                                break;
                                                            case -1:
                                                                if (!t && n) continue;
                                                                o = " ";
                                                                break;
                                                            default:
                                                                o = String.fromCharCode(l)
                                                        }
                                                        n = -2 === l, i.push(o)
                                                    }
                                                    return i.join("")
                                                }(p(e), t)
                                            },
                                            now: h,
                                            defineSkip: function(e) {
                                                i[e.line] = e.column, y()
                                            },
                                            write: function(e) {
                                                return (l = (0, u.V)(l, e), function() {
                                                    let e;
                                                    for (; r._index < l.length;) {
                                                        let n = l[r._index];
                                                        if ("string" == typeof n)
                                                            for (e = r._index, r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === e && r._bufferIndex < n.length;) {
                                                                var t;
                                                                t = n.charCodeAt(r._bufferIndex), f = f(t)
                                                            } else f = f(n)
                                                    }
                                                }(), null !== l[l.length - 1]) ? [] : (k(t, 0), s.events = (0, C.W)(o, s.events, s), s.events)
                                            }
                                        },
                                        f = t.tokenize.call(s, c);
                                    return t.resolveAll && o.push(t), s;

                                    function p(e) {
                                        return function(e, t) {
                                            let n, r = t.start._index,
                                                i = t.start._bufferIndex,
                                                o = t.end._index,
                                                l = t.end._bufferIndex;
                                            if (r === o) n = [e[r].slice(i, l)];
                                            else {
                                                if (n = e.slice(r, o), i > -1) {
                                                    let e = n[0];
                                                    "string" == typeof e ? n[0] = e.slice(i) : n.shift()
                                                }
                                                l > 0 && n.push(e[o].slice(0, l))
                                            }
                                            return n
                                        }(l, e)
                                    }

                                    function h() {
                                        let {
                                            line: e,
                                            column: t,
                                            offset: n,
                                            _index: i,
                                            _bufferIndex: o
                                        } = r;
                                        return {
                                            line: e,
                                            column: t,
                                            offset: n,
                                            _index: i,
                                            _bufferIndex: o
                                        }
                                    }

                                    function m(e, t) {
                                        t.restore()
                                    }

                                    function g(e, t) {
                                        return function(n, i, o) {
                                            var l;
                                            let u, f, p, d;
                                            return Array.isArray(n) ? m(n) : "tokenize" in n ? m([n]) : (l = n, function(e) {
                                                let t = null !== e && l[e],
                                                    n = null !== e && l.null;
                                                return m([...Array.isArray(t) ? t : t ? [t] : [], ...Array.isArray(n) ? n : n ? [n] : []])(e)
                                            });

                                            function m(e) {
                                                return (u = e, f = 0, 0 === e.length) ? o : g(e[f])
                                            }

                                            function g(e) {
                                                return function(n) {
                                                    return (d = function() {
                                                        let e = h(),
                                                            t = s.previous,
                                                            n = s.currentConstruct,
                                                            i = s.events.length,
                                                            o = Array.from(a);
                                                        return {
                                                            restore: function() {
                                                                r = e, s.previous = t, s.currentConstruct = n, s.events.length = i, a = o, y()
                                                            },
                                                            from: i
                                                        }
                                                    }(), p = e, e.partial || (s.currentConstruct = e), e.name && s.parser.constructs.disable.null.includes(e.name)) ? x(n) : e.tokenize.call(t ? Object.assign(Object.create(s), t) : s, c, k, x)(n)
                                                }
                                            }

                                            function k(t) {
                                                return e(p, d), i
                                            }

                                            function x(e) {
                                                return (d.restore(), ++f < u.length) ? g(u[f]) : o
                                            }
                                        }
                                    }

                                    function k(e, t) {
                                        e.resolveAll && !o.includes(e) && o.push(e), e.resolve && (0, u.m)(s.events, t, s.events.length - t, e.resolve(s.events.slice(t), s)), e.resolveTo && (s.events = e.resolveTo(s.events, s))
                                    }

                                    function y() {
                                        r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1)
                                    }
                                }(t, e, n)
                            }
                        }
                    })(o).document().write((a = 1, p = "", g = !0, function(e, t, n) {
                        let r, i, o, c, u, s = [];
                        for (e = p + ("string" == typeof e ? e.toString() : new TextDecoder(t || void 0).decode(e)), o = 0, p = "", g && (65279 === e.charCodeAt(0) && o++, g = void 0); o < e.length;) {
                            if (ek.lastIndex = o, c = (r = ek.exec(e)) && void 0 !== r.index ? r.index : e.length, u = e.charCodeAt(c), !r) {
                                p = e.slice(o);
                                break
                            }
                            if (10 === u && o === c && l) s.push(-3), l = void 0;
                            else switch (l && (s.push(-5), l = void 0), o < c && (s.push(e.slice(o, c)), a += c - o), u) {
                                case 0:
                                    s.push(65533), a++;
                                    break;
                                case 9:
                                    for (i = 4 * Math.ceil(a / 4), s.push(-2); a++ < i;) s.push(-1);
                                    break;
                                case 10:
                                    s.push(-4), a = 1;
                                    break;
                                default:
                                    l = !0, a = 1
                            }
                            o = c + 1
                        }
                        return n && (l && s.push(-5), p && s.push(p), s.push(null)), s
                    })(n, i, !0))))
                }
            }
            var eP = n(14455);

            function eC(e) {
                let t = [],
                    n = -1,
                    r = 0,
                    i = 0;
                for (; ++n < e.length;) {
                    let o = e.charCodeAt(n),
                        l = "";
                    if (37 === o && (0, d.lV)(e.charCodeAt(n + 1)) && (0, d.lV)(e.charCodeAt(n + 2))) i = 2;
                    else if (o < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) || (l = String.fromCharCode(o));
                    else if (o > 55295 && o < 57344) {
                        let t = e.charCodeAt(n + 1);
                        o < 56320 && t > 56319 && t < 57344 ? (l = String.fromCharCode(o, t), i = 1) : l = "�"
                    } else l = String.fromCharCode(o);
                    l && (t.push(e.slice(r, n), encodeURIComponent(l)), r = n + i + 1, l = ""), i && (n += i, i = 0)
                }
                return t.join("") + e.slice(r)
            }

            function eI(e, t) {
                let n = [{
                    type: "text",
                    value: "↩"
                }];
                return t > 1 && n.push({
                    type: "element",
                    tagName: "sup",
                    properties: {},
                    children: [{
                        type: "text",
                        value: String(t)
                    }]
                }), n
            }

            function eE(e, t) {
                return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "")
            }
            var ez = n(73435),
                eO = n(46029);

            function eA(e, t) {
                let n = t.referenceType,
                    r = "]";
                if ("collapsed" === n ? r += "[]" : "full" === n && (r += "[" + (t.label || t.identifier) + "]"), "imageReference" === t.type) return [{
                    type: "text",
                    value: "![" + t.alt + r
                }];
                let i = e.all(t),
                    o = i[0];
                o && "text" === o.type ? o.value = "[" + o.value : i.unshift({
                    type: "text",
                    value: "["
                });
                let l = i[i.length - 1];
                return l && "text" === l.type ? l.value += r : i.push({
                    type: "text",
                    value: r
                }), i
            }

            function eF(e) {
                let t = e.spread;
                return null == t ? e.children.length > 1 : t
            }

            function eH(e, t, n) {
                let r = 0,
                    i = e.length;
                if (t) {
                    let t = e.codePointAt(r);
                    for (; 9 === t || 32 === t;) r++, t = e.codePointAt(r)
                }
                if (n) {
                    let t = e.codePointAt(i - 1);
                    for (; 9 === t || 32 === t;) i--, t = e.codePointAt(i - 1)
                }
                return i > r ? e.slice(r, i) : ""
            }
            let e_ = {
                blockquote: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "blockquote",
                        properties: {},
                        children: e.wrap(e.all(t), !0)
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                break: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "br",
                        properties: {},
                        children: []
                    };
                    return e.patch(t, n), [e.applyData(t, n), {
                        type: "text",
                        value: "\n"
                    }]
                },
                code: function(e, t) {
                    let n = t.value ? t.value + "\n" : "",
                        r = {};
                    t.lang && (r.className = ["language-" + t.lang]);
                    let i = {
                        type: "element",
                        tagName: "code",
                        properties: r,
                        children: [{
                            type: "text",
                            value: n
                        }]
                    };
                    return t.meta && (i.data = {
                        meta: t.meta
                    }), e.patch(t, i), i = {
                        type: "element",
                        tagName: "pre",
                        properties: {},
                        children: [i = e.applyData(t, i)]
                    }, e.patch(t, i), i
                },
                delete: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "del",
                        properties: {},
                        children: e.all(t)
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                emphasis: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "em",
                        properties: {},
                        children: e.all(t)
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                footnoteReference: function(e, t) {
                    let n, r = "string" == typeof e.options.clobberPrefix ? e.options.clobberPrefix : "user-content-",
                        i = String(t.identifier).toUpperCase(),
                        o = eC(i.toLowerCase()),
                        l = e.footnoteOrder.indexOf(i),
                        a = e.footnoteCounts.get(i);
                    void 0 === a ? (a = 0, e.footnoteOrder.push(i), n = e.footnoteOrder.length) : n = l + 1, a += 1, e.footnoteCounts.set(i, a);
                    let c = {
                        type: "element",
                        tagName: "a",
                        properties: {
                            href: "#" + r + "fn-" + o,
                            id: r + "fnref-" + o + (a > 1 ? "-" + a : ""),
                            dataFootnoteRef: !0,
                            ariaDescribedBy: ["footnote-label"]
                        },
                        children: [{
                            type: "text",
                            value: String(n)
                        }]
                    };
                    e.patch(t, c);
                    let u = {
                        type: "element",
                        tagName: "sup",
                        properties: {},
                        children: [c]
                    };
                    return e.patch(t, u), e.applyData(t, u)
                },
                heading: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "h" + t.depth,
                        properties: {},
                        children: e.all(t)
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                html: function(e, t) {
                    if (e.options.allowDangerousHtml) {
                        let n = {
                            type: "raw",
                            value: t.value
                        };
                        return e.patch(t, n), e.applyData(t, n)
                    }
                },
                imageReference: function(e, t) {
                    let n = String(t.identifier).toUpperCase(),
                        r = e.definitionById.get(n);
                    if (!r) return eA(e, t);
                    let i = {
                        src: eC(r.url || ""),
                        alt: t.alt
                    };
                    null !== r.title && void 0 !== r.title && (i.title = r.title);
                    let o = {
                        type: "element",
                        tagName: "img",
                        properties: i,
                        children: []
                    };
                    return e.patch(t, o), e.applyData(t, o)
                },
                image: function(e, t) {
                    let n = {
                        src: eC(t.url)
                    };
                    null !== t.alt && void 0 !== t.alt && (n.alt = t.alt), null !== t.title && void 0 !== t.title && (n.title = t.title);
                    let r = {
                        type: "element",
                        tagName: "img",
                        properties: n,
                        children: []
                    };
                    return e.patch(t, r), e.applyData(t, r)
                },
                inlineCode: function(e, t) {
                    let n = {
                        type: "text",
                        value: t.value.replace(/\r?\n|\r/g, " ")
                    };
                    e.patch(t, n);
                    let r = {
                        type: "element",
                        tagName: "code",
                        properties: {},
                        children: [n]
                    };
                    return e.patch(t, r), e.applyData(t, r)
                },
                linkReference: function(e, t) {
                    let n = String(t.identifier).toUpperCase(),
                        r = e.definitionById.get(n);
                    if (!r) return eA(e, t);
                    let i = {
                        href: eC(r.url || "")
                    };
                    null !== r.title && void 0 !== r.title && (i.title = r.title);
                    let o = {
                        type: "element",
                        tagName: "a",
                        properties: i,
                        children: e.all(t)
                    };
                    return e.patch(t, o), e.applyData(t, o)
                },
                link: function(e, t) {
                    let n = {
                        href: eC(t.url)
                    };
                    null !== t.title && void 0 !== t.title && (n.title = t.title);
                    let r = {
                        type: "element",
                        tagName: "a",
                        properties: n,
                        children: e.all(t)
                    };
                    return e.patch(t, r), e.applyData(t, r)
                },
                listItem: function(e, t, n) {
                    let r = e.all(t),
                        i = n ? function(e) {
                            let t = !1;
                            if ("list" === e.type) {
                                t = e.spread || !1;
                                let n = e.children,
                                    r = -1;
                                for (; !t && ++r < n.length;) t = eF(n[r])
                            }
                            return t
                        }(n) : eF(t),
                        o = {},
                        l = [];
                    if ("boolean" == typeof t.checked) {
                        let e, n = r[0];
                        n && "element" === n.type && "p" === n.tagName ? e = n : (e = {
                            type: "element",
                            tagName: "p",
                            properties: {},
                            children: []
                        }, r.unshift(e)), e.children.length > 0 && e.children.unshift({
                            type: "text",
                            value: " "
                        }), e.children.unshift({
                            type: "element",
                            tagName: "input",
                            properties: {
                                type: "checkbox",
                                checked: t.checked,
                                disabled: !0
                            },
                            children: []
                        }), o.className = ["task-list-item"]
                    }
                    let a = -1;
                    for (; ++a < r.length;) {
                        let e = r[a];
                        (i || 0 !== a || "element" !== e.type || "p" !== e.tagName) && l.push({
                            type: "text",
                            value: "\n"
                        }), "element" !== e.type || "p" !== e.tagName || i ? l.push(e) : l.push(...e.children)
                    }
                    let c = r[r.length - 1];
                    c && (i || "element" !== c.type || "p" !== c.tagName) && l.push({
                        type: "text",
                        value: "\n"
                    });
                    let u = {
                        type: "element",
                        tagName: "li",
                        properties: o,
                        children: l
                    };
                    return e.patch(t, u), e.applyData(t, u)
                },
                list: function(e, t) {
                    let n = {},
                        r = e.all(t),
                        i = -1;
                    for ("number" == typeof t.start && 1 !== t.start && (n.start = t.start); ++i < r.length;) {
                        let e = r[i];
                        if ("element" === e.type && "li" === e.tagName && e.properties && Array.isArray(e.properties.className) && e.properties.className.includes("task-list-item")) {
                            n.className = ["contains-task-list"];
                            break
                        }
                    }
                    let o = {
                        type: "element",
                        tagName: t.ordered ? "ol" : "ul",
                        properties: n,
                        children: e.wrap(r, !0)
                    };
                    return e.patch(t, o), e.applyData(t, o)
                },
                paragraph: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "p",
                        properties: {},
                        children: e.all(t)
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                root: function(e, t) {
                    let n = {
                        type: "root",
                        children: e.wrap(e.all(t))
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                strong: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "strong",
                        properties: {},
                        children: e.all(t)
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                table: function(e, t) {
                    let n = e.all(t),
                        r = n.shift(),
                        i = [];
                    if (r) {
                        let n = {
                            type: "element",
                            tagName: "thead",
                            properties: {},
                            children: e.wrap([r], !0)
                        };
                        e.patch(t.children[0], n), i.push(n)
                    }
                    if (n.length > 0) {
                        let r = {
                                type: "element",
                                tagName: "tbody",
                                properties: {},
                                children: e.wrap(n, !0)
                            },
                            o = (0, eO.PW)(t.children[1]),
                            l = (0, eO.Y)(t.children[t.children.length - 1]);
                        o && l && (r.position = {
                            start: o,
                            end: l
                        }), i.push(r)
                    }
                    let o = {
                        type: "element",
                        tagName: "table",
                        properties: {},
                        children: e.wrap(i, !0)
                    };
                    return e.patch(t, o), e.applyData(t, o)
                },
                tableCell: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "td",
                        properties: {},
                        children: e.all(t)
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                tableRow: function(e, t, n) {
                    let r = n ? n.children : void 0,
                        i = 0 === (r ? r.indexOf(t) : 1) ? "th" : "td",
                        o = n && "table" === n.type ? n.align : void 0,
                        l = o ? o.length : t.children.length,
                        a = -1,
                        c = [];
                    for (; ++a < l;) {
                        let n = t.children[a],
                            r = {},
                            l = o ? o[a] : void 0;
                        l && (r.align = l);
                        let u = {
                            type: "element",
                            tagName: i,
                            properties: r,
                            children: []
                        };
                        n && (u.children = e.all(n), e.patch(n, u), u = e.applyData(n, u)), c.push(u)
                    }
                    let u = {
                        type: "element",
                        tagName: "tr",
                        properties: {},
                        children: e.wrap(c, !0)
                    };
                    return e.patch(t, u), e.applyData(t, u)
                },
                text: function(e, t) {
                    let n = {
                        type: "text",
                        value: function(e) {
                            let t = String(e),
                                n = /\r?\n|\r/g,
                                r = n.exec(t),
                                i = 0,
                                o = [];
                            for (; r;) o.push(eH(t.slice(i, r.index), i > 0, !0), r[0]), i = r.index + r[0].length, r = n.exec(t);
                            return o.push(eH(t.slice(i), i > 0, !1)), o.join("")
                        }(String(t.value))
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                thematicBreak: function(e, t) {
                    let n = {
                        type: "element",
                        tagName: "hr",
                        properties: {},
                        children: []
                    };
                    return e.patch(t, n), e.applyData(t, n)
                },
                toml: eD,
                yaml: eD,
                definition: eD,
                footnoteDefinition: eD
            };

            function eD() {}
            let eL = {}.hasOwnProperty,
                eM = {};

            function eB(e, t) {
                e.position && (t.position = (0, eO.G1)(e))
            }

            function ej(e, t) {
                let n = t;
                if (e && e.data) {
                    let t = e.data.hName,
                        r = e.data.hChildren,
                        i = e.data.hProperties;
                    "string" == typeof t && ("element" === n.type ? n.tagName = t : n = {
                        type: "element",
                        tagName: t,
                        properties: {},
                        children: "children" in n ? n.children : [n]
                    }), "element" === n.type && i && Object.assign(n.properties, (0, eP.Ay)(i)), "children" in n && n.children && null != r && (n.children = r)
                }
                return n
            }

            function eV(e, t) {
                let n = [],
                    r = -1;
                for (t && n.push({
                        type: "text",
                        value: "\n"
                    }); ++r < e.length;) r && n.push({
                    type: "text",
                    value: "\n"
                }), n.push(e[r]);
                return t && e.length > 0 && n.push({
                    type: "text",
                    value: "\n"
                }), n
            }

            function eR(e) {
                let t = 0,
                    n = e.charCodeAt(t);
                for (; 9 === n || 32 === n;) t++, n = e.charCodeAt(t);
                return e.slice(t)
            }

            function eq(e, t) {
                let n = function(e, t) {
                        let n = t || eM,
                            r = new Map,
                            i = new Map,
                            o = {
                                all: function(e) {
                                    let t = [];
                                    if ("children" in e) {
                                        let n = e.children,
                                            r = -1;
                                        for (; ++r < n.length;) {
                                            let i = o.one(n[r], e);
                                            if (i) {
                                                if (r && "break" === n[r - 1].type && (Array.isArray(i) || "text" !== i.type || (i.value = eR(i.value)), !Array.isArray(i) && "element" === i.type)) {
                                                    let e = i.children[0];
                                                    e && "text" === e.type && (e.value = eR(e.value))
                                                }
                                                Array.isArray(i) ? t.push(...i) : t.push(i)
                                            }
                                        }
                                    }
                                    return t
                                },
                                applyData: ej,
                                definitionById: r,
                                footnoteById: i,
                                footnoteCounts: new Map,
                                footnoteOrder: [],
                                handlers: { ...e_,
                                    ...n.handlers
                                },
                                one: function(e, t) {
                                    let n = e.type,
                                        r = o.handlers[n];
                                    if (eL.call(o.handlers, n) && r) return r(o, e, t);
                                    if (o.options.passThrough && o.options.passThrough.includes(n)) {
                                        if ("children" in e) {
                                            let {
                                                children: t,
                                                ...n
                                            } = e, r = (0, eP.Ay)(n);
                                            return r.children = o.all(e), r
                                        }
                                        return (0, eP.Ay)(e)
                                    }
                                    return (o.options.unknownHandler || function(e, t) {
                                        let n = t.data || {},
                                            r = "value" in t && !(eL.call(n, "hProperties") || eL.call(n, "hChildren")) ? {
                                                type: "text",
                                                value: t.value
                                            } : {
                                                type: "element",
                                                tagName: "div",
                                                properties: {},
                                                children: e.all(t)
                                            };
                                        return e.patch(t, r), e.applyData(t, r)
                                    })(o, e, t)
                                },
                                options: n,
                                patch: eB,
                                wrap: eV
                            };
                        return (0, ez.YR)(e, function(e) {
                            if ("definition" === e.type || "footnoteDefinition" === e.type) {
                                let t = "definition" === e.type ? r : i,
                                    n = String(e.identifier).toUpperCase();
                                t.has(n) || t.set(n, e)
                            }
                        }), o
                    }(e, t),
                    r = n.one(e, void 0),
                    o = function(e) {
                        let t = "string" == typeof e.options.clobberPrefix ? e.options.clobberPrefix : "user-content-",
                            n = e.options.footnoteBackContent || eI,
                            r = e.options.footnoteBackLabel || eE,
                            i = e.options.footnoteLabel || "Footnotes",
                            o = e.options.footnoteLabelTagName || "h2",
                            l = e.options.footnoteLabelProperties || {
                                className: ["sr-only"]
                            },
                            a = [],
                            c = -1;
                        for (; ++c < e.footnoteOrder.length;) {
                            let i = e.footnoteById.get(e.footnoteOrder[c]);
                            if (!i) continue;
                            let o = e.all(i),
                                l = String(i.identifier).toUpperCase(),
                                u = eC(l.toLowerCase()),
                                s = 0,
                                f = [],
                                p = e.footnoteCounts.get(l);
                            for (; void 0 !== p && ++s <= p;) {
                                f.length > 0 && f.push({
                                    type: "text",
                                    value: " "
                                });
                                let e = "string" == typeof n ? n : n(c, s);
                                "string" == typeof e && (e = {
                                    type: "text",
                                    value: e
                                }), f.push({
                                    type: "element",
                                    tagName: "a",
                                    properties: {
                                        href: "#" + t + "fnref-" + u + (s > 1 ? "-" + s : ""),
                                        dataFootnoteBackref: "",
                                        ariaLabel: "string" == typeof r ? r : r(c, s),
                                        className: ["data-footnote-backref"]
                                    },
                                    children: Array.isArray(e) ? e : [e]
                                })
                            }
                            let d = o[o.length - 1];
                            if (d && "element" === d.type && "p" === d.tagName) {
                                let e = d.children[d.children.length - 1];
                                e && "text" === e.type ? e.value += " " : d.children.push({
                                    type: "text",
                                    value: " "
                                }), d.children.push(...f)
                            } else o.push(...f);
                            let h = {
                                type: "element",
                                tagName: "li",
                                properties: {
                                    id: t + "fn-" + u
                                },
                                children: e.wrap(o, !0)
                            };
                            e.patch(i, h), a.push(h)
                        }
                        if (0 !== a.length) return {
                            type: "element",
                            tagName: "section",
                            properties: {
                                dataFootnotes: !0,
                                className: ["footnotes"]
                            },
                            children: [{
                                type: "element",
                                tagName: o,
                                properties: { ...(0, eP.Ay)(l),
                                    id: "footnote-label"
                                },
                                children: [{
                                    type: "text",
                                    value: i
                                }]
                            }, {
                                type: "text",
                                value: "\n"
                            }, {
                                type: "element",
                                tagName: "ol",
                                properties: {},
                                children: e.wrap(a, !0)
                            }, {
                                type: "text",
                                value: "\n"
                            }]
                        }
                    }(n),
                    l = Array.isArray(r) ? {
                        type: "root",
                        children: r
                    } : r || {
                        type: "root",
                        children: []
                    };
                return o && ((0, i.ok)("children" in l), l.children.push({
                    type: "text",
                    value: "\n"
                }, o)), l
            }

            function eW(e, t) {
                return e && "run" in e ? async function(n, r) {
                    let i = eq(n, {
                        file: r,
                        ...t
                    });
                    await e.run(i, r)
                } : function(n, r) {
                    return eq(n, {
                        file: r,
                        ...t || e
                    })
                }
            }
            var eU = n(64552),
                eQ = n(65721);
            let eJ = [],
                eY = {
                    allowDangerousHtml: !0
                },
                eX = /^(https?|ircs?|mailto|xmpp)$/i,
                eG = [{
                    from: "astPlugins",
                    id: "remove-buggy-html-in-markdown-parser"
                }, {
                    from: "allowDangerousHtml",
                    id: "remove-buggy-html-in-markdown-parser"
                }, {
                    from: "allowNode",
                    id: "replace-allownode-allowedtypes-and-disallowedtypes",
                    to: "allowElement"
                }, {
                    from: "allowedTypes",
                    id: "replace-allownode-allowedtypes-and-disallowedtypes",
                    to: "allowedElements"
                }, {
                    from: "disallowedTypes",
                    id: "replace-allownode-allowedtypes-and-disallowedtypes",
                    to: "disallowedElements"
                }, {
                    from: "escapeHtml",
                    id: "remove-buggy-html-in-markdown-parser"
                }, {
                    from: "includeElementIndex",
                    id: "#remove-includeelementindex"
                }, {
                    from: "includeNodeIndex",
                    id: "change-includenodeindex-to-includeelementindex"
                }, {
                    from: "linkTarget",
                    id: "remove-linktarget"
                }, {
                    from: "plugins",
                    id: "change-plugins-to-remarkplugins",
                    to: "remarkPlugins"
                }, {
                    from: "rawSourcePos",
                    id: "#remove-rawsourcepos"
                }, {
                    from: "renderers",
                    id: "change-renderers-to-components",
                    to: "components"
                }, {
                    from: "source",
                    id: "change-source-to-children",
                    to: "children"
                }, {
                    from: "sourcePos",
                    id: "#remove-sourcepos"
                }, {
                    from: "transformImageUri",
                    id: "#add-urltransform",
                    to: "urlTransform"
                }, {
                    from: "transformLinkUri",
                    id: "#add-urltransform",
                    to: "urlTransform"
                }];

            function e$(e) {
                let t = e.allowedElements,
                    n = e.allowElement,
                    r = e.children || "",
                    c = e.className,
                    u = e.components,
                    s = e.disallowedElements,
                    f = e.rehypePlugins || eJ,
                    p = e.remarkPlugins || eJ,
                    d = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions,
                        ...eY
                    } : eY,
                    h = e.skipHtml,
                    m = e.unwrapDisallowed,
                    g = e.urlTransform || eZ,
                    k = (0, eU.l)().use(eN).use(p).use(eW, d).use(f),
                    y = new eQ.T;
                for (let n of ("string" == typeof r ? y.value = r : (0, i.HB)("Unexpected value `" + r + "` for `children` prop, expected `string`"), t && s && (0, i.HB)("Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other"), eG)) Object.hasOwn(e, n.from) && (0, i.HB)("Unexpected `" + n.from + "` prop, " + (n.to ? "use `" + n.to + "` instead" : "remove it") + " (see <https://github.com/remarkjs/react-markdown/blob/main/changelog.md#" + n.id + "> for more info)");
                let x = k.parse(y),
                    v = k.runSync(x, y);
                return c && (v = {
                    type: "element",
                    tagName: "div",
                    properties: {
                        className: c
                    },
                    children: "root" === v.type ? v.children : [v]
                }), (0, ez.YR)(v, function(e, r, i) {
                    if ("raw" === e.type && i && "number" == typeof r) return h ? i.children.splice(r, 1) : i.children[r] = {
                        type: "text",
                        value: e.value
                    }, r;
                    if ("element" === e.type) {
                        let t;
                        for (t in l)
                            if (Object.hasOwn(l, t) && Object.hasOwn(e.properties, t)) {
                                let n = e.properties[t],
                                    r = l[t];
                                (null === r || r.includes(e.tagName)) && (e.properties[t] = g(String(n || ""), t, e))
                            }
                    }
                    if ("element" === e.type) {
                        let o = t ? !t.includes(e.tagName) : !!s && s.includes(e.tagName);
                        if (!o && n && "number" == typeof r && (o = !n(e, r, i)), o && i && "number" == typeof r) return m && e.children ? i.children.splice(r, 1, ...e.children) : i.children.splice(r, 1), r
                    }
                }), (0, o.H)(v, {
                    Fragment: a.Fragment,
                    components: u,
                    ignoreInvalidStyle: !0,
                    jsx: a.jsx,
                    jsxs: a.jsxs,
                    passKeys: !0,
                    passNode: !0
                })
            }

            function eZ(e) {
                let t = e.indexOf(":"),
                    n = e.indexOf("?"),
                    r = e.indexOf("#"),
                    i = e.indexOf("/");
                return -1 === t || -1 !== i && t > i || -1 !== n && t > n || -1 !== r && t > r || eX.test(e.slice(0, t)) ? e : ""
            }
        },
        94988: (e, t, n) => {
            n.d(t, {
                y: () => o
            });
            var r = n(67776);
            let i = {}.hasOwnProperty;

            function o(e) {
                let t = {},
                    n = -1;
                for (; ++n < e.length;) ! function(e, t) {
                    let n;
                    for (n in t) {
                        let o, l = (i.call(e, n) ? e[n] : void 0) || (e[n] = {}),
                            a = t[n];
                        if (a)
                            for (o in a) {
                                i.call(l, o) || (l[o] = []);
                                let e = a[o];
                                ! function(e, t) {
                                    let n = -1,
                                        i = [];
                                    for (; ++n < t.length;)("after" === t[n].add ? e : i).push(t[n]);
                                    (0, r.m)(e, 0, 0, i)
                                }(l[o], Array.isArray(e) ? e : e ? [e] : [])
                            }
                    }
                }(t, e[n]);
                return t
            }
        }
    }
]);