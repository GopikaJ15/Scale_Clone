(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [647], {
        12227: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => er
            });
            let {
                entries: n,
                setPrototypeOf: i,
                isFrozen: a,
                getPrototypeOf: o,
                getOwnPropertyDescriptor: s
            } = Object, {
                freeze: l,
                seal: u,
                create: c
            } = Object, {
                apply: d,
                construct: p
            } = "undefined" != typeof Reflect && Reflect;
            l || (l = function(e) {
                return e
            }), u || (u = function(e) {
                return e
            }), d || (d = function(e, t, r) {
                return e.apply(t, r)
            }), p || (p = function(e, t) {
                return new e(...t)
            });
            let f = S(Array.prototype.forEach),
                h = S(Array.prototype.lastIndexOf),
                m = S(Array.prototype.pop),
                v = S(Array.prototype.push),
                g = S(Array.prototype.splice),
                y = S(String.prototype.toLowerCase),
                w = S(String.prototype.toString),
                b = S(String.prototype.match),
                _ = S(String.prototype.replace),
                x = S(String.prototype.indexOf),
                C = S(String.prototype.trim),
                k = S(Object.prototype.hasOwnProperty),
                T = S(RegExp.prototype.test),
                E = (X = TypeError, function() {
                    for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                    return p(X, t)
                });

            function S(e) {
                return function(t) {
                    t instanceof RegExp && (t.lastIndex = 0);
                    for (var r = arguments.length, n = Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
                    return d(e, t, n)
                }
            }

            function A(e, t) {
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : y;
                i && i(e, null);
                let n = t.length;
                for (; n--;) {
                    let i = t[n];
                    if ("string" == typeof i) {
                        let e = r(i);
                        e !== i && (a(t) || (t[n] = e), i = e)
                    }
                    e[i] = !0
                }
                return e
            }

            function R(e) {
                let t = c(null);
                for (let [r, i] of n(e)) k(e, r) && (Array.isArray(i) ? t[r] = function(e) {
                    for (let t = 0; t < e.length; t++) k(e, t) || (e[t] = null);
                    return e
                }(i) : i && "object" == typeof i && i.constructor === Object ? t[r] = R(i) : t[r] = i);
                return t
            }

            function O(e, t) {
                for (; null !== e;) {
                    let r = s(e, t);
                    if (r) {
                        if (r.get) return S(r.get);
                        if ("function" == typeof r.value) return S(r.value)
                    }
                    e = o(e)
                }
                return function() {
                    return null
                }
            }
            let I = l(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
                M = l(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
                P = l(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
                N = l(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
                L = l(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
                D = l(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
                j = l(["#text"]),
                F = l(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]),
                Z = l(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
                z = l(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
                U = l(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
                H = u(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
                B = u(/<%[\w\W]*|[\w\W]*%>/gm),
                W = u(/\$\{[\w\W]*/gm),
                V = u(/^data-[\-\w.\u00B7-\uFFFF]+$/),
                $ = u(/^aria-[\-\w]+$/),
                K = u(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
                G = u(/^(?:\w+script|data):/i),
                Y = u(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
                q = u(/^html$/i);
            var X, Q = Object.freeze({
                __proto__: null,
                ARIA_ATTR: $,
                ATTR_WHITESPACE: Y,
                CUSTOM_ELEMENT: u(/^[a-z][.\w]*(-[.\w]+)+$/i),
                DATA_ATTR: V,
                DOCTYPE_NAME: q,
                ERB_EXPR: B,
                IS_ALLOWED_URI: K,
                IS_SCRIPT_OR_DATA: G,
                MUSTACHE_EXPR: H,
                TMPLIT_EXPR: W
            });
            let J = {
                    element: 1,
                    text: 3,
                    progressingInstruction: 7,
                    comment: 8,
                    document: 9
                },
                ee = function(e, t) {
                    if ("object" != typeof e || "function" != typeof e.createPolicy) return null;
                    let r = null,
                        n = "data-tt-policy-suffix";
                    t && t.hasAttribute(n) && (r = t.getAttribute(n));
                    let i = "dompurify" + (r ? "#" + r : "");
                    try {
                        return e.createPolicy(i, {
                            createHTML: e => e,
                            createScriptURL: e => e
                        })
                    } catch (e) {
                        return console.warn("TrustedTypes policy " + i + " could not be created."), null
                    }
                },
                et = function() {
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
            var er = function e() {
                let t, r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "undefined" == typeof window ? null : window,
                    i = t => e(t);
                if (i.version = "3.2.6", i.removed = [], !r || !r.document || r.document.nodeType !== J.document || !r.Element) return i.isSupported = !1, i;
                let {
                    document: a
                } = r, o = a, s = o.currentScript, {
                    DocumentFragment: u,
                    HTMLTemplateElement: d,
                    Node: p,
                    Element: S,
                    NodeFilter: H,
                    NamedNodeMap: B = r.NamedNodeMap || r.MozNamedAttrMap,
                    HTMLFormElement: W,
                    DOMParser: V,
                    trustedTypes: $
                } = r, G = S.prototype, Y = O(G, "cloneNode"), X = O(G, "remove"), er = O(G, "nextSibling"), en = O(G, "childNodes"), ei = O(G, "parentNode");
                if ("function" == typeof d) {
                    let e = a.createElement("template");
                    e.content && e.content.ownerDocument && (a = e.content.ownerDocument)
                }
                let ea = "",
                    {
                        implementation: eo,
                        createNodeIterator: es,
                        createDocumentFragment: el,
                        getElementsByTagName: eu
                    } = a,
                    {
                        importNode: ec
                    } = o,
                    ed = et();
                i.isSupported = "function" == typeof n && "function" == typeof ei && eo && void 0 !== eo.createHTMLDocument;
                let {
                    MUSTACHE_EXPR: ep,
                    ERB_EXPR: ef,
                    TMPLIT_EXPR: eh,
                    DATA_ATTR: em,
                    ARIA_ATTR: ev,
                    IS_SCRIPT_OR_DATA: eg,
                    ATTR_WHITESPACE: ey,
                    CUSTOM_ELEMENT: ew
                } = Q, {
                    IS_ALLOWED_URI: eb
                } = Q, e_ = null, ex = A({}, [...I, ...M, ...P, ...L, ...j]), eC = null, ek = A({}, [...F, ...Z, ...z, ...U]), eT = Object.seal(c(null, {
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
                })), eE = null, eS = null, eA = !0, eR = !0, eO = !1, eI = !0, eM = !1, eP = !0, eN = !1, eL = !1, eD = !1, ej = !1, eF = !1, eZ = !1, ez = !0, eU = !1, eH = !0, eB = !1, eW = {}, eV = null, e$ = A({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]), eK = null, eG = A({}, ["audio", "video", "img", "source", "image", "track"]), eY = null, eq = A({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), eX = "http://www.w3.org/1998/Math/MathML", eQ = "http://www.w3.org/2000/svg", eJ = "http://www.w3.org/1999/xhtml", e0 = eJ, e1 = !1, e2 = null, e3 = A({}, [eX, eQ, eJ], w), e4 = A({}, ["mi", "mo", "mn", "ms", "mtext"]), e5 = A({}, ["annotation-xml"]), e6 = A({}, ["title", "style", "font", "a", "script"]), e8 = null, e9 = ["application/xhtml+xml", "text/html"], e7 = null, te = null, tt = a.createElement("form"), tr = function(e) {
                    return e instanceof RegExp || e instanceof Function
                }, tn = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    if (!te || te !== e) {
                        if (e && "object" == typeof e || (e = {}), e = R(e), e7 = "application/xhtml+xml" === (e8 = -1 === e9.indexOf(e.PARSER_MEDIA_TYPE) ? "text/html" : e.PARSER_MEDIA_TYPE) ? w : y, e_ = k(e, "ALLOWED_TAGS") ? A({}, e.ALLOWED_TAGS, e7) : ex, eC = k(e, "ALLOWED_ATTR") ? A({}, e.ALLOWED_ATTR, e7) : ek, e2 = k(e, "ALLOWED_NAMESPACES") ? A({}, e.ALLOWED_NAMESPACES, w) : e3, eY = k(e, "ADD_URI_SAFE_ATTR") ? A(R(eq), e.ADD_URI_SAFE_ATTR, e7) : eq, eK = k(e, "ADD_DATA_URI_TAGS") ? A(R(eG), e.ADD_DATA_URI_TAGS, e7) : eG, eV = k(e, "FORBID_CONTENTS") ? A({}, e.FORBID_CONTENTS, e7) : e$, eE = k(e, "FORBID_TAGS") ? A({}, e.FORBID_TAGS, e7) : R({}), eS = k(e, "FORBID_ATTR") ? A({}, e.FORBID_ATTR, e7) : R({}), eW = !!k(e, "USE_PROFILES") && e.USE_PROFILES, eA = !1 !== e.ALLOW_ARIA_ATTR, eR = !1 !== e.ALLOW_DATA_ATTR, eO = e.ALLOW_UNKNOWN_PROTOCOLS || !1, eI = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, eM = e.SAFE_FOR_TEMPLATES || !1, eP = !1 !== e.SAFE_FOR_XML, eN = e.WHOLE_DOCUMENT || !1, ej = e.RETURN_DOM || !1, eF = e.RETURN_DOM_FRAGMENT || !1, eZ = e.RETURN_TRUSTED_TYPE || !1, eD = e.FORCE_BODY || !1, ez = !1 !== e.SANITIZE_DOM, eU = e.SANITIZE_NAMED_PROPS || !1, eH = !1 !== e.KEEP_CONTENT, eB = e.IN_PLACE || !1, eb = e.ALLOWED_URI_REGEXP || K, e0 = e.NAMESPACE || eJ, e4 = e.MATHML_TEXT_INTEGRATION_POINTS || e4, e5 = e.HTML_INTEGRATION_POINTS || e5, eT = e.CUSTOM_ELEMENT_HANDLING || {}, e.CUSTOM_ELEMENT_HANDLING && tr(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (eT.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e.CUSTOM_ELEMENT_HANDLING && tr(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (eT.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e.CUSTOM_ELEMENT_HANDLING && "boolean" == typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && (eT.allowCustomizedBuiltInElements = e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), eM && (eR = !1), eF && (ej = !0), eW && (e_ = A({}, j), eC = [], !0 === eW.html && (A(e_, I), A(eC, F)), !0 === eW.svg && (A(e_, M), A(eC, Z), A(eC, U)), !0 === eW.svgFilters && (A(e_, P), A(eC, Z), A(eC, U)), !0 === eW.mathMl && (A(e_, L), A(eC, z), A(eC, U))), e.ADD_TAGS && (e_ === ex && (e_ = R(e_)), A(e_, e.ADD_TAGS, e7)), e.ADD_ATTR && (eC === ek && (eC = R(eC)), A(eC, e.ADD_ATTR, e7)), e.ADD_URI_SAFE_ATTR && A(eY, e.ADD_URI_SAFE_ATTR, e7), e.FORBID_CONTENTS && (eV === e$ && (eV = R(eV)), A(eV, e.FORBID_CONTENTS, e7)), eH && (e_["#text"] = !0), eN && A(e_, ["html", "head", "body"]), e_.table && (A(e_, ["tbody"]), delete eE.tbody), e.TRUSTED_TYPES_POLICY) {
                            if ("function" != typeof e.TRUSTED_TYPES_POLICY.createHTML) throw E('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                            if ("function" != typeof e.TRUSTED_TYPES_POLICY.createScriptURL) throw E('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                            ea = (t = e.TRUSTED_TYPES_POLICY).createHTML("")
                        } else void 0 === t && (t = ee($, s)), null !== t && "string" == typeof ea && (ea = t.createHTML(""));
                        l && l(e), te = e
                    }
                }, ti = A({}, [...M, ...P, ...N]), ta = A({}, [...L, ...D]), to = function(e) {
                    let t = ei(e);
                    t && t.tagName || (t = {
                        namespaceURI: e0,
                        tagName: "template"
                    });
                    let r = y(e.tagName),
                        n = y(t.tagName);
                    return !!e2[e.namespaceURI] && (e.namespaceURI === eQ ? t.namespaceURI === eJ ? "svg" === r : t.namespaceURI === eX ? "svg" === r && ("annotation-xml" === n || e4[n]) : !!ti[r] : e.namespaceURI === eX ? t.namespaceURI === eJ ? "math" === r : t.namespaceURI === eQ ? "math" === r && e5[n] : !!ta[r] : e.namespaceURI === eJ ? (t.namespaceURI !== eQ || !!e5[n]) && (t.namespaceURI !== eX || !!e4[n]) && !ta[r] && (e6[r] || !ti[r]) : "application/xhtml+xml" === e8 && !!e2[e.namespaceURI])
                }, ts = function(e) {
                    v(i.removed, {
                        element: e
                    });
                    try {
                        ei(e).removeChild(e)
                    } catch (t) {
                        X(e)
                    }
                }, tl = function(e, t) {
                    try {
                        v(i.removed, {
                            attribute: t.getAttributeNode(e),
                            from: t
                        })
                    } catch (e) {
                        v(i.removed, {
                            attribute: null,
                            from: t
                        })
                    }
                    if (t.removeAttribute(e), "is" === e)
                        if (ej || eF) try {
                            ts(t)
                        } catch (e) {} else try {
                            t.setAttribute(e, "")
                        } catch (e) {}
                }, tu = function(e) {
                    let r = null,
                        n = null;
                    if (eD) e = "<remove></remove>" + e;
                    else {
                        let t = b(e, /^[\r\n\t ]+/);
                        n = t && t[0]
                    }
                    "application/xhtml+xml" === e8 && e0 === eJ && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
                    let i = t ? t.createHTML(e) : e;
                    if (e0 === eJ) try {
                        r = new V().parseFromString(i, e8)
                    } catch (e) {}
                    if (!r || !r.documentElement) {
                        r = eo.createDocument(e0, "template", null);
                        try {
                            r.documentElement.innerHTML = e1 ? ea : i
                        } catch (e) {}
                    }
                    let o = r.body || r.documentElement;
                    return (e && n && o.insertBefore(a.createTextNode(n), o.childNodes[0] || null), e0 === eJ) ? eu.call(r, eN ? "html" : "body")[0] : eN ? r.documentElement : o
                }, tc = function(e) {
                    return es.call(e.ownerDocument || e, e, H.SHOW_ELEMENT | H.SHOW_COMMENT | H.SHOW_TEXT | H.SHOW_PROCESSING_INSTRUCTION | H.SHOW_CDATA_SECTION, null)
                }, td = function(e) {
                    return e instanceof W && ("string" != typeof e.nodeName || "string" != typeof e.textContent || "function" != typeof e.removeChild || !(e.attributes instanceof B) || "function" != typeof e.removeAttribute || "function" != typeof e.setAttribute || "string" != typeof e.namespaceURI || "function" != typeof e.insertBefore || "function" != typeof e.hasChildNodes)
                }, tp = function(e) {
                    return "function" == typeof p && e instanceof p
                };

                function tf(e, t, r) {
                    f(e, e => {
                        e.call(i, t, r, te)
                    })
                }
                let th = function(e) {
                        let t = null;
                        if (tf(ed.beforeSanitizeElements, e, null), td(e)) return ts(e), !0;
                        let r = e7(e.nodeName);
                        if (tf(ed.uponSanitizeElement, e, {
                                tagName: r,
                                allowedTags: e_
                            }), eP && e.hasChildNodes() && !tp(e.firstElementChild) && T(/<[/\w!]/g, e.innerHTML) && T(/<[/\w!]/g, e.textContent) || e.nodeType === J.progressingInstruction || eP && e.nodeType === J.comment && T(/<[/\w]/g, e.data)) return ts(e), !0;
                        if (!e_[r] || eE[r]) {
                            if (!eE[r] && tv(r) && (eT.tagNameCheck instanceof RegExp && T(eT.tagNameCheck, r) || eT.tagNameCheck instanceof Function && eT.tagNameCheck(r))) return !1;
                            if (eH && !eV[r]) {
                                let t = ei(e) || e.parentNode,
                                    r = en(e) || e.childNodes;
                                if (r && t) {
                                    let n = r.length;
                                    for (let i = n - 1; i >= 0; --i) {
                                        let n = Y(r[i], !0);
                                        n.__removalCount = (e.__removalCount || 0) + 1, t.insertBefore(n, er(e))
                                    }
                                }
                            }
                            return ts(e), !0
                        }
                        return e instanceof S && !to(e) || ("noscript" === r || "noembed" === r || "noframes" === r) && T(/<\/no(script|embed|frames)/i, e.innerHTML) ? (ts(e), !0) : (eM && e.nodeType === J.text && (t = e.textContent, f([ep, ef, eh], e => {
                            t = _(t, e, " ")
                        }), e.textContent !== t && (v(i.removed, {
                            element: e.cloneNode()
                        }), e.textContent = t)), tf(ed.afterSanitizeElements, e, null), !1)
                    },
                    tm = function(e, t, r) {
                        if (ez && ("id" === t || "name" === t) && (r in a || r in tt)) return !1;
                        if (eR && !eS[t] && T(em, t));
                        else if (eA && T(ev, t));
                        else if (!eC[t] || eS[t]) {
                            if (!(tv(e) && (eT.tagNameCheck instanceof RegExp && T(eT.tagNameCheck, e) || eT.tagNameCheck instanceof Function && eT.tagNameCheck(e)) && (eT.attributeNameCheck instanceof RegExp && T(eT.attributeNameCheck, t) || eT.attributeNameCheck instanceof Function && eT.attributeNameCheck(t)) || "is" === t && eT.allowCustomizedBuiltInElements && (eT.tagNameCheck instanceof RegExp && T(eT.tagNameCheck, r) || eT.tagNameCheck instanceof Function && eT.tagNameCheck(r)))) return !1
                        } else if (eY[t]);
                        else if (T(eb, _(r, ey, "")));
                        else if (("src" === t || "xlink:href" === t || "href" === t) && "script" !== e && 0 === x(r, "data:") && eK[e]);
                        else if (eO && !T(eg, _(r, ey, "")));
                        else if (r) return !1;
                        return !0
                    },
                    tv = function(e) {
                        return "annotation-xml" !== e && b(e, ew)
                    },
                    tg = function(e) {
                        tf(ed.beforeSanitizeAttributes, e, null);
                        let {
                            attributes: r
                        } = e;
                        if (!r || td(e)) return;
                        let n = {
                                attrName: "",
                                attrValue: "",
                                keepAttr: !0,
                                allowedAttributes: eC,
                                forceKeepAttr: void 0
                            },
                            a = r.length;
                        for (; a--;) {
                            let {
                                name: o,
                                namespaceURI: s,
                                value: l
                            } = r[a], u = e7(o), c = "value" === o ? l : C(l);
                            if (n.attrName = u, n.attrValue = c, n.keepAttr = !0, n.forceKeepAttr = void 0, tf(ed.uponSanitizeAttribute, e, n), c = n.attrValue, eU && ("id" === u || "name" === u) && (tl(o, e), c = "user-content-" + c), eP && T(/((--!?|])>)|<\/(style|title)/i, c)) {
                                tl(o, e);
                                continue
                            }
                            if (n.forceKeepAttr) continue;
                            if (!n.keepAttr || !eI && T(/\/>/i, c)) {
                                tl(o, e);
                                continue
                            }
                            eM && f([ep, ef, eh], e => {
                                c = _(c, e, " ")
                            });
                            let d = e7(e.nodeName);
                            if (!tm(d, u, c)) {
                                tl(o, e);
                                continue
                            }
                            if (t && "object" == typeof $ && "function" == typeof $.getAttributeType)
                                if (s);
                                else switch ($.getAttributeType(d, u)) {
                                    case "TrustedHTML":
                                        c = t.createHTML(c);
                                        break;
                                    case "TrustedScriptURL":
                                        c = t.createScriptURL(c)
                                }
                            if (c !== l) try {
                                s ? e.setAttributeNS(s, o, c) : e.setAttribute(o, c), td(e) ? ts(e) : m(i.removed)
                            } catch (t) {
                                tl(o, e)
                            }
                        }
                        tf(ed.afterSanitizeAttributes, e, null)
                    },
                    ty = function e(t) {
                        let r = null,
                            n = tc(t);
                        for (tf(ed.beforeSanitizeShadowDOM, t, null); r = n.nextNode();) tf(ed.uponSanitizeShadowNode, r, null), th(r), tg(r), r.content instanceof u && e(r.content);
                        tf(ed.afterSanitizeShadowDOM, t, null)
                    };
                return i.sanitize = function(e) {
                    let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        n = null,
                        a = null,
                        s = null,
                        l = null;
                    if ((e1 = !e) && (e = "\x3c!--\x3e"), "string" != typeof e && !tp(e))
                        if ("function" == typeof e.toString) {
                            if ("string" != typeof(e = e.toString())) throw E("dirty is not a string, aborting")
                        } else throw E("toString is not a function");
                    if (!i.isSupported) return e;
                    if (eL || tn(r), i.removed = [], "string" == typeof e && (eB = !1), eB) {
                        if (e.nodeName) {
                            let t = e7(e.nodeName);
                            if (!e_[t] || eE[t]) throw E("root node is forbidden and cannot be sanitized in-place")
                        }
                    } else if (e instanceof p)(a = (n = tu("\x3c!----\x3e")).ownerDocument.importNode(e, !0)).nodeType === J.element && "BODY" === a.nodeName || "HTML" === a.nodeName ? n = a : n.appendChild(a);
                    else {
                        if (!ej && !eM && !eN && -1 === e.indexOf("<")) return t && eZ ? t.createHTML(e) : e;
                        if (!(n = tu(e))) return ej ? null : eZ ? ea : ""
                    }
                    n && eD && ts(n.firstChild);
                    let c = tc(eB ? e : n);
                    for (; s = c.nextNode();) th(s), tg(s), s.content instanceof u && ty(s.content);
                    if (eB) return e;
                    if (ej) {
                        if (eF)
                            for (l = el.call(n.ownerDocument); n.firstChild;) l.appendChild(n.firstChild);
                        else l = n;
                        return (eC.shadowroot || eC.shadowrootmode) && (l = ec.call(o, l, !0)), l
                    }
                    let d = eN ? n.outerHTML : n.innerHTML;
                    return eN && e_["!doctype"] && n.ownerDocument && n.ownerDocument.doctype && n.ownerDocument.doctype.name && T(q, n.ownerDocument.doctype.name) && (d = "<!DOCTYPE " + n.ownerDocument.doctype.name + ">\n" + d), eM && f([ep, ef, eh], e => {
                        d = _(d, e, " ")
                    }), t && eZ ? t.createHTML(d) : d
                }, i.setConfig = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    tn(e), eL = !0
                }, i.clearConfig = function() {
                    te = null, eL = !1
                }, i.isValidAttribute = function(e, t, r) {
                    return te || tn({}), tm(e7(e), e7(t), r)
                }, i.addHook = function(e, t) {
                    "function" == typeof t && v(ed[e], t)
                }, i.removeHook = function(e, t) {
                    if (void 0 !== t) {
                        let r = h(ed[e], t);
                        return -1 === r ? void 0 : g(ed[e], r, 1)[0]
                    }
                    return m(ed[e])
                }, i.removeHooks = function(e) {
                    ed[e] = []
                }, i.removeAllHooks = function() {
                    ed = et()
                }, i
            }()
        },
        14885: e => {
            function t(e, t, r) {
                if (!(e < t)) return e < 1.5 * t ? Math.floor(e / t) + " " + r : Math.ceil(e / t) + " " + r + "s"
            }
            e.exports = function(e, r) {
                r = r || {};
                var n, i, a = typeof e;
                if ("string" === a && e.length > 0) {
                    var o = e;
                    if (!((o = String(o)).length > 100)) {
                        var s = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(o);
                        if (s) {
                            var l = parseFloat(s[1]);
                            switch ((s[2] || "ms").toLowerCase()) {
                                case "years":
                                case "year":
                                case "yrs":
                                case "yr":
                                case "y":
                                    return 315576e5 * l;
                                case "days":
                                case "day":
                                case "d":
                                    return 864e5 * l;
                                case "hours":
                                case "hour":
                                case "hrs":
                                case "hr":
                                case "h":
                                    return 36e5 * l;
                                case "minutes":
                                case "minute":
                                case "mins":
                                case "min":
                                case "m":
                                    return 6e4 * l;
                                case "seconds":
                                case "second":
                                case "secs":
                                case "sec":
                                case "s":
                                    return 1e3 * l;
                                case "milliseconds":
                                case "millisecond":
                                case "msecs":
                                case "msec":
                                case "ms":
                                    return l;
                                default:
                                    break
                            }
                        }
                    }
                    return
                }
                if ("number" === a && !1 === isNaN(e)) {
                    return r.long ? t(n = e, 864e5, "day") || t(n, 36e5, "hour") || t(n, 6e4, "minute") || t(n, 1e3, "second") || n + " ms" : (i = e) >= 864e5 ? Math.round(i / 864e5) + "d" : i >= 36e5 ? Math.round(i / 36e5) + "h" : i >= 6e4 ? Math.round(i / 6e4) + "m" : i >= 1e3 ? Math.round(i / 1e3) + "s" : i + "ms"
                }
                throw Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e))
            }
        },
        22505: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => i
            });
            var n = r(14232);

            function i(e) {
                var t = (0, n.useRef)();
                return (0, n.useEffect)(function() {
                    t.current = e
                }), t.current
            }
        },
        28823: (e, t, r) => {
            "use strict";
            r.d(t, {
                r6: () => O,
                uI: () => E,
                wk: () => R
            });
            var n = r(37876),
                i = r(14232),
                a = r(15039),
                o = r(90661),
                s = Object.defineProperty,
                l = Object.defineProperties,
                u = Object.getOwnPropertyDescriptors,
                c = Object.getOwnPropertySymbols,
                d = Object.prototype.hasOwnProperty,
                p = Object.prototype.propertyIsEnumerable,
                f = (e, t, r) => t in e ? s(e, t, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: r
                }) : e[t] = r,
                h = (e, t) => {
                    for (var r in t || (t = {})) d.call(t, r) && f(e, r, t[r]);
                    if (c)
                        for (var r of c(t)) p.call(t, r) && f(e, r, t[r]);
                    return e
                },
                m = (e, t) => l(e, u(t)),
                v = (e, t) => {
                    var r = {};
                    for (var n in e) d.call(e, n) && 0 > t.indexOf(n) && (r[n] = e[n]);
                    if (null != e && c)
                        for (var n of c(e)) 0 > t.indexOf(n) && p.call(e, n) && (r[n] = e[n]);
                    return r
                };

            function g(e) {
                return t => {
                    var {
                        bgStyle: r = {},
                        borderRadius: i = 0,
                        iconFillColor: a = "white",
                        round: o = !1,
                        size: s = 64
                    } = t, l = v(t, ["bgStyle", "borderRadius", "iconFillColor", "round", "size"]);
                    return (0, n.jsxs)("svg", m(h({
                        viewBox: "0 0 64 64",
                        width: s,
                        height: s
                    }, l), {
                        children: [o ? (0, n.jsx)("circle", {
                            cx: "32",
                            cy: "32",
                            r: "32",
                            fill: e.color,
                            style: r
                        }) : (0, n.jsx)("rect", {
                            width: "64",
                            height: "64",
                            rx: i,
                            ry: i,
                            fill: e.color,
                            style: r
                        }), (0, n.jsx)("path", {
                            d: e.path,
                            fill: a
                        })]
                    }))
                }
            }
            g({
                color: "#1185FE",
                path: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z"
            });
            class y extends Error {
                constructor(e) {
                    super(e), this.name = "AssertionError"
                }
            }

            function w(e, t) {
                if (!e) throw new y(t)
            }

            function b(e) {
                let t = Object.entries(e).filter(([, e]) => null != e).map(([e, t]) => `${encodeURIComponent(e)}=${encodeURIComponent(String(t))}`);
                return t.length > 0 ? `?${t.join("&")}` : ""
            }
            let _ = e => !!e && ("object" == typeof e || "function" == typeof e) && "then" in e && "function" == typeof e.then,
                x = (e, t) => ({
                    left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - e / 2,
                    top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - t / 2
                }),
                C = (e, t) => ({
                    top: (window.screen.height - t) / 2,
                    left: (window.screen.width - e) / 2
                });

            function k(e) {
                var {
                    beforeOnClick: t,
                    children: r,
                    className: i,
                    disabled: o,
                    disabledStyle: s = {
                        opacity: .6
                    },
                    forwardedRef: l,
                    htmlTitle: u,
                    networkLink: c,
                    networkName: d,
                    onClick: p,
                    onShareWindowClose: f,
                    openShareDialogOnClick: g = !0,
                    opts: y,
                    resetButtonStyle: w = !0,
                    style: b,
                    title: k,
                    url: T,
                    windowHeight: E = 400,
                    windowPosition: S = "windowCenter",
                    windowWidth: A = 550
                } = e, R = v(e, ["beforeOnClick", "children", "className", "disabled", "disabledStyle", "forwardedRef", "htmlTitle", "networkLink", "networkName", "onClick", "onShareWindowClose", "openShareDialogOnClick", "opts", "resetButtonStyle", "style", "title", "url", "windowHeight", "windowPosition", "windowWidth"]);
                let O = async e => {
                        let r = c(T, y);
                        if (!o) {
                            if (e.preventDefault(), t) {
                                let e = t();
                                _(e) && await e
                            }
                            g && function(e, t, r) {
                                var {
                                    height: n,
                                    width: i
                                } = t;
                                let a = h({
                                        height: n,
                                        width: i,
                                        location: "no",
                                        toolbar: "no",
                                        status: "no",
                                        directories: "no",
                                        menubar: "no",
                                        scrollbars: "yes",
                                        resizable: "no",
                                        centerscreen: "yes",
                                        chrome: "yes"
                                    }, v(t, ["height", "width"])),
                                    o = window.open(e, "", Object.keys(a).map(e => `${e}=${a[e]}`).join(", "));
                                if (r) {
                                    let e = window.setInterval(() => {
                                        try {
                                            (null === o || o.closed) && (window.clearInterval(e), r(o))
                                        } catch (e) {
                                            console.error(e)
                                        }
                                    }, 1e3)
                                }
                            }(r, h({
                                height: E,
                                width: A
                            }, "windowCenter" === S ? x(A, E) : C(A, E)), f), p && p(e, r)
                        }
                    },
                    I = a("react-share__ShareButton", {
                        "react-share__ShareButton--disabled": !!o,
                        disabled: !!o
                    }, i),
                    M = w ? h(h({
                        backgroundColor: "transparent",
                        border: "none",
                        padding: 0,
                        font: "inherit",
                        color: "inherit",
                        cursor: "pointer"
                    }, b), o && s) : h(h({}, b), o && s);
                return (0, n.jsx)("button", m(h({}, R), {
                    className: I,
                    onClick: O,
                    ref: l,
                    style: M,
                    title: u,
                    children: r
                }))
            }

            function T(e, t, r, a) {
                let o = (i, o) => {
                    let s = r(i),
                        l = h({}, i);
                    return Object.keys(s).forEach(e => {
                        delete l[e]
                    }), (0, n.jsx)(k, m(h(h({}, a), l), {
                        forwardedRef: o,
                        networkName: e,
                        networkLink: t,
                        opts: s
                    }))
                };
                return o.displayName = `ShareButton-${e}`, (0, i.forwardRef)(o)
            }
            T("bluesky", function(e, {
                title: t,
                separator: r
            }) {
                return w(e, "bluesky.url"), "https://bsky.app/intent/compose" + b({
                    text: t ? t + r + e : e
                })
            }, e => ({
                title: e.title,
                separator: e.separator || " "
            }), {
                windowWidth: 660,
                windowHeight: 460,
                windowPosition: "windowCenter"
            }), g({
                color: "#7f7f7f",
                path: "M17,22v20h30V22H17z M41.1,25L32,32.1L22.9,25H41.1z M20,39V26.6l12,9.3l12-9.3V39H20z"
            }), T("email", function(e, {
                subject: t,
                body: r,
                separator: n
            }) {
                return "mailto:" + b({
                    subject: t,
                    body: r ? r + n + e : e
                })
            }, e => ({
                subject: e.subject,
                body: e.body,
                separator: e.separator || " "
            }), {
                openShareDialogOnClick: !1,
                onClick: (e, t) => {
                    window.location.href = t
                }
            }), g({
                color: "#0965FE",
                path: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z"
            }), g({
                color: "#0A7CFF",
                path: "M 53.066406 21.871094 C 52.667969 21.339844 51.941406 21.179688 51.359375 21.496094 L 37.492188 29.058594 L 28.867188 21.660156 C 28.339844 21.207031 27.550781 21.238281 27.054688 21.730469 L 11.058594 37.726562 C 10.539062 38.25 10.542969 39.09375 11.0625 39.613281 C 11.480469 40.027344 12.121094 40.121094 12.640625 39.839844 L 26.503906 32.28125 L 35.136719 39.679688 C 35.667969 40.132812 36.457031 40.101562 36.949219 39.609375 L 52.949219 23.613281 C 53.414062 23.140625 53.464844 22.398438 53.066406 21.871094 Z M 53.066406 21.871094"
            }), T("facebookmessenger", function(e, {
                appId: t,
                redirectUri: r,
                to: n
            }) {
                return "https://www.facebook.com/dialog/send" + b({
                    link: e,
                    redirect_uri: r || e,
                    app_id: t,
                    to: n
                })
            }, e => ({
                appId: e.appId,
                redirectUri: e.redirectUri,
                to: e.to
            }), {
                windowWidth: 1e3,
                windowHeight: 820
            });
            let E = T("facebook", function(e, {
                hashtag: t
            }) {
                return w(e, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + b({
                    u: e,
                    hashtag: t
                })
            }, e => ({
                hashtag: e.hashtag
            }), {
                windowWidth: 550,
                windowHeight: 400
            });

            function S(e) {
                var {
                    children: t = e => e,
                    className: r,
                    getCount: o,
                    url: s
                } = e, l = v(e, ["children", "className", "getCount", "url"]);
                let u = function() {
                        let e = (0, i.useRef)(!1);
                        return (0, i.useEffect)(() => (e.current = !0, () => {
                            e.current = !1
                        }), []), (0, i.useCallback)(() => e.current, [])
                    }(),
                    [c, d] = (0, i.useState)(void 0),
                    [p, f] = (0, i.useState)(!1);
                return (0, i.useEffect)(() => {
                    f(!0), o(s, e => {
                        u() && (d(e), f(!1))
                    })
                }, [s]), (0, n.jsx)("span", m(h({
                    className: a("react-share__ShareCount", r)
                }, l), {
                    children: !p && void 0 !== c && t(c)
                }))
            }

            function A(e) {
                let t = t => (0, n.jsx)(S, h({
                    getCount: e
                }, t));
                return t.displayName = `ShareCount(${e.name})`, t
            }
            A(function(e, t) {
                o(`https://graph.facebook.com/?id=${e}&fields=og_object{engagement}`, (e, r) => {
                    t(!e && r && r.og_object && r.og_object.engagement ? r.og_object.engagement.count : void 0)
                })
            }), g({
                color: "#009ad9",
                path: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 "
            }), T("hatena", function(e, {
                title: t
            }) {
                return w(e, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${e}&title=${t}`
            }, e => ({
                title: e.title
            }), {
                windowWidth: 660,
                windowHeight: 460,
                windowPosition: "windowCenter"
            }), A(function(e, t) {
                o("https://bookmark.hatenaapis.com/count/entry" + b({
                    url: e
                }), (e, r) => {
                    t(null != r ? r : void 0)
                })
            }), g({
                color: "#1F1F1F",
                path: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z"
            }), T("instapaper", function(e, {
                title: t,
                description: r
            }) {
                return w(e, "instapaper.url"), "http://www.instapaper.com/hello2" + b({
                    url: e,
                    title: t,
                    description: r
                })
            }, e => ({
                title: e.title,
                description: e.description
            }), {
                windowWidth: 500,
                windowHeight: 500,
                windowPosition: "windowCenter"
            }), g({
                color: "#00b800",
                path: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z"
            }), T("line", function(e, {
                title: t
            }) {
                return w(e, "line.url"), "https://social-plugins.line.me/lineit/share" + b({
                    url: e,
                    text: t
                })
            }, e => ({
                title: e.title
            }), {
                windowWidth: 500,
                windowHeight: 500
            }), g({
                color: "#0077B5",
                path: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z"
            });
            let R = T("linkedin", function(e, {
                title: t,
                summary: r,
                source: n
            }) {
                return w(e, "linkedin.url"), "https://linkedin.com/shareArticle" + b({
                    url: e,
                    mini: "true",
                    title: t,
                    summary: r,
                    source: n
                })
            }, ({
                title: e,
                summary: t,
                source: r
            }) => ({
                title: e,
                summary: t,
                source: r
            }), {
                windowWidth: 750,
                windowHeight: 600
            });
            g({
                color: "#21A5D8",
                path: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z"
            }), T("livejournal", function(e, {
                title: t,
                description: r
            }) {
                return w(e, "livejournal.url"), "https://www.livejournal.com/update.bml" + b({
                    subject: t,
                    event: r
                })
            }, e => ({
                title: e.title,
                description: e.description
            }), {
                windowWidth: 660,
                windowHeight: 460
            }), g({
                color: "#168DE2",
                path: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z"
            }), T("mailru", function(e, {
                title: t,
                description: r,
                imageUrl: n
            }) {
                return w(e, "mailru.url"), "https://connect.mail.ru/share" + b({
                    url: e,
                    title: t,
                    description: r,
                    image_url: n
                })
            }, e => ({
                title: e.title,
                description: e.description,
                imageUrl: e.imageUrl
            }), {
                windowWidth: 660,
                windowHeight: 460
            }), g({
                color: "#F97400",
                path: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z "
            }), T("ok", function(e, {
                title: t,
                description: r,
                image: n
            }) {
                return w(e, "ok.url"), "https://connect.ok.ru/offer" + b({
                    url: e,
                    title: t,
                    description: r,
                    imageUrl: n
                })
            }, e => ({
                title: e.title,
                description: e.description,
                image: e.image
            }), {
                windowWidth: 588,
                windowHeight: 480,
                windowPosition: "screenCenter"
            }), A(function(e, t) {
                window.OK || (window.OK = {
                    Share: {
                        count: function(e, t) {
                            var r, n;
                            null == (n = (r = window.OK.callbacks)[e]) || n.call(r, t)
                        }
                    },
                    callbacks: []
                });
                let r = window.OK.callbacks.length;
                return window.ODKL = {
                    updateCount(e, t) {
                        var r, n;
                        let i = "" === e ? 0 : parseInt(e.replace("react-share-", ""), 10);
                        null == (n = (r = window.OK.callbacks)[i]) || n.call(r, "" === t ? void 0 : parseInt(t, 10))
                    }
                }, window.OK.callbacks.push(t), o("https://connect.ok.ru/dk" + b({
                    "st.cmd": "extLike",
                    uid: `react-share-${r}`,
                    ref: e
                }))
            }), g({
                color: "#E60023",
                path: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z"
            }), T("pinterest", function(e, {
                media: t,
                description: r,
                pinId: n
            }) {
                return n ? `https://pinterest.com/pin/${n}/repin/x/` : (w(e, "pinterest.url"), w(t, "pinterest.media"), "https://pinterest.com/pin/create/button/" + b({
                    url: e,
                    media: t,
                    description: r
                }))
            }, e => ({
                media: e.media,
                description: e.description,
                pinId: e.pinId
            }), {
                windowWidth: 1e3,
                windowHeight: 730
            }), A(function(e, t) {
                o("https://api.pinterest.com/v1/urls/count.json" + b({
                    url: e
                }), (e, r) => {
                    t(r ? r.count : void 0)
                })
            }), g({
                color: "#EF3F56",
                path: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z"
            }), T("pocket", function(e, {
                title: t
            }) {
                return w(e, "pocket.url"), "https://getpocket.com/save" + b({
                    url: e,
                    title: t
                })
            }, e => ({
                title: e.title
            }), {
                windowWidth: 500,
                windowHeight: 500
            }), g({
                color: "#FF5700",
                path: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344"
            }), T("reddit", function(e, {
                title: t
            }) {
                return w(e, "reddit.url"), "https://www.reddit.com/web/submit" + b({
                    url: e,
                    title: t
                })
            }, e => ({
                title: e.title
            }), {
                windowWidth: 660,
                windowHeight: 460,
                windowPosition: "windowCenter"
            }), T("gab", function(e, {
                title: t
            }) {
                return w(e, "gab.url"), "https://gab.com/compose" + b({
                    url: e,
                    text: t
                })
            }, e => ({
                title: e.title
            }), {
                windowWidth: 660,
                windowHeight: 640,
                windowPosition: "windowCenter"
            }), g({
                color: "#00d178",
                path: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0"
            }), A(function(e, t) {
                o(`https://www.reddit.com/api/info.json?limit=1&url=${e}`, {
                    param: "jsonp"
                }, (e, r) => {
                    t(!e && r && r.data && r.data.children.length > 0 && r.data.children[0].data.score ? r.data.children[0].data.score : void 0)
                })
            }), g({
                color: "#25A3E3",
                path: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957"
            }), T("telegram", function(e, {
                title: t
            }) {
                return w(e, "telegram.url"), "https://telegram.me/share/url" + b({
                    url: e,
                    text: t
                })
            }, e => ({
                title: e.title
            }), {
                windowWidth: 550,
                windowHeight: 400
            }), g({
                color: "#000000",
                path: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z"
            }), T("threads", function(e, {
                title: t
            }) {
                return w(e, "threads.url"), "https://threads.net/intent/post" + b({
                    url: e,
                    text: t
                })
            }, e => ({
                title: e.title
            }), {
                windowWidth: 550,
                windowHeight: 600
            }), g({
                color: "#34526f",
                path: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z"
            }), T("tumblr", function(e, {
                title: t,
                caption: r,
                tags: n,
                posttype: i
            }) {
                return w(e, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + b({
                    canonicalUrl: e,
                    title: t,
                    caption: r,
                    tags: n,
                    posttype: i
                })
            }, e => ({
                title: e.title,
                tags: (e.tags || []).join(","),
                caption: e.caption,
                posttype: e.posttype || "link"
            }), {
                windowWidth: 660,
                windowHeight: 460
            }), A(function(e, t) {
                return o("https://api.tumblr.com/v2/share/stats" + b({
                    url: e
                }), (e, r) => {
                    t(!e && r && r.response ? r.response.note_count : void 0)
                })
            }), g({
                color: "#00aced",
                path: "M48,22.1c-1.2,0.5-2.4,0.9-3.8,1c1.4-0.8,2.4-2.1,2.9-3.6c-1.3,0.8-2.7,1.3-4.2,1.6 C41.7,19.8,40,19,38.2,19c-3.6,0-6.6,2.9-6.6,6.6c0,0.5,0.1,1,0.2,1.5c-5.5-0.3-10.3-2.9-13.5-6.9c-0.6,1-0.9,2.1-0.9,3.3 c0,2.3,1.2,4.3,2.9,5.5c-1.1,0-2.1-0.3-3-0.8c0,0,0,0.1,0,0.1c0,3.2,2.3,5.8,5.3,6.4c-0.6,0.1-1.1,0.2-1.7,0.2c-0.4,0-0.8,0-1.2-0.1 c0.8,2.6,3.3,4.5,6.1,4.6c-2.2,1.8-5.1,2.8-8.2,2.8c-0.5,0-1.1,0-1.6-0.1c2.9,1.9,6.4,2.9,10.1,2.9c12.1,0,18.7-10,18.7-18.7 c0-0.3,0-0.6,0-0.8C46,24.5,47.1,23.4,48,22.1z"
            });
            let O = T("twitter", function(e, {
                title: t,
                via: r,
                hashtags: n = [],
                related: i = []
            }) {
                return w(e, "twitter.url"), w(Array.isArray(n), "twitter.hashtags is not an array"), w(Array.isArray(i), "twitter.related is not an array"), "https://twitter.com/intent/tweet" + b({
                    url: e,
                    text: t,
                    via: r,
                    hashtags: n.length > 0 ? n.join(",") : void 0,
                    related: i.length > 0 ? i.join(",") : void 0
                })
            }, e => ({
                hashtags: e.hashtags,
                title: e.title,
                via: e.via,
                related: e.related
            }), {
                windowWidth: 550,
                windowHeight: 400
            });
            g({
                color: "#7360f2",
                path: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z"
            }), T("viber", function(e, {
                title: t,
                separator: r
            }) {
                return w(e, "viber.url"), "viber://forward" + b({
                    text: t ? t + r + e : e
                })
            }, e => ({
                title: e.title,
                separator: e.separator || " "
            }), {
                windowWidth: 660,
                windowHeight: 460
            }), g({
                color: "#4C75A3",
                path: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z"
            }), T("vk", function(e, {
                title: t,
                image: r,
                noParse: n,
                noVkLinks: i
            }) {
                return w(e, "vk.url"), "https://vk.com/share.php" + b({
                    url: e,
                    title: t,
                    image: r,
                    noparse: +!!n,
                    no_vk_links: +!!i
                })
            }, e => ({
                title: e.title,
                image: e.image,
                noParse: e.noParse,
                noVkLinks: e.noVkLinks
            }), {
                windowWidth: 660,
                windowHeight: 460
            }), A(function(e, t) {
                window.VK || (window.VK = {}), window.VK.Share = {
                    count: (e, t) => {
                        var r, n;
                        return null == (n = null == (r = window.VK.callbacks) ? void 0 : r[e]) ? void 0 : n.call(r, t)
                    }
                }, window.VK.callbacks = [];
                let r = window.VK.callbacks.length;
                return window.VK.callbacks.push(t), o("https://vk.com/share.php" + b({
                    act: "count",
                    index: r,
                    url: e
                }))
            }), g({
                color: "#DF2029",
                path: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z"
            }), T("weibo", function(e, {
                title: t,
                image: r
            }) {
                return w(e, "weibo.url"), "http://service.weibo.com/share/share.php" + b({
                    url: e,
                    title: t,
                    pic: r
                })
            }, e => ({
                title: e.title,
                image: e.image
            }), {
                windowWidth: 660,
                windowHeight: 550,
                windowPosition: "screenCenter"
            }), g({
                color: "#25D366",
                path: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915"
            }), T("whatsapp", function(e, {
                title: t,
                separator: r
            }) {
                return w(e, "whatsapp.url"), "https://" + (/(android|iphone|ipad|mobile)/i.test(navigator.userAgent) ? "api" : "web") + ".whatsapp.com/send" + b({
                    text: t ? t + r + e : e
                })
            }, e => ({
                title: e.title,
                separator: e.separator || " "
            }), {
                windowWidth: 550,
                windowHeight: 400
            }), g({
                color: "#4326c4",
                path: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z"
            }), T("workplace", function(e, {
                quote: t,
                hashtag: r
            }) {
                return w(e, "workplace.url"), "https://work.facebook.com/sharer.php" + b({
                    u: e,
                    quote: t,
                    hashtag: r
                })
            }, e => ({
                quote: e.quote,
                hashtag: e.hashtag
            }), {
                windowWidth: 550,
                windowHeight: 400
            }), g({
                color: "#000000",
                path: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z"
            })
        },
        28842: (e, t, r) => {
            "use strict";
            r.d(t, {
                rP: () => b,
                Ks: () => _
            });
            var n = r(14232);
            let i = e => {
                    let t, r = new Set,
                        n = (e, n) => {
                            let i = "function" == typeof e ? e(t) : e;
                            if (!Object.is(i, t)) {
                                let e = t;
                                t = (null != n ? n : "object" != typeof i || null === i) ? i : Object.assign({}, t, i), r.forEach(r => r(t, e))
                            }
                        },
                        i = () => t,
                        a = {
                            setState: n,
                            getState: i,
                            getInitialState: () => o,
                            subscribe: e => (r.add(e), () => r.delete(e)),
                            destroy: () => {
                                console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."), r.clear()
                            }
                        },
                        o = t = e(n, i, a);
                    return a
                },
                a = e => e ? i(e) : i;
            var o = r(76388);
            let {
                useDebugValue: s
            } = n, {
                useSyncExternalStoreWithSelector: l
            } = o, u = !1, c = e => e, d = e => {
                "function" != typeof e && console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");
                let t = "function" == typeof e ? a(e) : e,
                    r = (e, r) => (function(e, t = c, r) {
                        r && !u && (console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"), u = !0);
                        let n = l(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, r);
                        return s(n), n
                    })(t, e, r);
                return Object.assign(r, t), r
            }, p = e => e ? d(e) : d;
            var f = e => (console.warn("[DEPRECATED] Default export is deprecated. Instead use `import { create } from 'zustand'`."), p(e)),
                h = (e, t) => (console.warn("[DEPRECATED] Default export is deprecated. Instead use `import { shallow } from 'zustand/shallow'`."), function(e, t) {
                    if (Object.is(e, t)) return !0;
                    if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
                    if (e instanceof Map && t instanceof Map) {
                        if (e.size !== t.size) return !1;
                        for (let [r, n] of e)
                            if (!Object.is(n, t.get(r))) return !1;
                        return !0
                    }
                    if (e instanceof Set && t instanceof Set) {
                        if (e.size !== t.size) return !1;
                        for (let r of e)
                            if (!t.has(r)) return !1;
                        return !0
                    }
                    let r = Object.keys(e);
                    if (r.length !== Object.keys(t).length) return !1;
                    for (let n of r)
                        if (!Object.prototype.hasOwnProperty.call(t, n) || !Object.is(e[n], t[n])) return !1;
                    return !0
                }(e, t)),
                m = r(37876);

            function v(e, t) {
                return e >= Math.pow(10, t) ? e.toString() : (Array(t).join("0") + e).slice(-t)
            }

            function g(e) {
                return "number" == typeof e ? e : e.getTime()
            }

            function y(e, t) {
                let r = Date.now(),
                    n = g(e),
                    i = t ? g(t) : null,
                    a = Math.max(0, n - r),
                    o = i ? parseFloat(Math.max(0, Math.min((r - i) / (n - i), 1)).toFixed(2)) : null,
                    s = a <= 0,
                    l = function(e, t) {
                        let {
                            days: r,
                            hours: n,
                            minutes: i,
                            seconds: a
                        } = function(e) {
                            let t = Math.abs(e) / 1e3;
                            return {
                                days: Math.floor(t / 86400),
                                hours: Math.floor(t / 3600 % 24),
                                minutes: Math.floor(t / 60 % 60),
                                seconds: Math.floor(t % 60),
                                milliseconds: Number((t % 1 * 1e3).toFixed())
                            }
                        }(e), o = (void 0) ? ? 2, s = v(n, o);
                        return {
                            days: (null == t ? void 0 : t.daysInHours) ? "" : v(r, o),
                            hours: s,
                            minutes: v(i, o),
                            seconds: v(a, o),
                            isComplete: e < 1e3
                        }
                    }(a);
                return {
                    timeRemaining: a,
                    isComplete: s,
                    progress: o,
                    humanTimeRemaining: l
                }
            }
            var w = n.createContext(void 0),
                b = ({
                    children: e,
                    endDate: t,
                    startDate: r,
                    exitDelay: i,
                    countdownChildren: a
                }) => {
                    let [o] = n.useState(() => {
                        let e = g(t),
                            n = r ? g(r) : null;
                        return n && n >= e && console.warn("startDate must be before endDate. Please check your start and end dates."), f(t => {
                            let r = y(e, n);
                            return { ...r,
                                endTimestamp: e,
                                startTimestamp: n,
                                countdownState: r.humanTimeRemaining.isComplete ? "complete" : "running",
                                update() {
                                    t(y(e, n))
                                },
                                setCountdownState(e) {
                                    t({
                                        countdownState: e
                                    })
                                }
                            }
                        })
                    });
                    return (0, m.jsx)(w.Provider, {
                        value: o,
                        children: (0, m.jsx)(x, {
                            exitDelay: i,
                            countdownChildren: a,
                            children: e
                        })
                    })
                },
                _ = () => {
                    let e = n.useContext(w);
                    if (!e) throw Error("useCountdownStore must be used within a CountdownProvider. Did you forget to include it?");
                    return e
                };

            function x({
                countdownChildren: e,
                exitDelay: t = 0,
                children: r
            }) {
                let {
                    isComplete: i,
                    humanIsComplete: a,
                    countdownState: o,
                    endTimestamp: s,
                    startTimestamp: l,
                    update: u,
                    setCountdownState: c
                } = _()(n.useCallback(e => ({
                    isComplete: e.isComplete,
                    humanIsComplete: e.humanTimeRemaining.isComplete,
                    countdownState: e.countdownState,
                    endTimestamp: e.endTimestamp,
                    startTimestamp: e.startTimestamp,
                    setCountdownState: e.setCountdownState,
                    update: e.update
                }), []), h);
                return n.useEffect(() => {
                    if (i) return;
                    let e = setInterval(u, 1e3);
                    return () => {
                        clearInterval(e)
                    }
                }, [s, l, i, u]), n.useEffect(() => {
                    switch (o) {
                        case "running":
                            a && c(t > 0 ? "exiting" : "complete");
                            break;
                        case "exiting":
                            {
                                let e = setTimeout(() => {
                                    c("complete")
                                }, t ? ? 0);
                                return () => {
                                    clearTimeout(e)
                                }
                            }
                    }
                }, [o, t, a, c]), (0, m.jsxs)(m.Fragment, {
                    children: [(!e || i) && (0, m.jsx)(C, {
                        children: r
                    }), e && "complete" !== o && (0, m.jsx)(C, {
                        children: e
                    })]
                })
            }
            var C = n.memo(({
                children: e
            }) => (0, m.jsx)(m.Fragment, {
                children: e
            }));
            C.displayName = "Memo"
        },
        29429: (e, t, r) => {
            "use strict";
            var n = r(14232),
                i = "function" == typeof Object.is ? Object.is : function(e, t) {
                    return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
                },
                a = n.useState,
                o = n.useEffect,
                s = n.useLayoutEffect,
                l = n.useDebugValue;

            function u(e) {
                var t = e.getSnapshot;
                e = e.value;
                try {
                    var r = t();
                    return !i(e, r)
                } catch (e) {
                    return !0
                }
            }
            var c = "undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(e, t) {
                return t()
            } : function(e, t) {
                var r = t(),
                    n = a({
                        inst: {
                            value: r,
                            getSnapshot: t
                        }
                    }),
                    i = n[0].inst,
                    c = n[1];
                return s(function() {
                    i.value = r, i.getSnapshot = t, u(i) && c({
                        inst: i
                    })
                }, [e, r, t]), o(function() {
                    return u(i) && c({
                        inst: i
                    }), e(function() {
                        u(i) && c({
                            inst: i
                        })
                    })
                }, [e]), l(r), r
            };
            t.useSyncExternalStore = void 0 !== n.useSyncExternalStore ? n.useSyncExternalStore : c
        },
        34766: (e, t, r) => {
            "use strict";
            var n, i, a, o;
            let s;
            r.r(t), r.d(t, {
                    BRAND: () => eI,
                    DIRTY: () => x,
                    EMPTY_PATH: () => y,
                    INVALID: () => _,
                    NEVER: () => tf,
                    OK: () => C,
                    ParseStatus: () => b,
                    Schema: () => I,
                    ZodAny: () => ei,
                    ZodArray: () => el,
                    ZodBigInt: () => Q,
                    ZodBoolean: () => J,
                    ZodBranded: () => eM,
                    ZodCatch: () => eR,
                    ZodDate: () => ee,
                    ZodDefault: () => eA,
                    ZodDiscriminatedUnion: () => ep,
                    ZodEffects: () => eT,
                    ZodEnum: () => ex,
                    ZodError: () => p,
                    ZodFirstPartyTypeKind: () => o,
                    ZodFunction: () => ey,
                    ZodIntersection: () => ef,
                    ZodIssueCode: () => c,
                    ZodLazy: () => ew,
                    ZodLiteral: () => eb,
                    ZodMap: () => ev,
                    ZodNaN: () => eO,
                    ZodNativeEnum: () => eC,
                    ZodNever: () => eo,
                    ZodNull: () => en,
                    ZodNullable: () => eS,
                    ZodNumber: () => X,
                    ZodObject: () => eu,
                    ZodOptional: () => eE,
                    ZodParsedType: () => l,
                    ZodPipeline: () => eP,
                    ZodPromise: () => ek,
                    ZodReadonly: () => eN,
                    ZodRecord: () => em,
                    ZodSchema: () => I,
                    ZodSet: () => eg,
                    ZodString: () => q,
                    ZodSymbol: () => et,
                    ZodTransformer: () => eT,
                    ZodTuple: () => eh,
                    ZodType: () => I,
                    ZodUndefined: () => er,
                    ZodUnion: () => ec,
                    ZodUnknown: () => ea,
                    ZodVoid: () => es,
                    addIssueToContext: () => w,
                    any: () => eG,
                    array: () => eQ,
                    bigint: () => eH,
                    boolean: () => eB,
                    coerce: () => tp,
                    custom: () => eD,
                    date: () => eW,
                    datetimeRegex: () => Y,
                    defaultErrorMap: () => f,
                    discriminatedUnion: () => e2,
                    effect: () => ti,
                    enum: () => tt,
                    function: () => e9,
                    getErrorMap: () => v,
                    getParsedType: () => u,
                    instanceof: () => eF,
                    intersection: () => e3,
                    isAborted: () => k,
                    isAsync: () => S,
                    isDirty: () => T,
                    isValid: () => E,
                    late: () => ej,
                    lazy: () => e7,
                    literal: () => te,
                    makeIssue: () => g,
                    map: () => e6,
                    nan: () => eU,
                    nativeEnum: () => tr,
                    never: () => eq,
                    null: () => eK,
                    nullable: () => to,
                    number: () => ez,
                    object: () => eJ,
                    objectUtil: () => i,
                    oboolean: () => td,
                    onumber: () => tc,
                    optional: () => ta,
                    ostring: () => tu,
                    pipeline: () => tl,
                    preprocess: () => ts,
                    promise: () => tn,
                    quotelessJson: () => d,
                    record: () => e5,
                    set: () => e8,
                    setErrorMap: () => m,
                    strictObject: () => e0,
                    string: () => eZ,
                    symbol: () => eV,
                    transformer: () => ti,
                    tuple: () => e4,
                    undefined: () => e$,
                    union: () => e1,
                    unknown: () => eY,
                    util: () => n,
                    void: () => eX
                }),
                function(e) {
                    e.assertEqual = e => {}, e.assertIs = function(e) {}, e.assertNever = function(e) {
                        throw Error()
                    }, e.arrayToEnum = e => {
                        let t = {};
                        for (let r of e) t[r] = r;
                        return t
                    }, e.getValidEnumValues = t => {
                        let r = e.objectKeys(t).filter(e => "number" != typeof t[t[e]]),
                            n = {};
                        for (let e of r) n[e] = t[e];
                        return e.objectValues(n)
                    }, e.objectValues = t => e.objectKeys(t).map(function(e) {
                        return t[e]
                    }), e.objectKeys = "function" == typeof Object.keys ? e => Object.keys(e) : e => {
                        let t = [];
                        for (let r in e) Object.prototype.hasOwnProperty.call(e, r) && t.push(r);
                        return t
                    }, e.find = (e, t) => {
                        for (let r of e)
                            if (t(r)) return r
                    }, e.isInteger = "function" == typeof Number.isInteger ? e => Number.isInteger(e) : e => "number" == typeof e && Number.isFinite(e) && Math.floor(e) === e, e.joinValues = function(e, t = " | ") {
                        return e.map(e => "string" == typeof e ? `'${e}'` : e).join(t)
                    }, e.jsonStringifyReplacer = (e, t) => "bigint" == typeof t ? t.toString() : t
                }(n || (n = {})), (i || (i = {})).mergeShapes = (e, t) => ({ ...e,
                    ...t
                });
            let l = n.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
                u = e => {
                    switch (typeof e) {
                        case "undefined":
                            return l.undefined;
                        case "string":
                            return l.string;
                        case "number":
                            return Number.isNaN(e) ? l.nan : l.number;
                        case "boolean":
                            return l.boolean;
                        case "function":
                            return l.function;
                        case "bigint":
                            return l.bigint;
                        case "symbol":
                            return l.symbol;
                        case "object":
                            if (Array.isArray(e)) return l.array;
                            if (null === e) return l.null;
                            if (e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch) return l.promise;
                            if ("undefined" != typeof Map && e instanceof Map) return l.map;
                            if ("undefined" != typeof Set && e instanceof Set) return l.set;
                            if ("undefined" != typeof Date && e instanceof Date) return l.date;
                            return l.object;
                        default:
                            return l.unknown
                    }
                },
                c = n.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]),
                d = e => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, "$1:");
            class p extends Error {
                get errors() {
                    return this.issues
                }
                constructor(e) {
                    super(), this.issues = [], this.addIssue = e => {
                        this.issues = [...this.issues, e]
                    }, this.addIssues = (e = []) => {
                        this.issues = [...this.issues, ...e]
                    };
                    let t = new.target.prototype;
                    Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t, this.name = "ZodError", this.issues = e
                }
                format(e) {
                    let t = e || function(e) {
                            return e.message
                        },
                        r = {
                            _errors: []
                        },
                        n = e => {
                            for (let i of e.issues)
                                if ("invalid_union" === i.code) i.unionErrors.map(n);
                                else if ("invalid_return_type" === i.code) n(i.returnTypeError);
                            else if ("invalid_arguments" === i.code) n(i.argumentsError);
                            else if (0 === i.path.length) r._errors.push(t(i));
                            else {
                                let e = r,
                                    n = 0;
                                for (; n < i.path.length;) {
                                    let r = i.path[n];
                                    n === i.path.length - 1 ? (e[r] = e[r] || {
                                        _errors: []
                                    }, e[r]._errors.push(t(i))) : e[r] = e[r] || {
                                        _errors: []
                                    }, e = e[r], n++
                                }
                            }
                        };
                    return n(this), r
                }
                static assert(e) {
                    if (!(e instanceof p)) throw Error(`Not a ZodError: ${e}`)
                }
                toString() {
                    return this.message
                }
                get message() {
                    return JSON.stringify(this.issues, n.jsonStringifyReplacer, 2)
                }
                get isEmpty() {
                    return 0 === this.issues.length
                }
                flatten(e = e => e.message) {
                    let t = {},
                        r = [];
                    for (let n of this.issues)
                        if (n.path.length > 0) {
                            let r = n.path[0];
                            t[r] = t[r] || [], t[r].push(e(n))
                        } else r.push(e(n));
                    return {
                        formErrors: r,
                        fieldErrors: t
                    }
                }
                get formErrors() {
                    return this.flatten()
                }
            }
            p.create = e => new p(e);
            let f = (e, t) => {
                    let r;
                    switch (e.code) {
                        case c.invalid_type:
                            r = e.received === l.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
                            break;
                        case c.invalid_literal:
                            r = `Invalid literal value, expected ${JSON.stringify(e.expected,n.jsonStringifyReplacer)}`;
                            break;
                        case c.unrecognized_keys:
                            r = `Unrecognized key(s) in object: ${n.joinValues(e.keys,", ")}`;
                            break;
                        case c.invalid_union:
                            r = "Invalid input";
                            break;
                        case c.invalid_union_discriminator:
                            r = `Invalid discriminator value. Expected ${n.joinValues(e.options)}`;
                            break;
                        case c.invalid_enum_value:
                            r = `Invalid enum value. Expected ${n.joinValues(e.options)}, received '${e.received}'`;
                            break;
                        case c.invalid_arguments:
                            r = "Invalid function arguments";
                            break;
                        case c.invalid_return_type:
                            r = "Invalid function return type";
                            break;
                        case c.invalid_date:
                            r = "Invalid date";
                            break;
                        case c.invalid_string:
                            "object" == typeof e.validation ? "includes" in e.validation ? (r = `Invalid input: must include "${e.validation.includes}"`, "number" == typeof e.validation.position && (r = `${r} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? r = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? r = `Invalid input: must end with "${e.validation.endsWith}"` : n.assertNever(e.validation) : r = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid";
                            break;
                        case c.too_small:
                            r = "array" === e.type ? `Array must contain ${e.exact?"exactly":e.inclusive?"at least":"more than"} ${e.minimum} element(s)` : "string" === e.type ? `String must contain ${e.exact?"exactly":e.inclusive?"at least":"over"} ${e.minimum} character(s)` : "number" === e.type || "bigint" === e.type ? `Number must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${e.minimum}` : "date" === e.type ? `Date must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(e.minimum))}` : "Invalid input";
                            break;
                        case c.too_big:
                            r = "array" === e.type ? `Array must contain ${e.exact?"exactly":e.inclusive?"at most":"less than"} ${e.maximum} element(s)` : "string" === e.type ? `String must contain ${e.exact?"exactly":e.inclusive?"at most":"under"} ${e.maximum} character(s)` : "number" === e.type ? `Number must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}` : "bigint" === e.type ? `BigInt must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}` : "date" === e.type ? `Date must be ${e.exact?"exactly":e.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(e.maximum))}` : "Invalid input";
                            break;
                        case c.custom:
                            r = "Invalid input";
                            break;
                        case c.invalid_intersection_types:
                            r = "Intersection results could not be merged";
                            break;
                        case c.not_multiple_of:
                            r = `Number must be a multiple of ${e.multipleOf}`;
                            break;
                        case c.not_finite:
                            r = "Number must be finite";
                            break;
                        default:
                            r = t.defaultError, n.assertNever(e)
                    }
                    return {
                        message: r
                    }
                },
                h = f;

            function m(e) {
                h = e
            }

            function v() {
                return h
            }
            let g = e => {
                    let {
                        data: t,
                        path: r,
                        errorMaps: n,
                        issueData: i
                    } = e, a = [...r, ...i.path || []], o = { ...i,
                        path: a
                    };
                    if (void 0 !== i.message) return { ...i,
                        path: a,
                        message: i.message
                    };
                    let s = "";
                    for (let e of n.filter(e => !!e).slice().reverse()) s = e(o, {
                        data: t,
                        defaultError: s
                    }).message;
                    return { ...i,
                        path: a,
                        message: s
                    }
                },
                y = [];

            function w(e, t) {
                let r = h,
                    n = g({
                        issueData: t,
                        data: e.data,
                        path: e.path,
                        errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, r, r === f ? void 0 : f].filter(e => !!e)
                    });
                e.common.issues.push(n)
            }
            class b {
                constructor() {
                    this.value = "valid"
                }
                dirty() {
                    "valid" === this.value && (this.value = "dirty")
                }
                abort() {
                    "aborted" !== this.value && (this.value = "aborted")
                }
                static mergeArray(e, t) {
                    let r = [];
                    for (let n of t) {
                        if ("aborted" === n.status) return _;
                        "dirty" === n.status && e.dirty(), r.push(n.value)
                    }
                    return {
                        status: e.value,
                        value: r
                    }
                }
                static async mergeObjectAsync(e, t) {
                    let r = [];
                    for (let e of t) {
                        let t = await e.key,
                            n = await e.value;
                        r.push({
                            key: t,
                            value: n
                        })
                    }
                    return b.mergeObjectSync(e, r)
                }
                static mergeObjectSync(e, t) {
                    let r = {};
                    for (let n of t) {
                        let {
                            key: t,
                            value: i
                        } = n;
                        if ("aborted" === t.status || "aborted" === i.status) return _;
                        "dirty" === t.status && e.dirty(), "dirty" === i.status && e.dirty(), "__proto__" !== t.value && (void 0 !== i.value || n.alwaysSet) && (r[t.value] = i.value)
                    }
                    return {
                        status: e.value,
                        value: r
                    }
                }
            }
            let _ = Object.freeze({
                    status: "aborted"
                }),
                x = e => ({
                    status: "dirty",
                    value: e
                }),
                C = e => ({
                    status: "valid",
                    value: e
                }),
                k = e => "aborted" === e.status,
                T = e => "dirty" === e.status,
                E = e => "valid" === e.status,
                S = e => "undefined" != typeof Promise && e instanceof Promise;
            ! function(e) {
                e.errToObj = e => "string" == typeof e ? {
                    message: e
                } : e || {}, e.toString = e => "string" == typeof e ? e : e ? .message
            }(a || (a = {}));
            class A {
                constructor(e, t, r, n) {
                    this._cachedPath = [], this.parent = e, this.data = t, this._path = r, this._key = n
                }
                get path() {
                    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
                }
            }
            let R = (e, t) => {
                if (E(t)) return {
                    success: !0,
                    data: t.value
                };
                if (!e.common.issues.length) throw Error("Validation failed but no issues detected.");
                return {
                    success: !1,
                    get error() {
                        if (this._error) return this._error;
                        let t = new p(e.common.issues);
                        return this._error = t, this._error
                    }
                }
            };

            function O(e) {
                if (!e) return {};
                let {
                    errorMap: t,
                    invalid_type_error: r,
                    required_error: n,
                    description: i
                } = e;
                if (t && (r || n)) throw Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
                return t ? {
                    errorMap: t,
                    description: i
                } : {
                    errorMap: (t, i) => {
                        let {
                            message: a
                        } = e;
                        return "invalid_enum_value" === t.code ? {
                            message: a ? ? i.defaultError
                        } : void 0 === i.data ? {
                            message: a ? ? n ? ? i.defaultError
                        } : "invalid_type" !== t.code ? {
                            message: i.defaultError
                        } : {
                            message: a ? ? r ? ? i.defaultError
                        }
                    },
                    description: i
                }
            }
            class I {
                get description() {
                    return this._def.description
                }
                _getType(e) {
                    return u(e.data)
                }
                _getOrReturnCtx(e, t) {
                    return t || {
                        common: e.parent.common,
                        data: e.data,
                        parsedType: u(e.data),
                        schemaErrorMap: this._def.errorMap,
                        path: e.path,
                        parent: e.parent
                    }
                }
                _processInputParams(e) {
                    return {
                        status: new b,
                        ctx: {
                            common: e.parent.common,
                            data: e.data,
                            parsedType: u(e.data),
                            schemaErrorMap: this._def.errorMap,
                            path: e.path,
                            parent: e.parent
                        }
                    }
                }
                _parseSync(e) {
                    let t = this._parse(e);
                    if (S(t)) throw Error("Synchronous parse encountered promise.");
                    return t
                }
                _parseAsync(e) {
                    return Promise.resolve(this._parse(e))
                }
                parse(e, t) {
                    let r = this.safeParse(e, t);
                    if (r.success) return r.data;
                    throw r.error
                }
                safeParse(e, t) {
                    let r = {
                            common: {
                                issues: [],
                                async: t ? .async ? ? !1,
                                contextualErrorMap: t ? .errorMap
                            },
                            path: t ? .path || [],
                            schemaErrorMap: this._def.errorMap,
                            parent: null,
                            data: e,
                            parsedType: u(e)
                        },
                        n = this._parseSync({
                            data: e,
                            path: r.path,
                            parent: r
                        });
                    return R(r, n)
                }
                "~validate" (e) {
                    let t = {
                        common: {
                            issues: [],
                            async: !!this["~standard"].async
                        },
                        path: [],
                        schemaErrorMap: this._def.errorMap,
                        parent: null,
                        data: e,
                        parsedType: u(e)
                    };
                    if (!this["~standard"].async) try {
                        let r = this._parseSync({
                            data: e,
                            path: [],
                            parent: t
                        });
                        return E(r) ? {
                            value: r.value
                        } : {
                            issues: t.common.issues
                        }
                    } catch (e) {
                        e ? .message ? .toLowerCase() ? .includes("encountered") && (this["~standard"].async = !0), t.common = {
                            issues: [],
                            async: !0
                        }
                    }
                    return this._parseAsync({
                        data: e,
                        path: [],
                        parent: t
                    }).then(e => E(e) ? {
                        value: e.value
                    } : {
                        issues: t.common.issues
                    })
                }
                async parseAsync(e, t) {
                    let r = await this.safeParseAsync(e, t);
                    if (r.success) return r.data;
                    throw r.error
                }
                async safeParseAsync(e, t) {
                    let r = {
                            common: {
                                issues: [],
                                contextualErrorMap: t ? .errorMap,
                                async: !0
                            },
                            path: t ? .path || [],
                            schemaErrorMap: this._def.errorMap,
                            parent: null,
                            data: e,
                            parsedType: u(e)
                        },
                        n = this._parse({
                            data: e,
                            path: r.path,
                            parent: r
                        });
                    return R(r, await (S(n) ? n : Promise.resolve(n)))
                }
                refine(e, t) {
                    let r = e => "string" == typeof t || void 0 === t ? {
                        message: t
                    } : "function" == typeof t ? t(e) : t;
                    return this._refinement((t, n) => {
                        let i = e(t),
                            a = () => n.addIssue({
                                code: c.custom,
                                ...r(t)
                            });
                        return "undefined" != typeof Promise && i instanceof Promise ? i.then(e => !!e || (a(), !1)) : !!i || (a(), !1)
                    })
                }
                refinement(e, t) {
                    return this._refinement((r, n) => !!e(r) || (n.addIssue("function" == typeof t ? t(r, n) : t), !1))
                }
                _refinement(e) {
                    return new eT({
                        schema: this,
                        typeName: o.ZodEffects,
                        effect: {
                            type: "refinement",
                            refinement: e
                        }
                    })
                }
                superRefine(e) {
                    return this._refinement(e)
                }
                constructor(e) {
                    this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
                        version: 1,
                        vendor: "zod",
                        validate: e => this["~validate"](e)
                    }
                }
                optional() {
                    return eE.create(this, this._def)
                }
                nullable() {
                    return eS.create(this, this._def)
                }
                nullish() {
                    return this.nullable().optional()
                }
                array() {
                    return el.create(this)
                }
                promise() {
                    return ek.create(this, this._def)
                }
                or(e) {
                    return ec.create([this, e], this._def)
                }
                and(e) {
                    return ef.create(this, e, this._def)
                }
                transform(e) {
                    return new eT({ ...O(this._def),
                        schema: this,
                        typeName: o.ZodEffects,
                        effect: {
                            type: "transform",
                            transform: e
                        }
                    })
                }
                default (e) {
                    return new eA({ ...O(this._def),
                        innerType: this,
                        defaultValue: "function" == typeof e ? e : () => e,
                        typeName: o.ZodDefault
                    })
                }
                brand() {
                    return new eM({
                        typeName: o.ZodBranded,
                        type: this,
                        ...O(this._def)
                    })
                } catch (e) {
                    return new eR({ ...O(this._def),
                        innerType: this,
                        catchValue: "function" == typeof e ? e : () => e,
                        typeName: o.ZodCatch
                    })
                }
                describe(e) {
                    return new this.constructor({ ...this._def,
                        description: e
                    })
                }
                pipe(e) {
                    return eP.create(this, e)
                }
                readonly() {
                    return eN.create(this)
                }
                isOptional() {
                    return this.safeParse(void 0).success
                }
                isNullable() {
                    return this.safeParse(null).success
                }
            }
            let M = /^c[^\s-]{8,}$/i,
                P = /^[0-9a-z]+$/,
                N = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
                L = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
                D = /^[a-z0-9_-]{21}$/i,
                j = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
                F = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
                Z = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
                z = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                U = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
                H = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
                B = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                W = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
                V = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
                $ = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
                K = RegExp(`^${$}$`);

            function G(e) {
                let t = "[0-5]\\d";
                e.precision ? t = `${t}\\.\\d{${e.precision}}` : null == e.precision && (t = `${t}(\\.\\d+)?`);
                let r = e.precision ? "+" : "?";
                return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${r}`
            }

            function Y(e) {
                let t = `${$}T${G(e)}`,
                    r = [];
                return r.push(e.local ? "Z?" : "Z"), e.offset && r.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${r.join("|")})`, RegExp(`^${t}$`)
            }
            class q extends I {
                _parse(e) {
                    var t, r, i, a;
                    let o;
                    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== l.string) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.string,
                            received: t.parsedType
                        }), _
                    }
                    let u = new b;
                    for (let l of this._def.checks)
                        if ("min" === l.kind) e.data.length < l.value && (w(o = this._getOrReturnCtx(e, o), {
                            code: c.too_small,
                            minimum: l.value,
                            type: "string",
                            inclusive: !0,
                            exact: !1,
                            message: l.message
                        }), u.dirty());
                        else if ("max" === l.kind) e.data.length > l.value && (w(o = this._getOrReturnCtx(e, o), {
                        code: c.too_big,
                        maximum: l.value,
                        type: "string",
                        inclusive: !0,
                        exact: !1,
                        message: l.message
                    }), u.dirty());
                    else if ("length" === l.kind) {
                        let t = e.data.length > l.value,
                            r = e.data.length < l.value;
                        (t || r) && (o = this._getOrReturnCtx(e, o), t ? w(o, {
                            code: c.too_big,
                            maximum: l.value,
                            type: "string",
                            inclusive: !0,
                            exact: !0,
                            message: l.message
                        }) : r && w(o, {
                            code: c.too_small,
                            minimum: l.value,
                            type: "string",
                            inclusive: !0,
                            exact: !0,
                            message: l.message
                        }), u.dirty())
                    } else if ("email" === l.kind) Z.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "email",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty());
                    else if ("emoji" === l.kind) s || (s = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), s.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "emoji",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty());
                    else if ("uuid" === l.kind) L.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "uuid",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty());
                    else if ("nanoid" === l.kind) D.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "nanoid",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty());
                    else if ("cuid" === l.kind) M.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "cuid",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty());
                    else if ("cuid2" === l.kind) P.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "cuid2",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty());
                    else if ("ulid" === l.kind) N.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "ulid",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty());
                    else if ("url" === l.kind) try {
                        new URL(e.data)
                    } catch {
                        w(o = this._getOrReturnCtx(e, o), {
                            validation: "url",
                            code: c.invalid_string,
                            message: l.message
                        }), u.dirty()
                    } else "regex" === l.kind ? (l.regex.lastIndex = 0, l.regex.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "regex",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty())) : "trim" === l.kind ? e.data = e.data.trim() : "includes" === l.kind ? e.data.includes(l.value, l.position) || (w(o = this._getOrReturnCtx(e, o), {
                        code: c.invalid_string,
                        validation: {
                            includes: l.value,
                            position: l.position
                        },
                        message: l.message
                    }), u.dirty()) : "toLowerCase" === l.kind ? e.data = e.data.toLowerCase() : "toUpperCase" === l.kind ? e.data = e.data.toUpperCase() : "startsWith" === l.kind ? e.data.startsWith(l.value) || (w(o = this._getOrReturnCtx(e, o), {
                        code: c.invalid_string,
                        validation: {
                            startsWith: l.value
                        },
                        message: l.message
                    }), u.dirty()) : "endsWith" === l.kind ? e.data.endsWith(l.value) || (w(o = this._getOrReturnCtx(e, o), {
                        code: c.invalid_string,
                        validation: {
                            endsWith: l.value
                        },
                        message: l.message
                    }), u.dirty()) : "datetime" === l.kind ? Y(l).test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        code: c.invalid_string,
                        validation: "datetime",
                        message: l.message
                    }), u.dirty()) : "date" === l.kind ? K.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        code: c.invalid_string,
                        validation: "date",
                        message: l.message
                    }), u.dirty()) : "time" === l.kind ? RegExp(`^${G(l)}$`).test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        code: c.invalid_string,
                        validation: "time",
                        message: l.message
                    }), u.dirty()) : "duration" === l.kind ? F.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "duration",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty()) : "ip" === l.kind ? (t = e.data, !(("v4" === (r = l.version) || !r) && z.test(t) || ("v6" === r || !r) && H.test(t)) && 1 && (w(o = this._getOrReturnCtx(e, o), {
                        validation: "ip",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty())) : "jwt" === l.kind ? ! function(e, t) {
                        if (!j.test(e)) return !1;
                        try {
                            let [r] = e.split(".");
                            if (!r) return !1;
                            let n = r.replace(/-/g, "+").replace(/_/g, "/").padEnd(r.length + (4 - r.length % 4) % 4, "="),
                                i = JSON.parse(atob(n));
                            if ("object" != typeof i || null === i || "typ" in i && i ? .typ !== "JWT" || !i.alg || t && i.alg !== t) return !1;
                            return !0
                        } catch {
                            return !1
                        }
                    }(e.data, l.alg) && (w(o = this._getOrReturnCtx(e, o), {
                        validation: "jwt",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty()) : "cidr" === l.kind ? (i = e.data, !(("v4" === (a = l.version) || !a) && U.test(i) || ("v6" === a || !a) && B.test(i)) && 1 && (w(o = this._getOrReturnCtx(e, o), {
                        validation: "cidr",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty())) : "base64" === l.kind ? W.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "base64",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty()) : "base64url" === l.kind ? V.test(e.data) || (w(o = this._getOrReturnCtx(e, o), {
                        validation: "base64url",
                        code: c.invalid_string,
                        message: l.message
                    }), u.dirty()) : n.assertNever(l);
                    return {
                        status: u.value,
                        value: e.data
                    }
                }
                _regex(e, t, r) {
                    return this.refinement(t => e.test(t), {
                        validation: t,
                        code: c.invalid_string,
                        ...a.errToObj(r)
                    })
                }
                _addCheck(e) {
                    return new q({ ...this._def,
                        checks: [...this._def.checks, e]
                    })
                }
                email(e) {
                    return this._addCheck({
                        kind: "email",
                        ...a.errToObj(e)
                    })
                }
                url(e) {
                    return this._addCheck({
                        kind: "url",
                        ...a.errToObj(e)
                    })
                }
                emoji(e) {
                    return this._addCheck({
                        kind: "emoji",
                        ...a.errToObj(e)
                    })
                }
                uuid(e) {
                    return this._addCheck({
                        kind: "uuid",
                        ...a.errToObj(e)
                    })
                }
                nanoid(e) {
                    return this._addCheck({
                        kind: "nanoid",
                        ...a.errToObj(e)
                    })
                }
                cuid(e) {
                    return this._addCheck({
                        kind: "cuid",
                        ...a.errToObj(e)
                    })
                }
                cuid2(e) {
                    return this._addCheck({
                        kind: "cuid2",
                        ...a.errToObj(e)
                    })
                }
                ulid(e) {
                    return this._addCheck({
                        kind: "ulid",
                        ...a.errToObj(e)
                    })
                }
                base64(e) {
                    return this._addCheck({
                        kind: "base64",
                        ...a.errToObj(e)
                    })
                }
                base64url(e) {
                    return this._addCheck({
                        kind: "base64url",
                        ...a.errToObj(e)
                    })
                }
                jwt(e) {
                    return this._addCheck({
                        kind: "jwt",
                        ...a.errToObj(e)
                    })
                }
                ip(e) {
                    return this._addCheck({
                        kind: "ip",
                        ...a.errToObj(e)
                    })
                }
                cidr(e) {
                    return this._addCheck({
                        kind: "cidr",
                        ...a.errToObj(e)
                    })
                }
                datetime(e) {
                    return "string" == typeof e ? this._addCheck({
                        kind: "datetime",
                        precision: null,
                        offset: !1,
                        local: !1,
                        message: e
                    }) : this._addCheck({
                        kind: "datetime",
                        precision: void 0 === e ? .precision ? null : e ? .precision,
                        offset: e ? .offset ? ? !1,
                        local: e ? .local ? ? !1,
                        ...a.errToObj(e ? .message)
                    })
                }
                date(e) {
                    return this._addCheck({
                        kind: "date",
                        message: e
                    })
                }
                time(e) {
                    return "string" == typeof e ? this._addCheck({
                        kind: "time",
                        precision: null,
                        message: e
                    }) : this._addCheck({
                        kind: "time",
                        precision: void 0 === e ? .precision ? null : e ? .precision,
                        ...a.errToObj(e ? .message)
                    })
                }
                duration(e) {
                    return this._addCheck({
                        kind: "duration",
                        ...a.errToObj(e)
                    })
                }
                regex(e, t) {
                    return this._addCheck({
                        kind: "regex",
                        regex: e,
                        ...a.errToObj(t)
                    })
                }
                includes(e, t) {
                    return this._addCheck({
                        kind: "includes",
                        value: e,
                        position: t ? .position,
                        ...a.errToObj(t ? .message)
                    })
                }
                startsWith(e, t) {
                    return this._addCheck({
                        kind: "startsWith",
                        value: e,
                        ...a.errToObj(t)
                    })
                }
                endsWith(e, t) {
                    return this._addCheck({
                        kind: "endsWith",
                        value: e,
                        ...a.errToObj(t)
                    })
                }
                min(e, t) {
                    return this._addCheck({
                        kind: "min",
                        value: e,
                        ...a.errToObj(t)
                    })
                }
                max(e, t) {
                    return this._addCheck({
                        kind: "max",
                        value: e,
                        ...a.errToObj(t)
                    })
                }
                length(e, t) {
                    return this._addCheck({
                        kind: "length",
                        value: e,
                        ...a.errToObj(t)
                    })
                }
                nonempty(e) {
                    return this.min(1, a.errToObj(e))
                }
                trim() {
                    return new q({ ...this._def,
                        checks: [...this._def.checks, {
                            kind: "trim"
                        }]
                    })
                }
                toLowerCase() {
                    return new q({ ...this._def,
                        checks: [...this._def.checks, {
                            kind: "toLowerCase"
                        }]
                    })
                }
                toUpperCase() {
                    return new q({ ...this._def,
                        checks: [...this._def.checks, {
                            kind: "toUpperCase"
                        }]
                    })
                }
                get isDatetime() {
                    return !!this._def.checks.find(e => "datetime" === e.kind)
                }
                get isDate() {
                    return !!this._def.checks.find(e => "date" === e.kind)
                }
                get isTime() {
                    return !!this._def.checks.find(e => "time" === e.kind)
                }
                get isDuration() {
                    return !!this._def.checks.find(e => "duration" === e.kind)
                }
                get isEmail() {
                    return !!this._def.checks.find(e => "email" === e.kind)
                }
                get isURL() {
                    return !!this._def.checks.find(e => "url" === e.kind)
                }
                get isEmoji() {
                    return !!this._def.checks.find(e => "emoji" === e.kind)
                }
                get isUUID() {
                    return !!this._def.checks.find(e => "uuid" === e.kind)
                }
                get isNANOID() {
                    return !!this._def.checks.find(e => "nanoid" === e.kind)
                }
                get isCUID() {
                    return !!this._def.checks.find(e => "cuid" === e.kind)
                }
                get isCUID2() {
                    return !!this._def.checks.find(e => "cuid2" === e.kind)
                }
                get isULID() {
                    return !!this._def.checks.find(e => "ulid" === e.kind)
                }
                get isIP() {
                    return !!this._def.checks.find(e => "ip" === e.kind)
                }
                get isCIDR() {
                    return !!this._def.checks.find(e => "cidr" === e.kind)
                }
                get isBase64() {
                    return !!this._def.checks.find(e => "base64" === e.kind)
                }
                get isBase64url() {
                    return !!this._def.checks.find(e => "base64url" === e.kind)
                }
                get minLength() {
                    let e = null;
                    for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                    return e
                }
                get maxLength() {
                    let e = null;
                    for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                    return e
                }
            }
            q.create = e => new q({
                checks: [],
                typeName: o.ZodString,
                coerce: e ? .coerce ? ? !1,
                ...O(e)
            });
            class X extends I {
                constructor() {
                    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
                }
                _parse(e) {
                    let t;
                    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== l.number) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.number,
                            received: t.parsedType
                        }), _
                    }
                    let r = new b;
                    for (let i of this._def.checks) "int" === i.kind ? n.isInteger(e.data) || (w(t = this._getOrReturnCtx(e, t), {
                        code: c.invalid_type,
                        expected: "integer",
                        received: "float",
                        message: i.message
                    }), r.dirty()) : "min" === i.kind ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.too_small,
                        minimum: i.value,
                        type: "number",
                        inclusive: i.inclusive,
                        exact: !1,
                        message: i.message
                    }), r.dirty()) : "max" === i.kind ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.too_big,
                        maximum: i.value,
                        type: "number",
                        inclusive: i.inclusive,
                        exact: !1,
                        message: i.message
                    }), r.dirty()) : "multipleOf" === i.kind ? 0 !== function(e, t) {
                        let r = (e.toString().split(".")[1] || "").length,
                            n = (t.toString().split(".")[1] || "").length,
                            i = r > n ? r : n;
                        return Number.parseInt(e.toFixed(i).replace(".", "")) % Number.parseInt(t.toFixed(i).replace(".", "")) / 10 ** i
                    }(e.data, i.value) && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.not_multiple_of,
                        multipleOf: i.value,
                        message: i.message
                    }), r.dirty()) : "finite" === i.kind ? Number.isFinite(e.data) || (w(t = this._getOrReturnCtx(e, t), {
                        code: c.not_finite,
                        message: i.message
                    }), r.dirty()) : n.assertNever(i);
                    return {
                        status: r.value,
                        value: e.data
                    }
                }
                gte(e, t) {
                    return this.setLimit("min", e, !0, a.toString(t))
                }
                gt(e, t) {
                    return this.setLimit("min", e, !1, a.toString(t))
                }
                lte(e, t) {
                    return this.setLimit("max", e, !0, a.toString(t))
                }
                lt(e, t) {
                    return this.setLimit("max", e, !1, a.toString(t))
                }
                setLimit(e, t, r, n) {
                    return new X({ ...this._def,
                        checks: [...this._def.checks, {
                            kind: e,
                            value: t,
                            inclusive: r,
                            message: a.toString(n)
                        }]
                    })
                }
                _addCheck(e) {
                    return new X({ ...this._def,
                        checks: [...this._def.checks, e]
                    })
                }
                int(e) {
                    return this._addCheck({
                        kind: "int",
                        message: a.toString(e)
                    })
                }
                positive(e) {
                    return this._addCheck({
                        kind: "min",
                        value: 0,
                        inclusive: !1,
                        message: a.toString(e)
                    })
                }
                negative(e) {
                    return this._addCheck({
                        kind: "max",
                        value: 0,
                        inclusive: !1,
                        message: a.toString(e)
                    })
                }
                nonpositive(e) {
                    return this._addCheck({
                        kind: "max",
                        value: 0,
                        inclusive: !0,
                        message: a.toString(e)
                    })
                }
                nonnegative(e) {
                    return this._addCheck({
                        kind: "min",
                        value: 0,
                        inclusive: !0,
                        message: a.toString(e)
                    })
                }
                multipleOf(e, t) {
                    return this._addCheck({
                        kind: "multipleOf",
                        value: e,
                        message: a.toString(t)
                    })
                }
                finite(e) {
                    return this._addCheck({
                        kind: "finite",
                        message: a.toString(e)
                    })
                }
                safe(e) {
                    return this._addCheck({
                        kind: "min",
                        inclusive: !0,
                        value: Number.MIN_SAFE_INTEGER,
                        message: a.toString(e)
                    })._addCheck({
                        kind: "max",
                        inclusive: !0,
                        value: Number.MAX_SAFE_INTEGER,
                        message: a.toString(e)
                    })
                }
                get minValue() {
                    let e = null;
                    for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                    return e
                }
                get maxValue() {
                    let e = null;
                    for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                    return e
                }
                get isInt() {
                    return !!this._def.checks.find(e => "int" === e.kind || "multipleOf" === e.kind && n.isInteger(e.value))
                }
                get isFinite() {
                    let e = null,
                        t = null;
                    for (let r of this._def.checks)
                        if ("finite" === r.kind || "int" === r.kind || "multipleOf" === r.kind) return !0;
                        else "min" === r.kind ? (null === t || r.value > t) && (t = r.value) : "max" === r.kind && (null === e || r.value < e) && (e = r.value);
                    return Number.isFinite(t) && Number.isFinite(e)
                }
            }
            X.create = e => new X({
                checks: [],
                typeName: o.ZodNumber,
                coerce: e ? .coerce || !1,
                ...O(e)
            });
            class Q extends I {
                constructor() {
                    super(...arguments), this.min = this.gte, this.max = this.lte
                }
                _parse(e) {
                    let t;
                    if (this._def.coerce) try {
                        e.data = BigInt(e.data)
                    } catch {
                        return this._getInvalidInput(e)
                    }
                    if (this._getType(e) !== l.bigint) return this._getInvalidInput(e);
                    let r = new b;
                    for (let i of this._def.checks) "min" === i.kind ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.too_small,
                        type: "bigint",
                        minimum: i.value,
                        inclusive: i.inclusive,
                        message: i.message
                    }), r.dirty()) : "max" === i.kind ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.too_big,
                        type: "bigint",
                        maximum: i.value,
                        inclusive: i.inclusive,
                        message: i.message
                    }), r.dirty()) : "multipleOf" === i.kind ? e.data % i.value !== BigInt(0) && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.not_multiple_of,
                        multipleOf: i.value,
                        message: i.message
                    }), r.dirty()) : n.assertNever(i);
                    return {
                        status: r.value,
                        value: e.data
                    }
                }
                _getInvalidInput(e) {
                    let t = this._getOrReturnCtx(e);
                    return w(t, {
                        code: c.invalid_type,
                        expected: l.bigint,
                        received: t.parsedType
                    }), _
                }
                gte(e, t) {
                    return this.setLimit("min", e, !0, a.toString(t))
                }
                gt(e, t) {
                    return this.setLimit("min", e, !1, a.toString(t))
                }
                lte(e, t) {
                    return this.setLimit("max", e, !0, a.toString(t))
                }
                lt(e, t) {
                    return this.setLimit("max", e, !1, a.toString(t))
                }
                setLimit(e, t, r, n) {
                    return new Q({ ...this._def,
                        checks: [...this._def.checks, {
                            kind: e,
                            value: t,
                            inclusive: r,
                            message: a.toString(n)
                        }]
                    })
                }
                _addCheck(e) {
                    return new Q({ ...this._def,
                        checks: [...this._def.checks, e]
                    })
                }
                positive(e) {
                    return this._addCheck({
                        kind: "min",
                        value: BigInt(0),
                        inclusive: !1,
                        message: a.toString(e)
                    })
                }
                negative(e) {
                    return this._addCheck({
                        kind: "max",
                        value: BigInt(0),
                        inclusive: !1,
                        message: a.toString(e)
                    })
                }
                nonpositive(e) {
                    return this._addCheck({
                        kind: "max",
                        value: BigInt(0),
                        inclusive: !0,
                        message: a.toString(e)
                    })
                }
                nonnegative(e) {
                    return this._addCheck({
                        kind: "min",
                        value: BigInt(0),
                        inclusive: !0,
                        message: a.toString(e)
                    })
                }
                multipleOf(e, t) {
                    return this._addCheck({
                        kind: "multipleOf",
                        value: e,
                        message: a.toString(t)
                    })
                }
                get minValue() {
                    let e = null;
                    for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                    return e
                }
                get maxValue() {
                    let e = null;
                    for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                    return e
                }
            }
            Q.create = e => new Q({
                checks: [],
                typeName: o.ZodBigInt,
                coerce: e ? .coerce ? ? !1,
                ...O(e)
            });
            class J extends I {
                _parse(e) {
                    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== l.boolean) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.boolean,
                            received: t.parsedType
                        }), _
                    }
                    return C(e.data)
                }
            }
            J.create = e => new J({
                typeName: o.ZodBoolean,
                coerce: e ? .coerce || !1,
                ...O(e)
            });
            class ee extends I {
                _parse(e) {
                    let t;
                    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== l.date) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.date,
                            received: t.parsedType
                        }), _
                    }
                    if (Number.isNaN(e.data.getTime())) return w(this._getOrReturnCtx(e), {
                        code: c.invalid_date
                    }), _;
                    let r = new b;
                    for (let i of this._def.checks) "min" === i.kind ? e.data.getTime() < i.value && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.too_small,
                        message: i.message,
                        inclusive: !0,
                        exact: !1,
                        minimum: i.value,
                        type: "date"
                    }), r.dirty()) : "max" === i.kind ? e.data.getTime() > i.value && (w(t = this._getOrReturnCtx(e, t), {
                        code: c.too_big,
                        message: i.message,
                        inclusive: !0,
                        exact: !1,
                        maximum: i.value,
                        type: "date"
                    }), r.dirty()) : n.assertNever(i);
                    return {
                        status: r.value,
                        value: new Date(e.data.getTime())
                    }
                }
                _addCheck(e) {
                    return new ee({ ...this._def,
                        checks: [...this._def.checks, e]
                    })
                }
                min(e, t) {
                    return this._addCheck({
                        kind: "min",
                        value: e.getTime(),
                        message: a.toString(t)
                    })
                }
                max(e, t) {
                    return this._addCheck({
                        kind: "max",
                        value: e.getTime(),
                        message: a.toString(t)
                    })
                }
                get minDate() {
                    let e = null;
                    for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
                    return null != e ? new Date(e) : null
                }
                get maxDate() {
                    let e = null;
                    for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
                    return null != e ? new Date(e) : null
                }
            }
            ee.create = e => new ee({
                checks: [],
                coerce: e ? .coerce || !1,
                typeName: o.ZodDate,
                ...O(e)
            });
            class et extends I {
                _parse(e) {
                    if (this._getType(e) !== l.symbol) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.symbol,
                            received: t.parsedType
                        }), _
                    }
                    return C(e.data)
                }
            }
            et.create = e => new et({
                typeName: o.ZodSymbol,
                ...O(e)
            });
            class er extends I {
                _parse(e) {
                    if (this._getType(e) !== l.undefined) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.undefined,
                            received: t.parsedType
                        }), _
                    }
                    return C(e.data)
                }
            }
            er.create = e => new er({
                typeName: o.ZodUndefined,
                ...O(e)
            });
            class en extends I {
                _parse(e) {
                    if (this._getType(e) !== l.null) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.null,
                            received: t.parsedType
                        }), _
                    }
                    return C(e.data)
                }
            }
            en.create = e => new en({
                typeName: o.ZodNull,
                ...O(e)
            });
            class ei extends I {
                constructor() {
                    super(...arguments), this._any = !0
                }
                _parse(e) {
                    return C(e.data)
                }
            }
            ei.create = e => new ei({
                typeName: o.ZodAny,
                ...O(e)
            });
            class ea extends I {
                constructor() {
                    super(...arguments), this._unknown = !0
                }
                _parse(e) {
                    return C(e.data)
                }
            }
            ea.create = e => new ea({
                typeName: o.ZodUnknown,
                ...O(e)
            });
            class eo extends I {
                _parse(e) {
                    let t = this._getOrReturnCtx(e);
                    return w(t, {
                        code: c.invalid_type,
                        expected: l.never,
                        received: t.parsedType
                    }), _
                }
            }
            eo.create = e => new eo({
                typeName: o.ZodNever,
                ...O(e)
            });
            class es extends I {
                _parse(e) {
                    if (this._getType(e) !== l.undefined) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.void,
                            received: t.parsedType
                        }), _
                    }
                    return C(e.data)
                }
            }
            es.create = e => new es({
                typeName: o.ZodVoid,
                ...O(e)
            });
            class el extends I {
                _parse(e) {
                    let {
                        ctx: t,
                        status: r
                    } = this._processInputParams(e), n = this._def;
                    if (t.parsedType !== l.array) return w(t, {
                        code: c.invalid_type,
                        expected: l.array,
                        received: t.parsedType
                    }), _;
                    if (null !== n.exactLength) {
                        let e = t.data.length > n.exactLength.value,
                            i = t.data.length < n.exactLength.value;
                        (e || i) && (w(t, {
                            code: e ? c.too_big : c.too_small,
                            minimum: i ? n.exactLength.value : void 0,
                            maximum: e ? n.exactLength.value : void 0,
                            type: "array",
                            inclusive: !0,
                            exact: !0,
                            message: n.exactLength.message
                        }), r.dirty())
                    }
                    if (null !== n.minLength && t.data.length < n.minLength.value && (w(t, {
                            code: c.too_small,
                            minimum: n.minLength.value,
                            type: "array",
                            inclusive: !0,
                            exact: !1,
                            message: n.minLength.message
                        }), r.dirty()), null !== n.maxLength && t.data.length > n.maxLength.value && (w(t, {
                            code: c.too_big,
                            maximum: n.maxLength.value,
                            type: "array",
                            inclusive: !0,
                            exact: !1,
                            message: n.maxLength.message
                        }), r.dirty()), t.common.async) return Promise.all([...t.data].map((e, r) => n.type._parseAsync(new A(t, e, t.path, r)))).then(e => b.mergeArray(r, e));
                    let i = [...t.data].map((e, r) => n.type._parseSync(new A(t, e, t.path, r)));
                    return b.mergeArray(r, i)
                }
                get element() {
                    return this._def.type
                }
                min(e, t) {
                    return new el({ ...this._def,
                        minLength: {
                            value: e,
                            message: a.toString(t)
                        }
                    })
                }
                max(e, t) {
                    return new el({ ...this._def,
                        maxLength: {
                            value: e,
                            message: a.toString(t)
                        }
                    })
                }
                length(e, t) {
                    return new el({ ...this._def,
                        exactLength: {
                            value: e,
                            message: a.toString(t)
                        }
                    })
                }
                nonempty(e) {
                    return this.min(1, e)
                }
            }
            el.create = (e, t) => new el({
                type: e,
                minLength: null,
                maxLength: null,
                exactLength: null,
                typeName: o.ZodArray,
                ...O(t)
            });
            class eu extends I {
                constructor() {
                    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
                }
                _getCached() {
                    if (null !== this._cached) return this._cached;
                    let e = this._def.shape(),
                        t = n.objectKeys(e);
                    return this._cached = {
                        shape: e,
                        keys: t
                    }, this._cached
                }
                _parse(e) {
                    if (this._getType(e) !== l.object) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.object,
                            received: t.parsedType
                        }), _
                    }
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e), {
                        shape: n,
                        keys: i
                    } = this._getCached(), a = [];
                    if (!(this._def.catchall instanceof eo && "strip" === this._def.unknownKeys))
                        for (let e in r.data) i.includes(e) || a.push(e);
                    let o = [];
                    for (let e of i) {
                        let t = n[e],
                            i = r.data[e];
                        o.push({
                            key: {
                                status: "valid",
                                value: e
                            },
                            value: t._parse(new A(r, i, r.path, e)),
                            alwaysSet: e in r.data
                        })
                    }
                    if (this._def.catchall instanceof eo) {
                        let e = this._def.unknownKeys;
                        if ("passthrough" === e)
                            for (let e of a) o.push({
                                key: {
                                    status: "valid",
                                    value: e
                                },
                                value: {
                                    status: "valid",
                                    value: r.data[e]
                                }
                            });
                        else if ("strict" === e) a.length > 0 && (w(r, {
                            code: c.unrecognized_keys,
                            keys: a
                        }), t.dirty());
                        else if ("strip" === e);
                        else throw Error("Internal ZodObject error: invalid unknownKeys value.")
                    } else {
                        let e = this._def.catchall;
                        for (let t of a) {
                            let n = r.data[t];
                            o.push({
                                key: {
                                    status: "valid",
                                    value: t
                                },
                                value: e._parse(new A(r, n, r.path, t)),
                                alwaysSet: t in r.data
                            })
                        }
                    }
                    return r.common.async ? Promise.resolve().then(async () => {
                        let e = [];
                        for (let t of o) {
                            let r = await t.key,
                                n = await t.value;
                            e.push({
                                key: r,
                                value: n,
                                alwaysSet: t.alwaysSet
                            })
                        }
                        return e
                    }).then(e => b.mergeObjectSync(t, e)) : b.mergeObjectSync(t, o)
                }
                get shape() {
                    return this._def.shape()
                }
                strict(e) {
                    return a.errToObj, new eu({ ...this._def,
                        unknownKeys: "strict",
                        ...void 0 !== e ? {
                            errorMap: (t, r) => {
                                let n = this._def.errorMap ? .(t, r).message ? ? r.defaultError;
                                return "unrecognized_keys" === t.code ? {
                                    message: a.errToObj(e).message ? ? n
                                } : {
                                    message: n
                                }
                            }
                        } : {}
                    })
                }
                strip() {
                    return new eu({ ...this._def,
                        unknownKeys: "strip"
                    })
                }
                passthrough() {
                    return new eu({ ...this._def,
                        unknownKeys: "passthrough"
                    })
                }
                extend(e) {
                    return new eu({ ...this._def,
                        shape: () => ({ ...this._def.shape(),
                            ...e
                        })
                    })
                }
                merge(e) {
                    return new eu({
                        unknownKeys: e._def.unknownKeys,
                        catchall: e._def.catchall,
                        shape: () => ({ ...this._def.shape(),
                            ...e._def.shape()
                        }),
                        typeName: o.ZodObject
                    })
                }
                setKey(e, t) {
                    return this.augment({
                        [e]: t
                    })
                }
                catchall(e) {
                    return new eu({ ...this._def,
                        catchall: e
                    })
                }
                pick(e) {
                    let t = {};
                    for (let r of n.objectKeys(e)) e[r] && this.shape[r] && (t[r] = this.shape[r]);
                    return new eu({ ...this._def,
                        shape: () => t
                    })
                }
                omit(e) {
                    let t = {};
                    for (let r of n.objectKeys(this.shape)) e[r] || (t[r] = this.shape[r]);
                    return new eu({ ...this._def,
                        shape: () => t
                    })
                }
                deepPartial() {
                    return function e(t) {
                        if (t instanceof eu) {
                            let r = {};
                            for (let n in t.shape) {
                                let i = t.shape[n];
                                r[n] = eE.create(e(i))
                            }
                            return new eu({ ...t._def,
                                shape: () => r
                            })
                        }
                        if (t instanceof el) return new el({ ...t._def,
                            type: e(t.element)
                        });
                        if (t instanceof eE) return eE.create(e(t.unwrap()));
                        if (t instanceof eS) return eS.create(e(t.unwrap()));
                        if (t instanceof eh) return eh.create(t.items.map(t => e(t)));
                        else return t
                    }(this)
                }
                partial(e) {
                    let t = {};
                    for (let r of n.objectKeys(this.shape)) {
                        let n = this.shape[r];
                        e && !e[r] ? t[r] = n : t[r] = n.optional()
                    }
                    return new eu({ ...this._def,
                        shape: () => t
                    })
                }
                required(e) {
                    let t = {};
                    for (let r of n.objectKeys(this.shape))
                        if (e && !e[r]) t[r] = this.shape[r];
                        else {
                            let e = this.shape[r];
                            for (; e instanceof eE;) e = e._def.innerType;
                            t[r] = e
                        }
                    return new eu({ ...this._def,
                        shape: () => t
                    })
                }
                keyof() {
                    return e_(n.objectKeys(this.shape))
                }
            }
            eu.create = (e, t) => new eu({
                shape: () => e,
                unknownKeys: "strip",
                catchall: eo.create(),
                typeName: o.ZodObject,
                ...O(t)
            }), eu.strictCreate = (e, t) => new eu({
                shape: () => e,
                unknownKeys: "strict",
                catchall: eo.create(),
                typeName: o.ZodObject,
                ...O(t)
            }), eu.lazycreate = (e, t) => new eu({
                shape: e,
                unknownKeys: "strip",
                catchall: eo.create(),
                typeName: o.ZodObject,
                ...O(t)
            });
            class ec extends I {
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e), r = this._def.options;
                    if (t.common.async) return Promise.all(r.map(async e => {
                        let r = { ...t,
                            common: { ...t.common,
                                issues: []
                            },
                            parent: null
                        };
                        return {
                            result: await e._parseAsync({
                                data: t.data,
                                path: t.path,
                                parent: r
                            }),
                            ctx: r
                        }
                    })).then(function(e) {
                        for (let t of e)
                            if ("valid" === t.result.status) return t.result;
                        for (let r of e)
                            if ("dirty" === r.result.status) return t.common.issues.push(...r.ctx.common.issues), r.result;
                        let r = e.map(e => new p(e.ctx.common.issues));
                        return w(t, {
                            code: c.invalid_union,
                            unionErrors: r
                        }), _
                    }); {
                        let e, n = [];
                        for (let i of r) {
                            let r = { ...t,
                                    common: { ...t.common,
                                        issues: []
                                    },
                                    parent: null
                                },
                                a = i._parseSync({
                                    data: t.data,
                                    path: t.path,
                                    parent: r
                                });
                            if ("valid" === a.status) return a;
                            "dirty" !== a.status || e || (e = {
                                result: a,
                                ctx: r
                            }), r.common.issues.length && n.push(r.common.issues)
                        }
                        if (e) return t.common.issues.push(...e.ctx.common.issues), e.result;
                        let i = n.map(e => new p(e));
                        return w(t, {
                            code: c.invalid_union,
                            unionErrors: i
                        }), _
                    }
                }
                get options() {
                    return this._def.options
                }
            }
            ec.create = (e, t) => new ec({
                options: e,
                typeName: o.ZodUnion,
                ...O(t)
            });
            let ed = e => {
                if (e instanceof ew) return ed(e.schema);
                if (e instanceof eT) return ed(e.innerType());
                if (e instanceof eb) return [e.value];
                if (e instanceof ex) return e.options;
                if (e instanceof eC) return n.objectValues(e.enum);
                else if (e instanceof eA) return ed(e._def.innerType);
                else if (e instanceof er) return [void 0];
                else if (e instanceof en) return [null];
                else if (e instanceof eE) return [void 0, ...ed(e.unwrap())];
                else if (e instanceof eS) return [null, ...ed(e.unwrap())];
                else if (e instanceof eM) return ed(e.unwrap());
                else if (e instanceof eN) return ed(e.unwrap());
                else if (e instanceof eR) return ed(e._def.innerType);
                else return []
            };
            class ep extends I {
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e);
                    if (t.parsedType !== l.object) return w(t, {
                        code: c.invalid_type,
                        expected: l.object,
                        received: t.parsedType
                    }), _;
                    let r = this.discriminator,
                        n = t.data[r],
                        i = this.optionsMap.get(n);
                    return i ? t.common.async ? i._parseAsync({
                        data: t.data,
                        path: t.path,
                        parent: t
                    }) : i._parseSync({
                        data: t.data,
                        path: t.path,
                        parent: t
                    }) : (w(t, {
                        code: c.invalid_union_discriminator,
                        options: Array.from(this.optionsMap.keys()),
                        path: [r]
                    }), _)
                }
                get discriminator() {
                    return this._def.discriminator
                }
                get options() {
                    return this._def.options
                }
                get optionsMap() {
                    return this._def.optionsMap
                }
                static create(e, t, r) {
                    let n = new Map;
                    for (let r of t) {
                        let t = ed(r.shape[e]);
                        if (!t.length) throw Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
                        for (let i of t) {
                            if (n.has(i)) throw Error(`Discriminator property ${String(e)} has duplicate value ${String(i)}`);
                            n.set(i, r)
                        }
                    }
                    return new ep({
                        typeName: o.ZodDiscriminatedUnion,
                        discriminator: e,
                        options: t,
                        optionsMap: n,
                        ...O(r)
                    })
                }
            }
            class ef extends I {
                _parse(e) {
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e), i = (e, i) => {
                        if (k(e) || k(i)) return _;
                        let a = function e(t, r) {
                            let i = u(t),
                                a = u(r);
                            if (t === r) return {
                                valid: !0,
                                data: t
                            };
                            if (i === l.object && a === l.object) {
                                let i = n.objectKeys(r),
                                    a = n.objectKeys(t).filter(e => -1 !== i.indexOf(e)),
                                    o = { ...t,
                                        ...r
                                    };
                                for (let n of a) {
                                    let i = e(t[n], r[n]);
                                    if (!i.valid) return {
                                        valid: !1
                                    };
                                    o[n] = i.data
                                }
                                return {
                                    valid: !0,
                                    data: o
                                }
                            }
                            if (i === l.array && a === l.array) {
                                if (t.length !== r.length) return {
                                    valid: !1
                                };
                                let n = [];
                                for (let i = 0; i < t.length; i++) {
                                    let a = e(t[i], r[i]);
                                    if (!a.valid) return {
                                        valid: !1
                                    };
                                    n.push(a.data)
                                }
                                return {
                                    valid: !0,
                                    data: n
                                }
                            }
                            if (i === l.date && a === l.date && +t == +r) return {
                                valid: !0,
                                data: t
                            };
                            return {
                                valid: !1
                            }
                        }(e.value, i.value);
                        return a.valid ? ((T(e) || T(i)) && t.dirty(), {
                            status: t.value,
                            value: a.data
                        }) : (w(r, {
                            code: c.invalid_intersection_types
                        }), _)
                    };
                    return r.common.async ? Promise.all([this._def.left._parseAsync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    }), this._def.right._parseAsync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    })]).then(([e, t]) => i(e, t)) : i(this._def.left._parseSync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    }), this._def.right._parseSync({
                        data: r.data,
                        path: r.path,
                        parent: r
                    }))
                }
            }
            ef.create = (e, t, r) => new ef({
                left: e,
                right: t,
                typeName: o.ZodIntersection,
                ...O(r)
            });
            class eh extends I {
                _parse(e) {
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e);
                    if (r.parsedType !== l.array) return w(r, {
                        code: c.invalid_type,
                        expected: l.array,
                        received: r.parsedType
                    }), _;
                    if (r.data.length < this._def.items.length) return w(r, {
                        code: c.too_small,
                        minimum: this._def.items.length,
                        inclusive: !0,
                        exact: !1,
                        type: "array"
                    }), _;
                    !this._def.rest && r.data.length > this._def.items.length && (w(r, {
                        code: c.too_big,
                        maximum: this._def.items.length,
                        inclusive: !0,
                        exact: !1,
                        type: "array"
                    }), t.dirty());
                    let n = [...r.data].map((e, t) => {
                        let n = this._def.items[t] || this._def.rest;
                        return n ? n._parse(new A(r, e, r.path, t)) : null
                    }).filter(e => !!e);
                    return r.common.async ? Promise.all(n).then(e => b.mergeArray(t, e)) : b.mergeArray(t, n)
                }
                get items() {
                    return this._def.items
                }
                rest(e) {
                    return new eh({ ...this._def,
                        rest: e
                    })
                }
            }
            eh.create = (e, t) => {
                if (!Array.isArray(e)) throw Error("You must pass an array of schemas to z.tuple([ ... ])");
                return new eh({
                    items: e,
                    typeName: o.ZodTuple,
                    rest: null,
                    ...O(t)
                })
            };
            class em extends I {
                get keySchema() {
                    return this._def.keyType
                }
                get valueSchema() {
                    return this._def.valueType
                }
                _parse(e) {
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e);
                    if (r.parsedType !== l.object) return w(r, {
                        code: c.invalid_type,
                        expected: l.object,
                        received: r.parsedType
                    }), _;
                    let n = [],
                        i = this._def.keyType,
                        a = this._def.valueType;
                    for (let e in r.data) n.push({
                        key: i._parse(new A(r, e, r.path, e)),
                        value: a._parse(new A(r, r.data[e], r.path, e)),
                        alwaysSet: e in r.data
                    });
                    return r.common.async ? b.mergeObjectAsync(t, n) : b.mergeObjectSync(t, n)
                }
                get element() {
                    return this._def.valueType
                }
                static create(e, t, r) {
                    return new em(t instanceof I ? {
                        keyType: e,
                        valueType: t,
                        typeName: o.ZodRecord,
                        ...O(r)
                    } : {
                        keyType: q.create(),
                        valueType: e,
                        typeName: o.ZodRecord,
                        ...O(t)
                    })
                }
            }
            class ev extends I {
                get keySchema() {
                    return this._def.keyType
                }
                get valueSchema() {
                    return this._def.valueType
                }
                _parse(e) {
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e);
                    if (r.parsedType !== l.map) return w(r, {
                        code: c.invalid_type,
                        expected: l.map,
                        received: r.parsedType
                    }), _;
                    let n = this._def.keyType,
                        i = this._def.valueType,
                        a = [...r.data.entries()].map(([e, t], a) => ({
                            key: n._parse(new A(r, e, r.path, [a, "key"])),
                            value: i._parse(new A(r, t, r.path, [a, "value"]))
                        }));
                    if (r.common.async) {
                        let e = new Map;
                        return Promise.resolve().then(async () => {
                            for (let r of a) {
                                let n = await r.key,
                                    i = await r.value;
                                if ("aborted" === n.status || "aborted" === i.status) return _;
                                ("dirty" === n.status || "dirty" === i.status) && t.dirty(), e.set(n.value, i.value)
                            }
                            return {
                                status: t.value,
                                value: e
                            }
                        })
                    } {
                        let e = new Map;
                        for (let r of a) {
                            let n = r.key,
                                i = r.value;
                            if ("aborted" === n.status || "aborted" === i.status) return _;
                            ("dirty" === n.status || "dirty" === i.status) && t.dirty(), e.set(n.value, i.value)
                        }
                        return {
                            status: t.value,
                            value: e
                        }
                    }
                }
            }
            ev.create = (e, t, r) => new ev({
                valueType: t,
                keyType: e,
                typeName: o.ZodMap,
                ...O(r)
            });
            class eg extends I {
                _parse(e) {
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e);
                    if (r.parsedType !== l.set) return w(r, {
                        code: c.invalid_type,
                        expected: l.set,
                        received: r.parsedType
                    }), _;
                    let n = this._def;
                    null !== n.minSize && r.data.size < n.minSize.value && (w(r, {
                        code: c.too_small,
                        minimum: n.minSize.value,
                        type: "set",
                        inclusive: !0,
                        exact: !1,
                        message: n.minSize.message
                    }), t.dirty()), null !== n.maxSize && r.data.size > n.maxSize.value && (w(r, {
                        code: c.too_big,
                        maximum: n.maxSize.value,
                        type: "set",
                        inclusive: !0,
                        exact: !1,
                        message: n.maxSize.message
                    }), t.dirty());
                    let i = this._def.valueType;

                    function a(e) {
                        let r = new Set;
                        for (let n of e) {
                            if ("aborted" === n.status) return _;
                            "dirty" === n.status && t.dirty(), r.add(n.value)
                        }
                        return {
                            status: t.value,
                            value: r
                        }
                    }
                    let o = [...r.data.values()].map((e, t) => i._parse(new A(r, e, r.path, t)));
                    return r.common.async ? Promise.all(o).then(e => a(e)) : a(o)
                }
                min(e, t) {
                    return new eg({ ...this._def,
                        minSize: {
                            value: e,
                            message: a.toString(t)
                        }
                    })
                }
                max(e, t) {
                    return new eg({ ...this._def,
                        maxSize: {
                            value: e,
                            message: a.toString(t)
                        }
                    })
                }
                size(e, t) {
                    return this.min(e, t).max(e, t)
                }
                nonempty(e) {
                    return this.min(1, e)
                }
            }
            eg.create = (e, t) => new eg({
                valueType: e,
                minSize: null,
                maxSize: null,
                typeName: o.ZodSet,
                ...O(t)
            });
            class ey extends I {
                constructor() {
                    super(...arguments), this.validate = this.implement
                }
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e);
                    if (t.parsedType !== l.function) return w(t, {
                        code: c.invalid_type,
                        expected: l.function,
                        received: t.parsedType
                    }), _;

                    function r(e, r) {
                        return g({
                            data: e,
                            path: t.path,
                            errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, h, f].filter(e => !!e),
                            issueData: {
                                code: c.invalid_arguments,
                                argumentsError: r
                            }
                        })
                    }

                    function n(e, r) {
                        return g({
                            data: e,
                            path: t.path,
                            errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, h, f].filter(e => !!e),
                            issueData: {
                                code: c.invalid_return_type,
                                returnTypeError: r
                            }
                        })
                    }
                    let i = {
                            errorMap: t.common.contextualErrorMap
                        },
                        a = t.data;
                    if (this._def.returns instanceof ek) {
                        let e = this;
                        return C(async function(...t) {
                            let o = new p([]),
                                s = await e._def.args.parseAsync(t, i).catch(e => {
                                    throw o.addIssue(r(t, e)), o
                                }),
                                l = await Reflect.apply(a, this, s);
                            return await e._def.returns._def.type.parseAsync(l, i).catch(e => {
                                throw o.addIssue(n(l, e)), o
                            })
                        })
                    } {
                        let e = this;
                        return C(function(...t) {
                            let o = e._def.args.safeParse(t, i);
                            if (!o.success) throw new p([r(t, o.error)]);
                            let s = Reflect.apply(a, this, o.data),
                                l = e._def.returns.safeParse(s, i);
                            if (!l.success) throw new p([n(s, l.error)]);
                            return l.data
                        })
                    }
                }
                parameters() {
                    return this._def.args
                }
                returnType() {
                    return this._def.returns
                }
                args(...e) {
                    return new ey({ ...this._def,
                        args: eh.create(e).rest(ea.create())
                    })
                }
                returns(e) {
                    return new ey({ ...this._def,
                        returns: e
                    })
                }
                implement(e) {
                    return this.parse(e)
                }
                strictImplement(e) {
                    return this.parse(e)
                }
                static create(e, t, r) {
                    return new ey({
                        args: e || eh.create([]).rest(ea.create()),
                        returns: t || ea.create(),
                        typeName: o.ZodFunction,
                        ...O(r)
                    })
                }
            }
            class ew extends I {
                get schema() {
                    return this._def.getter()
                }
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e);
                    return this._def.getter()._parse({
                        data: t.data,
                        path: t.path,
                        parent: t
                    })
                }
            }
            ew.create = (e, t) => new ew({
                getter: e,
                typeName: o.ZodLazy,
                ...O(t)
            });
            class eb extends I {
                _parse(e) {
                    if (e.data !== this._def.value) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            received: t.data,
                            code: c.invalid_literal,
                            expected: this._def.value
                        }), _
                    }
                    return {
                        status: "valid",
                        value: e.data
                    }
                }
                get value() {
                    return this._def.value
                }
            }

            function e_(e, t) {
                return new ex({
                    values: e,
                    typeName: o.ZodEnum,
                    ...O(t)
                })
            }
            eb.create = (e, t) => new eb({
                value: e,
                typeName: o.ZodLiteral,
                ...O(t)
            });
            class ex extends I {
                _parse(e) {
                    if ("string" != typeof e.data) {
                        let t = this._getOrReturnCtx(e),
                            r = this._def.values;
                        return w(t, {
                            expected: n.joinValues(r),
                            received: t.parsedType,
                            code: c.invalid_type
                        }), _
                    }
                    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
                        let t = this._getOrReturnCtx(e),
                            r = this._def.values;
                        return w(t, {
                            received: t.data,
                            code: c.invalid_enum_value,
                            options: r
                        }), _
                    }
                    return C(e.data)
                }
                get options() {
                    return this._def.values
                }
                get enum() {
                    let e = {};
                    for (let t of this._def.values) e[t] = t;
                    return e
                }
                get Values() {
                    let e = {};
                    for (let t of this._def.values) e[t] = t;
                    return e
                }
                get Enum() {
                    let e = {};
                    for (let t of this._def.values) e[t] = t;
                    return e
                }
                extract(e, t = this._def) {
                    return ex.create(e, { ...this._def,
                        ...t
                    })
                }
                exclude(e, t = this._def) {
                    return ex.create(this.options.filter(t => !e.includes(t)), { ...this._def,
                        ...t
                    })
                }
            }
            ex.create = e_;
            class eC extends I {
                _parse(e) {
                    let t = n.getValidEnumValues(this._def.values),
                        r = this._getOrReturnCtx(e);
                    if (r.parsedType !== l.string && r.parsedType !== l.number) {
                        let e = n.objectValues(t);
                        return w(r, {
                            expected: n.joinValues(e),
                            received: r.parsedType,
                            code: c.invalid_type
                        }), _
                    }
                    if (this._cache || (this._cache = new Set(n.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
                        let e = n.objectValues(t);
                        return w(r, {
                            received: r.data,
                            code: c.invalid_enum_value,
                            options: e
                        }), _
                    }
                    return C(e.data)
                }
                get enum() {
                    return this._def.values
                }
            }
            eC.create = (e, t) => new eC({
                values: e,
                typeName: o.ZodNativeEnum,
                ...O(t)
            });
            class ek extends I {
                unwrap() {
                    return this._def.type
                }
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e);
                    return t.parsedType !== l.promise && !1 === t.common.async ? (w(t, {
                        code: c.invalid_type,
                        expected: l.promise,
                        received: t.parsedType
                    }), _) : C((t.parsedType === l.promise ? t.data : Promise.resolve(t.data)).then(e => this._def.type.parseAsync(e, {
                        path: t.path,
                        errorMap: t.common.contextualErrorMap
                    })))
                }
            }
            ek.create = (e, t) => new ek({
                type: e,
                typeName: o.ZodPromise,
                ...O(t)
            });
            class eT extends I {
                innerType() {
                    return this._def.schema
                }
                sourceType() {
                    return this._def.schema._def.typeName === o.ZodEffects ? this._def.schema.sourceType() : this._def.schema
                }
                _parse(e) {
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e), i = this._def.effect || null, a = {
                        addIssue: e => {
                            w(r, e), e.fatal ? t.abort() : t.dirty()
                        },
                        get path() {
                            return r.path
                        }
                    };
                    if (a.addIssue = a.addIssue.bind(a), "preprocess" === i.type) {
                        let e = i.transform(r.data, a);
                        if (r.common.async) return Promise.resolve(e).then(async e => {
                            if ("aborted" === t.value) return _;
                            let n = await this._def.schema._parseAsync({
                                data: e,
                                path: r.path,
                                parent: r
                            });
                            return "aborted" === n.status ? _ : "dirty" === n.status || "dirty" === t.value ? x(n.value) : n
                        }); {
                            if ("aborted" === t.value) return _;
                            let n = this._def.schema._parseSync({
                                data: e,
                                path: r.path,
                                parent: r
                            });
                            return "aborted" === n.status ? _ : "dirty" === n.status || "dirty" === t.value ? x(n.value) : n
                        }
                    }
                    if ("refinement" === i.type) {
                        let e = e => {
                            let t = i.refinement(e, a);
                            if (r.common.async) return Promise.resolve(t);
                            if (t instanceof Promise) throw Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
                            return e
                        };
                        if (!1 !== r.common.async) return this._def.schema._parseAsync({
                            data: r.data,
                            path: r.path,
                            parent: r
                        }).then(r => "aborted" === r.status ? _ : ("dirty" === r.status && t.dirty(), e(r.value).then(() => ({
                            status: t.value,
                            value: r.value
                        })))); {
                            let n = this._def.schema._parseSync({
                                data: r.data,
                                path: r.path,
                                parent: r
                            });
                            return "aborted" === n.status ? _ : ("dirty" === n.status && t.dirty(), e(n.value), {
                                status: t.value,
                                value: n.value
                            })
                        }
                    }
                    if ("transform" === i.type)
                        if (!1 !== r.common.async) return this._def.schema._parseAsync({
                            data: r.data,
                            path: r.path,
                            parent: r
                        }).then(e => E(e) ? Promise.resolve(i.transform(e.value, a)).then(e => ({
                            status: t.value,
                            value: e
                        })) : _);
                        else {
                            let e = this._def.schema._parseSync({
                                data: r.data,
                                path: r.path,
                                parent: r
                            });
                            if (!E(e)) return _;
                            let n = i.transform(e.value, a);
                            if (n instanceof Promise) throw Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
                            return {
                                status: t.value,
                                value: n
                            }
                        }
                    n.assertNever(i)
                }
            }
            eT.create = (e, t, r) => new eT({
                schema: e,
                typeName: o.ZodEffects,
                effect: t,
                ...O(r)
            }), eT.createWithPreprocess = (e, t, r) => new eT({
                schema: t,
                effect: {
                    type: "preprocess",
                    transform: e
                },
                typeName: o.ZodEffects,
                ...O(r)
            });
            class eE extends I {
                _parse(e) {
                    return this._getType(e) === l.undefined ? C(void 0) : this._def.innerType._parse(e)
                }
                unwrap() {
                    return this._def.innerType
                }
            }
            eE.create = (e, t) => new eE({
                innerType: e,
                typeName: o.ZodOptional,
                ...O(t)
            });
            class eS extends I {
                _parse(e) {
                    return this._getType(e) === l.null ? C(null) : this._def.innerType._parse(e)
                }
                unwrap() {
                    return this._def.innerType
                }
            }
            eS.create = (e, t) => new eS({
                innerType: e,
                typeName: o.ZodNullable,
                ...O(t)
            });
            class eA extends I {
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e), r = t.data;
                    return t.parsedType === l.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
                        data: r,
                        path: t.path,
                        parent: t
                    })
                }
                removeDefault() {
                    return this._def.innerType
                }
            }
            eA.create = (e, t) => new eA({
                innerType: e,
                typeName: o.ZodDefault,
                defaultValue: "function" == typeof t.default ? t.default : () => t.default,
                ...O(t)
            });
            class eR extends I {
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e), r = { ...t,
                        common: { ...t.common,
                            issues: []
                        }
                    }, n = this._def.innerType._parse({
                        data: r.data,
                        path: r.path,
                        parent: { ...r
                        }
                    });
                    return S(n) ? n.then(e => ({
                        status: "valid",
                        value: "valid" === e.status ? e.value : this._def.catchValue({
                            get error() {
                                return new p(r.common.issues)
                            },
                            input: r.data
                        })
                    })) : {
                        status: "valid",
                        value: "valid" === n.status ? n.value : this._def.catchValue({
                            get error() {
                                return new p(r.common.issues)
                            },
                            input: r.data
                        })
                    }
                }
                removeCatch() {
                    return this._def.innerType
                }
            }
            eR.create = (e, t) => new eR({
                innerType: e,
                typeName: o.ZodCatch,
                catchValue: "function" == typeof t.catch ? t.catch : () => t.catch,
                ...O(t)
            });
            class eO extends I {
                _parse(e) {
                    if (this._getType(e) !== l.nan) {
                        let t = this._getOrReturnCtx(e);
                        return w(t, {
                            code: c.invalid_type,
                            expected: l.nan,
                            received: t.parsedType
                        }), _
                    }
                    return {
                        status: "valid",
                        value: e.data
                    }
                }
            }
            eO.create = e => new eO({
                typeName: o.ZodNaN,
                ...O(e)
            });
            let eI = Symbol("zod_brand");
            class eM extends I {
                _parse(e) {
                    let {
                        ctx: t
                    } = this._processInputParams(e), r = t.data;
                    return this._def.type._parse({
                        data: r,
                        path: t.path,
                        parent: t
                    })
                }
                unwrap() {
                    return this._def.type
                }
            }
            class eP extends I {
                _parse(e) {
                    let {
                        status: t,
                        ctx: r
                    } = this._processInputParams(e);
                    if (r.common.async) return (async () => {
                        let e = await this._def.in._parseAsync({
                            data: r.data,
                            path: r.path,
                            parent: r
                        });
                        return "aborted" === e.status ? _ : "dirty" === e.status ? (t.dirty(), x(e.value)) : this._def.out._parseAsync({
                            data: e.value,
                            path: r.path,
                            parent: r
                        })
                    })(); {
                        let e = this._def.in._parseSync({
                            data: r.data,
                            path: r.path,
                            parent: r
                        });
                        return "aborted" === e.status ? _ : "dirty" === e.status ? (t.dirty(), {
                            status: "dirty",
                            value: e.value
                        }) : this._def.out._parseSync({
                            data: e.value,
                            path: r.path,
                            parent: r
                        })
                    }
                }
                static create(e, t) {
                    return new eP({ in: e,
                        out: t,
                        typeName: o.ZodPipeline
                    })
                }
            }
            class eN extends I {
                _parse(e) {
                    let t = this._def.innerType._parse(e),
                        r = e => (E(e) && (e.value = Object.freeze(e.value)), e);
                    return S(t) ? t.then(e => r(e)) : r(t)
                }
                unwrap() {
                    return this._def.innerType
                }
            }

            function eL(e, t) {
                let r = "function" == typeof e ? e(t) : "string" == typeof e ? {
                    message: e
                } : e;
                return "string" == typeof r ? {
                    message: r
                } : r
            }

            function eD(e, t = {}, r) {
                return e ? ei.create().superRefine((n, i) => {
                    let a = e(n);
                    if (a instanceof Promise) return a.then(e => {
                        if (!e) {
                            let e = eL(t, n),
                                a = e.fatal ? ? r ? ? !0;
                            i.addIssue({
                                code: "custom",
                                ...e,
                                fatal: a
                            })
                        }
                    });
                    if (!a) {
                        let e = eL(t, n),
                            a = e.fatal ? ? r ? ? !0;
                        i.addIssue({
                            code: "custom",
                            ...e,
                            fatal: a
                        })
                    }
                }) : ei.create()
            }
            eN.create = (e, t) => new eN({
                innerType: e,
                typeName: o.ZodReadonly,
                ...O(t)
            });
            let ej = {
                object: eu.lazycreate
            };
            ! function(e) {
                e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly"
            }(o || (o = {}));
            let eF = (e, t = {
                    message: `Input not instance of ${e.name}`
                }) => eD(t => t instanceof e, t),
                eZ = q.create,
                ez = X.create,
                eU = eO.create,
                eH = Q.create,
                eB = J.create,
                eW = ee.create,
                eV = et.create,
                e$ = er.create,
                eK = en.create,
                eG = ei.create,
                eY = ea.create,
                eq = eo.create,
                eX = es.create,
                eQ = el.create,
                eJ = eu.create,
                e0 = eu.strictCreate,
                e1 = ec.create,
                e2 = ep.create,
                e3 = ef.create,
                e4 = eh.create,
                e5 = em.create,
                e6 = ev.create,
                e8 = eg.create,
                e9 = ey.create,
                e7 = ew.create,
                te = eb.create,
                tt = ex.create,
                tr = eC.create,
                tn = ek.create,
                ti = eT.create,
                ta = eE.create,
                to = eS.create,
                ts = eT.createWithPreprocess,
                tl = eP.create,
                tu = () => eZ().optional(),
                tc = () => ez().optional(),
                td = () => eB().optional(),
                tp = {
                    string: e => q.create({ ...e,
                        coerce: !0
                    }),
                    number: e => X.create({ ...e,
                        coerce: !0
                    }),
                    boolean: e => J.create({ ...e,
                        coerce: !0
                    }),
                    bigint: e => Q.create({ ...e,
                        coerce: !0
                    }),
                    date: e => ee.create({ ...e,
                        coerce: !0
                    })
                },
                tf = _
        },
        38806: (e, t, r) => {
            "use strict";
            e.exports = r(29429)
        },
        42833: (e, t, r) => {
            "use strict";
            r.d(t, {
                H_: () => tr,
                UC: () => te,
                q7: () => tt,
                VF: () => tn,
                ZL: () => e7,
                bL: () => e8,
                wv: () => ti,
                l9: () => e9
            });
            var n = r(14232),
                i = r(33716),
                a = r(10714),
                o = r(91844),
                s = r(58162),
                l = r(66326),
                u = r(88775),
                c = r(14966),
                d = r(32558),
                p = r(22658),
                f = r(90870),
                h = r(70294),
                m = r(6580),
                v = r(31893),
                g = r(96822),
                y = r(62146),
                w = r(37876),
                b = "rovingFocusGroup.onEntryFocus",
                _ = {
                    bubbles: !1,
                    cancelable: !0
                },
                x = "RovingFocusGroup",
                [C, k, T] = (0, u.N)(x),
                [E, S] = (0, o.A)(x, [T]),
                [A, R] = E(x),
                O = n.forwardRef((e, t) => (0, w.jsx)(C.Provider, {
                    scope: e.__scopeRovingFocusGroup,
                    children: (0, w.jsx)(C.Slot, {
                        scope: e.__scopeRovingFocusGroup,
                        children: (0, w.jsx)(I, { ...e,
                            ref: t
                        })
                    })
                }));
            O.displayName = x;
            var I = n.forwardRef((e, t) => {
                    let {
                        __scopeRovingFocusGroup: r,
                        orientation: o,
                        loop: u = !1,
                        dir: d,
                        currentTabStopId: p,
                        defaultCurrentTabStopId: f,
                        onCurrentTabStopIdChange: h,
                        onEntryFocus: m,
                        preventScrollOnEntryFocus: v = !1,
                        ...g
                    } = e, C = n.useRef(null), T = (0, a.s)(t, C), E = (0, c.jH)(d), [S, R] = (0, s.i)({
                        prop: p,
                        defaultProp: f ? ? null,
                        onChange: h,
                        caller: x
                    }), [O, I] = n.useState(!1), M = (0, y.c)(m), P = k(r), N = n.useRef(!1), [D, j] = n.useState(0);
                    return n.useEffect(() => {
                        let e = C.current;
                        if (e) return e.addEventListener(b, M), () => e.removeEventListener(b, M)
                    }, [M]), (0, w.jsx)(A, {
                        scope: r,
                        orientation: o,
                        dir: E,
                        loop: u,
                        currentTabStopId: S,
                        onItemFocus: n.useCallback(e => R(e), [R]),
                        onItemShiftTab: n.useCallback(() => I(!0), []),
                        onFocusableItemAdd: n.useCallback(() => j(e => e + 1), []),
                        onFocusableItemRemove: n.useCallback(() => j(e => e - 1), []),
                        children: (0, w.jsx)(l.sG.div, {
                            tabIndex: O || 0 === D ? -1 : 0,
                            "data-orientation": o,
                            ...g,
                            ref: T,
                            style: {
                                outline: "none",
                                ...e.style
                            },
                            onMouseDown: (0, i.m)(e.onMouseDown, () => {
                                N.current = !0
                            }),
                            onFocus: (0, i.m)(e.onFocus, e => {
                                let t = !N.current;
                                if (e.target === e.currentTarget && t && !O) {
                                    let t = new CustomEvent(b, _);
                                    if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
                                        let e = P().filter(e => e.focusable);
                                        L([e.find(e => e.active), e.find(e => e.id === S), ...e].filter(Boolean).map(e => e.ref.current), v)
                                    }
                                }
                                N.current = !1
                            }),
                            onBlur: (0, i.m)(e.onBlur, () => I(!1))
                        })
                    })
                }),
                M = "RovingFocusGroupItem",
                P = n.forwardRef((e, t) => {
                    let {
                        __scopeRovingFocusGroup: r,
                        focusable: a = !0,
                        active: o = !1,
                        tabStopId: s,
                        children: u,
                        ...c
                    } = e, d = (0, h.B)(), p = s || d, f = R(M, r), m = f.currentTabStopId === p, v = k(r), {
                        onFocusableItemAdd: g,
                        onFocusableItemRemove: y,
                        currentTabStopId: b
                    } = f;
                    return n.useEffect(() => {
                        if (a) return g(), () => y()
                    }, [a, g, y]), (0, w.jsx)(C.ItemSlot, {
                        scope: r,
                        id: p,
                        focusable: a,
                        active: o,
                        children: (0, w.jsx)(l.sG.span, {
                            tabIndex: m ? 0 : -1,
                            "data-orientation": f.orientation,
                            ...c,
                            ref: t,
                            onMouseDown: (0, i.m)(e.onMouseDown, e => {
                                a ? f.onItemFocus(p) : e.preventDefault()
                            }),
                            onFocus: (0, i.m)(e.onFocus, () => f.onItemFocus(p)),
                            onKeyDown: (0, i.m)(e.onKeyDown, e => {
                                if ("Tab" === e.key && e.shiftKey) return void f.onItemShiftTab();
                                if (e.target !== e.currentTarget) return;
                                let t = function(e, t, r) {
                                    var n;
                                    let i = (n = e.key, "rtl" !== r ? n : "ArrowLeft" === n ? "ArrowRight" : "ArrowRight" === n ? "ArrowLeft" : n);
                                    if (!("vertical" === t && ["ArrowLeft", "ArrowRight"].includes(i)) && !("horizontal" === t && ["ArrowUp", "ArrowDown"].includes(i))) return N[i]
                                }(e, f.orientation, f.dir);
                                if (void 0 !== t) {
                                    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                                    e.preventDefault();
                                    let r = v().filter(e => e.focusable).map(e => e.ref.current);
                                    if ("last" === t) r.reverse();
                                    else if ("prev" === t || "next" === t) {
                                        "prev" === t && r.reverse();
                                        let n = r.indexOf(e.currentTarget);
                                        r = f.loop ? function(e, t) {
                                            return e.map((r, n) => e[(t + n) % e.length])
                                        }(r, n + 1) : r.slice(n + 1)
                                    }
                                    setTimeout(() => L(r))
                                }
                            }),
                            children: "function" == typeof u ? u({
                                isCurrentTabStop: m,
                                hasTabStop: null != b
                            }) : u
                        })
                    })
                });
            P.displayName = M;
            var N = {
                ArrowLeft: "prev",
                ArrowUp: "prev",
                ArrowRight: "next",
                ArrowDown: "next",
                PageUp: "first",
                Home: "first",
                PageDown: "last",
                End: "last"
            };

            function L(e, t = !1) {
                let r = document.activeElement;
                for (let n of e)
                    if (n === r || (n.focus({
                            preventScroll: t
                        }), document.activeElement !== r)) return
            }
            var D = r(82987),
                j = r(94769),
                F = r(71750),
                Z = ["Enter", " "],
                z = ["ArrowUp", "PageDown", "End"],
                U = ["ArrowDown", "PageUp", "Home", ...z],
                H = {
                    ltr: [...Z, "ArrowRight"],
                    rtl: [...Z, "ArrowLeft"]
                },
                B = {
                    ltr: ["ArrowLeft"],
                    rtl: ["ArrowRight"]
                },
                W = "Menu",
                [V, $, K] = (0, u.N)(W),
                [G, Y] = (0, o.A)(W, [K, m.Bk, S]),
                q = (0, m.Bk)(),
                X = S(),
                [Q, J] = G(W),
                [ee, et] = G(W),
                er = e => {
                    let {
                        __scopeMenu: t,
                        open: r = !1,
                        children: i,
                        dir: a,
                        onOpenChange: o,
                        modal: s = !0
                    } = e, l = q(t), [u, d] = n.useState(null), p = n.useRef(!1), f = (0, y.c)(o), h = (0, c.jH)(a);
                    return n.useEffect(() => {
                        let e = () => {
                                p.current = !0, document.addEventListener("pointerdown", t, {
                                    capture: !0,
                                    once: !0
                                }), document.addEventListener("pointermove", t, {
                                    capture: !0,
                                    once: !0
                                })
                            },
                            t = () => p.current = !1;
                        return document.addEventListener("keydown", e, {
                            capture: !0
                        }), () => {
                            document.removeEventListener("keydown", e, {
                                capture: !0
                            }), document.removeEventListener("pointerdown", t, {
                                capture: !0
                            }), document.removeEventListener("pointermove", t, {
                                capture: !0
                            })
                        }
                    }, []), (0, w.jsx)(m.bL, { ...l,
                        children: (0, w.jsx)(Q, {
                            scope: t,
                            open: r,
                            onOpenChange: f,
                            content: u,
                            onContentChange: d,
                            children: (0, w.jsx)(ee, {
                                scope: t,
                                onClose: n.useCallback(() => f(!1), [f]),
                                isUsingKeyboardRef: p,
                                dir: h,
                                modal: s,
                                children: i
                            })
                        })
                    })
                };
            er.displayName = W;
            var en = n.forwardRef((e, t) => {
                let {
                    __scopeMenu: r,
                    ...n
                } = e, i = q(r);
                return (0, w.jsx)(m.Mz, { ...i,
                    ...n,
                    ref: t
                })
            });
            en.displayName = "MenuAnchor";
            var ei = "MenuPortal",
                [ea, eo] = G(ei, {
                    forceMount: void 0
                }),
                es = e => {
                    let {
                        __scopeMenu: t,
                        forceMount: r,
                        children: n,
                        container: i
                    } = e, a = J(ei, t);
                    return (0, w.jsx)(ea, {
                        scope: t,
                        forceMount: r,
                        children: (0, w.jsx)(g.C, {
                            present: r || a.open,
                            children: (0, w.jsx)(v.Z, {
                                asChild: !0,
                                container: i,
                                children: n
                            })
                        })
                    })
                };
            es.displayName = ei;
            var el = "MenuContent",
                [eu, ec] = G(el),
                ed = n.forwardRef((e, t) => {
                    let r = eo(el, e.__scopeMenu),
                        {
                            forceMount: n = r.forceMount,
                            ...i
                        } = e,
                        a = J(el, e.__scopeMenu),
                        o = et(el, e.__scopeMenu);
                    return (0, w.jsx)(V.Provider, {
                        scope: e.__scopeMenu,
                        children: (0, w.jsx)(g.C, {
                            present: n || a.open,
                            children: (0, w.jsx)(V.Slot, {
                                scope: e.__scopeMenu,
                                children: o.modal ? (0, w.jsx)(ep, { ...i,
                                    ref: t
                                }) : (0, w.jsx)(ef, { ...i,
                                    ref: t
                                })
                            })
                        })
                    })
                }),
                ep = n.forwardRef((e, t) => {
                    let r = J(el, e.__scopeMenu),
                        o = n.useRef(null),
                        s = (0, a.s)(t, o);
                    return n.useEffect(() => {
                        let e = o.current;
                        if (e) return (0, j.Eq)(e)
                    }, []), (0, w.jsx)(em, { ...e,
                        ref: s,
                        trapFocus: r.open,
                        disableOutsidePointerEvents: r.open,
                        disableOutsideScroll: !0,
                        onFocusOutside: (0, i.m)(e.onFocusOutside, e => e.preventDefault(), {
                            checkForDefaultPrevented: !1
                        }),
                        onDismiss: () => r.onOpenChange(!1)
                    })
                }),
                ef = n.forwardRef((e, t) => {
                    let r = J(el, e.__scopeMenu);
                    return (0, w.jsx)(em, { ...e,
                        ref: t,
                        trapFocus: !1,
                        disableOutsidePointerEvents: !1,
                        disableOutsideScroll: !1,
                        onDismiss: () => r.onOpenChange(!1)
                    })
                }),
                eh = (0, D.TL)("MenuContent.ScrollLock"),
                em = n.forwardRef((e, t) => {
                    let {
                        __scopeMenu: r,
                        loop: o = !1,
                        trapFocus: s,
                        onOpenAutoFocus: l,
                        onCloseAutoFocus: u,
                        disableOutsidePointerEvents: c,
                        onEntryFocus: h,
                        onEscapeKeyDown: v,
                        onPointerDownOutside: g,
                        onFocusOutside: y,
                        onInteractOutside: b,
                        onDismiss: _,
                        disableOutsideScroll: x,
                        ...C
                    } = e, k = J(el, r), T = et(el, r), E = q(r), S = X(r), A = $(r), [R, I] = n.useState(null), M = n.useRef(null), P = (0, a.s)(t, M, k.onContentChange), N = n.useRef(0), L = n.useRef(""), D = n.useRef(0), j = n.useRef(null), Z = n.useRef("right"), H = n.useRef(0), B = x ? F.A : n.Fragment, W = e => {
                        let t = L.current + e,
                            r = A().filter(e => !e.disabled),
                            n = document.activeElement,
                            i = r.find(e => e.ref.current === n) ? .textValue,
                            a = function(e, t, r) {
                                var n;
                                let i = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t,
                                    a = r ? e.indexOf(r) : -1,
                                    o = (n = Math.max(a, 0), e.map((t, r) => e[(n + r) % e.length]));
                                1 === i.length && (o = o.filter(e => e !== r));
                                let s = o.find(e => e.toLowerCase().startsWith(i.toLowerCase()));
                                return s !== r ? s : void 0
                            }(r.map(e => e.textValue), t, i),
                            o = r.find(e => e.textValue === a) ? .ref.current;
                        ! function e(t) {
                            L.current = t, window.clearTimeout(N.current), "" !== t && (N.current = window.setTimeout(() => e(""), 1e3))
                        }(t), o && setTimeout(() => o.focus())
                    };
                    n.useEffect(() => () => window.clearTimeout(N.current), []), (0, p.Oh)();
                    let V = n.useCallback(e => Z.current === j.current ? .side && function(e, t) {
                        return !!t && function(e, t) {
                            let {
                                x: r,
                                y: n
                            } = e, i = !1;
                            for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
                                let o = t[e],
                                    s = t[a],
                                    l = o.x,
                                    u = o.y,
                                    c = s.x,
                                    d = s.y;
                                u > n != d > n && r < (c - l) * (n - u) / (d - u) + l && (i = !i)
                            }
                            return i
                        }({
                            x: e.clientX,
                            y: e.clientY
                        }, t)
                    }(e, j.current ? .area), []);
                    return (0, w.jsx)(eu, {
                        scope: r,
                        searchRef: L,
                        onItemEnter: n.useCallback(e => {
                            V(e) && e.preventDefault()
                        }, [V]),
                        onItemLeave: n.useCallback(e => {
                            V(e) || (M.current ? .focus(), I(null))
                        }, [V]),
                        onTriggerLeave: n.useCallback(e => {
                            V(e) && e.preventDefault()
                        }, [V]),
                        pointerGraceTimerRef: D,
                        onPointerGraceIntentChange: n.useCallback(e => {
                            j.current = e
                        }, []),
                        children: (0, w.jsx)(B, { ...x ? {
                                as: eh,
                                allowPinchZoom: !0
                            } : void 0,
                            children: (0, w.jsx)(f.n, {
                                asChild: !0,
                                trapped: s,
                                onMountAutoFocus: (0, i.m)(l, e => {
                                    e.preventDefault(), M.current ? .focus({
                                        preventScroll: !0
                                    })
                                }),
                                onUnmountAutoFocus: u,
                                children: (0, w.jsx)(d.qW, {
                                    asChild: !0,
                                    disableOutsidePointerEvents: c,
                                    onEscapeKeyDown: v,
                                    onPointerDownOutside: g,
                                    onFocusOutside: y,
                                    onInteractOutside: b,
                                    onDismiss: _,
                                    children: (0, w.jsx)(O, {
                                        asChild: !0,
                                        ...S,
                                        dir: T.dir,
                                        orientation: "vertical",
                                        loop: o,
                                        currentTabStopId: R,
                                        onCurrentTabStopIdChange: I,
                                        onEntryFocus: (0, i.m)(h, e => {
                                            T.isUsingKeyboardRef.current || e.preventDefault()
                                        }),
                                        preventScrollOnEntryFocus: !0,
                                        children: (0, w.jsx)(m.UC, {
                                            role: "menu",
                                            "aria-orientation": "vertical",
                                            "data-state": eU(k.open),
                                            "data-radix-menu-content": "",
                                            dir: T.dir,
                                            ...E,
                                            ...C,
                                            ref: P,
                                            style: {
                                                outline: "none",
                                                ...C.style
                                            },
                                            onKeyDown: (0, i.m)(C.onKeyDown, e => {
                                                let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget,
                                                    r = e.ctrlKey || e.altKey || e.metaKey,
                                                    n = 1 === e.key.length;
                                                t && ("Tab" === e.key && e.preventDefault(), !r && n && W(e.key));
                                                let i = M.current;
                                                if (e.target !== i || !U.includes(e.key)) return;
                                                e.preventDefault();
                                                let a = A().filter(e => !e.disabled).map(e => e.ref.current);
                                                z.includes(e.key) && a.reverse(),
                                                    function(e) {
                                                        let t = document.activeElement;
                                                        for (let r of e)
                                                            if (r === t || (r.focus(), document.activeElement !== t)) return
                                                    }(a)
                                            }),
                                            onBlur: (0, i.m)(e.onBlur, e => {
                                                e.currentTarget.contains(e.target) || (window.clearTimeout(N.current), L.current = "")
                                            }),
                                            onPointerMove: (0, i.m)(e.onPointerMove, eW(e => {
                                                let t = e.target,
                                                    r = H.current !== e.clientX;
                                                e.currentTarget.contains(t) && r && (Z.current = e.clientX > H.current ? "right" : "left", H.current = e.clientX)
                                            }))
                                        })
                                    })
                                })
                            })
                        })
                    })
                });
            ed.displayName = el;
            var ev = n.forwardRef((e, t) => {
                let {
                    __scopeMenu: r,
                    ...n
                } = e;
                return (0, w.jsx)(l.sG.div, {
                    role: "group",
                    ...n,
                    ref: t
                })
            });
            ev.displayName = "MenuGroup";
            var eg = n.forwardRef((e, t) => {
                let {
                    __scopeMenu: r,
                    ...n
                } = e;
                return (0, w.jsx)(l.sG.div, { ...n,
                    ref: t
                })
            });
            eg.displayName = "MenuLabel";
            var ey = "MenuItem",
                ew = "menu.itemSelect",
                eb = n.forwardRef((e, t) => {
                    let {
                        disabled: r = !1,
                        onSelect: o,
                        ...s
                    } = e, u = n.useRef(null), c = et(ey, e.__scopeMenu), d = ec(ey, e.__scopeMenu), p = (0, a.s)(t, u), f = n.useRef(!1);
                    return (0, w.jsx)(e_, { ...s,
                        ref: p,
                        disabled: r,
                        onClick: (0, i.m)(e.onClick, () => {
                            let e = u.current;
                            if (!r && e) {
                                let t = new CustomEvent(ew, {
                                    bubbles: !0,
                                    cancelable: !0
                                });
                                e.addEventListener(ew, e => o ? .(e), {
                                    once: !0
                                }), (0, l.hO)(e, t), t.defaultPrevented ? f.current = !1 : c.onClose()
                            }
                        }),
                        onPointerDown: t => {
                            e.onPointerDown ? .(t), f.current = !0
                        },
                        onPointerUp: (0, i.m)(e.onPointerUp, e => {
                            f.current || e.currentTarget ? .click()
                        }),
                        onKeyDown: (0, i.m)(e.onKeyDown, e => {
                            let t = "" !== d.searchRef.current;
                            r || t && " " === e.key || Z.includes(e.key) && (e.currentTarget.click(), e.preventDefault())
                        })
                    })
                });
            eb.displayName = ey;
            var e_ = n.forwardRef((e, t) => {
                    let {
                        __scopeMenu: r,
                        disabled: o = !1,
                        textValue: s,
                        ...u
                    } = e, c = ec(ey, r), d = X(r), p = n.useRef(null), f = (0, a.s)(t, p), [h, m] = n.useState(!1), [v, g] = n.useState("");
                    return n.useEffect(() => {
                        let e = p.current;
                        e && g((e.textContent ? ? "").trim())
                    }, [u.children]), (0, w.jsx)(V.ItemSlot, {
                        scope: r,
                        disabled: o,
                        textValue: s ? ? v,
                        children: (0, w.jsx)(P, {
                            asChild: !0,
                            ...d,
                            focusable: !o,
                            children: (0, w.jsx)(l.sG.div, {
                                role: "menuitem",
                                "data-highlighted": h ? "" : void 0,
                                "aria-disabled": o || void 0,
                                "data-disabled": o ? "" : void 0,
                                ...u,
                                ref: f,
                                onPointerMove: (0, i.m)(e.onPointerMove, eW(e => {
                                    o ? c.onItemLeave(e) : (c.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({
                                        preventScroll: !0
                                    }))
                                })),
                                onPointerLeave: (0, i.m)(e.onPointerLeave, eW(e => c.onItemLeave(e))),
                                onFocus: (0, i.m)(e.onFocus, () => m(!0)),
                                onBlur: (0, i.m)(e.onBlur, () => m(!1))
                            })
                        })
                    })
                }),
                ex = n.forwardRef((e, t) => {
                    let {
                        checked: r = !1,
                        onCheckedChange: n,
                        ...a
                    } = e;
                    return (0, w.jsx)(eO, {
                        scope: e.__scopeMenu,
                        checked: r,
                        children: (0, w.jsx)(eb, {
                            role: "menuitemcheckbox",
                            "aria-checked": eH(r) ? "mixed" : r,
                            ...a,
                            ref: t,
                            "data-state": eB(r),
                            onSelect: (0, i.m)(a.onSelect, () => n ? .(!!eH(r) || !r), {
                                checkForDefaultPrevented: !1
                            })
                        })
                    })
                });
            ex.displayName = "MenuCheckboxItem";
            var eC = "MenuRadioGroup",
                [ek, eT] = G(eC, {
                    value: void 0,
                    onValueChange: () => {}
                }),
                eE = n.forwardRef((e, t) => {
                    let {
                        value: r,
                        onValueChange: n,
                        ...i
                    } = e, a = (0, y.c)(n);
                    return (0, w.jsx)(ek, {
                        scope: e.__scopeMenu,
                        value: r,
                        onValueChange: a,
                        children: (0, w.jsx)(ev, { ...i,
                            ref: t
                        })
                    })
                });
            eE.displayName = eC;
            var eS = "MenuRadioItem",
                eA = n.forwardRef((e, t) => {
                    let {
                        value: r,
                        ...n
                    } = e, a = eT(eS, e.__scopeMenu), o = r === a.value;
                    return (0, w.jsx)(eO, {
                        scope: e.__scopeMenu,
                        checked: o,
                        children: (0, w.jsx)(eb, {
                            role: "menuitemradio",
                            "aria-checked": o,
                            ...n,
                            ref: t,
                            "data-state": eB(o),
                            onSelect: (0, i.m)(n.onSelect, () => a.onValueChange ? .(r), {
                                checkForDefaultPrevented: !1
                            })
                        })
                    })
                });
            eA.displayName = eS;
            var eR = "MenuItemIndicator",
                [eO, eI] = G(eR, {
                    checked: !1
                }),
                eM = n.forwardRef((e, t) => {
                    let {
                        __scopeMenu: r,
                        forceMount: n,
                        ...i
                    } = e, a = eI(eR, r);
                    return (0, w.jsx)(g.C, {
                        present: n || eH(a.checked) || !0 === a.checked,
                        children: (0, w.jsx)(l.sG.span, { ...i,
                            ref: t,
                            "data-state": eB(a.checked)
                        })
                    })
                });
            eM.displayName = eR;
            var eP = n.forwardRef((e, t) => {
                let {
                    __scopeMenu: r,
                    ...n
                } = e;
                return (0, w.jsx)(l.sG.div, {
                    role: "separator",
                    "aria-orientation": "horizontal",
                    ...n,
                    ref: t
                })
            });
            eP.displayName = "MenuSeparator";
            var eN = n.forwardRef((e, t) => {
                let {
                    __scopeMenu: r,
                    ...n
                } = e, i = q(r);
                return (0, w.jsx)(m.i3, { ...i,
                    ...n,
                    ref: t
                })
            });
            eN.displayName = "MenuArrow";
            var [eL, eD] = G("MenuSub"), ej = "MenuSubTrigger", eF = n.forwardRef((e, t) => {
                let r = J(ej, e.__scopeMenu),
                    o = et(ej, e.__scopeMenu),
                    s = eD(ej, e.__scopeMenu),
                    l = ec(ej, e.__scopeMenu),
                    u = n.useRef(null),
                    {
                        pointerGraceTimerRef: c,
                        onPointerGraceIntentChange: d
                    } = l,
                    p = {
                        __scopeMenu: e.__scopeMenu
                    },
                    f = n.useCallback(() => {
                        u.current && window.clearTimeout(u.current), u.current = null
                    }, []);
                return n.useEffect(() => f, [f]), n.useEffect(() => {
                    let e = c.current;
                    return () => {
                        window.clearTimeout(e), d(null)
                    }
                }, [c, d]), (0, w.jsx)(en, {
                    asChild: !0,
                    ...p,
                    children: (0, w.jsx)(e_, {
                        id: s.triggerId,
                        "aria-haspopup": "menu",
                        "aria-expanded": r.open,
                        "aria-controls": s.contentId,
                        "data-state": eU(r.open),
                        ...e,
                        ref: (0, a.t)(t, s.onTriggerChange),
                        onClick: t => {
                            e.onClick ? .(t), e.disabled || t.defaultPrevented || (t.currentTarget.focus(), r.open || r.onOpenChange(!0))
                        },
                        onPointerMove: (0, i.m)(e.onPointerMove, eW(t => {
                            l.onItemEnter(t), !t.defaultPrevented && (e.disabled || r.open || u.current || (l.onPointerGraceIntentChange(null), u.current = window.setTimeout(() => {
                                r.onOpenChange(!0), f()
                            }, 100)))
                        })),
                        onPointerLeave: (0, i.m)(e.onPointerLeave, eW(e => {
                            f();
                            let t = r.content ? .getBoundingClientRect();
                            if (t) {
                                let n = r.content ? .dataset.side,
                                    i = "right" === n,
                                    a = t[i ? "left" : "right"],
                                    o = t[i ? "right" : "left"];
                                l.onPointerGraceIntentChange({
                                    area: [{
                                        x: e.clientX + (i ? -5 : 5),
                                        y: e.clientY
                                    }, {
                                        x: a,
                                        y: t.top
                                    }, {
                                        x: o,
                                        y: t.top
                                    }, {
                                        x: o,
                                        y: t.bottom
                                    }, {
                                        x: a,
                                        y: t.bottom
                                    }],
                                    side: n
                                }), window.clearTimeout(c.current), c.current = window.setTimeout(() => l.onPointerGraceIntentChange(null), 300)
                            } else {
                                if (l.onTriggerLeave(e), e.defaultPrevented) return;
                                l.onPointerGraceIntentChange(null)
                            }
                        })),
                        onKeyDown: (0, i.m)(e.onKeyDown, t => {
                            let n = "" !== l.searchRef.current;
                            e.disabled || n && " " === t.key || H[o.dir].includes(t.key) && (r.onOpenChange(!0), r.content ? .focus(), t.preventDefault())
                        })
                    })
                })
            });
            eF.displayName = ej;
            var eZ = "MenuSubContent",
                ez = n.forwardRef((e, t) => {
                    let r = eo(el, e.__scopeMenu),
                        {
                            forceMount: o = r.forceMount,
                            ...s
                        } = e,
                        l = J(el, e.__scopeMenu),
                        u = et(el, e.__scopeMenu),
                        c = eD(eZ, e.__scopeMenu),
                        d = n.useRef(null),
                        p = (0, a.s)(t, d);
                    return (0, w.jsx)(V.Provider, {
                        scope: e.__scopeMenu,
                        children: (0, w.jsx)(g.C, {
                            present: o || l.open,
                            children: (0, w.jsx)(V.Slot, {
                                scope: e.__scopeMenu,
                                children: (0, w.jsx)(em, {
                                    id: c.contentId,
                                    "aria-labelledby": c.triggerId,
                                    ...s,
                                    ref: p,
                                    align: "start",
                                    side: "rtl" === u.dir ? "left" : "right",
                                    disableOutsidePointerEvents: !1,
                                    disableOutsideScroll: !1,
                                    trapFocus: !1,
                                    onOpenAutoFocus: e => {
                                        u.isUsingKeyboardRef.current && d.current ? .focus(), e.preventDefault()
                                    },
                                    onCloseAutoFocus: e => e.preventDefault(),
                                    onFocusOutside: (0, i.m)(e.onFocusOutside, e => {
                                        e.target !== c.trigger && l.onOpenChange(!1)
                                    }),
                                    onEscapeKeyDown: (0, i.m)(e.onEscapeKeyDown, e => {
                                        u.onClose(), e.preventDefault()
                                    }),
                                    onKeyDown: (0, i.m)(e.onKeyDown, e => {
                                        let t = e.currentTarget.contains(e.target),
                                            r = B[u.dir].includes(e.key);
                                        t && r && (l.onOpenChange(!1), c.trigger ? .focus(), e.preventDefault())
                                    })
                                })
                            })
                        })
                    })
                });

            function eU(e) {
                return e ? "open" : "closed"
            }

            function eH(e) {
                return "indeterminate" === e
            }

            function eB(e) {
                return eH(e) ? "indeterminate" : e ? "checked" : "unchecked"
            }

            function eW(e) {
                return t => "mouse" === t.pointerType ? e(t) : void 0
            }
            ez.displayName = eZ;
            var eV = "DropdownMenu",
                [e$, eK] = (0, o.A)(eV, [Y]),
                eG = Y(),
                [eY, eq] = e$(eV),
                eX = e => {
                    let {
                        __scopeDropdownMenu: t,
                        children: r,
                        dir: i,
                        open: a,
                        defaultOpen: o,
                        onOpenChange: l,
                        modal: u = !0
                    } = e, c = eG(t), d = n.useRef(null), [p, f] = (0, s.i)({
                        prop: a,
                        defaultProp: o ? ? !1,
                        onChange: l,
                        caller: eV
                    });
                    return (0, w.jsx)(eY, {
                        scope: t,
                        triggerId: (0, h.B)(),
                        triggerRef: d,
                        contentId: (0, h.B)(),
                        open: p,
                        onOpenChange: f,
                        onOpenToggle: n.useCallback(() => f(e => !e), [f]),
                        modal: u,
                        children: (0, w.jsx)(er, { ...c,
                            open: p,
                            onOpenChange: f,
                            dir: i,
                            modal: u,
                            children: r
                        })
                    })
                };
            eX.displayName = eV;
            var eQ = "DropdownMenuTrigger",
                eJ = n.forwardRef((e, t) => {
                    let {
                        __scopeDropdownMenu: r,
                        disabled: n = !1,
                        ...o
                    } = e, s = eq(eQ, r), u = eG(r);
                    return (0, w.jsx)(en, {
                        asChild: !0,
                        ...u,
                        children: (0, w.jsx)(l.sG.button, {
                            type: "button",
                            id: s.triggerId,
                            "aria-haspopup": "menu",
                            "aria-expanded": s.open,
                            "aria-controls": s.open ? s.contentId : void 0,
                            "data-state": s.open ? "open" : "closed",
                            "data-disabled": n ? "" : void 0,
                            disabled: n,
                            ...o,
                            ref: (0, a.t)(t, s.triggerRef),
                            onPointerDown: (0, i.m)(e.onPointerDown, e => {
                                !n && 0 === e.button && !1 === e.ctrlKey && (s.onOpenToggle(), s.open || e.preventDefault())
                            }),
                            onKeyDown: (0, i.m)(e.onKeyDown, e => {
                                !n && (["Enter", " "].includes(e.key) && s.onOpenToggle(), "ArrowDown" === e.key && s.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(e.key) && e.preventDefault())
                            })
                        })
                    })
                });
            eJ.displayName = eQ;
            var e0 = e => {
                let {
                    __scopeDropdownMenu: t,
                    ...r
                } = e, n = eG(t);
                return (0, w.jsx)(es, { ...n,
                    ...r
                })
            };
            e0.displayName = "DropdownMenuPortal";
            var e1 = "DropdownMenuContent",
                e2 = n.forwardRef((e, t) => {
                    let {
                        __scopeDropdownMenu: r,
                        ...a
                    } = e, o = eq(e1, r), s = eG(r), l = n.useRef(!1);
                    return (0, w.jsx)(ed, {
                        id: o.contentId,
                        "aria-labelledby": o.triggerId,
                        ...s,
                        ...a,
                        ref: t,
                        onCloseAutoFocus: (0, i.m)(e.onCloseAutoFocus, e => {
                            l.current || o.triggerRef.current ? .focus(), l.current = !1, e.preventDefault()
                        }),
                        onInteractOutside: (0, i.m)(e.onInteractOutside, e => {
                            let t = e.detail.originalEvent,
                                r = 0 === t.button && !0 === t.ctrlKey,
                                n = 2 === t.button || r;
                            (!o.modal || n) && (l.current = !0)
                        }),
                        style: { ...e.style,
                            "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
                            "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
                            "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
                            "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
                            "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
                        }
                    })
                });
            e2.displayName = e1, n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(ev, { ...i,
                    ...n,
                    ref: t
                })
            }).displayName = "DropdownMenuGroup", n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eg, { ...i,
                    ...n,
                    ref: t
                })
            }).displayName = "DropdownMenuLabel";
            var e3 = n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eb, { ...i,
                    ...n,
                    ref: t
                })
            });
            e3.displayName = "DropdownMenuItem";
            var e4 = n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(ex, { ...i,
                    ...n,
                    ref: t
                })
            });
            e4.displayName = "DropdownMenuCheckboxItem", n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eE, { ...i,
                    ...n,
                    ref: t
                })
            }).displayName = "DropdownMenuRadioGroup", n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eA, { ...i,
                    ...n,
                    ref: t
                })
            }).displayName = "DropdownMenuRadioItem";
            var e5 = n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eM, { ...i,
                    ...n,
                    ref: t
                })
            });
            e5.displayName = "DropdownMenuItemIndicator";
            var e6 = n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eP, { ...i,
                    ...n,
                    ref: t
                })
            });
            e6.displayName = "DropdownMenuSeparator", n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eN, { ...i,
                    ...n,
                    ref: t
                })
            }).displayName = "DropdownMenuArrow", n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(eF, { ...i,
                    ...n,
                    ref: t
                })
            }).displayName = "DropdownMenuSubTrigger", n.forwardRef((e, t) => {
                let {
                    __scopeDropdownMenu: r,
                    ...n
                } = e, i = eG(r);
                return (0, w.jsx)(ez, { ...i,
                    ...n,
                    ref: t,
                    style: { ...e.style,
                        "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
                        "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
                        "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
                        "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
                        "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
                    }
                })
            }).displayName = "DropdownMenuSubContent";
            var e8 = eX,
                e9 = eJ,
                e7 = e0,
                te = e2,
                tt = e3,
                tr = e4,
                tn = e5,
                ti = e6
        },
        48744: (e, t, r) => {
            "use strict";
            var n = r(14232),
                i = r(76786),
                a = "function" == typeof Object.is ? Object.is : function(e, t) {
                    return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
                },
                o = i.useSyncExternalStore,
                s = n.useRef,
                l = n.useEffect,
                u = n.useMemo,
                c = n.useDebugValue;
            t.useSyncExternalStoreWithSelector = function(e, t, r, n, i) {
                var d = s(null);
                if (null === d.current) {
                    var p = {
                        hasValue: !1,
                        value: null
                    };
                    d.current = p
                } else p = d.current;
                var f = o(e, (d = u(function() {
                    function e(e) {
                        if (!l) {
                            if (l = !0, o = e, e = n(e), void 0 !== i && p.hasValue) {
                                var t = p.value;
                                if (i(t, e)) return s = t
                            }
                            return s = e
                        }
                        if (t = s, a(o, e)) return t;
                        var r = n(e);
                        return void 0 !== i && i(t, r) ? t : (o = e, s = r)
                    }
                    var o, s, l = !1,
                        u = void 0 === r ? null : r;
                    return [function() {
                        return e(t())
                    }, null === u ? void 0 : function() {
                        return e(u())
                    }]
                }, [t, r, n, i]))[0], d[1]);
                return l(function() {
                    p.hasValue = !0, p.value = f
                }, [f]), c(f), f
            }
        },
        50207: (e, t, r) => {
            "use strict";
            var n = r(14232),
                i = "function" == typeof Object.is ? Object.is : function(e, t) {
                    return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t
                },
                a = n.useState,
                o = n.useEffect,
                s = n.useLayoutEffect,
                l = n.useDebugValue;

            function u(e) {
                var t = e.getSnapshot;
                e = e.value;
                try {
                    var r = t();
                    return !i(e, r)
                } catch (e) {
                    return !0
                }
            }
            var c = "undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(e, t) {
                return t()
            } : function(e, t) {
                var r = t(),
                    n = a({
                        inst: {
                            value: r,
                            getSnapshot: t
                        }
                    }),
                    i = n[0].inst,
                    c = n[1];
                return s(function() {
                    i.value = r, i.getSnapshot = t, u(i) && c({
                        inst: i
                    })
                }, [e, r, t]), o(function() {
                    return u(i) && c({
                        inst: i
                    }), e(function() {
                        u(i) && c({
                            inst: i
                        })
                    })
                }, [e]), l(r), r
            };
            t.useSyncExternalStore = void 0 !== n.useSyncExternalStore ? n.useSyncExternalStore : c
        },
        54110: (e, t, r) => {
            "use strict";
            r.d(t, {
                I: () => S
            });
            var n = r(15154),
                i = r(68941),
                a = r(1860),
                o = r(29382),
                s = r(64650);
            class l extends o.Q {
                constructor(e, t) {
                    super(), this.client = e, this.options = t, this.trackedProps = new Set, this.selectError = null, this.bindMethods(), this.setOptions(t)
                }
                bindMethods() {
                    this.remove = this.remove.bind(this), this.refetch = this.refetch.bind(this)
                }
                onSubscribe() {
                    1 === this.listeners.size && (this.currentQuery.addObserver(this), u(this.currentQuery, this.options) && this.executeFetch(), this.updateTimers())
                }
                onUnsubscribe() {
                    this.hasListeners() || this.destroy()
                }
                shouldFetchOnReconnect() {
                    return c(this.currentQuery, this.options, this.options.refetchOnReconnect)
                }
                shouldFetchOnWindowFocus() {
                    return c(this.currentQuery, this.options, this.options.refetchOnWindowFocus)
                }
                destroy() {
                    this.listeners = new Set, this.clearStaleTimeout(), this.clearRefetchInterval(), this.currentQuery.removeObserver(this)
                }
                setOptions(e, t) {
                    let r = this.options,
                        i = this.currentQuery;
                    if (this.options = this.client.defaultQueryOptions(e), (0, n.f8)(r, this.options) || this.client.getQueryCache().notify({
                            type: "observerOptionsUpdated",
                            query: this.currentQuery,
                            observer: this
                        }), void 0 !== this.options.enabled && "boolean" != typeof this.options.enabled) throw Error("Expected enabled to be a boolean");
                    this.options.queryKey || (this.options.queryKey = r.queryKey), this.updateQuery();
                    let a = this.hasListeners();
                    a && d(this.currentQuery, i, this.options, r) && this.executeFetch(), this.updateResult(t), a && (this.currentQuery !== i || this.options.enabled !== r.enabled || this.options.staleTime !== r.staleTime) && this.updateStaleTimeout();
                    let o = this.computeRefetchInterval();
                    a && (this.currentQuery !== i || this.options.enabled !== r.enabled || o !== this.currentRefetchInterval) && this.updateRefetchInterval(o)
                }
                getOptimisticResult(e) {
                    var t, r, i;
                    let a = this.client.getQueryCache().build(this.client, e),
                        o = this.createResult(a, e);
                    return t = this, r = o, (i = e).keepPreviousData || (void 0 !== i.placeholderData ? !r.isPlaceholderData : (0, n.f8)(t.getCurrentResult(), r)) || (this.currentResult = o, this.currentResultOptions = this.options, this.currentResultState = this.currentQuery.state), o
                }
                getCurrentResult() {
                    return this.currentResult
                }
                trackResult(e) {
                    let t = {};
                    return Object.keys(e).forEach(r => {
                        Object.defineProperty(t, r, {
                            configurable: !1,
                            enumerable: !0,
                            get: () => (this.trackedProps.add(r), e[r])
                        })
                    }), t
                }
                getCurrentQuery() {
                    return this.currentQuery
                }
                remove() {
                    this.client.getQueryCache().remove(this.currentQuery)
                }
                refetch({
                    refetchPage: e,
                    ...t
                } = {}) {
                    return this.fetch({ ...t,
                        meta: {
                            refetchPage: e
                        }
                    })
                }
                fetchOptimistic(e) {
                    let t = this.client.defaultQueryOptions(e),
                        r = this.client.getQueryCache().build(this.client, t);
                    return r.isFetchingOptimistic = !0, r.fetch().then(() => this.createResult(r, t))
                }
                fetch(e) {
                    var t;
                    return this.executeFetch({ ...e,
                        cancelRefetch: null == (t = e.cancelRefetch) || t
                    }).then(() => (this.updateResult(), this.currentResult))
                }
                executeFetch(e) {
                    this.updateQuery();
                    let t = this.currentQuery.fetch(this.options, e);
                    return null != e && e.throwOnError || (t = t.catch(n.lQ)), t
                }
                updateStaleTimeout() {
                    if (this.clearStaleTimeout(), n.S$ || this.currentResult.isStale || !(0, n.gn)(this.options.staleTime)) return;
                    let e = (0, n.j3)(this.currentResult.dataUpdatedAt, this.options.staleTime);
                    this.staleTimeoutId = setTimeout(() => {
                        this.currentResult.isStale || this.updateResult()
                    }, e + 1)
                }
                computeRefetchInterval() {
                    var e;
                    return "function" == typeof this.options.refetchInterval ? this.options.refetchInterval(this.currentResult.data, this.currentQuery) : null != (e = this.options.refetchInterval) && e
                }
                updateRefetchInterval(e) {
                    this.clearRefetchInterval(), this.currentRefetchInterval = e, !n.S$ && !1 !== this.options.enabled && (0, n.gn)(this.currentRefetchInterval) && 0 !== this.currentRefetchInterval && (this.refetchIntervalId = setInterval(() => {
                        (this.options.refetchIntervalInBackground || a.m.isFocused()) && this.executeFetch()
                    }, this.currentRefetchInterval))
                }
                updateTimers() {
                    this.updateStaleTimeout(), this.updateRefetchInterval(this.computeRefetchInterval())
                }
                clearStaleTimeout() {
                    this.staleTimeoutId && (clearTimeout(this.staleTimeoutId), this.staleTimeoutId = void 0)
                }
                clearRefetchInterval() {
                    this.refetchIntervalId && (clearInterval(this.refetchIntervalId), this.refetchIntervalId = void 0)
                }
                createResult(e, t) {
                    let r, i = this.currentQuery,
                        a = this.options,
                        o = this.currentResult,
                        l = this.currentResultState,
                        c = this.currentResultOptions,
                        f = e !== i,
                        h = f ? e.state : this.currentQueryInitialState,
                        m = f ? this.currentResult : this.previousQueryResult,
                        {
                            state: v
                        } = e,
                        {
                            dataUpdatedAt: g,
                            error: y,
                            errorUpdatedAt: w,
                            fetchStatus: b,
                            status: _
                        } = v,
                        x = !1,
                        C = !1;
                    if (t._optimisticResults) {
                        let r = this.hasListeners(),
                            n = !r && u(e, t),
                            o = r && d(e, i, t, a);
                        (n || o) && (b = (0, s.v_)(e.options.networkMode) ? "fetching" : "paused", g || (_ = "loading")), "isRestoring" === t._optimisticResults && (b = "idle")
                    }
                    if (t.keepPreviousData && !v.dataUpdatedAt && null != m && m.isSuccess && "error" !== _) r = m.data, g = m.dataUpdatedAt, _ = m.status, x = !0;
                    else if (t.select && void 0 !== v.data)
                        if (o && v.data === (null == l ? void 0 : l.data) && t.select === this.selectFn) r = this.selectResult;
                        else try {
                            this.selectFn = t.select, r = t.select(v.data), r = (0, n.pl)(null == o ? void 0 : o.data, r, t), this.selectResult = r, this.selectError = null
                        } catch (e) {
                            this.selectError = e
                        } else r = v.data;
                    if (void 0 !== t.placeholderData && void 0 === r && "loading" === _) {
                        let e;
                        if (null != o && o.isPlaceholderData && t.placeholderData === (null == c ? void 0 : c.placeholderData)) e = o.data;
                        else if (e = "function" == typeof t.placeholderData ? t.placeholderData() : t.placeholderData, t.select && void 0 !== e) try {
                            e = t.select(e), this.selectError = null
                        } catch (e) {
                            this.selectError = e
                        }
                        void 0 !== e && (_ = "success", r = (0, n.pl)(null == o ? void 0 : o.data, e, t), C = !0)
                    }
                    this.selectError && (y = this.selectError, r = this.selectResult, w = Date.now(), _ = "error");
                    let k = "fetching" === b,
                        T = "loading" === _,
                        E = "error" === _;
                    return {
                        status: _,
                        fetchStatus: b,
                        isLoading: T,
                        isSuccess: "success" === _,
                        isError: E,
                        isInitialLoading: T && k,
                        data: r,
                        dataUpdatedAt: g,
                        error: y,
                        errorUpdatedAt: w,
                        failureCount: v.fetchFailureCount,
                        failureReason: v.fetchFailureReason,
                        errorUpdateCount: v.errorUpdateCount,
                        isFetched: v.dataUpdateCount > 0 || v.errorUpdateCount > 0,
                        isFetchedAfterMount: v.dataUpdateCount > h.dataUpdateCount || v.errorUpdateCount > h.errorUpdateCount,
                        isFetching: k,
                        isRefetching: k && !T,
                        isLoadingError: E && 0 === v.dataUpdatedAt,
                        isPaused: "paused" === b,
                        isPlaceholderData: C,
                        isPreviousData: x,
                        isRefetchError: E && 0 !== v.dataUpdatedAt,
                        isStale: p(e, t),
                        refetch: this.refetch,
                        remove: this.remove
                    }
                }
                updateResult(e) {
                    let t = this.currentResult,
                        r = this.createResult(this.currentQuery, this.options);
                    if (this.currentResultState = this.currentQuery.state, this.currentResultOptions = this.options, (0, n.f8)(r, t)) return;
                    this.currentResult = r;
                    let i = {
                        cache: !0
                    };
                    (null == e ? void 0 : e.listeners) !== !1 && (() => {
                        if (!t) return !0;
                        let {
                            notifyOnChangeProps: e
                        } = this.options, r = "function" == typeof e ? e() : e;
                        if ("all" === r || !r && !this.trackedProps.size) return !0;
                        let n = new Set(null != r ? r : this.trackedProps);
                        return this.options.useErrorBoundary && n.add("error"), Object.keys(this.currentResult).some(e => this.currentResult[e] !== t[e] && n.has(e))
                    })() && (i.listeners = !0), this.notify({ ...i,
                        ...e
                    })
                }
                updateQuery() {
                    let e = this.client.getQueryCache().build(this.client, this.options);
                    if (e === this.currentQuery) return;
                    let t = this.currentQuery;
                    this.currentQuery = e, this.currentQueryInitialState = e.state, this.previousQueryResult = this.currentResult, this.hasListeners() && (null == t || t.removeObserver(this), e.addObserver(this))
                }
                onQueryUpdate(e) {
                    let t = {};
                    "success" === e.type ? t.onSuccess = !e.manual : "error" !== e.type || (0, s.wm)(e.error) || (t.onError = !0), this.updateResult(t), this.hasListeners() && this.updateTimers()
                }
                notify(e) {
                    i.j.batch(() => {
                        var t, r, n, i, a, o, s, l;
                        e.onSuccess ? (null == (t = (r = this.options).onSuccess) || t.call(r, this.currentResult.data), null == (n = (i = this.options).onSettled) || n.call(i, this.currentResult.data, null)) : e.onError && (null == (a = (o = this.options).onError) || a.call(o, this.currentResult.error), null == (s = (l = this.options).onSettled) || s.call(l, void 0, this.currentResult.error)), e.listeners && this.listeners.forEach(({
                            listener: e
                        }) => {
                            e(this.currentResult)
                        }), e.cache && this.client.getQueryCache().notify({
                            query: this.currentQuery,
                            type: "observerResultsUpdated"
                        })
                    })
                }
            }

            function u(e, t) {
                return !1 !== t.enabled && !e.state.dataUpdatedAt && ("error" !== e.state.status || !1 !== t.retryOnMount) || e.state.dataUpdatedAt > 0 && c(e, t, t.refetchOnMount)
            }

            function c(e, t, r) {
                if (!1 !== t.enabled) {
                    let n = "function" == typeof r ? r(e) : r;
                    return "always" === n || !1 !== n && p(e, t)
                }
                return !1
            }

            function d(e, t, r, n) {
                return !1 !== r.enabled && (e !== t || !1 === n.enabled) && (!r.suspense || "error" !== e.state.status) && p(e, r)
            }

            function p(e, t) {
                return e.isStaleByTime(t.staleTime)
            }
            var f = r(14232);
            let h = r(38806).useSyncExternalStore,
                m = f.createContext(function() {
                    let e = !1;
                    return {
                        clearReset: () => {
                            e = !1
                        },
                        reset: () => {
                            e = !0
                        },
                        isReset: () => e
                    }
                }()),
                v = () => f.useContext(m);
            var g = r(85461);
            let y = f.createContext(!1),
                w = () => f.useContext(y);
            y.Provider;
            let b = (e, t) => {
                    (e.suspense || e.useErrorBoundary) && !t.isReset() && (e.retryOnMount = !1)
                },
                _ = e => {
                    f.useEffect(() => {
                        e.clearReset()
                    }, [e])
                },
                x = ({
                    result: e,
                    errorResetBoundary: t,
                    useErrorBoundary: r,
                    query: n
                }) => e.isError && !t.isReset() && !e.isFetching && function(e, t) {
                    return "function" == typeof e ? e(...t) : !!e
                }(r, [e.error, n]),
                C = e => {
                    e.suspense && "number" != typeof e.staleTime && (e.staleTime = 1e3)
                },
                k = (e, t) => e.isLoading && e.isFetching && !t,
                T = (e, t, r) => (null == e ? void 0 : e.suspense) && k(t, r),
                E = (e, t, r) => t.fetchOptimistic(e).then(({
                    data: t
                }) => {
                    null == e.onSuccess || e.onSuccess(t), null == e.onSettled || e.onSettled(t, null)
                }).catch(t => {
                    r.clearReset(), null == e.onError || e.onError(t), null == e.onSettled || e.onSettled(void 0, t)
                });

            function S(e, t, r) {
                return function(e, t) {
                    let r = (0, g.jE)({
                            context: e.context
                        }),
                        n = w(),
                        a = v(),
                        o = r.defaultQueryOptions(e);
                    o._optimisticResults = n ? "isRestoring" : "optimistic", o.onError && (o.onError = i.j.batchCalls(o.onError)), o.onSuccess && (o.onSuccess = i.j.batchCalls(o.onSuccess)), o.onSettled && (o.onSettled = i.j.batchCalls(o.onSettled)), C(o), b(o, a), _(a);
                    let [s] = f.useState(() => new t(r, o)), l = s.getOptimisticResult(o);
                    if (h(f.useCallback(e => {
                            let t = n ? () => void 0 : s.subscribe(i.j.batchCalls(e));
                            return s.updateResult(), t
                        }, [s, n]), () => s.getCurrentResult(), () => s.getCurrentResult()), f.useEffect(() => {
                            s.setOptions(o, {
                                listeners: !1
                            })
                        }, [o, s]), T(o, l, n)) throw E(o, s, a);
                    if (x({
                            result: l,
                            errorResetBoundary: a,
                            useErrorBoundary: o.useErrorBoundary,
                            query: s.getCurrentQuery()
                        })) throw l.error;
                    return o.notifyOnChangeProps ? l : s.trackResult(l)
                }((0, n.vh)(e, t, r), l)
            }
        },
        61108: (e, t, r) => {
            "use strict";
            r.d(t, {
                oz: () => ev
            });
            var n = r(14232);
            let i = "undefined" != typeof document ? n.useLayoutEffect : () => {};

            function a(e) {
                return e.nativeEvent = e, e.isDefaultPrevented = () => e.defaultPrevented, e.isPropagationStopped = () => e.cancelBubble, e.persist = () => {}, e
            }

            function o(e) {
                let t = (0, n.useRef)({
                    isFocused: !1,
                    observer: null
                });
                i(() => {
                    let e = t.current;
                    return () => {
                        e.observer && (e.observer.disconnect(), e.observer = null)
                    }
                }, []);
                let r = function(e) {
                    let t = (0, n.useRef)(null);
                    return i(() => {
                        t.current = e
                    }, [e]), (0, n.useCallback)((...e) => {
                        let r = t.current;
                        return null == r ? void 0 : r(...e)
                    }, [])
                }(t => {
                    null == e || e(t)
                });
                return (0, n.useCallback)(e => {
                    if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
                        t.current.isFocused = !0;
                        let n = e.target;
                        n.addEventListener("focusout", e => {
                            t.current.isFocused = !1, n.disabled && r(a(e)), t.current.observer && (t.current.observer.disconnect(), t.current.observer = null)
                        }, {
                            once: !0
                        }), t.current.observer = new MutationObserver(() => {
                            if (t.current.isFocused && n.disabled) {
                                var e;
                                null == (e = t.current.observer) || e.disconnect();
                                let r = n === document.activeElement ? null : document.activeElement;
                                n.dispatchEvent(new FocusEvent("blur", {
                                    relatedTarget: r
                                })), n.dispatchEvent(new FocusEvent("focusout", {
                                    bubbles: !0,
                                    relatedTarget: r
                                }))
                            }
                        }), t.current.observer.observe(n, {
                            attributes: !0,
                            attributeFilter: ["disabled"]
                        })
                    }
                }, [r])
            }

            function s(e) {
                var t;
                return "undefined" != typeof window && null != window.navigator && ((null == (t = window.navigator.userAgentData) ? void 0 : t.brands.some(t => e.test(t.brand))) || e.test(window.navigator.userAgent))
            }

            function l(e) {
                var t;
                return "undefined" != typeof window && null != window.navigator && e.test((null == (t = window.navigator.userAgentData) ? void 0 : t.platform) || window.navigator.platform)
            }

            function u(e) {
                let t = null;
                return () => (null == t && (t = e()), t)
            }
            let c = u(function() {
                    return l(/^Mac/i)
                }),
                d = u(function() {
                    return l(/^iPhone/i)
                }),
                p = u(function() {
                    return l(/^iPad/i) || c() && navigator.maxTouchPoints > 1
                }),
                f = u(function() {
                    return d() || p()
                });
            u(function() {
                return c() || f()
            }), u(function() {
                return s(/AppleWebKit/i) && !h()
            });
            let h = u(function() {
                    return s(/Chrome/i)
                }),
                m = u(function() {
                    return s(/Android/i)
                });
            u(function() {
                return s(/Firefox/i)
            });
            let v = e => {
                    var t;
                    return null != (t = null == e ? void 0 : e.ownerDocument) ? t : document
                },
                g = e => e && "window" in e && e.window === e ? e : v(e).defaultView || window,
                y = null,
                w = new Set,
                b = new Map,
                _ = !1,
                x = !1,
                C = {
                    Tab: !0,
                    Escape: !0
                };

            function k(e, t) {
                for (let r of w) r(e, t)
            }

            function T(e) {
                _ = !0, e.metaKey || !c() && e.altKey || e.ctrlKey || "Control" === e.key || "Shift" === e.key || "Meta" === e.key || (y = "keyboard", k("keyboard", e))
            }

            function E(e) {
                y = "pointer", ("mousedown" === e.type || "pointerdown" === e.type) && (_ = !0, k("pointer", e))
            }

            function S(e) {
                (0 === e.mozInputSource && e.isTrusted || (m() && e.pointerType ? "click" === e.type && 1 === e.buttons : 0 === e.detail && !e.pointerType)) && (_ = !0, y = "virtual")
            }

            function A(e) {
                e.target !== window && e.target !== document && e.isTrusted && (_ || x || (y = "virtual", k("virtual", e)), _ = !1, x = !1)
            }

            function R() {
                _ = !1, x = !0
            }

            function O(e) {
                if ("undefined" == typeof window || b.get(g(e))) return;
                let t = g(e),
                    r = v(e),
                    n = t.HTMLElement.prototype.focus;
                t.HTMLElement.prototype.focus = function() {
                    _ = !0, n.apply(this, arguments)
                }, r.addEventListener("keydown", T, !0), r.addEventListener("keyup", T, !0), r.addEventListener("click", S, !0), t.addEventListener("focus", A, !0), t.addEventListener("blur", R, !1), "undefined" != typeof PointerEvent && (r.addEventListener("pointerdown", E, !0), r.addEventListener("pointermove", E, !0), r.addEventListener("pointerup", E, !0)), t.addEventListener("beforeunload", () => {
                    I(e)
                }, {
                    once: !0
                }), b.set(t, {
                    focus: n
                })
            }
            let I = (e, t) => {
                let r = g(e),
                    n = v(e);
                t && n.removeEventListener("DOMContentLoaded", t), b.has(r) && (r.HTMLElement.prototype.focus = b.get(r).focus, n.removeEventListener("keydown", T, !0), n.removeEventListener("keyup", T, !0), n.removeEventListener("click", S, !0), r.removeEventListener("focus", A, !0), r.removeEventListener("blur", R, !1), "undefined" != typeof PointerEvent && (n.removeEventListener("pointerdown", E, !0), n.removeEventListener("pointermove", E, !0), n.removeEventListener("pointerup", E, !0)), b.delete(r))
            };

            function M() {
                return "pointer" !== y
            }
            "undefined" != typeof document && function(e) {
                let t, r = v(void 0);
                "loading" !== r.readyState ? O(void 0) : (t = () => {
                    O(e)
                }, r.addEventListener("DOMContentLoaded", t)), () => I(e, t)
            }();
            let P = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);

            function N(e, t) {
                1;
                return !!t && !!e && e.contains(t)
            }
            let L = (e = document) => {
                var t;
                1;
                return e.activeElement
            };

            function D(e) {
                return 0, e.target
            }

            function j() {
                let e = (0, n.useRef)(new Map),
                    t = (0, n.useCallback)((t, r, n, i) => {
                        let a = (null == i ? void 0 : i.once) ? (...t) => {
                            e.current.delete(n), n(...t)
                        } : n;
                        e.current.set(n, {
                            type: r,
                            eventTarget: t,
                            fn: a,
                            options: i
                        }), t.addEventListener(r, a, i)
                    }, []),
                    r = (0, n.useCallback)((t, r, n, i) => {
                        var a;
                        let o = (null == (a = e.current.get(n)) ? void 0 : a.fn) || n;
                        t.removeEventListener(r, o, i), e.current.delete(n)
                    }, []),
                    i = (0, n.useCallback)(() => {
                        e.current.forEach((e, t) => {
                            r(e.eventTarget, e.type, t, e.options)
                        })
                    }, [r]);
                return (0, n.useEffect)(() => i, [i]), {
                    addGlobalListener: t,
                    removeGlobalListener: r,
                    removeAllGlobalListeners: i
                }
            }

            function F(e = {}) {
                var t, r, i;
                let {
                    autoFocus: s = !1,
                    isTextInput: l,
                    within: u
                } = e, c = (0, n.useRef)({
                    isFocused: !1,
                    isFocusVisible: s || M()
                }), [d, p] = (0, n.useState)(!1), [f, h] = (0, n.useState)(() => c.current.isFocused && c.current.isFocusVisible), m = (0, n.useCallback)(() => h(c.current.isFocused && c.current.isFocusVisible), []), y = (0, n.useCallback)(e => {
                    c.current.isFocused = e, p(e), m()
                }, [m]);
                t = e => {
                    c.current.isFocusVisible = e, m()
                }, r = [], i = {
                    isTextInput: l
                }, O(), (0, n.useEffect)(() => {
                    let e = (e, r) => {
                        (function(e, t, r) {
                            let n = v(null == r ? void 0 : r.target),
                                i = "undefined" != typeof window ? g(null == r ? void 0 : r.target).HTMLInputElement : HTMLInputElement,
                                a = "undefined" != typeof window ? g(null == r ? void 0 : r.target).HTMLTextAreaElement : HTMLTextAreaElement,
                                o = "undefined" != typeof window ? g(null == r ? void 0 : r.target).HTMLElement : HTMLElement,
                                s = "undefined" != typeof window ? g(null == r ? void 0 : r.target).KeyboardEvent : KeyboardEvent;
                            return !((e = e || n.activeElement instanceof i && !P.has(n.activeElement.type) || n.activeElement instanceof a || n.activeElement instanceof o && n.activeElement.isContentEditable) && "keyboard" === t && r instanceof s && !C[r.key])
                        })(!!(null == i ? void 0 : i.isTextInput), e, r) && t(M())
                    };
                    return w.add(e), () => {
                        w.delete(e)
                    }
                }, r);
                let {
                    focusProps: b
                } = function(e) {
                    let {
                        isDisabled: t,
                        onFocus: r,
                        onBlur: i,
                        onFocusChange: a
                    } = e, s = (0, n.useCallback)(e => {
                        if (e.target === e.currentTarget) return i && i(e), a && a(!1), !0
                    }, [i, a]), l = o(s), u = (0, n.useCallback)(e => {
                        let t = v(e.target),
                            n = t ? L(t) : L();
                        e.target === e.currentTarget && n === D(e.nativeEvent) && (r && r(e), a && a(!0), l(e))
                    }, [a, r, l]);
                    return {
                        focusProps: {
                            onFocus: !t && (r || a || i) ? u : void 0,
                            onBlur: !t && (i || a) ? s : void 0
                        }
                    }
                }({
                    isDisabled: u,
                    onFocusChange: y
                }), {
                    focusWithinProps: _
                } = function(e) {
                    let {
                        isDisabled: t,
                        onBlurWithin: r,
                        onFocusWithin: i,
                        onFocusWithinChange: s
                    } = e, l = (0, n.useRef)({
                        isFocusWithin: !1
                    }), {
                        addGlobalListener: u,
                        removeAllGlobalListeners: c
                    } = j(), d = (0, n.useCallback)(e => {
                        e.currentTarget.contains(e.target) && l.current.isFocusWithin && !e.currentTarget.contains(e.relatedTarget) && (l.current.isFocusWithin = !1, c(), r && r(e), s && s(!1))
                    }, [r, s, l, c]), p = o(d), f = (0, n.useCallback)(e => {
                        if (!e.currentTarget.contains(e.target)) return;
                        let t = v(e.target),
                            r = L(t);
                        if (!l.current.isFocusWithin && r === D(e.nativeEvent)) {
                            i && i(e), s && s(!0), l.current.isFocusWithin = !0, p(e);
                            let r = e.currentTarget;
                            u(t, "focus", e => {
                                if (l.current.isFocusWithin && !N(r, e.target)) {
                                    let n = new t.defaultView.FocusEvent("blur", {
                                        relatedTarget: e.target
                                    });
                                    Object.defineProperty(n, "target", {
                                        value: r
                                    }), Object.defineProperty(n, "currentTarget", {
                                        value: r
                                    }), d(a(n))
                                }
                            }, {
                                capture: !0
                            })
                        }
                    }, [i, s, p, u, d]);
                    return t ? {
                        focusWithinProps: {
                            onFocus: void 0,
                            onBlur: void 0
                        }
                    } : {
                        focusWithinProps: {
                            onFocus: f,
                            onBlur: d
                        }
                    }
                }({
                    isDisabled: !u,
                    onFocusWithinChange: y
                });
                return {
                    isFocused: d,
                    isFocusVisible: f,
                    focusProps: u ? _ : b
                }
            }
            let Z = !1,
                z = 0;

            function U(e) {
                "touch" === e.pointerType && (Z = !0, setTimeout(() => {
                    Z = !1
                }, 50))
            }

            function H() {
                if ("undefined" != typeof document) return "undefined" != typeof PointerEvent && document.addEventListener("pointerup", U), z++, () => {
                    --z > 0 || "undefined" != typeof PointerEvent && document.removeEventListener("pointerup", U)
                }
            }
            var B = r(94517),
                W = r(87082),
                V = r(27721),
                $ = r(44727),
                K = r(26352),
                G = r(63333),
                Y = r(7870),
                q = r(4874);

            function X(e) {
                let {
                    onFocus: t
                } = e, [r, i] = (0, n.useState)(!0), a = (0, Y.a)();
                return r ? n.createElement(q.j, {
                    as: "button",
                    type: "button",
                    features: q.u.Focusable,
                    onFocus: e => {
                        e.preventDefault();
                        let r, n = 50;
                        r = requestAnimationFrame(function e() {
                            if (n-- <= 0) {
                                r && cancelAnimationFrame(r);
                                return
                            }
                            if (t()) {
                                if (cancelAnimationFrame(r), !a.current) return;
                                i(!1);
                                return
                            }
                            r = requestAnimationFrame(e)
                        })
                    }
                }) : null
            }
            var Q = r(52778),
                J = r(92815),
                ee = r(40720),
                et = r(37478);
            let er = n.createContext(null);

            function en(e) {
                let {
                    children: t
                } = e, r = n.useRef({
                    groups: new Map,
                    get(e, t) {
                        var r;
                        let n = this.groups.get(e);
                        n || (n = new Map, this.groups.set(e, n));
                        let i = null != (r = n.get(t)) ? r : 0;
                        return n.set(t, i + 1), [Array.from(n.keys()).indexOf(t), function() {
                            let e = n.get(t);
                            e > 1 ? n.set(t, e - 1) : n.delete(t)
                        }]
                    }
                });
                return n.createElement(er.Provider, {
                    value: r
                }, t)
            }

            function ei(e) {
                let t = n.useContext(er);
                if (!t) throw Error("You must wrap your component in a <StableCollection>");
                let r = n.useId(),
                    [i, a] = t.current.get(e, r);
                return n.useEffect(() => a, []), i
            }
            var ea = r(62048),
                eo = (e => (e[e.Forwards = 0] = "Forwards", e[e.Backwards = 1] = "Backwards", e))(eo || {}),
                es = (e => (e[e.Less = -1] = "Less", e[e.Equal = 0] = "Equal", e[e.Greater = 1] = "Greater", e))(es || {}),
                el = (e => (e[e.SetSelectedIndex = 0] = "SetSelectedIndex", e[e.RegisterTab = 1] = "RegisterTab", e[e.UnregisterTab = 2] = "UnregisterTab", e[e.RegisterPanel = 3] = "RegisterPanel", e[e.UnregisterPanel = 4] = "UnregisterPanel", e))(el || {});
            let eu = {
                    0(e, t) {
                        var r;
                        let n = (0, Q.wl)(e.tabs, e => e.current),
                            i = (0, Q.wl)(e.panels, e => e.current),
                            a = n.filter(e => {
                                var t;
                                return !(null != (t = e.current) && t.hasAttribute("disabled"))
                            }),
                            o = { ...e,
                                tabs: n,
                                panels: i
                            };
                        if (t.index < 0 || t.index > n.length - 1) {
                            let r = (0, J.Y)(Math.sign(t.index - e.selectedIndex), {
                                [-1]: () => 1,
                                0: () => (0, J.Y)(Math.sign(t.index), {
                                    [-1]: () => 0,
                                    0: () => 0,
                                    1: () => 1
                                }),
                                1: () => 0
                            });
                            if (0 === a.length) return o;
                            let i = (0, J.Y)(r, {
                                0: () => n.indexOf(a[0]),
                                1: () => n.indexOf(a[a.length - 1])
                            });
                            return { ...o,
                                selectedIndex: -1 === i ? e.selectedIndex : i
                            }
                        }
                        let s = n.slice(0, t.index),
                            l = [...n.slice(t.index), ...s].find(e => a.includes(e));
                        if (!l) return o;
                        let u = null != (r = n.indexOf(l)) ? r : e.selectedIndex;
                        return -1 === u && (u = e.selectedIndex), { ...o,
                            selectedIndex: u
                        }
                    },
                    1(e, t) {
                        if (e.tabs.includes(t.tab)) return e;
                        let r = e.tabs[e.selectedIndex],
                            n = (0, Q.wl)([...e.tabs, t.tab], e => e.current),
                            i = e.selectedIndex;
                        return e.info.current.isControlled || -1 === (i = n.indexOf(r)) && (i = e.selectedIndex), { ...e,
                            tabs: n,
                            selectedIndex: i
                        }
                    },
                    2: (e, t) => ({ ...e,
                        tabs: e.tabs.filter(e => e !== t.tab)
                    }),
                    3: (e, t) => e.panels.includes(t.panel) ? e : { ...e,
                        panels: (0, Q.wl)([...e.panels, t.panel], e => e.current)
                    },
                    4: (e, t) => ({ ...e,
                        panels: e.panels.filter(e => e !== t.panel)
                    })
                },
                ec = (0, n.createContext)(null);

            function ed(e) {
                let t = (0, n.useContext)(ec);
                if (null === t) {
                    let t = Error("<".concat(e, " /> is missing a parent <Tab.Group /> component."));
                    throw Error.captureStackTrace && Error.captureStackTrace(t, ed), t
                }
                return t
            }
            ec.displayName = "TabsDataContext";
            let ep = (0, n.createContext)(null);

            function ef(e) {
                let t = (0, n.useContext)(ep);
                if (null === t) {
                    let t = Error("<".concat(e, " /> is missing a parent <Tab.Group /> component."));
                    throw Error.captureStackTrace && Error.captureStackTrace(t, ef), t
                }
                return t
            }

            function eh(e, t) {
                return (0, J.Y)(t.type, eu, e, t)
            }
            ep.displayName = "TabsActionsContext";
            let em = et.Ac.RenderStrategy | et.Ac.Static,
                ev = Object.assign((0, et.FX)(function(e, t) {
                    var r, i;
                    let a = (0, n.useId)(),
                        {
                            id: o = "headlessui-tabs-tab-".concat(a),
                            disabled: s = !1,
                            autoFocus: l = !1,
                            ...u
                        } = e,
                        {
                            orientation: c,
                            activation: d,
                            selectedIndex: p,
                            tabs: f,
                            panels: h
                        } = ed("Tab"),
                        m = ef("Tab"),
                        g = ed("Tab"),
                        [y, w] = (0, n.useState)(null),
                        b = (0, n.useRef)(null),
                        _ = (0, G.P)(b, t, w);
                    (0, $.s)(() => m.registerTab(b), [m, b]);
                    let x = ei("tabs"),
                        C = f.indexOf(b); - 1 === C && (C = x);
                    let k = C === p,
                        T = (0, V._)(e => {
                            var t;
                            let r = e();
                            if (r === Q.Me.Success && "auto" === d) {
                                let e = null == (t = (0, B.T)(b)) ? void 0 : t.activeElement,
                                    r = g.tabs.findIndex(t => t.current === e); - 1 !== r && m.change(r)
                            }
                            return r
                        }),
                        E = (0, V._)(e => {
                            let t = f.map(e => e.current).filter(Boolean);
                            if (e.key === ea.D.Space || e.key === ea.D.Enter) {
                                e.preventDefault(), e.stopPropagation(), m.change(C);
                                return
                            }
                            switch (e.key) {
                                case ea.D.Home:
                                case ea.D.PageUp:
                                    return e.preventDefault(), e.stopPropagation(), T(() => (0, Q.CU)(t, Q.BD.First));
                                case ea.D.End:
                                case ea.D.PageDown:
                                    return e.preventDefault(), e.stopPropagation(), T(() => (0, Q.CU)(t, Q.BD.Last))
                            }
                            if (T(() => (0, J.Y)(c, {
                                    vertical: () => e.key === ea.D.ArrowUp ? (0, Q.CU)(t, Q.BD.Previous | Q.BD.WrapAround) : e.key === ea.D.ArrowDown ? (0, Q.CU)(t, Q.BD.Next | Q.BD.WrapAround) : Q.Me.Error,
                                    horizontal: () => e.key === ea.D.ArrowLeft ? (0, Q.CU)(t, Q.BD.Previous | Q.BD.WrapAround) : e.key === ea.D.ArrowRight ? (0, Q.CU)(t, Q.BD.Next | Q.BD.WrapAround) : Q.Me.Error
                                })) === Q.Me.Success) return e.preventDefault()
                        }),
                        S = (0, n.useRef)(!1),
                        A = (0, V._)(() => {
                            var e;
                            S.current || (S.current = !0, null == (e = b.current) || e.focus({
                                preventScroll: !0
                            }), m.change(C), (0, ee._)(() => {
                                S.current = !1
                            }))
                        }),
                        R = (0, V._)(e => {
                            e.preventDefault()
                        }),
                        {
                            isFocusVisible: O,
                            focusProps: I
                        } = F({
                            autoFocus: l
                        }),
                        {
                            isHovered: M,
                            hoverProps: P
                        } = function(e) {
                            let {
                                onHoverStart: t,
                                onHoverChange: r,
                                onHoverEnd: i,
                                isDisabled: a
                            } = e, [o, s] = (0, n.useState)(!1), l = (0, n.useRef)({
                                isHovered: !1,
                                ignoreEmulatedMouseEvents: !1,
                                pointerType: "",
                                target: null
                            }).current;
                            (0, n.useEffect)(H, []);
                            let {
                                addGlobalListener: u,
                                removeAllGlobalListeners: c
                            } = j(), {
                                hoverProps: d,
                                triggerHoverEnd: p
                            } = (0, n.useMemo)(() => {
                                let e = (e, i) => {
                                        if (l.pointerType = i, a || "touch" === i || l.isHovered || !e.currentTarget.contains(e.target)) return;
                                        l.isHovered = !0;
                                        let o = e.currentTarget;
                                        l.target = o, u(v(e.target), "pointerover", e => {
                                            l.isHovered && l.target && !N(l.target, e.target) && n(e, e.pointerType)
                                        }, {
                                            capture: !0
                                        }), t && t({
                                            type: "hoverstart",
                                            target: o,
                                            pointerType: i
                                        }), r && r(!0), s(!0)
                                    },
                                    n = (e, t) => {
                                        let n = l.target;
                                        l.pointerType = "", l.target = null, "touch" !== t && l.isHovered && n && (l.isHovered = !1, c(), i && i({
                                            type: "hoverend",
                                            target: n,
                                            pointerType: t
                                        }), r && r(!1), s(!1))
                                    },
                                    o = {};
                                return "undefined" != typeof PointerEvent && (o.onPointerEnter = t => {
                                    Z && "mouse" === t.pointerType || e(t, t.pointerType)
                                }, o.onPointerLeave = e => {
                                    !a && e.currentTarget.contains(e.target) && n(e, e.pointerType)
                                }), {
                                    hoverProps: o,
                                    triggerHoverEnd: n
                                }
                            }, [t, r, i, a, l, u, c]);
                            return (0, n.useEffect)(() => {
                                a && p({
                                    currentTarget: l.target
                                }, l.pointerType)
                            }, [a]), {
                                hoverProps: d,
                                isHovered: o
                            }
                        }({
                            isDisabled: s
                        }),
                        {
                            pressed: L,
                            pressProps: D
                        } = function() {
                            let {
                                disabled: e = !1
                            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = (0, n.useRef)(null), [r, i] = (0, n.useState)(!1), a = (0, W.L)(), o = (0, V._)(() => {
                                t.current = null, i(!1), a.dispose()
                            }), s = (0, V._)(e => {
                                if (a.dispose(), null === t.current) {
                                    t.current = e.currentTarget, i(!0); {
                                        let r = (0, B.T)(e.currentTarget);
                                        a.addEventListener(r, "pointerup", o, !1), a.addEventListener(r, "pointermove", e => {
                                            if (t.current) {
                                                var r, n;
                                                let a, o;
                                                i((a = e.width / 2, o = e.height / 2, r = {
                                                    top: e.clientY - o,
                                                    right: e.clientX + a,
                                                    bottom: e.clientY + o,
                                                    left: e.clientX - a
                                                }, n = t.current.getBoundingClientRect(), !(!r || !n || r.right < n.left || r.left > n.right || r.bottom < n.top || r.top > n.bottom)))
                                            }
                                        }, !1), a.addEventListener(r, "pointercancel", o, !1)
                                    }
                                }
                            });
                            return {
                                pressed: r,
                                pressProps: e ? {} : {
                                    onPointerDown: s,
                                    onPointerUp: o,
                                    onClick: o
                                }
                            }
                        }({
                            disabled: s
                        }),
                        z = (0, n.useMemo)(() => ({
                            selected: k,
                            hover: M,
                            active: L,
                            focus: O,
                            autofocus: l,
                            disabled: s
                        }), [k, M, O, L, l, s]),
                        U = (0, et.v6)({
                            ref: _,
                            onKeyDown: E,
                            onMouseDown: R,
                            onClick: A,
                            id: o,
                            role: "tab",
                            type: (0, n.useMemo)(() => {
                                var t;
                                if (e.type) return e.type;
                                let r = null != (t = e.as) ? t : "button";
                                if ("string" == typeof r && "button" === r.toLowerCase() || (null == y ? void 0 : y.tagName) === "BUTTON" && !y.hasAttribute("type")) return "button"
                            }, [e.type, e.as, y]),
                            "aria-controls": null == (i = null == (r = h[C]) ? void 0 : r.current) ? void 0 : i.id,
                            "aria-selected": k,
                            tabIndex: k ? 0 : -1,
                            disabled: s || void 0,
                            autoFocus: l
                        }, I, P, D);
                    return (0, et.Ci)()({
                        ourProps: U,
                        theirProps: u,
                        slot: z,
                        defaultTag: "button",
                        name: "Tabs.Tab"
                    })
                }), {
                    Group: (0, et.FX)(function(e, t) {
                        let {
                            defaultIndex: r = 0,
                            vertical: i = !1,
                            manual: a = !1,
                            onChange: o,
                            selectedIndex: s = null,
                            ...l
                        } = e, u = i ? "vertical" : "horizontal", c = a ? "manual" : "auto", d = null !== s, p = (0, K.Y)({
                            isControlled: d
                        }), f = (0, G.P)(t), [h, m] = (0, n.useReducer)(eh, {
                            info: p,
                            selectedIndex: null != s ? s : r,
                            tabs: [],
                            panels: []
                        }), v = (0, n.useMemo)(() => ({
                            selectedIndex: h.selectedIndex
                        }), [h.selectedIndex]), g = (0, K.Y)(o || (() => {})), y = (0, K.Y)(h.tabs), w = (0, n.useMemo)(() => ({
                            orientation: u,
                            activation: c,
                            ...h
                        }), [u, c, h]), b = (0, V._)(e => (m({
                            type: 1,
                            tab: e
                        }), () => m({
                            type: 2,
                            tab: e
                        }))), _ = (0, V._)(e => (m({
                            type: 3,
                            panel: e
                        }), () => m({
                            type: 4,
                            panel: e
                        }))), x = (0, V._)(e => {
                            C.current !== e && g.current(e), d || m({
                                type: 0,
                                index: e
                            })
                        }), C = (0, K.Y)(d ? e.selectedIndex : h.selectedIndex), k = (0, n.useMemo)(() => ({
                            registerTab: b,
                            registerPanel: _,
                            change: x
                        }), []);
                        (0, $.s)(() => {
                            m({
                                type: 0,
                                index: null != s ? s : r
                            })
                        }, [s]), (0, $.s)(() => {
                            if (void 0 === C.current || h.tabs.length <= 0) return;
                            let e = (0, Q.wl)(h.tabs, e => e.current);
                            e.some((e, t) => h.tabs[t] !== e) && x(e.indexOf(h.tabs[C.current]))
                        });
                        let T = (0, et.Ci)();
                        return n.createElement(en, null, n.createElement(ep.Provider, {
                            value: k
                        }, n.createElement(ec.Provider, {
                            value: w
                        }, w.tabs.length <= 0 && n.createElement(X, {
                            onFocus: () => {
                                var e, t;
                                for (let r of y.current)
                                    if ((null == (e = r.current) ? void 0 : e.tabIndex) === 0) return null == (t = r.current) || t.focus(), !0;
                                return !1
                            }
                        }), T({
                            ourProps: {
                                ref: f
                            },
                            theirProps: l,
                            slot: v,
                            defaultTag: "div",
                            name: "Tabs"
                        }))))
                    }),
                    List: (0, et.FX)(function(e, t) {
                        let {
                            orientation: r,
                            selectedIndex: i
                        } = ed("Tab.List"), a = (0, G.P)(t), o = (0, n.useMemo)(() => ({
                            selectedIndex: i
                        }), [i]);
                        return (0, et.Ci)()({
                            ourProps: {
                                ref: a,
                                role: "tablist",
                                "aria-orientation": r
                            },
                            theirProps: e,
                            slot: o,
                            defaultTag: "div",
                            name: "Tabs.List"
                        })
                    }),
                    Panels: (0, et.FX)(function(e, t) {
                        let {
                            selectedIndex: r
                        } = ed("Tab.Panels"), i = (0, G.P)(t), a = (0, n.useMemo)(() => ({
                            selectedIndex: r
                        }), [r]);
                        return (0, et.Ci)()({
                            ourProps: {
                                ref: i
                            },
                            theirProps: e,
                            slot: a,
                            defaultTag: "div",
                            name: "Tabs.Panels"
                        })
                    }),
                    Panel: (0, et.FX)(function(e, t) {
                        var r, i, a, o;
                        let s = (0, n.useId)(),
                            {
                                id: l = "headlessui-tabs-panel-".concat(s),
                                tabIndex: u = 0,
                                ...c
                            } = e,
                            {
                                selectedIndex: d,
                                tabs: p,
                                panels: f
                            } = ed("Tab.Panel"),
                            h = ef("Tab.Panel"),
                            m = (0, n.useRef)(null),
                            v = (0, G.P)(m, t);
                        (0, $.s)(() => h.registerPanel(m), [h, m]);
                        let g = ei("panels"),
                            y = f.indexOf(m); - 1 === y && (y = g);
                        let w = y === d,
                            {
                                isFocusVisible: b,
                                focusProps: _
                            } = F(),
                            x = (0, n.useMemo)(() => ({
                                selected: w,
                                focus: b
                            }), [w, b]),
                            C = (0, et.v6)({
                                ref: v,
                                id: l,
                                role: "tabpanel",
                                "aria-labelledby": null == (i = null == (r = p[y]) ? void 0 : r.current) ? void 0 : i.id,
                                tabIndex: w ? u : -1
                            }, _),
                            k = (0, et.Ci)();
                        return w || null != (a = c.unmount) && !a || null != (o = c.static) && o ? k({
                            ourProps: C,
                            theirProps: c,
                            slot: x,
                            defaultTag: "div",
                            features: em,
                            visible: w,
                            name: "Tabs.Panel"
                        }) : n.createElement(q.j, {
                            "aria-hidden": "true",
                            ...C
                        })
                    })
                })
        },
        61676: (e, t, r) => {
            "use strict";
            r.d(t, {
                Z: () => i
            });
            var n = r(14232);

            function i(e) {
                let t = n.useRef({
                    value: e,
                    previous: e
                });
                return n.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e])
            }
        },
        61792: (e, t, r) => {
            var n;

            function i(e) {
                function r() {
                    if (r.enabled) {
                        var e = +new Date;
                        r.diff = e - (n || e), r.prev = n, r.curr = e, n = e;
                        for (var i = Array(arguments.length), a = 0; a < i.length; a++) i[a] = arguments[a];
                        i[0] = t.coerce(i[0]), "string" != typeof i[0] && i.unshift("%O");
                        var o = 0;
                        i[0] = i[0].replace(/%([a-zA-Z%])/g, function(e, n) {
                            if ("%%" === e) return e;
                            o++;
                            var a = t.formatters[n];
                            if ("function" == typeof a) {
                                var s = i[o];
                                e = a.call(r, s), i.splice(o, 1), o--
                            }
                            return e
                        }), t.formatArgs.call(r, i), (r.log || t.log || console.log.bind(console)).apply(r, i)
                    }
                }
                return r.namespace = e, r.enabled = t.enabled(e), r.useColors = t.useColors(), r.color = function(e) {
                    var r, n = 0;
                    for (r in e) n = (n << 5) - n + e.charCodeAt(r) | 0;
                    return t.colors[Math.abs(n) % t.colors.length]
                }(e), "function" == typeof t.init && t.init(r), r
            }(t = e.exports = i.debug = i.default = i).coerce = function(e) {
                return e instanceof Error ? e.stack || e.message : e
            }, t.disable = function() {
                t.enable("")
            }, t.enable = function(e) {
                t.save(e), t.names = [], t.skips = [];
                for (var r = ("string" == typeof e ? e : "").split(/[\s,]+/), n = r.length, i = 0; i < n; i++) r[i] && ("-" === (e = r[i].replace(/\*/g, ".*?"))[0] ? t.skips.push(RegExp("^" + e.substr(1) + "$")) : t.names.push(RegExp("^" + e + "$")))
            }, t.enabled = function(e) {
                var r, n;
                for (r = 0, n = t.skips.length; r < n; r++)
                    if (t.skips[r].test(e)) return !1;
                for (r = 0, n = t.names.length; r < n; r++)
                    if (t.names[r].test(e)) return !0;
                return !1
            }, t.humanize = r(14885), t.names = [], t.skips = [], t.formatters = {}
        },
        66098: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => l
            });
            var n = r(14232),
                i = r(22358);
            let a = function(e) {
                    (0, n.useEffect)(e, [])
                },
                o = function(e) {
                    var t = (0, n.useRef)(e);
                    t.current = e, a(function() {
                        return function() {
                            return t.current()
                        }
                    })
                },
                s = function(e) {
                    var t = (0, n.useRef)(0),
                        r = (0, n.useState)(e),
                        i = r[0],
                        a = r[1],
                        s = (0, n.useCallback)(function(e) {
                            cancelAnimationFrame(t.current), t.current = requestAnimationFrame(function() {
                                a(e)
                            })
                        }, []);
                    return o(function() {
                        cancelAnimationFrame(t.current)
                    }), [i, s]
                },
                l = function() {
                    var e = s(function() {
                            return {
                                x: i.Bd ? window.pageXOffset : 0,
                                y: i.Bd ? window.pageYOffset : 0
                            }
                        }),
                        t = e[0],
                        r = e[1];
                    return (0, n.useEffect)(function() {
                        var e = function() {
                            r(function(e) {
                                var t = window.pageXOffset,
                                    r = window.pageYOffset;
                                return e.x !== t || e.y !== r ? {
                                    x: t,
                                    y: r
                                } : e
                            })
                        };
                        return e(), (0, i.on)(window, "scroll", e, {
                                capture: !1,
                                passive: !0
                            }),
                            function() {
                                (0, i.AU)(window, "scroll", e)
                            }
                    }, []), t
                }
        },
        67445: (e, t, r) => {
            "use strict";
            r.d(t, {
                X5: () => t4,
                yU: () => t5,
                bL: () => t9
            });
            var n = r(84632),
                i = r(96941),
                a = r(82987),
                o = r(14232),
                s, l, u, c, d, p, f, h, m, v, g, y, w = function() {
                    return s || "undefined" != typeof window && (s = window.gsap) && s.registerPlugin && s
                },
                b = 1,
                _ = [],
                x = [],
                C = [],
                k = Date.now,
                T = function(e, t) {
                    return t
                },
                E = function() {
                    var e = m.core,
                        t = e.bridge || {},
                        r = e._scrollers,
                        n = e._proxies;
                    r.push.apply(r, x), n.push.apply(n, C), x = r, C = n, T = function(e, r) {
                        return t[e](r)
                    }
                },
                S = function(e, t) {
                    return ~C.indexOf(e) && C[C.indexOf(e) + 1][t]
                },
                A = function(e) {
                    return !!~v.indexOf(e)
                },
                R = function(e, t, r, n, i) {
                    return e.addEventListener(t, r, {
                        passive: !n,
                        capture: !!i
                    })
                },
                O = function(e, t, r, n) {
                    return e.removeEventListener(t, r, !!n)
                },
                I = "scrollLeft",
                M = "scrollTop",
                P = function() {
                    return g && g.isPressed || x.cache++
                },
                N = function(e, t) {
                    var r = function r(n) {
                        if (n || 0 === n) {
                            b && (u.history.scrollRestoration = "manual");
                            var i = g && g.isPressed;
                            e(n = r.v = Math.round(n) || (g && g.iOS ? 1 : 0)), r.cacheID = x.cache, i && T("ss", n)
                        } else(t || x.cache !== r.cacheID || T("ref")) && (r.cacheID = x.cache, r.v = e());
                        return r.v + r.offset
                    };
                    return r.offset = 0, e && r
                },
                L = {
                    s: I,
                    p: "left",
                    p2: "Left",
                    os: "right",
                    os2: "Right",
                    d: "width",
                    d2: "Width",
                    a: "x",
                    sc: N(function(e) {
                        return arguments.length ? u.scrollTo(e, D.sc()) : u.pageXOffset || c[I] || d[I] || p[I] || 0
                    })
                },
                D = {
                    s: M,
                    p: "top",
                    p2: "Top",
                    os: "bottom",
                    os2: "Bottom",
                    d: "height",
                    d2: "Height",
                    a: "y",
                    op: L,
                    sc: N(function(e) {
                        return arguments.length ? u.scrollTo(L.sc(), e) : u.pageYOffset || c[M] || d[M] || p[M] || 0
                    })
                },
                j = function(e) {
                    return s.utils.toArray(e)[0] || ("string" == typeof e && !1 !== s.config().nullTargetWarn ? console.warn("Element not found:", e) : null)
                },
                F = function(e, t) {
                    var r = t.s,
                        n = t.sc,
                        i = x.indexOf(e),
                        a = n === D.sc ? 1 : 2;
                    return ~i || (i = x.push(e) - 1), x[i + a] || (x[i + a] = N(S(e, r), !0) || (A(e) ? n : N(function(t) {
                        return arguments.length ? e[r] = t : e[r]
                    })))
                },
                Z = function(e, t, r) {
                    var n = e,
                        i = e,
                        a = k(),
                        o = a,
                        s = t || 50,
                        l = Math.max(500, 3 * s),
                        u = function(e, t) {
                            var l = k();
                            t || l - a > s ? (i = n, n = e, o = a, a = l) : r ? n += e : n = i + (e - i) / (l - o) * (a - o)
                        };
                    return {
                        update: u,
                        reset: function() {
                            i = n = r ? 0 : n, o = a = 0
                        },
                        getVelocity: function(e) {
                            var t = o,
                                s = i,
                                c = k();
                            return (e || 0 === e) && e !== n && u(e), a === o || c - o > l ? 0 : (n + (r ? s : -s)) / ((r ? c : a) - t) * 1e3
                        }
                    }
                },
                z = function(e, t) {
                    return t && !e._gsapAllow && e.preventDefault(), e.changedTouches ? e.changedTouches[0] : e
                },
                U = function(e) {
                    var t = Math.max.apply(Math, e),
                        r = Math.min.apply(Math, e);
                    return Math.abs(t) >= Math.abs(r) ? t : r
                },
                H = function() {
                    (m = s.core.globals().ScrollTrigger) && m.core && E()
                },
                B = function(e) {
                    return (s = e || w()) && "undefined" != typeof document && document.body && (u = window, d = (c = document).documentElement, p = c.body, v = [u, c, d, p], s.utils.clamp, h = "onpointerenter" in p ? "pointer" : "mouse", f = W.isTouch = u.matchMedia && u.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : 2 * ("ontouchstart" in u || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0), y = W.eventTypes = ("ontouchstart" in d ? "touchstart,touchmove,touchcancel,touchend" : !("onpointerdown" in d) ? "mousedown,mousemove,mouseup,mouseup" : "pointerdown,pointermove,pointercancel,pointerup").split(","), setTimeout(function() {
                        return b = 0
                    }, 500), H(), l = 1), l
                };
            L.op = D, x.cache = 0;
            var W = function() {
                var e;

                function t(e) {
                    this.init(e)
                }
                return t.prototype.init = function(e) {
                        l || B(s) || console.warn("Please gsap.registerPlugin(Observer)"), m || H();
                        var t = e.tolerance,
                            r = e.dragMinimum,
                            n = e.type,
                            i = e.target,
                            a = e.lineHeight,
                            o = e.debounce,
                            v = e.preventDefault,
                            w = e.onStop,
                            b = e.onStopDelay,
                            x = e.ignore,
                            C = e.wheelSpeed,
                            T = e.event,
                            E = e.onDragStart,
                            S = e.onDragEnd,
                            I = e.onDrag,
                            M = e.onPress,
                            N = e.onRelease,
                            W = e.onRight,
                            V = e.onLeft,
                            $ = e.onUp,
                            K = e.onDown,
                            G = e.onChangeX,
                            Y = e.onChangeY,
                            q = e.onChange,
                            X = e.onToggleX,
                            Q = e.onToggleY,
                            J = e.onHover,
                            ee = e.onHoverEnd,
                            et = e.onMove,
                            er = e.ignoreCheck,
                            en = e.isNormalizer,
                            ei = e.onGestureStart,
                            ea = e.onGestureEnd,
                            eo = e.onWheel,
                            es = e.onEnable,
                            el = e.onDisable,
                            eu = e.onClick,
                            ec = e.scrollSpeed,
                            ed = e.capture,
                            ep = e.allowClicks,
                            ef = e.lockAxis,
                            eh = e.onLockAxis;
                        this.target = i = j(i) || d, this.vars = e, x && (x = s.utils.toArray(x)), t = t || 1e-9, r = r || 0, C = C || 1, ec = ec || 1, n = n || "wheel,touch,pointer", o = !1 !== o, a || (a = parseFloat(u.getComputedStyle(p).lineHeight) || 22);
                        var em, ev, eg, ey, ew, eb, e_, ex = this,
                            eC = 0,
                            ek = 0,
                            eT = F(i, L),
                            eE = F(i, D),
                            eS = eT(),
                            eA = eE(),
                            eR = ~n.indexOf("touch") && !~n.indexOf("pointer") && "pointerdown" === y[0],
                            eO = A(i),
                            eI = i.ownerDocument || c,
                            eM = [0, 0, 0],
                            eP = [0, 0, 0],
                            eN = 0,
                            eL = function() {
                                return eN = k()
                            },
                            eD = function(e, t) {
                                return (ex.event = e) && x && ~x.indexOf(e.target) || t && eR && "touch" !== e.pointerType || er && er(e, t)
                            },
                            ej = function() {
                                var e = ex.deltaX = U(eM),
                                    r = ex.deltaY = U(eP),
                                    n = Math.abs(e) >= t,
                                    i = Math.abs(r) >= t;
                                q && (n || i) && q(ex, e, r, eM, eP), n && (W && ex.deltaX > 0 && W(ex), V && ex.deltaX < 0 && V(ex), G && G(ex), X && ex.deltaX < 0 != eC < 0 && X(ex), eC = ex.deltaX, eM[0] = eM[1] = eM[2] = 0), i && (K && ex.deltaY > 0 && K(ex), $ && ex.deltaY < 0 && $(ex), Y && Y(ex), Q && ex.deltaY < 0 != ek < 0 && Q(ex), ek = ex.deltaY, eP[0] = eP[1] = eP[2] = 0), (ey || eg) && (et && et(ex), eg && (I(ex), eg = !1), ey = !1), eb && (eb = !1, 1) && eh && eh(ex), ew && (eo(ex), ew = !1), em = 0
                            },
                            eF = function(e, t, r) {
                                eM[r] += e, eP[r] += t, ex._vx.update(e), ex._vy.update(t), o ? em || (em = requestAnimationFrame(ej)) : ej()
                            },
                            eZ = function(e, t) {
                                "y" !== e_ && (eM[2] += e, ex._vx.update(e, !0)), "x" !== e_ && (eP[2] += t, ex._vy.update(t, !0)), ef && !e_ && (ex.axis = e_ = Math.abs(e) > Math.abs(t) ? "x" : "y", eb = !0), o ? em || (em = requestAnimationFrame(ej)) : ej()
                            },
                            ez = function(e) {
                                if (!eD(e, 1)) {
                                    var t = (e = z(e, v)).clientX,
                                        n = e.clientY,
                                        i = t - ex.x,
                                        a = n - ex.y,
                                        o = ex.isDragging;
                                    ex.x = t, ex.y = n, (o || Math.abs(ex.startX - t) >= r || Math.abs(ex.startY - n) >= r) && (I && (eg = !0), o || (ex.isDragging = !0), eZ(i, a), o || E && E(ex))
                                }
                            },
                            eU = ex.onPress = function(e) {
                                !eD(e, 1) && (ex.axis = e_ = null, ev.pause(), ex.isPressed = !0, e = z(e), eC = ek = 0, ex.startX = ex.x = e.clientX, ex.startY = ex.y = e.clientY, ex._vx.reset(), ex._vy.reset(), R(en ? i : eI, y[1], ez, v, !0), ex.deltaX = ex.deltaY = 0, M && M(ex))
                            },
                            eH = function(e) {
                                if (!eD(e, 1)) {
                                    O(en ? i : eI, y[1], ez, !0);
                                    var t = ex.isDragging && (Math.abs(ex.x - ex.startX) > 3 || Math.abs(ex.y - ex.startY) > 3),
                                        r = z(e);
                                    !t && (ex._vx.reset(), ex._vy.reset(), v && ep && s.delayedCall(.08, function() {
                                        if (k() - eN > 300 && !e.defaultPrevented) {
                                            if (e.target.click) e.target.click();
                                            else if (eI.createEvent) {
                                                var t = eI.createEvent("MouseEvents");
                                                t.initMouseEvent("click", !0, !0, u, 1, r.screenX, r.screenY, r.clientX, r.clientY, !1, !1, !1, !1, 0, null), e.target.dispatchEvent(t)
                                            }
                                        }
                                    })), ex.isDragging = ex.isGesturing = ex.isPressed = !1, w && !en && ev.restart(!0), S && t && S(ex), N && N(ex, t)
                                }
                            },
                            eB = function(e) {
                                return e.touches && e.touches.length > 1 && (ex.isGesturing = !0) && ei(e, ex.isDragging)
                            },
                            eW = function() {
                                return ex.isGesturing = !1, ea(ex)
                            },
                            eV = function(e) {
                                if (!eD(e)) {
                                    var t = eT(),
                                        r = eE();
                                    eF((t - eS) * ec, (r - eA) * ec, 1), eS = t, eA = r, w && ev.restart(!0)
                                }
                            },
                            e$ = function(e) {
                                if (!eD(e)) {
                                    e = z(e, v), eo && (ew = !0);
                                    var t = (1 === e.deltaMode ? a : 2 === e.deltaMode ? u.innerHeight : 1) * C;
                                    eF(e.deltaX * t, e.deltaY * t, 0), w && !en && ev.restart(!0)
                                }
                            },
                            eK = function(e) {
                                if (!eD(e)) {
                                    var t = e.clientX,
                                        r = e.clientY,
                                        n = t - ex.x,
                                        i = r - ex.y;
                                    ex.x = t, ex.y = r, ey = !0, (n || i) && eZ(n, i)
                                }
                            },
                            eG = function(e) {
                                ex.event = e, J(ex)
                            },
                            eY = function(e) {
                                ex.event = e, ee(ex)
                            },
                            eq = function(e) {
                                return eD(e) || z(e, v) && eu(ex)
                            };
                        ev = ex._dc = s.delayedCall(b || .25, function() {
                            ex._vx.reset(), ex._vy.reset(), ev.pause(), w && w(ex)
                        }).pause(), ex.deltaX = ex.deltaY = 0, ex._vx = Z(0, 50, !0), ex._vy = Z(0, 50, !0), ex.scrollX = eT, ex.scrollY = eE, ex.isDragging = ex.isGesturing = ex.isPressed = !1, ex.enable = function(e) {
                            return !ex.isEnabled && (R(eO ? eI : i, "scroll", P), n.indexOf("scroll") >= 0 && R(eO ? eI : i, "scroll", eV, v, ed), n.indexOf("wheel") >= 0 && R(i, "wheel", e$, v, ed), (n.indexOf("touch") >= 0 && f || n.indexOf("pointer") >= 0) && (R(i, y[0], eU, v, ed), R(eI, y[2], eH), R(eI, y[3], eH), ep && R(i, "click", eL, !1, !0), eu && R(i, "click", eq), ei && R(eI, "gesturestart", eB), ea && R(eI, "gestureend", eW), J && R(i, h + "enter", eG), ee && R(i, h + "leave", eY), et && R(i, h + "move", eK)), ex.isEnabled = !0, e && e.type && eU(e), es && es(ex)), ex
                        }, ex.disable = function() {
                            ex.isEnabled && (_.filter(function(e) {
                                return e !== ex && A(e.target)
                            }).length || O(eO ? eI : i, "scroll", P), ex.isPressed && (ex._vx.reset(), ex._vy.reset(), O(en ? i : eI, y[1], ez, !0)), O(eO ? eI : i, "scroll", eV, ed), O(i, "wheel", e$, ed), O(i, y[0], eU, ed), O(eI, y[2], eH), O(eI, y[3], eH), O(i, "click", eL, !0), O(i, "click", eq), O(eI, "gesturestart", eB), O(eI, "gestureend", eW), O(i, h + "enter", eG), O(i, h + "leave", eY), O(i, h + "move", eK), ex.isEnabled = ex.isPressed = ex.isDragging = !1, el && el(ex))
                        }, ex.kill = function() {
                            ex.disable();
                            var e = _.indexOf(ex);
                            e >= 0 && _.splice(e, 1), g === ex && (g = 0)
                        }, _.push(ex), en && A(i) && (g = ex), ex.enable(T)
                    }, e = [{
                        key: "velocityX",
                        get: function() {
                            return this._vx.getVelocity()
                        }
                    }, {
                        key: "velocityY",
                        get: function() {
                            return this._vy.getVelocity()
                        }
                    }],
                    function(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }(t.prototype, e), t
            }();
            W.version = "3.11.0", W.create = function(e) {
                return new W(e)
            }, W.register = B, W.getAll = function() {
                return _.slice()
            }, W.getById = function(e) {
                return _.filter(function(t) {
                    return t.vars.id === e
                })[0]
            }, w() && s.registerPlugin(W);
            var V, $, K, G, Y, q, X, Q, J, ee, et, er, en, ei, ea, eo, es, el, eu, ec, ed, ep, ef, eh, em, ev, eg, ey, ew, eb, e_, ex, eC = 1,
                ek = Date.now,
                eT = ek(),
                eE = 0,
                eS = 0,
                eA = function() {
                    return ei = 1
                },
                eR = function() {
                    return ei = 0
                },
                eO = function(e) {
                    return e
                },
                eI = function(e) {
                    return Math.round(1e5 * e) / 1e5 || 0
                },
                eM = function() {
                    return "undefined" != typeof window
                },
                eP = function() {
                    return V || eM() && (V = window.gsap) && V.registerPlugin && V
                },
                eN = function(e) {
                    return !!~X.indexOf(e)
                },
                eL = function(e) {
                    return S(e, "getBoundingClientRect") || (eN(e) ? function() {
                        return tF.width = K.innerWidth, tF.height = K.innerHeight, tF
                    } : function() {
                        return e8(e)
                    })
                },
                eD = function(e, t, r) {
                    var n = r.d,
                        i = r.d2,
                        a = r.a;
                    return (a = S(e, "getBoundingClientRect")) ? function() {
                        return a()[n]
                    } : function() {
                        return (t ? K["inner" + i] : e["client" + i]) || 0
                    }
                },
                ej = function(e, t) {
                    var r = t.s,
                        n = t.d2,
                        i = t.d,
                        a = t.a;
                    return (a = S(e, r = "scroll" + n)) ? a() - eL(e)()[i] : eN(e) ? (Y[r] || q[r]) - (K["inner" + n] || Y["client" + n] || q["client" + n]) : e[r] - e["offset" + n]
                },
                eF = function(e, t) {
                    for (var r = 0; r < eu.length; r += 3)(!t || ~t.indexOf(eu[r + 1])) && e(eu[r], eu[r + 1], eu[r + 2])
                },
                eZ = function(e) {
                    return "string" == typeof e
                },
                ez = function(e) {
                    return "function" == typeof e
                },
                eU = function(e) {
                    return "number" == typeof e
                },
                eH = function(e) {
                    return "object" == typeof e
                },
                eB = function(e, t, r) {
                    return e && e.progress(+!t) && r && e.pause()
                },
                eW = function(e, t) {
                    if (e.enabled) {
                        var r = t(e);
                        r && r.totalTime && (e.callbackAnimation = r)
                    }
                },
                eV = Math.abs,
                e$ = "left",
                eK = "right",
                eG = "bottom",
                eY = "width",
                eq = "height",
                eX = "Right",
                eQ = "Left",
                eJ = "Bottom",
                e0 = "padding",
                e1 = "margin",
                e2 = "Width",
                e3 = "Height",
                e4 = function(e) {
                    return K.getComputedStyle(e)
                },
                e5 = function(e) {
                    var t = e4(e).position;
                    e.style.position = "absolute" === t || "fixed" === t ? t : "relative"
                },
                e6 = function(e, t) {
                    for (var r in t) r in e || (e[r] = t[r]);
                    return e
                },
                e8 = function(e, t) {
                    var r = t && "matrix(1, 0, 0, 1, 0, 0)" !== e4(e)[ea] && V.to(e, {
                            x: 0,
                            y: 0,
                            xPercent: 0,
                            yPercent: 0,
                            rotation: 0,
                            rotationX: 0,
                            rotationY: 0,
                            scale: 1,
                            skewX: 0,
                            skewY: 0
                        }).progress(1),
                        n = e.getBoundingClientRect();
                    return r && r.progress(0).kill(), n
                },
                e9 = function(e, t) {
                    var r = t.d2;
                    return e["offset" + r] || e["client" + r] || 0
                },
                e7 = function(e) {
                    var t, r = [],
                        n = e.labels,
                        i = e.duration();
                    for (t in n) r.push(n[t] / i);
                    return r
                },
                te = function(e) {
                    var t = V.utils.snap(e),
                        r = Array.isArray(e) && e.slice(0).sort(function(e, t) {
                            return e - t
                        });
                    return r ? function(e, n, i) {
                        var a;
                        if (void 0 === i && (i = .001), !n) return t(e);
                        if (n > 0) {
                            for (e -= i, a = 0; a < r.length; a++)
                                if (r[a] >= e) return r[a];
                            return r[a - 1]
                        }
                        for (a = r.length, e += i; a--;)
                            if (r[a] <= e) return r[a];
                        return r[0]
                    } : function(r, n, i) {
                        void 0 === i && (i = .001);
                        var a = t(r);
                        return !n || Math.abs(a - r) < i || a - r < 0 == n < 0 ? a : t(n < 0 ? r - e : r + e)
                    }
                },
                tt = function(e, t, r, n) {
                    return r.split(",").forEach(function(r) {
                        return e(t, r, n)
                    })
                },
                tr = function(e, t, r, n, i) {
                    return e.addEventListener(t, r, {
                        passive: !n,
                        capture: !!i
                    })
                },
                tn = function(e, t, r, n) {
                    return e.removeEventListener(t, r, !!n)
                },
                ti = function(e, t, r) {
                    return r && r.wheelHandler && e(t, "wheel", r)
                },
                ta = {
                    startColor: "green",
                    endColor: "red",
                    indent: 0,
                    fontSize: "16px",
                    fontWeight: "normal"
                },
                to = {
                    toggleActions: "play",
                    anticipatePin: 0
                },
                ts = {
                    top: 0,
                    left: 0,
                    center: .5,
                    bottom: 1,
                    right: 1
                },
                tl = function(e, t) {
                    if (eZ(e)) {
                        var r = e.indexOf("="),
                            n = ~r ? (e.charAt(r - 1) + 1) * parseFloat(e.substr(r + 1)) : 0;
                        ~r && (e.indexOf("%") > r && (n *= t / 100), e = e.substr(0, r - 1)), e = n + (e in ts ? ts[e] * t : ~e.indexOf("%") ? parseFloat(e) * t / 100 : parseFloat(e) || 0)
                    }
                    return e
                },
                tu = function(e, t, r, n, i, a, o, s) {
                    var l = i.startColor,
                        u = i.endColor,
                        c = i.fontSize,
                        d = i.indent,
                        p = i.fontWeight,
                        f = G.createElement("div"),
                        h = eN(r) || "fixed" === S(r, "pinType"),
                        m = -1 !== e.indexOf("scroller"),
                        v = h ? q : r,
                        g = -1 !== e.indexOf("start"),
                        y = g ? l : u,
                        w = "border-color:" + y + ";font-size:" + c + ";color:" + y + ";font-weight:" + p + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
                    return w += "position:" + ((m || s) && h ? "fixed;" : "absolute;"), (m || s || !h) && (w += (n === D ? eK : eG) + ":" + (a + parseFloat(d)) + "px;"), o && (w += "box-sizing:border-box;text-align:left;width:" + o.offsetWidth + "px;"), f._isStart = g, f.setAttribute("class", "gsap-marker-" + e + (t ? " marker-" + t : "")), f.style.cssText = w, f.innerText = t || 0 === t ? e + "-" + t : e, v.children[0] ? v.insertBefore(f, v.children[0]) : v.appendChild(f), f._offset = f["offset" + n.op.d2], tc(f, 0, n, g), f
                },
                tc = function(e, t, r, n) {
                    var i = {
                            display: "block"
                        },
                        a = r[n ? "os2" : "p2"],
                        o = r[n ? "p2" : "os2"];
                    e._isFlipped = n, i[r.a + "Percent"] = n ? -100 : 0, i[r.a] = n ? "1px" : 0, i["border" + a + e2] = 1, i["border" + o + e2] = 0, i[r.p] = t + "px", V.set(e, i)
                },
                td = [],
                tp = {},
                tf = function() {
                    return ek() - eE > 34 && tR()
                },
                th = function() {
                    ef && ef.isPressed && !(ef.startX > q.clientWidth) || (x.cache++, eb || (eb = requestAnimationFrame(tR)), eE || tb("scrollStart"), eE = ek())
                },
                tm = function() {
                    ev = K.innerWidth, em = K.innerHeight
                },
                tv = function() {
                    x.cache++, !(!en && !ep && !G.fullscreenElement && !G.webkitFullscreenElement && (!eh || ev !== K.innerWidth || Math.abs(K.innerHeight - em) > .25 * K.innerHeight)) || Q.restart(!0)
                },
                tg = {},
                ty = [],
                tw = function e() {
                    return tn(tB, "scrollEnd", e) || tE(!0)
                },
                tb = function(e) {
                    return tg[e] && tg[e].map(function(e) {
                        return e()
                    }) || ty
                },
                t_ = [],
                tx = function(e) {
                    for (var t = 0; t < t_.length; t += 5)(!e || t_[t + 4] && t_[t + 4].query === e) && (t_[t].style.cssText = t_[t + 1], t_[t].getBBox && t_[t].setAttribute("transform", t_[t + 2] || ""), t_[t + 3].uncache = 1)
                },
                tC = function(e, t) {
                    var r;
                    for (eo = 0; eo < td.length; eo++)(r = td[eo]) && (!t || r._ctx === t) && (e ? r.kill(1) : r.revert(!0, !0));
                    t && tx(t), t || tb("revert")
                },
                tk = function() {
                    return x.cache++ && x.forEach(function(e) {
                        return "function" == typeof e && (e.rec = 0)
                    })
                },
                tT = 0,
                tE = function(e, t) {
                    if (eE && !e) return void tr(tB, "scrollEnd", tw);
                    e_ = !0;
                    var r = tb("refreshInit");
                    ec && tB.sort(), t || tC(), td.slice(0).forEach(function(e) {
                        return e.refresh()
                    }), td.forEach(function(e) {
                        return "max" === e.vars.end && e.setPositions(e.start, Math.max(e.start + 1, ej(e.scroller, e._dir)))
                    }), r.forEach(function(e) {
                        return e && e.render && e.render(-1)
                    }), tk(), Q.pause(), tT++, e_ = !1, tb("refresh")
                },
                tS = 0,
                tA = 1,
                tR = function() {
                    if (!e_) {
                        tB.isUpdating = !0, ex && ex.update(0);
                        var e = td.length,
                            t = ek(),
                            r = t - eT >= 50,
                            n = e && td[0].scroll();
                        if (tA = tS > n ? -1 : 1, tS = n, r && (eE && !ei && t - eE > 200 && (eE = 0, tb("scrollEnd")), et = eT, eT = t), tA < 0) {
                            for (eo = e; eo-- > 0;) td[eo] && td[eo].update(0, r);
                            tA = 1
                        } else
                            for (eo = 0; eo < e; eo++) td[eo] && td[eo].update(0, r);
                        tB.isUpdating = !1
                    }
                    eb = 0
                },
                tO = [e$, "top", eG, eK, e1 + eJ, e1 + eX, e1 + "Top", e1 + eQ, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"],
                tI = tO.concat([eY, eq, "boxSizing", "max" + e2, "max" + e3, "position", e1, e0, e0 + "Top", e0 + eX, e0 + eJ, e0 + eQ]),
                tM = function(e, t, r) {
                    tL(r);
                    var n = e._gsap;
                    if (n.spacerIsNative) tL(n.spacerState);
                    else if (e._gsap.swappedIn) {
                        var i = t.parentNode;
                        i && (i.insertBefore(e, t), i.removeChild(t))
                    }
                    e._gsap.swappedIn = !1
                },
                tP = function(e, t, r, n) {
                    if (!e._gsap.swappedIn) {
                        for (var i, a = tO.length, o = t.style, s = e.style; a--;) o[i = tO[a]] = r[i];
                        o.position = "absolute" === r.position ? "absolute" : "relative", "inline" === r.display && (o.display = "inline-block"), s[eG] = s[eK] = o.flexBasis = "auto", o.overflow = "visible", o.boxSizing = "border-box", o[eY] = e9(e, L) + "px", o[eq] = e9(e, D) + "px", o[e0] = s[e1] = s.top = s[e$] = "0", tL(n), s[eY] = s["max" + e2] = r[eY], s[eq] = s["max" + e3] = r[eq], s[e0] = r[e0], e.parentNode !== t && (e.parentNode.insertBefore(t, e), t.appendChild(e)), e._gsap.swappedIn = !0
                    }
                },
                tN = /([A-Z])/g,
                tL = function(e) {
                    if (e) {
                        var t, r, n = e.t.style,
                            i = e.length,
                            a = 0;
                        for ((e.t._gsap || V.core.getCache(e.t)).uncache = 1; a < i; a += 2) r = e[a + 1], t = e[a], r ? n[t] = r : n[t] && n.removeProperty(t.replace(tN, "-$1").toLowerCase())
                    }
                },
                tD = function(e) {
                    for (var t = tI.length, r = e.style, n = [], i = 0; i < t; i++) n.push(tI[i], r[tI[i]]);
                    return n.t = e, n
                },
                tj = function(e, t, r) {
                    for (var n, i = [], a = e.length, o = 8 * !!r; o < a; o += 2) n = e[o], i.push(n, n in t ? t[n] : e[o + 1]);
                    return i.t = e.t, i
                },
                tF = {
                    left: 0,
                    top: 0
                },
                tZ = function(e, t, r, n, i, a, o, s, l, u, c, d, p) {
                    ez(e) && (e = e(s)), eZ(e) && "max" === e.substr(0, 3) && (e = d + ("=" === e.charAt(4) ? tl("0" + e.substr(3), r) : 0));
                    var f, h, m, v = p ? p.time() : 0;
                    if (p && p.seek(0), eU(e)) o && tc(o, r, n, !0);
                    else {
                        ez(t) && (t = t(s));
                        var g, y, w, b, _ = (e || "0").split(" ");
                        (g = e8(m = j(t) || q) || {}).left || g.top || "none" !== e4(m).display || (b = m.style.display, m.style.display = "block", g = e8(m), b ? m.style.display = b : m.style.removeProperty("display")), y = tl(_[0], g[n.d]), w = tl(_[1] || "0", r), e = g[n.p] - l[n.p] - u + y + i - w, o && tc(o, w, n, r - w < 20 || o._isStart && w > 20), r -= r - w
                    }
                    if (a) {
                        var x = e + r,
                            C = a._isStart;
                        f = "scroll" + n.d2, tc(a, x, n, C && x > 20 || !C && (c ? Math.max(q[f], Y[f]) : a.parentNode[f]) <= x + 1), c && (l = e8(o), c && (a.style[n.op.p] = l[n.op.p] - n.op.m - a._offset + "px"))
                    }
                    return p && m && (f = e8(m), p.seek(d), h = e8(m), p._caScrollDist = f[n.p] - h[n.p], e = e / p._caScrollDist * d), p && p.seek(v), p ? e : Math.round(e)
                },
                tz = /(webkit|moz|length|cssText|inset)/i,
                tU = function(e, t, r, n) {
                    if (e.parentNode !== t) {
                        var i, a, o = e.style;
                        if (t === q) {
                            for (i in e._stOrig = o.cssText, a = e4(e)) + i || tz.test(i) || !a[i] || "string" != typeof o[i] || "0" === i || (o[i] = a[i]);
                            o.top = r, o.left = n
                        } else o.cssText = e._stOrig;
                        V.core.getCache(e).uncache = 1, t.appendChild(e)
                    }
                },
                tH = function(e, t) {
                    var r, n, i = F(e, t),
                        a = "_scroll" + t.p2,
                        o = function t(o, s, l, u, c) {
                            var d = t.tween,
                                p = s.onComplete,
                                f = {};
                            return l = l || i(), c = u && c || 0, u = u || o - l, d && d.kill(), r = Math.round(l), s[a] = o, s.modifiers = f, f[a] = function(e) {
                                return (e = Math.round(i())) !== r && e !== n && Math.abs(e - r) > 3 && Math.abs(e - n) > 3 ? (d.kill(), t.tween = 0) : e = l + u * d.ratio + c * d.ratio * d.ratio, n = r, r = Math.round(e)
                            }, s.onComplete = function() {
                                t.tween = 0, p && p.call(d)
                            }, d = t.tween = V.to(e, s)
                        };
                    return e[a] = i, i.wheelHandler = function() {
                        return o.tween && o.tween.kill() && (o.tween = 0)
                    }, tr(e, "wheel", i.wheelHandler), o
                },
                tB = function() {
                    function e(t, r) {
                        $ || e.register(V) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), this.init(t, r)
                    }
                    return e.prototype.init = function(t, r) {
                        if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !eS) {
                            this.update = this.refresh = this.kill = eO;
                            return
                        }
                        var n, i, a, o, s, l, u, c, d, p, f, h, m, v, g, y, w, b, _, x, k, T, E, A, R, O, I, M, P, N, Z, z, U, H, B, W, $, X, Q, er, ea = t = e6(eZ(t) || eU(t) || t.nodeType ? {
                                trigger: t
                            } : t, to),
                            es = ea.onUpdate,
                            el = ea.toggleClass,
                            eu = ea.id,
                            ep = ea.onToggle,
                            ef = ea.onRefresh,
                            eh = ea.scrub,
                            em = ea.trigger,
                            ev = ea.pin,
                            eg = ea.pinSpacing,
                            eb = ea.invalidateOnRefresh,
                            eT = ea.anticipatePin,
                            eA = ea.onScrubComplete,
                            eR = ea.onSnapComplete,
                            eM = ea.once,
                            eP = ea.snap,
                            eF = ea.pinReparent,
                            e$ = ea.pinSpacer,
                            eK = ea.containerAnimation,
                            eG = ea.fastScrollEnd,
                            tt = ea.preventOverlaps,
                            ti = t.horizontal || t.containerAnimation && !1 !== t.horizontal ? L : D,
                            ts = !eh && 0 !== eh,
                            tc = j(t.scroller || K),
                            tf = V.core.getCache(tc),
                            tm = eN(tc),
                            tg = ("pinType" in t ? t.pinType : S(tc, "pinType") || tm && "fixed") === "fixed",
                            ty = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack],
                            tb = ts && t.toggleActions.split(" "),
                            t_ = "markers" in t ? t.markers : to.markers,
                            tx = tm ? 0 : parseFloat(e4(tc)["border" + ti.p2 + e2]) || 0,
                            tC = this,
                            tk = t.onRefreshInit && function() {
                                return t.onRefreshInit(tC)
                            },
                            tT = eD(tc, tm, ti),
                            tE = !tm || ~C.indexOf(tc) ? eL(tc) : function() {
                                return tF
                            },
                            tS = 0,
                            tR = 0,
                            tO = F(tc, ti);
                        if (ey(tC), tC._dir = ti, eT *= 45, tC.scroller = tc, tC.scroll = eK ? eK.time.bind(eK) : tO, l = tO(), tC.vars = t, r = r || t.animation, "refreshPriority" in t && (ec = 1, -9999 === t.refreshPriority && (ex = tC)), tf.tweenScroll = tf.tweenScroll || {
                                top: tH(tc, D),
                                left: tH(tc, L)
                            }, tC.tweenTo = a = tf.tweenScroll[ti.p], tC.scrubDuration = function(e) {
                                (U = eU(e) && e) ? z ? z.duration(e) : z = V.to(r, {
                                    ease: "expo",
                                    totalProgress: "+=0.001",
                                    duration: U,
                                    paused: !0,
                                    onComplete: function() {
                                        return eA && eA(tC)
                                    }
                                }): (z && z.progress(1).kill(), z = 0)
                            }, r && (r.vars.lazy = !1, r._initted || !1 !== r.vars.immediateRender && !1 !== t.immediateRender && r.render(0, !0, !0), tC.animation = r.pause(), r.scrollTrigger = tC, tC.scrubDuration(eh), N = 0, eu || (eu = r.vars.id)), td.push(tC), eP && ((!eH(eP) || eP.push) && (eP = {
                                snapTo: eP
                            }), "scrollBehavior" in q.style && V.set(tm ? [q, Y] : tc, {
                                scrollBehavior: "auto"
                            }), s = ez(eP.snapTo) ? eP.snapTo : "labels" === eP.snapTo ? (n = r, function(e) {
                                return V.utils.snap(e7(n), e)
                            }) : "labelsDirectional" === eP.snapTo ? (i = r, function(e, t) {
                                return te(e7(i))(e, t.direction)
                            }) : !1 !== eP.directional ? function(e, t) {
                                return te(eP.snapTo)(e, ek() - tR < 500 ? 0 : t.direction)
                            } : V.utils.snap(eP.snapTo), H = eH(H = eP.duration || {
                                min: .1,
                                max: 2
                            }) ? ee(H.min, H.max) : ee(H, H), B = V.delayedCall(eP.delay || U / 2 || .1, function() {
                                var e = tO(),
                                    t = ek() - tR < 500,
                                    n = a.tween;
                                if ((t || 10 > Math.abs(tC.getVelocity())) && !n && !ei && tS !== e) {
                                    var i = (e - c) / g,
                                        o = r && !ts ? r.totalProgress() : i,
                                        l = t ? 0 : (o - Z) / (ek() - et) * 1e3 || 0,
                                        u = V.utils.clamp(-i, 1 - i, eV(l / 2) * l / .185),
                                        p = i + (!1 === eP.inertia ? 0 : u),
                                        f = ee(0, 1, s(p, tC)),
                                        h = Math.round(c + f * g),
                                        m = eP,
                                        v = m.onStart,
                                        y = m.onInterrupt,
                                        w = m.onComplete;
                                    if (e <= d && e >= c && h !== e) {
                                        if (n && !n._initted && n.data <= eV(h - e)) return;
                                        !1 === eP.inertia && (u = f - i), a(h, {
                                            duration: H(eV(.185 * Math.max(eV(p - o), eV(f - o)) / l / .05 || 0)),
                                            ease: eP.ease || "power3",
                                            data: eV(h - e),
                                            onInterrupt: function() {
                                                return B.restart(!0) && y && y(tC)
                                            },
                                            onComplete: function() {
                                                tC.update(), tS = tO(), N = Z = r && !ts ? r.totalProgress() : tC.progress, eR && eR(tC), w && w(tC)
                                            }
                                        }, e, u * g, h - e - u * g), v && v(tC, a.tween)
                                    }
                                } else tC.isActive && tS !== e && B.restart(!0)
                            }).pause()), eu && (tp[eu] = tC), (er = (em = tC.trigger = j(em || ev)) && em._gsap && em._gsap.stRevert) && (er = er(tC)), ev = !0 === ev ? em : j(ev), eZ(el) && (el = {
                                targets: em,
                                className: el
                            }), ev && (!1 === eg || eg === e1 || (eg = (!!eg || "flex" !== e4(ev.parentNode).display) && e0), tC.pin = ev, !1 !== t.force3D && V.set(ev, {
                                force3D: !0
                            }), (o = V.core.getCache(ev)).spacer ? y = o.pinState : (e$ && ((e$ = j(e$)) && !e$.nodeType && (e$ = e$.current || e$.nativeElement), o.spacerIsNative = !!e$, e$ && (o.spacerState = tD(e$))), o.spacer = _ = e$ || G.createElement("div"), _.classList.add("pin-spacer"), eu && _.classList.add("pin-spacer-" + eu), o.pinState = y = tD(ev)), tC.spacer = _ = o.spacer, R = (P = e4(ev))[eg + ti.os2], k = V.getProperty(ev), T = V.quickSetter(ev, ti.a, "px"), tP(ev, _, P), b = tD(ev)), t_) {
                            v = eH(t_) ? e6(t_, ta) : ta, h = tu("scroller-start", eu, tc, ti, v, 0), m = tu("scroller-end", eu, tc, ti, v, 0, h), x = h["offset" + ti.op.d2];
                            var tI = j(S(tc, "content") || tc);
                            p = this.markerStart = tu("start", eu, tI, ti, v, x, 0, eK), f = this.markerEnd = tu("end", eu, tI, ti, v, x, 0, eK), eK && (Q = V.quickSetter([p, f], ti.a, "px")), tg || C.length && !0 === S(tc, "fixedMarkers") || (e5(tm ? q : tc), V.set([h, m], {
                                force3D: !0
                            }), I = V.quickSetter(h, ti.a, "px"), M = V.quickSetter(m, ti.a, "px"))
                        }
                        if (eK) {
                            var tN = eK.vars.onUpdate,
                                tz = eK.vars.onUpdateParams;
                            eK.eventCallback("onUpdate", function() {
                                tC.update(0, 0, 1), tN && tN.apply(tz || [])
                            })
                        }
                        tC.previous = function() {
                            return td[td.indexOf(tC) - 1]
                        }, tC.next = function() {
                            return td[td.indexOf(tC) + 1]
                        }, tC.revert = function(e, t) {
                            if (!t) return tC.kill(!0);
                            var n = !1 !== e || !tC.enabled,
                                i = en;
                            n !== tC.isReverted && (n && (!tC.scroll.rec && en && e_ && (tC.scroll.rec = tO()), $ = Math.max(tO(), tC.scroll.rec || 0), W = tC.progress, X = r && r.progress()), p && [p, f, h, m].forEach(function(e) {
                                return e.style.display = n ? "none" : "block"
                            }), n && (en = 1), tC.update(n), en = i, ev && (n ? tM(ev, _, y) : eF && tC.isActive || tP(ev, _, e4(ev), O)), tC.isReverted = n)
                        }, tC.refresh = function(n, i) {
                            if (!en && tC.enabled || i) {
                                if (ev && n && eE) return void tr(e, "scrollEnd", tw);
                                !e_ && tk && tk(tC), en = 1, tR = ek(), a.tween && (a.tween.kill(), a.tween = 0), z && z.pause(), eb && r && r.revert().invalidate(), tC.isReverted || tC.revert(!0, !0);
                                for (var o, s, v, x, C, T, S, R, I, M, P = tT(), N = tE(), Z = eK ? eK.duration() : ej(tc, ti), U = 0, H = 0, K = t.end, G = t.endTrigger || em, Y = t.start || (0 !== t.start && em ? ev ? "0 0" : "0 100%" : 0), Q = tC.pinnedContainer = t.pinnedContainer && j(t.pinnedContainer), J = em && Math.max(0, td.indexOf(tC)) || 0, ee = J; ee--;)(T = td[ee]).end || T.refresh(0, 1) || (en = 1), (S = T.pin) && (S === em || S === ev) && !T.isReverted && (M || (M = []), M.unshift(T), T.revert(!0, !0)), T !== td[ee] && (J--, ee--);
                                for (ez(Y) && (Y = Y(tC)), c = tZ(Y, em, P, ti, tO(), p, h, tC, N, tx, tg, Z, eK) || (ev ? -.001 : 0), ez(K) && (K = K(tC)), eZ(K) && !K.indexOf("+=") && (~K.indexOf(" ") ? K = (eZ(Y) ? Y.split(" ")[0] : "") + K : (U = tl(K.substr(2), P), K = eZ(Y) ? Y : c + U, G = em)), g = (d = Math.max(c, tZ(K || (G ? "100% 0" : Z), G, P, ti, tO() + U, f, m, tC, N, tx, tg, Z, eK)) || -.001) - c || (c -= .01) && .001, U = 0, ee = J; ee--;)(S = (T = td[ee]).pin) && T.start - T._pinPush < c && !eK && T.end > 0 && (o = T.end - T.start, S !== em && S !== Q || eU(Y) || (U += o * (1 - T.progress)), S === ev && (H += o));
                                if (c += U, d += U, tC._pinPush = H, p && U && ((o = {})[ti.a] = "+=" + U, Q && (o[ti.p] = "-=" + tO()), V.set([p, f], o)), ev) o = e4(ev), x = ti === D, v = tO(), E = parseFloat(k(ti.a)) + H, !Z && d > 1 && ((tm ? q : tc).style["overflow-" + ti.a] = "scroll"), tP(ev, _, o), b = tD(ev), s = e8(ev, !0), R = tg && F(tc, x ? L : D)(), eg && ((O = [eg + ti.os2, g + H + "px"]).t = _, (ee = eg === e0 ? e9(ev, ti) + g + H : 0) && O.push(ti.d, ee + "px"), tL(O), tg && tO($)), tg && ((C = {
                                    top: s.top + (x ? v - c : R) + "px",
                                    left: s.left + (x ? R : v - c) + "px",
                                    boxSizing: "border-box",
                                    position: "fixed"
                                })[eY] = C["max" + e2] = Math.ceil(s.width) + "px", C[eq] = C["max" + e3] = Math.ceil(s.height) + "px", C[e1] = C[e1 + "Top"] = C[e1 + eX] = C[e1 + eJ] = C[e1 + eQ] = "0", C[e0] = o[e0], C[e0 + "Top"] = o[e0 + "Top"], C[e0 + eX] = o[e0 + eX], C[e0 + eJ] = o[e0 + eJ], C[e0 + eQ] = o[e0 + eQ], w = tj(y, C, eF)), r ? (I = r._initted, ed(1), r.render(r.duration(), !0, !0), A = k(ti.a) - E + g + H, g !== A && tg && w.splice(w.length - 2, 2), r.render(0, !0, !0), I || r.invalidate(), ed(0)) : A = g;
                                else if (em && tO() && !eK)
                                    for (s = em.parentNode; s && s !== q;) s._pinOffset && (c -= s._pinOffset, d -= s._pinOffset), s = s.parentNode;
                                M && M.forEach(function(e) {
                                    return e.revert(!1, !0)
                                }), tC.start = c, tC.end = d, l = u = tO(), eK || (l < $ && tO($), tC.scroll.rec = 0), tC.revert(!1, !0), B && (tS = -1, tC.isActive && tO(c + g * W), B.restart(!0)), en = 0, r && ts && (r._initted || X) && r.progress() !== X && r.progress(X, !0).render(r.time(), !0, !0), (W !== tC.progress || eK) && (r && !ts && r.totalProgress(W, !0), tC.progress = (l - c) / g === W ? 0 : W, tC.update(0, 0, 1)), ev && eg && (_._pinOffset = Math.round(tC.progress * A)), ef && ef(tC)
                            }
                        }, tC.getVelocity = function() {
                            return (tO() - u) / (ek() - et) * 1e3 || 0
                        }, tC.endAnimation = function() {
                            eB(tC.callbackAnimation), r && (z ? z.progress(1) : r.paused() ? ts || eB(r, tC.direction < 0, 1) : eB(r, r.reversed()))
                        }, tC.labelToScroll = function(e) {
                            return r && r.labels && (c || tC.refresh() || c) + r.labels[e] / r.duration() * g || 0
                        }, tC.getTrailing = function(e) {
                            var t = td.indexOf(tC),
                                r = tC.direction > 0 ? td.slice(0, t).reverse() : td.slice(t + 1);
                            return (eZ(e) ? r.filter(function(t) {
                                return t.vars.preventOverlaps === e
                            }) : r).filter(function(e) {
                                return tC.direction > 0 ? e.end <= c : e.start >= d
                            })
                        }, tC.update = function(e, t, n) {
                            if (!eK || n || e) {
                                var i, o, s, p, f, m, v, y = tC.scroll(),
                                    x = e ? 0 : (y - c) / g,
                                    C = x < 0 ? 0 : x > 1 ? 1 : x || 0,
                                    k = tC.progress;
                                if (t && (u = l, l = eK ? tO() : y, eP && (Z = N, N = r && !ts ? r.totalProgress() : C)), eT && !C && ev && !en && !eC && eE && c < y + (y - u) / (ek() - et) * eT && (C = 1e-4), C !== k && tC.enabled) {
                                    if (p = (f = (i = tC.isActive = !!C && C < 1) != (!!k && k < 1)) || !!C != !!k, tC.direction = C > k ? 1 : -1, tC.progress = C, p && !en && (o = C && !k ? 0 : 1 === C ? 1 : 1 === k ? 2 : 3, ts && (s = !f && "none" !== tb[o + 1] && tb[o + 1] || tb[o], v = r && ("complete" === s || "reset" === s || s in r))), tt && (f || v) && (v || eh || !r) && (ez(tt) ? tt(tC) : tC.getTrailing(tt).forEach(function(e) {
                                            return e.endAnimation()
                                        })), !ts && (!z || en || eC ? r && r.totalProgress(C, !!en) : ((eK || ex && ex !== tC) && z.render(z._dp._time - z._start), z.resetTo ? z.resetTo("totalProgress", C, r._tTime / r._tDur) : (z.vars.totalProgress = C, z.invalidate().restart()))), ev)
                                        if (e && eg && (_.style[eg + ti.os2] = R), tg) {
                                            if (p) {
                                                if (m = !e && C > k && d + 1 > y && y + 1 >= ej(tc, ti), eF)
                                                    if (!e && (i || m)) {
                                                        var S = e8(ev, !0),
                                                            O = y - c;
                                                        tU(ev, q, S.top + (ti === D ? O : 0) + "px", S.left + (ti === D ? 0 : O) + "px")
                                                    } else tU(ev, _);
                                                tL(i || m ? w : b), A !== g && C < 1 && i || T(E + (1 !== C || m ? 0 : A))
                                            }
                                        } else T(eI(E + A * C));
                                    !eP || a.tween || en || eC || B.restart(!0), el && (f || eM && C && (C < 1 || !ew)) && J(el.targets).forEach(function(e) {
                                        return e.classList[i || eM ? "add" : "remove"](el.className)
                                    }), !es || ts || e || es(tC), p && !en ? (ts && (v && ("complete" === s ? r.pause().totalProgress(1) : "reset" === s ? r.restart(!0).pause() : "restart" === s ? r.restart(!0) : r[s]()), es && es(tC)), (f || !ew) && (ep && f && eW(tC, ep), ty[o] && eW(tC, ty[o]), eM && (1 === C ? tC.kill(!1, 1) : ty[o] = 0), !f && ty[o = 1 === C ? 1 : 3] && eW(tC, ty[o])), eG && !i && Math.abs(tC.getVelocity()) > (eU(eG) ? eG : 2500) && (eB(tC.callbackAnimation), z ? z.progress(1) : eB(r, !C, 1))) : ts && es && !en && es(tC)
                                }
                                if (M) {
                                    var P = eK ? y / eK.duration() * (eK._caScrollDist || 0) : y;
                                    I(P + +!!h._isFlipped), M(P)
                                }
                                Q && Q(-y / eK.duration() * (eK._caScrollDist || 0))
                            }
                        }, tC.enable = function(t, r) {
                            tC.enabled || (tC.enabled = !0, tr(tc, "resize", tv), tr(tm ? G : tc, "scroll", th), tk && tr(e, "refreshInit", tk), !1 !== t && (tC.progress = W = 0, l = u = tS = tO()), !1 !== r && tC.refresh())
                        }, tC.getTween = function(e) {
                            return e && a ? a.tween : z
                        }, tC.setPositions = function(e, t) {
                            ev && (E += e - c, A += t - e - g), tC.start = c = e, tC.end = d = t, g = t - e, tC.update()
                        }, tC.disable = function(t, r) {
                            if (tC.enabled && (!1 !== t && tC.revert(!0, !0), tC.enabled = tC.isActive = !1, r || z && z.pause(), $ = 0, o && (o.uncache = 1), tk && tn(e, "refreshInit", tk), B && (B.pause(), a.tween && a.tween.kill() && (a.tween = 0)), !tm)) {
                                for (var n = td.length; n--;)
                                    if (td[n].scroller === tc && td[n] !== tC) return;
                                tn(tc, "resize", tv), tn(tc, "scroll", th)
                            }
                        }, tC.kill = function(e, n) {
                            tC.disable(e, n), z && !n && z.kill(), eu && delete tp[eu];
                            var i = td.indexOf(tC);
                            i >= 0 && td.splice(i, 1), i === eo && tA > 0 && eo--, i = 0, td.forEach(function(e) {
                                return e.scroller === tC.scroller && (i = 1)
                            }), i || (tC.scroll.rec = 0), r && (r.scrollTrigger = null, e && r.render(-1), n || r.kill()), p && [p, f, h, m].forEach(function(e) {
                                return e.parentNode && e.parentNode.removeChild(e)
                            }), ex === tC && (ex = 0), ev && (o && (o.uncache = 1), i = 0, td.forEach(function(e) {
                                return e.pin === ev && i++
                            }), i || (o.spacer = 0)), t.onKill && t.onKill(tC)
                        }, tC.enable(!1, !1), er && er(tC), r && r.add && !g ? V.delayedCall(.01, function() {
                            return c || d || tC.refresh()
                        }) && (g = .01) && (c = d = 0) : tC.refresh()
                    }, e.register = function(t) {
                        return $ || (V = t || eP(), eM() && window.document && e.enable(), $ = eS), $
                    }, e.defaults = function(e) {
                        if (e)
                            for (var t in e) to[t] = e[t];
                        return to
                    }, e.disable = function(e, t) {
                        eS = 0, td.forEach(function(r) {
                            return r[t ? "kill" : "disable"](e)
                        }), tn(K, "wheel", th), tn(G, "scroll", th), clearInterval(er), tn(G, "touchcancel", eO), tn(q, "touchstart", eO), tt(tn, G, "pointerdown,touchstart,mousedown", eA), tt(tn, G, "pointerup,touchend,mouseup", eR), Q.kill(), eF(tn);
                        for (var r = 0; r < x.length; r += 3) ti(tn, x[r], x[r + 1]), ti(tn, x[r], x[r + 2])
                    }, e.enable = function() {
                        if (K = window, Y = (G = document).documentElement, q = G.body, V && (J = V.utils.toArray, ee = V.utils.clamp, ey = V.core.context || eO, ed = V.core.suppressOverwrites || eO, V.core.globals("ScrollTrigger", e), q)) {
                            eS = 1, W.register(V), e.isTouch = W.isTouch, eg = W.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), tr(K, "wheel", th), X = [K, G, Y, q], V.matchMedia ? (e.matchMedia = function(e) {
                                var t, r;
                                for (r in e) t ? t.add(r, e[r]) : t = V.matchMedia(r, e[r]);
                                return t
                            }, V.addEventListener("matchMediaInit", function() {
                                return tC()
                            }), V.addEventListener("matchMediaRevert", function() {
                                return tx()
                            }), V.addEventListener("matchMedia", function() {
                                tE(0, 1), tb("matchMedia")
                            }), V.matchMedia("(orientation: portrait)", function() {
                                return tm(), tm
                            })) : console.warn("Requires GSAP 3.11.0 or later"), tr(G, "scroll", th);
                            var t, r, n = q.style,
                                i = n.borderTopStyle,
                                a = V.core.Animation.prototype;
                            for (a.revert || Object.defineProperty(a, "revert", {
                                    value: function() {
                                        return this.time(-.01, !0)
                                    }
                                }), n.borderTopStyle = "solid", D.m = Math.round((t = e8(q)).top + D.sc()) || 0, L.m = Math.round(t.left + L.sc()) || 0, i ? n.borderTopStyle = i : n.removeProperty("border-top-style"), er = setInterval(tf, 250), V.delayedCall(.5, function() {
                                    return eC = 0
                                }), tr(G, "touchcancel", eO), tr(q, "touchstart", eO), tt(tr, G, "pointerdown,touchstart,mousedown", eA), tt(tr, G, "pointerup,touchend,mouseup", eR), ea = V.utils.checkPrefix("transform"), tI.push(ea), $ = ek(), Q = V.delayedCall(.2, tE).pause(), eu = [G, "visibilitychange", function() {
                                    var e = K.innerWidth,
                                        t = K.innerHeight;
                                    G.hidden ? (es = e, el = t) : (es !== e || el !== t) && tv()
                                }, G, "DOMContentLoaded", tE, K, "load", tE, K, "resize", tv], eF(tr), td.forEach(function(e) {
                                    return e.enable(0, 1)
                                }), r = 0; r < x.length; r += 3) ti(tn, x[r], x[r + 1]), ti(tn, x[r], x[r + 2])
                        }
                    }, e.config = function(t) {
                        "limitCallbacks" in t && (ew = !!t.limitCallbacks);
                        var r = t.syncInterval;
                        r && clearInterval(er) || (er = r) && setInterval(tf, r), "ignoreMobileResize" in t && (eh = 1 === e.isTouch && t.ignoreMobileResize), "autoRefreshEvents" in t && (eF(tn) || eF(tr, t.autoRefreshEvents || "none"), ep = -1 === (t.autoRefreshEvents + "").indexOf("resize"))
                    }, e.scrollerProxy = function(e, t) {
                        var r = j(e),
                            n = x.indexOf(r),
                            i = eN(r);
                        ~n && x.splice(n, i ? 6 : 2), t && (i ? C.unshift(K, t, q, t, Y, t) : C.unshift(r, t))
                    }, e.clearMatchMedia = function(e) {
                        td.forEach(function(t) {
                            return t._ctx && t._ctx.query === e && t._ctx.kill(!0, !0)
                        })
                    }, e.isInViewport = function(e, t, r) {
                        var n = (eZ(e) ? j(e) : e).getBoundingClientRect(),
                            i = n[r ? eY : eq] * t || 0;
                        return r ? n.right - i > 0 && n.left + i < K.innerWidth : n.bottom - i > 0 && n.top + i < K.innerHeight
                    }, e.positionInViewport = function(e, t, r) {
                        eZ(e) && (e = j(e));
                        var n = e.getBoundingClientRect(),
                            i = n[r ? eY : eq],
                            a = null == t ? i / 2 : t in ts ? ts[t] * i : ~t.indexOf("%") ? parseFloat(t) * i / 100 : parseFloat(t) || 0;
                        return r ? (n.left + a) / K.innerWidth : (n.top + a) / K.innerHeight
                    }, e.killAll = function(e) {
                        if (td.forEach(function(e) {
                                return "ScrollSmoother" !== e.vars.id && e.kill()
                            }), !0 !== e) {
                            var t = tg.killAll || [];
                            tg = {}, t.forEach(function(e) {
                                return e()
                            })
                        }
                    }, e
                }();
            tB.version = "3.11.0", tB.saveStyles = function(e) {
                return e ? J(e).forEach(function(e) {
                    if (e && e.style) {
                        var t = t_.indexOf(e);
                        t >= 0 && t_.splice(t, 5), t_.push(e, e.style.cssText, e.getBBox && e.getAttribute("transform"), V.core.getCache(e), ey())
                    }
                }) : t_
            }, tB.revert = function(e, t) {
                return tC(!e, t)
            }, tB.create = function(e, t) {
                return new tB(e, t)
            }, tB.refresh = function(e) {
                return e ? tv() : ($ || tB.register()) && tE(!0)
            }, tB.update = tR, tB.clearScrollMemory = tk, tB.maxScroll = function(e, t) {
                return ej(e, t ? L : D)
            }, tB.getScrollFunc = function(e, t) {
                return F(j(e), t ? L : D)
            }, tB.getById = function(e) {
                return tp[e]
            }, tB.getAll = function() {
                return td.filter(function(e) {
                    return "ScrollSmoother" !== e.vars.id
                })
            }, tB.isScrolling = function() {
                return !!eE
            }, tB.snapDirectional = te, tB.addEventListener = function(e, t) {
                var r = tg[e] || (tg[e] = []);
                ~r.indexOf(t) || r.push(t)
            }, tB.removeEventListener = function(e, t) {
                var r = tg[e],
                    n = r && r.indexOf(t);
                n >= 0 && r.splice(n, 1)
            }, tB.batch = function(e, t) {
                var r, n = [],
                    i = {},
                    a = t.interval || .016,
                    o = t.batchMax || 1e9,
                    s = function(e, t) {
                        var r = [],
                            n = [],
                            i = V.delayedCall(a, function() {
                                t(r, n), r = [], n = []
                            }).pause();
                        return function(e) {
                            r.length || i.restart(!0), r.push(e.trigger), n.push(e), o <= r.length && i.progress(1)
                        }
                    };
                for (r in t) i[r] = "on" === r.substr(0, 2) && ez(t[r]) && "onRefreshInit" !== r ? s(r, t[r]) : t[r];
                return ez(o) && (o = o(), tr(tB, "refresh", function() {
                    return o = t.batchMax()
                })), J(e).forEach(function(e) {
                    var t = {};
                    for (r in i) t[r] = i[r];
                    t.trigger = e, n.push(tB.create(t))
                }), n
            };
            var tW, tV = function(e, t, r, n) {
                    return t > n ? e(n) : t < 0 && e(0), r > n ? (n - t) / (r - t) : r < 0 ? t / (t - r) : 1
                },
                t$ = function e(t, r) {
                    !0 === r ? t.style.removeProperty("touch-action") : t.style.touchAction = !0 === r ? "auto" : r ? "pan-" + r + (W.isTouch ? " pinch-zoom" : "") : "none", t === Y && e(q, r)
                },
                tK = {
                    auto: 1,
                    scroll: 1
                },
                tG = function(e) {
                    var t, r = e.event,
                        n = e.target,
                        i = e.axis,
                        a = (r.changedTouches ? r.changedTouches[0] : r).target,
                        o = a._gsap || V.core.getCache(a),
                        s = ek();
                    if (!o._isScrollT || s - o._isScrollT > 2e3) {
                        for (; a && a.scrollHeight <= a.clientHeight;) a = a.parentNode;
                        o._isScroll = a && !eN(a) && a !== n && (tK[(t = e4(a)).overflowY] || tK[t.overflowX]), o._isScrollT = s
                    }(o._isScroll || "x" === i) && (r.stopPropagation(), r._gsapAllow = !0)
                },
                tY = function(e, t, r, n) {
                    return W.create({
                        target: e,
                        capture: !0,
                        debounce: !1,
                        lockAxis: !0,
                        type: t,
                        onWheel: n = n && tG,
                        onPress: n,
                        onDrag: n,
                        onScroll: n,
                        onEnable: function() {
                            return r && tr(G, W.eventTypes[0], tX, !1, !0)
                        },
                        onDisable: function() {
                            return tn(G, W.eventTypes[0], tX, !0)
                        }
                    })
                },
                tq = /(input|label|select|textarea)/i,
                tX = function(e) {
                    var t = tq.test(e.target.tagName);
                    (t || tW) && (e._gsapAllow = !0, tW = t)
                },
                tQ = function(e) {
                    eH(e) || (e = {}), e.preventDefault = e.isNormalizer = e.allowClicks = !0, e.type || (e.type = "wheel,touch"), e.debounce = !!e.debounce, e.id = e.id || "normalizer";
                    var t, r, n, i, a, o, s, l, u = e,
                        c = u.normalizeScrollX,
                        d = u.momentum,
                        p = u.allowNestedScroll,
                        f = j(e.target) || Y,
                        h = V.core.globals().ScrollSmoother,
                        m = h && h.get(),
                        v = eg && (e.content && j(e.content) || m && !1 !== e.content && !m.smooth() && m.content()),
                        g = F(f, D),
                        y = F(f, L),
                        w = 1,
                        b = (W.isTouch && K.visualViewport ? K.visualViewport.scale * K.visualViewport.width : K.outerWidth) / K.innerWidth,
                        _ = 0,
                        C = ez(d) ? function() {
                            return d(t)
                        } : function() {
                            return d || 2.8
                        },
                        k = tY(f, e.type, !0, p),
                        T = function() {
                            return i = !1
                        },
                        E = eO,
                        S = eO,
                        A = function() {
                            r = ej(f, D), S = ee(+!!eg, r), c && (E = ee(0, ej(f, L))), n = tT
                        },
                        R = function() {
                            v._gsap.y = eI(parseFloat(v._gsap.y) + g.offset) + "px", v.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(v._gsap.y) + ", 0, 1)", g.offset = g.cacheID = 0
                        },
                        O = function() {
                            if (i) {
                                requestAnimationFrame(T);
                                var e = eI(t.deltaY / 2),
                                    r = S(g.v - e);
                                if (v && r !== g.v + g.offset) {
                                    g.offset = r - g.v;
                                    var n = eI((parseFloat(v && v._gsap.y) || 0) - g.offset);
                                    v.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + n + ", 0, 1)", v._gsap.y = n + "px", g.cacheID = x.cache, tR()
                                }
                                return !0
                            }
                            g.offset && R(), i = !0
                        },
                        I = function() {
                            A(), a.isActive() && a.vars.scrollY > r && (g() > r ? a.progress(1) && g(r) : a.resetTo("scrollY", r))
                        };
                    return v && V.set(v, {
                        y: "+=0"
                    }), e.ignoreCheck = function(e) {
                        return eg && "touchmove" === e.type && O(e) || w > 1.05 && "touchstart" !== e.type || t.isGesturing || e.touches && e.touches.length > 1
                    }, e.onPress = function() {
                        var e = w;
                        w = eI((K.visualViewport && K.visualViewport.scale || 1) / b), a.pause(), e !== w && t$(f, w > 1.01 || !c && "x"), o = y(), s = g(), A(), n = tT
                    }, e.onRelease = e.onGestureStart = function(e, t) {
                        if (g.offset && R(), t) {
                            x.cache++;
                            var n, i, o = C();
                            c && (i = (n = y()) + -(.05 * o * e.velocityX) / .227, o *= tV(y, n, i, ej(f, L)), a.vars.scrollX = E(i)), i = (n = g()) + -(.05 * o * e.velocityY) / .227, o *= tV(g, n, i, ej(f, D)), a.vars.scrollY = S(i), a.invalidate().duration(o).play(.01), (eg && a.vars.scrollY >= r || n >= r - 1) && V.to({}, {
                                onUpdate: I,
                                duration: o
                            })
                        } else l.restart(!0)
                    }, e.onWheel = function() {
                        a._ts && a.pause(), ek() - _ > 1e3 && (n = 0, _ = ek())
                    }, e.onChange = function(e, t, r, i, a) {
                        if (tT !== n && A(), t && c && y(E(i[2] === t ? o + (e.startX - e.x) : y() + t - i[1])), r) {
                            g.offset && R();
                            var l = a[2] === r,
                                u = l ? s + e.startY - e.y : g() + r - a[1],
                                d = S(u);
                            l && u !== d && (s += d - u), g(d)
                        }(r || t) && tR()
                    }, e.onEnable = function() {
                        t$(f, !c && "x"), tr(K, "resize", I), k.enable()
                    }, e.onDisable = function() {
                        t$(f, !0), tn(K, "resize", I), k.kill()
                    }, e.lockAxis = !1 !== e.lockAxis, (t = new W(e)).iOS = eg, eg && !g() && g(1), eg && V.ticker.add(eO), l = t._dc, a = V.to(t, {
                        ease: "power4",
                        paused: !0,
                        scrollX: c ? "+=0.1" : "+=0",
                        scrollY: "+=0.1",
                        onComplete: l.vars.onComplete
                    }), t
                };
            tB.sort = function(e) {
                return td.sort(e || function(e, t) {
                    return -1e6 * (e.vars.refreshPriority || 0) + e.start - (t.start + -1e6 * (t.vars.refreshPriority || 0))
                })
            }, tB.observe = function(e) {
                return new W(e)
            }, tB.normalizeScroll = function(e) {
                if (void 0 === e) return ef;
                if (!0 === e && ef) return ef.enable();
                if (!1 === e) return ef && ef.kill();
                var t = e instanceof W ? e : tQ(e);
                return ef && ef.target === t.target && ef.kill(), eN(t.target) && (ef = t), t
            }, tB.core = {
                _getVelocityProp: Z,
                _inputObserver: tY,
                _scrollers: x,
                _proxies: C,
                bridge: {
                    ss: function() {
                        eE || tb("scrollStart"), eE = ek()
                    },
                    ref: function() {
                        return en
                    }
                }
            }, eP() && V.registerPlugin(tB);
            var tJ = r(37876),
                t0 = o.createContext(void 0),
                t1 = () => {
                    let e = o.useContext(t0);
                    if (!e) throw Error("useScrollytelling must be used within a Scrollytelling.Root");
                    return e
                },
                t2 = o.createContext(void 0),
                t3 = () => {
                    let e = o.useContext(t2);
                    if (!e) throw Error("useDispatcher must be used within a ScrollytellingRoot");
                    return e
                };

            function t4({
                tween: e,
                children: t,
                disabled: r = !1
            }) {
                let i = o.useRef(null),
                    s = o.useId(),
                    {
                        timeline: l
                    } = t1(),
                    {
                        getTimelineSpace: u
                    } = t3();
                return (o.useEffect(() => {
                    if (!l || !e || r) return;
                    let t = e => {
                        let t = (0, n.P4)({
                            targetContainer: "target" in e ? e : {},
                            ref: i
                        });
                        if (!t) return () => void 0; {
                            let r = u({
                                start: e.start,
                                end: e.end
                            });
                            if (!r) return;
                            let i = (0, n.Y5)({
                                id: s,
                                timeline: l,
                                op: e,
                                target: t,
                                duration: r.duration,
                                position: r.position
                            });
                            return () => {
                                i(), r.cleanup()
                            }
                        }
                    };
                    if (Array.isArray(e)) {
                        let r = e.map(e => t(e));
                        return () => {
                            r.forEach(e => null == e ? void 0 : e())
                        }
                    } {
                        let r = t(e);
                        return () => {
                            null == r || r()
                        }
                    }
                }, [u, s, e, l, r]), t) ? (0, tJ.jsx)(a.DX, {
                    ref: i,
                    children: t
                }) : null
            }
            var t5 = o.forwardRef(({
                childClassName: e,
                childHeight: t,
                children: r,
                pinSpacerClassName: n,
                pinSpacerHeight: i,
                top: a = 0
            }, o) => {
                if (!t || !i) throw Error("childHeight and pinSpacerHeight are required in Pin component.");
                return (0, tJ.jsx)("div", {
                    className: n,
                    ref: o,
                    style: {
                        height: i
                    },
                    children: (0, tJ.jsx)("div", {
                        className: e,
                        style: {
                            height: t,
                            position: "sticky",
                            top: a
                        },
                        children: r
                    })
                })
            });
            t5.displayName = "Pin", "undefined" == typeof document ? o.useEffect : o.useLayoutEffect;
            var t6 = (e, t) => {
                    let r = e[0],
                        n = e[e.length - 1];
                    if (void 0 === r || void 0 === n) throw Error("Durations array is empty");
                    let i = r.start,
                        a = n.end - i,
                        o = a * t / e.length,
                        s = a - o * (e.length - 1),
                        l = a / s;
                    return e.map((e, t) => ({
                        start: Math.max(i + (e.start - o * t - i) * l, 0),
                        end: Math.min(i + (e.end - o * t - i) * l, 100)
                    }))
                },
                t8 = o.lazy(() => r.e(1994).then(r.bind(r, 51994))),
                t9 = ({
                    children: e,
                    debug: t,
                    start: r,
                    end: s,
                    callbacks: l,
                    scrub: u,
                    defaults: c,
                    toggleActions: d,
                    disabled: p = !1,
                    trigger: f
                }) => {
                    var h;
                    let m = void 0 !== f,
                        v = o.useRef(null),
                        g = i.os.utils.selector(v),
                        y = o.useId(),
                        [w, b] = o.useState(),
                        _ = !!t && t.markers,
                        x = !!t && (null == (h = t.visualizer) || h),
                        C = t ? t.label : void 0;
                    o.useEffect(() => {
                        if (!m && !v.current) return;
                        if (p) return void b(void 0);
                        i.os.registerPlugin(tB);
                        let e = !1 === u ? "play none none none" : void 0,
                            t = i.os.timeline({
                                scrollTrigger: (0, n.IA)({
                                    markers: _,
                                    scrub: null == u || u,
                                    start: null != r ? r : "top top",
                                    end: null != s ? s : "bottom bottom",
                                    trigger: m ? f : v.current,
                                    toggleActions: null != d ? d : e
                                }, l),
                                paused: !0,
                                defaults: (0, n.ko)((0, n.IA)({}, c), {
                                    duration: 1
                                }),
                                data: {
                                    id: y,
                                    type: "root",
                                    label: null != C ? C : y,
                                    debug: x,
                                    isScrollytellingTween: !0
                                }
                            });
                        return t.eventCallback("onUpdate", () => {
                            n.j8.emit("timeline:update", t)
                        }), b(t), () => {
                            t.revert()
                        }
                    }, [C, m, s, r, l, u, c, d, p, f, y, _, x]);
                    let k = o.useCallback((e, t) => {
                            var r;
                            let n = `rest-${y}`;
                            null == (r = i.os.getById(n)) || r.revert();
                            let a = 100 - e;
                            return t.to({}, {
                                id: n,
                                duration: a,
                                data: {
                                    type: "rest",
                                    id: n,
                                    rootId: y
                                }
                            }, 100 - a), () => {
                                var e;
                                null == (e = i.os.getById(n)) || e.revert()
                            }
                        }, [y]),
                        T = o.useCallback(({
                            start: e,
                            end: t
                        }) => {
                            if (p) return null;
                            if (!w) throw Error("timeline not initialized");
                            let r = t - e;
                            if (e < 0) throw Error("start time must be greater than 0");
                            if (t > 100) throw Error("end time must be less than 100");
                            if (r < 0) throw Error("end time must be greater than start time");
                            let i = k(t, w);
                            return n.j8.emit("timeline:refresh", w), {
                                duration: r,
                                position: e,
                                cleanup: () => {
                                    i()
                                }
                            }
                        }, [p, w, k]);
                    return (0, tJ.jsx)(t0.Provider, {
                        value: {
                            timeline: w,
                            rootRef: v,
                            events: n.j8
                        },
                        children: (0, tJ.jsxs)(t2.Provider, {
                            value: {
                                getTimelineSpace: T,
                                scopedQuerySelector: g
                            },
                            children: [m ? e : (0, tJ.jsx)(a.DX, {
                                ref: v,
                                children: e
                            }), t && (0, tJ.jsx)(o.Suspense, {
                                fallback: null,
                                children: (0, tJ.jsx)(t8, {})
                            })]
                        })
                    })
                };
            o.forwardRef((e, t) => {
                var r, {
                        controllerRef: i,
                        getFrameSrc: a
                    } = e,
                    s = (0, n.YG)(e, ["controllerRef", "getFrameSrc"]);
                let l = o.useRef(null),
                    u = o.useRef({
                        supportsAvif: !1,
                        supportsWebp: !1
                    }),
                    c = o.useRef(null);
                return o.useEffect(() => {
                    c.current = Promise.all([function() {
                        return (0, n.BU)(this, null, function*() {
                            return !!window.createImageBitmap && createImageBitmap((yield fetch("data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoCAAEAAQAcJaQAA3AA/v3AgAA=").then(e => e.blob()))).then(() => !0, () => !1)
                        })
                    }(), function() {
                        return (0, n.BU)(this, null, function*() {
                            return !!window.createImageBitmap && createImageBitmap((yield fetch("data:image/avif;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoCAAEAAQAcJaQAA3AA/v3AgAA=").then(e => e.blob()))).then(() => !0, () => !1)
                        })
                    }()]).then(([e, t]) => {
                        u.current = {
                            supportsWebp: e,
                            supportsAvif: t
                        }
                    })
                }, []), o.useImperativeHandle(i, () => ({
                    preload: (e, t) => (0, n.BU)(void 0, null, function*() {
                        yield c.current;
                        let r = [];
                        for (let n = e; n <= t; n++) {
                            let e = a(n, u.current);
                            r.push(re(e))
                        }
                        yield Promise.all(r)
                    }),
                    draw: e => (0, n.BU)(void 0, null, function*() {
                        yield c.current;
                        let t = a(e, u.current),
                            r = l.current,
                            n = null == r ? void 0 : r.getContext("2d");
                        if (!r || !n || !t) return;
                        let i = yield re(t);
                        n.mozImageSmoothingEnabled = !1, n.webkitImageSmoothingEnabled = !1, n.msImageSmoothingEnabled = !1, n.imageSmoothingEnabled = !1, n.clearRect(0, 0, r.width, r.height), n.drawImage(i, 0, 0, r.width, r.height)
                    }),
                    get canvas() {
                        return l.current
                    }
                }), [a]), (0, tJ.jsx)("canvas", (0, n.ko)((0, n.IA)({}, s), {
                    ref: (r = [l, t], e => {
                        r.forEach(t => {
                            "function" == typeof t ? t(e) : null != t && (t.current = e)
                        })
                    })
                }))
            }).displayName = "Scrollytelling.ImageSequenceCanvas";
            var t7 = new Map;

            function re(e) {
                return new Promise((t, r) => {
                    let n = t7.get(e);
                    if (n) n.complete ? t(n) : n.addEventListener("load", () => t(n), {
                        once: !0
                    });
                    else {
                        let n = new Image;
                        n.addEventListener("load", () => t(n), {
                            once: !0
                        }), n.onerror = () => r(Error(`Failed to load image: ${e}`)), n.src = e, t7.set(e, n)
                    }
                })
            }
        },
        76388: (e, t, r) => {
            "use strict";
            e.exports = r(48744)
        },
        76786: (e, t, r) => {
            "use strict";
            e.exports = r(50207)
        },
        84632: (e, t, r) => {
            "use strict";
            r.d(t, {
                $z: () => g,
                BU: () => h,
                IA: () => d,
                P4: () => m,
                Y5: () => v,
                YG: () => f,
                j8: () => y,
                ko: () => p
            });
            var n = r(96941),
                i = Object.defineProperty,
                a = Object.defineProperties,
                o = Object.getOwnPropertyDescriptors,
                s = Object.getOwnPropertySymbols,
                l = Object.prototype.hasOwnProperty,
                u = Object.prototype.propertyIsEnumerable,
                c = (e, t, r) => t in e ? i(e, t, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: r
                }) : e[t] = r,
                d = (e, t) => {
                    for (var r in t || (t = {})) l.call(t, r) && c(e, r, t[r]);
                    if (s)
                        for (var r of s(t)) u.call(t, r) && c(e, r, t[r]);
                    return e
                },
                p = (e, t) => a(e, o(t)),
                f = (e, t) => {
                    var r = {};
                    for (var n in e) l.call(e, n) && 0 > t.indexOf(n) && (r[n] = e[n]);
                    if (null != e && s)
                        for (var n of s(e)) 0 > t.indexOf(n) && u.call(e, n) && (r[n] = e[n]);
                    return r
                },
                h = (e, t, r) => new Promise((n, i) => {
                    var a = e => {
                            try {
                                s(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        },
                        o = e => {
                            try {
                                s(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        },
                        s = e => e.done ? n(e.value) : Promise.resolve(e.value).then(a, o);
                    s((r = r.apply(e, t)).next())
                });

            function m({
                targetContainer: e,
                ref: t
            }) {
                if (e.target)
                    if (e.target && "object" == typeof e.target && "current" in e.target) return e.target.current;
                    else return e.target;
                return t ? t.current : null
            }

            function v(e) {
                var t, {
                        op: r,
                        id: i,
                        target: a,
                        duration: o,
                        paused: s
                    } = e,
                    l = f(e, ["op", "id", "target", "duration", "paused"]);
                let u = {
                    id: i,
                    type: "animation",
                    rootId: null == (t = l.timeline) ? void 0 : t.data.id,
                    isScrollytellingTween: !0
                };
                if ("to" in r) l.timeline ? l.timeline.to(a, p(d({}, r.to), {
                    id: i,
                    duration: o,
                    paused: s,
                    data: u
                }), l.position) : n.os.to(a, p(d({}, r.to), {
                    id: i,
                    duration: o,
                    paused: s
                }));
                else if ("from" in r) l.timeline ? l.timeline.from(a, p(d({}, r.from), {
                    id: i,
                    duration: o,
                    paused: s,
                    data: u
                }), l.position) : n.os.from(a, p(d({}, r.from), {
                    id: i,
                    duration: o,
                    paused: s
                }));
                else if ("fromTo" in r) l.timeline ? l.timeline.fromTo(a, d({}, r.fromTo[0]), p(d({}, r.fromTo[1]), {
                    id: i,
                    duration: o,
                    paused: s,
                    data: u
                }), l.position) : n.os.fromTo(a, d({}, r.fromTo[0]), p(d({}, r.fromTo[1]), {
                    id: i,
                    duration: o,
                    paused: s
                }));
                else throw Error("Invalid TweenOp");
                return () => {
                    var e;
                    null == (e = n.os.getById(i)) || e.revert()
                }
            }
            var g = (...e) => e.filter(Boolean).join(" "),
                y = new class {
                    constructor() {
                        this.events = {}
                    }
                    emit(e, ...t) {
                        var r;
                        let n = this.events[e] || [];
                        for (let e = 0, i = n.length; e < i; e++) null == (r = n[e]) || r.call(n, ...t)
                    }
                    on(e, t) {
                        var r;
                        return (null == (r = this.events[e]) ? void 0 : r.push(t)) || (this.events[e] = [t]), () => {
                            this.off(e, t)
                        }
                    }
                    off(e, t) {
                        var r, n;
                        this.events[e] = null != (n = null == (r = this.events[e]) ? void 0 : r.filter(e => t !== e)) ? n : []
                    }
                    destroy() {
                        this.events = {}
                    }
                }
        },
        84943: (e, t, r) => {
            var n = r(65364);

            function i() {
                var e;
                try {
                    e = t.storage.debug
                } catch (e) {}
                return !e && void 0 !== n && "env" in n && (e = n.env.DEBUG), e
            }(t = e.exports = r(61792)).log = function() {
                return "object" == typeof console && console.log && Function.prototype.apply.call(console.log, console, arguments)
            }, t.formatArgs = function(e) {
                var r = this.useColors;
                if (e[0] = (r ? "%c" : "") + this.namespace + (r ? " %c" : " ") + e[0] + (r ? "%c " : " ") + "+" + t.humanize(this.diff), r) {
                    var n = "color: " + this.color;
                    e.splice(1, 0, n, "color: inherit");
                    var i = 0,
                        a = 0;
                    e[0].replace(/%[a-zA-Z%]/g, function(e) {
                        "%%" !== e && (i++, "%c" === e && (a = i))
                    }), e.splice(a, 0, n)
                }
            }, t.save = function(e) {
                try {
                    null == e ? t.storage.removeItem("debug") : t.storage.debug = e
                } catch (e) {}
            }, t.load = i, t.useColors = function() {
                return "undefined" != typeof window && !!window.process && "renderer" === window.process.type || "undefined" != typeof document && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || "undefined" != typeof window && window.console && (window.console.firebug || window.console.exception && window.console.table) || "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)
            }, t.storage = "undefined" != typeof chrome && void 0 !== chrome.storage ? chrome.storage.local : function() {
                try {
                    return window.localStorage
                } catch (e) {}
            }(), t.colors = ["lightseagreen", "forestgreen", "goldenrod", "dodgerblue", "darkorchid", "crimson"], t.formatters.j = function(e) {
                try {
                    return JSON.stringify(e)
                } catch (e) {
                    return "[UnexpectedJSONParseError]: " + e.message
                }
            }, t.enable(i())
        },
        87236: (e, t, r) => {
            "use strict";
            var n = r(14232),
                i = r(98278);
            t.A = function(e, t) {
                var r = n.useState(void 0 !== t ? t : !!i.isBrowser && window.matchMedia(e).matches),
                    a = r[0],
                    o = r[1];
                return n.useEffect(function() {
                    var t = !0,
                        r = window.matchMedia(e),
                        n = function() {
                            t && o(!!r.matches)
                        };
                    return r.addEventListener("change", n), o(r.matches),
                        function() {
                            t = !1, r.removeEventListener("change", n)
                        }
                }, [e]), a
            }
        },
        88753: (e, t, r) => {
            "use strict";
            r.d(t, {
                d: () => d
            });
            var n = r(14232);

            function i(e, t, r, n) {
                return new(r || (r = Promise))(function(i, a) {
                    function o(e) {
                        try {
                            l(n.next(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function s(e) {
                        try {
                            l(n.throw(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? i(e.value) : ((t = e.value) instanceof r ? t : new r(function(e) {
                            e(t)
                        })).then(o, s)
                    }
                    l((n = n.apply(e, t || [])).next())
                })
            }

            function a(e, t) {
                var r, n, i, a, o = {
                    label: 0,
                    sent: function() {
                        if (1 & i[0]) throw i[1];
                        return i[1]
                    },
                    trys: [],
                    ops: []
                };
                return a = {
                    next: s(0),
                    throw: s(1),
                    return: s(2)
                }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
                    return this
                }), a;

                function s(a) {
                    return function(s) {
                        var l = [a, s];
                        if (r) throw TypeError("Generator is already executing.");
                        for (; o;) try {
                            if (r = 1, n && (i = 2 & l[0] ? n.return : l[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, l[1])).done) return i;
                            switch (n = 0, i && (l = [2 & l[0], i.value]), l[0]) {
                                case 0:
                                case 1:
                                    i = l;
                                    break;
                                case 4:
                                    return o.label++, {
                                        value: l[1],
                                        done: !1
                                    };
                                case 5:
                                    o.label++, n = l[1], l = [0];
                                    continue;
                                case 7:
                                    l = o.ops.pop(), o.trys.pop();
                                    continue;
                                default:
                                    if (!(i = (i = o.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                                        o = 0;
                                        continue
                                    }
                                    if (3 === l[0] && (!i || l[1] > i[0] && l[1] < i[3])) {
                                        o.label = l[1];
                                        break
                                    }
                                    if (6 === l[0] && o.label < i[1]) {
                                        o.label = i[1], i = l;
                                        break
                                    }
                                    if (i && o.label < i[2]) {
                                        o.label = i[2], o.ops.push(l);
                                        break
                                    }
                                    i[2] && o.ops.pop(), o.trys.pop();
                                    continue
                            }
                            l = t.call(e, o)
                        } catch (e) {
                            l = [6, e], n = 0
                        } finally {
                            r = i = 0
                        }
                        if (5 & l[0]) throw l[1];
                        return {
                            value: l[0] ? l[1] : void 0,
                            done: !0
                        }
                    }
                }
            }

            function o(e) {
                var t = "function" == typeof Symbol && Symbol.iterator,
                    r = t && e[t],
                    n = 0;
                if (r) return r.call(e);
                if (e && "number" == typeof e.length) return {
                    next: function() {
                        return e && n >= e.length && (e = void 0), {
                            value: e && e[n++],
                            done: !e
                        }
                    }
                };
                throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
            }

            function s(e, t) {
                var r = "function" == typeof Symbol && e[Symbol.iterator];
                if (!r) return e;
                var n, i, a = r.call(e),
                    o = [];
                try {
                    for (;
                        (void 0 === t || t-- > 0) && !(n = a.next()).done;) o.push(n.value)
                } catch (e) {
                    i = {
                        error: e
                    }
                } finally {
                    try {
                        n && !n.done && (r = a.return) && r.call(a)
                    } finally {
                        if (i) throw i.error
                    }
                }
                return o
            }

            function l(e, t, r) {
                if (r || 2 == arguments.length)
                    for (var n, i = 0, a = t.length; i < a; i++) !n && i in t || (n || (n = Array.prototype.slice.call(t, 0, i)), n[i] = t[i]);
                return e.concat(n || Array.prototype.slice.call(t))
            }

            function u(e, t, r, n, u) {
                for (var d = [], p = 5; p < arguments.length; p++) d[p - 5] = arguments[p];
                return i(this, void 0, void 0, function() {
                    var p, f, h, m, v;
                    return a(this, function(g) {
                        switch (g.label) {
                            case 0:
                                g.trys.push([0, 12, 13, 14]), f = (p = o(d)).next(), g.label = 1;
                            case 1:
                                if (f.done) return [3, 11];
                                switch (typeof(h = f.value)) {
                                    case "string":
                                        return [3, 2];
                                    case "number":
                                        return [3, 4];
                                    case "function":
                                        return [3, 6]
                                }
                                return [3, 8];
                            case 2:
                                return [4, function(e, t, r, n, u, d) {
                                    return i(this, void 0, void 0, function() {
                                        var p, f;
                                        return a(this, function(h) {
                                            switch (h.label) {
                                                case 0:
                                                    var m, v;
                                                    return m = p = e.textContent || "", v = s(r).slice(0), f = l(l([], s(m), !1), [NaN], !1).findIndex(function(e, t) {
                                                        return v[t] !== e
                                                    }), [4, function(e, t, r, n, l) {
                                                        return i(this, void 0, void 0, function() {
                                                            var i, u, d, p, f, h, m, v, g, y, w, b;
                                                            return a(this, function(_) {
                                                                switch (_.label) {
                                                                    case 0:
                                                                        if (i = t, l) {
                                                                            for (u = 0, d = 1; d < t.length; d++)
                                                                                if (f = (p = s([t[d - 1], t[d]], 2))[0], (h = p[1]).length > f.length || "" === h) {
                                                                                    u = d;
                                                                                    break
                                                                                }
                                                                            i = t.slice(u, t.length)
                                                                        }
                                                                        _.label = 1;
                                                                    case 1:
                                                                        _.trys.push([1, 6, 7, 8]), v = (m = o(function(e) {
                                                                            var t, r, n, i, s, l;
                                                                            return a(this, function(u) {
                                                                                switch (u.label) {
                                                                                    case 0:
                                                                                        t = function(e) {
                                                                                            return a(this, function(t) {
                                                                                                switch (t.label) {
                                                                                                    case 0:
                                                                                                        return [4, {
                                                                                                            op: function(t) {
                                                                                                                return requestAnimationFrame(function() {
                                                                                                                    return t.textContent = e
                                                                                                                })
                                                                                                            },
                                                                                                            opCode: function(t) {
                                                                                                                var r = t.textContent || "";
                                                                                                                return "" === e || r.length > e.length ? "DELETE" : "WRITING"
                                                                                                            }
                                                                                                        }];
                                                                                                    case 1:
                                                                                                        return t.sent(), [2]
                                                                                                }
                                                                                            })
                                                                                        }, u.label = 1;
                                                                                    case 1:
                                                                                        u.trys.push([1, 6, 7, 8]), n = (r = o(e)).next(), u.label = 2;
                                                                                    case 2:
                                                                                        return n.done ? [3, 5] : (i = n.value, [5, t(i)]);
                                                                                    case 3:
                                                                                        u.sent(), u.label = 4;
                                                                                    case 4:
                                                                                        return n = r.next(), [3, 2];
                                                                                    case 5:
                                                                                        return [3, 8];
                                                                                    case 6:
                                                                                        return s = {
                                                                                            error: u.sent()
                                                                                        }, [3, 8];
                                                                                    case 7:
                                                                                        try {
                                                                                            n && !n.done && (l = r.return) && l.call(r)
                                                                                        } finally {
                                                                                            if (s) throw s.error
                                                                                        }
                                                                                        return [7];
                                                                                    case 8:
                                                                                        return [2]
                                                                                }
                                                                            })
                                                                        }(i))).next(), _.label = 2;
                                                                    case 2:
                                                                        return v.done ? [3, 5] : (y = "WRITING" === (g = v.value).opCode(e) ? r + r * (Math.random() - .5) : n + n * (Math.random() - .5), g.op(e), [4, c(y)]);
                                                                    case 3:
                                                                        _.sent(), _.label = 4;
                                                                    case 4:
                                                                        return v = m.next(), [3, 2];
                                                                    case 5:
                                                                        return [3, 8];
                                                                    case 6:
                                                                        return w = {
                                                                            error: _.sent()
                                                                        }, [3, 8];
                                                                    case 7:
                                                                        try {
                                                                            v && !v.done && (b = m.return) && b.call(m)
                                                                        } finally {
                                                                            if (w) throw w.error
                                                                        }
                                                                        return [7];
                                                                    case 8:
                                                                        return [2]
                                                                }
                                                            })
                                                        })
                                                    }(e, l(l([], s(function(e, t, r) {
                                                        var n, i;
                                                        return void 0 === r && (r = 0), a(this, function(a) {
                                                            switch (a.label) {
                                                                case 0:
                                                                    i = (n = t(e)).length, a.label = 1;
                                                                case 1:
                                                                    return i > r ? [4, n.slice(0, --i).join("")] : [3, 3];
                                                                case 2:
                                                                    return a.sent(), [3, 1];
                                                                case 3:
                                                                    return [2]
                                                            }
                                                        })
                                                    }(p, t, f)), !1), s(function(e, t, r) {
                                                        var n, i;
                                                        return void 0 === r && (r = 0), a(this, function(a) {
                                                            switch (a.label) {
                                                                case 0:
                                                                    i = (n = t(e)).length, a.label = 1;
                                                                case 1:
                                                                    return r < i ? [4, n.slice(0, ++r).join("")] : [3, 3];
                                                                case 2:
                                                                    return a.sent(), [3, 1];
                                                                case 3:
                                                                    return [2]
                                                            }
                                                        })
                                                    }(r, t, f)), !1), n, u, d)];
                                                case 1:
                                                    return h.sent(), [2]
                                            }
                                        })
                                    })
                                }(e, t, h, r, n, u)];
                            case 3:
                            case 5:
                            case 7:
                                return g.sent(), [3, 10];
                            case 4:
                                return [4, c(h)];
                            case 6:
                                return [4, h.apply(void 0, l([e, t, r, n, u], s(d), !1))];
                            case 8:
                                return [4, h];
                            case 9:
                                g.sent(), g.label = 10;
                            case 10:
                                return f = p.next(), [3, 1];
                            case 11:
                                return [3, 14];
                            case 12:
                                return m = {
                                    error: g.sent()
                                }, [3, 14];
                            case 13:
                                try {
                                    f && !f.done && (v = p.return) && v.call(p)
                                } finally {
                                    if (m) throw m.error
                                }
                                return [7];
                            case 14:
                                return [2]
                        }
                    })
                })
            }

            function c(e) {
                return i(this, void 0, void 0, function() {
                    return a(this, function(t) {
                        switch (t.label) {
                            case 0:
                                return [4, new Promise(function(t) {
                                    return setTimeout(t, e)
                                })];
                            case 1:
                                return t.sent(), [2]
                        }
                    })
                })
            }! function(e, t) {
                void 0 === t && (t = {});
                var r = t.insertAt;
                if (e && "undefined" != typeof document) {
                    var n = document.head || document.getElementsByTagName("head")[0],
                        i = document.createElement("style");
                    i.type = "text/css", "top" === r && n.firstChild ? n.insertBefore(i, n.firstChild) : n.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e))
                }
            }(".index-module_type__E-SaG::after {\n  content: '|';\n  animation: index-module_cursor__PQg0P 1.1s infinite step-start;\n}\n\n@keyframes index-module_cursor__PQg0P {\n  50% {\n    opacity: 0;\n  }\n}\n");
            var d = (0, n.memo)((0, n.forwardRef)(function(e, t) {
                var r = e.sequence,
                    i = e.repeat,
                    a = e.className,
                    o = e.speed,
                    c = void 0 === o ? 40 : o,
                    d = e.deletionSpeed,
                    p = e.omitDeletionAnimation,
                    f = void 0 !== p && p,
                    h = e.preRenderFirstString,
                    m = e.wrapper,
                    v = e.splitter,
                    g = void 0 === v ? function(e) {
                        return l([], s(e), !1)
                    } : v,
                    y = e.cursor,
                    w = void 0 === y || y,
                    b = e.style,
                    _ = function(e, t) {
                        var r = {};
                        for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && 0 > t.indexOf(n) && (r[n] = e[n]);
                        if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                            var i = 0;
                            for (n = Object.getOwnPropertySymbols(e); i < n.length; i++) 0 > t.indexOf(n[i]) && Object.prototype.propertyIsEnumerable.call(e, n[i]) && (r[n[i]] = e[n[i]])
                        }
                        return r
                    }(e, ["sequence", "repeat", "className", "speed", "deletionSpeed", "omitDeletionAnimation", "preRenderFirstString", "wrapper", "splitter", "cursor", "style"]),
                    x = _["aria-label"],
                    C = _["aria-hidden"],
                    k = _.role;
                d || (d = c);
                var T = [, , ].fill(40);
                [c, d].forEach(function(e, t) {
                    switch (typeof e) {
                        case "number":
                            T[t] = Math.abs(e - 100);
                            break;
                        case "object":
                            var r = e.type,
                                n = e.value;
                            if ("number" != typeof n) break;
                            "keyStrokeDelayInMs" === r && (T[t] = n)
                    }
                });
                var E, S, A, R, O, I, M, P, N = T[0],
                    L = T[1],
                    D = (void 0 === E && (E = null), S = (0, n.useRef)(E), (0, n.useEffect)(function() {
                        t && ("function" == typeof t ? t(S.current) : t.current = S.current)
                    }, [t]), S),
                    j = "index-module_type__E-SaG";
                A = a ? "".concat(w ? j + " " : "").concat(a) : w ? j : "", R = (0, n.useRef)(function() {
                    var e, t = r;
                    i === 1 / 0 ? e = u : "number" == typeof i && (t = Array(1 + i).fill(r).flat());
                    var n = e ? l(l([], s(t), !1), [e], !1) : l([], s(t), !1);
                    return u.apply(void 0, l([D.current, g, N, L, f], s(n), !1)),
                        function() {
                            D.current
                        }
                }), O = (0, n.useRef)(), I = (0, n.useRef)(!1), M = (0, n.useRef)(!1), P = s((0, n.useState)(0), 2)[1], I.current && (M.current = !0), (0, n.useEffect)(function() {
                    return I.current || (O.current = R.current(), I.current = !0), P(function(e) {
                            return e + 1
                        }),
                        function() {
                            M.current && O.current && O.current()
                        }
                }, []);
                var F = void 0 !== h && h ? r.find(function(e) {
                    return "string" == typeof e
                }) || "" : null;
                return n.createElement(void 0 === m ? "span" : m, {
                    "aria-hidden": C,
                    "aria-label": x,
                    role: k,
                    style: b,
                    className: A,
                    children: x ? n.createElement("span", {
                        "aria-hidden": "true",
                        ref: D,
                        children: F
                    }) : F,
                    ref: x ? void 0 : D
                })
            }), function(e, t) {
                return !0
            })
        },
        90661: (e, t, r) => {
            var n = r(84943)("jsonp");
            e.exports = function(e, t, r) {
                "function" == typeof t && (r = t, t = {}), t || (t = {});
                var o, s, l = t.prefix || "__jp",
                    u = t.name || l + i++,
                    c = t.param || "callback",
                    d = null != t.timeout ? t.timeout : 6e4,
                    p = encodeURIComponent,
                    f = document.getElementsByTagName("script")[0] || document.head;

                function h() {
                    o.parentNode && o.parentNode.removeChild(o), window[u] = a, s && clearTimeout(s)
                }
                return d && (s = setTimeout(function() {
                        h(), r && r(Error("Timeout"))
                    }, d)), window[u] = function(e) {
                        n("jsonp got", e), h(), r && r(null, e)
                    }, e += (~e.indexOf("?") ? "&" : "?") + c + "=" + p(u), n('jsonp req "%s"', e = e.replace("?&", "?")), (o = document.createElement("script")).src = e, f.parentNode.insertBefore(o, f),
                    function() {
                        window[u] && h()
                    }
            };
            var i = 0;

            function a() {}
        },
        91348: (e, t, r) => {
            "use strict";

            function n(e, [t, r]) {
                return Math.min(r, Math.max(t, e))
            }
            r.d(t, {
                q: () => n
            })
        },
        94615: (e, t, r) => {
            "use strict";
            r.d(t, {
                In: () => eP,
                JU: () => eF,
                LM: () => eD,
                PP: () => eH,
                UC: () => eL,
                VF: () => eU,
                WT: () => eM,
                YJ: () => ej,
                ZL: () => eN,
                bL: () => eO,
                l9: () => eI,
                p4: () => ez,
                q7: () => eZ,
                wn: () => eB,
                wv: () => eW
            });
            var n = r(14232),
                i = r(98477),
                a = r(91348),
                o = r(33716),
                s = r(88775),
                l = r(10714),
                u = r(91844),
                c = r(14966),
                d = r(32558),
                p = r(22658),
                f = r(90870),
                h = r(70294),
                m = r(6580),
                v = r(31893),
                g = r(66326),
                y = r(82987),
                w = r(62146),
                b = r(58162),
                _ = r(81285),
                x = r(61676),
                C = r(82457),
                k = r(94769),
                T = r(71750),
                E = r(37876),
                S = [" ", "Enter", "ArrowUp", "ArrowDown"],
                A = [" ", "Enter"],
                R = "Select",
                [O, I, M] = (0, s.N)(R),
                [P, N] = (0, u.A)(R, [M, m.Bk]),
                L = (0, m.Bk)(),
                [D, j] = P(R),
                [F, Z] = P(R),
                z = e => {
                    let {
                        __scopeSelect: t,
                        children: r,
                        open: i,
                        defaultOpen: a,
                        onOpenChange: o,
                        value: s,
                        defaultValue: l,
                        onValueChange: u,
                        dir: d,
                        name: p,
                        autoComplete: f,
                        disabled: v,
                        required: g,
                        form: y
                    } = e, w = L(t), [_, x] = n.useState(null), [C, k] = n.useState(null), [T, S] = n.useState(!1), A = (0, c.jH)(d), [I, M] = (0, b.i)({
                        prop: i,
                        defaultProp: a ? ? !1,
                        onChange: o,
                        caller: R
                    }), [P, N] = (0, b.i)({
                        prop: s,
                        defaultProp: l,
                        onChange: u,
                        caller: R
                    }), j = n.useRef(null), Z = !_ || y || !!_.closest("form"), [z, U] = n.useState(new Set), H = Array.from(z).map(e => e.props.value).join(";");
                    return (0, E.jsx)(m.bL, { ...w,
                        children: (0, E.jsxs)(D, {
                            required: g,
                            scope: t,
                            trigger: _,
                            onTriggerChange: x,
                            valueNode: C,
                            onValueNodeChange: k,
                            valueNodeHasChildren: T,
                            onValueNodeHasChildrenChange: S,
                            contentId: (0, h.B)(),
                            value: P,
                            onValueChange: N,
                            open: I,
                            onOpenChange: M,
                            dir: A,
                            triggerPointerDownPosRef: j,
                            disabled: v,
                            children: [(0, E.jsx)(O.Provider, {
                                scope: t,
                                children: (0, E.jsx)(F, {
                                    scope: e.__scopeSelect,
                                    onNativeOptionAdd: n.useCallback(e => {
                                        U(t => new Set(t).add(e))
                                    }, []),
                                    onNativeOptionRemove: n.useCallback(e => {
                                        U(t => {
                                            let r = new Set(t);
                                            return r.delete(e), r
                                        })
                                    }, []),
                                    children: r
                                })
                            }), Z ? (0, E.jsxs)(eE, {
                                "aria-hidden": !0,
                                required: g,
                                tabIndex: -1,
                                name: p,
                                autoComplete: f,
                                value: P,
                                onChange: e => N(e.target.value),
                                disabled: v,
                                form: y,
                                children: [void 0 === P ? (0, E.jsx)("option", {
                                    value: ""
                                }) : null, Array.from(z)]
                            }, H) : null]
                        })
                    })
                };
            z.displayName = R;
            var U = "SelectTrigger",
                H = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        disabled: i = !1,
                        ...a
                    } = e, s = L(r), u = j(U, r), c = u.disabled || i, d = (0, l.s)(t, u.onTriggerChange), p = I(r), f = n.useRef("touch"), [h, v, y] = eA(e => {
                        let t = p().filter(e => !e.disabled),
                            r = t.find(e => e.value === u.value),
                            n = eR(t, e, r);
                        void 0 !== n && u.onValueChange(n.value)
                    }), w = e => {
                        c || (u.onOpenChange(!0), y()), e && (u.triggerPointerDownPosRef.current = {
                            x: Math.round(e.pageX),
                            y: Math.round(e.pageY)
                        })
                    };
                    return (0, E.jsx)(m.Mz, {
                        asChild: !0,
                        ...s,
                        children: (0, E.jsx)(g.sG.button, {
                            type: "button",
                            role: "combobox",
                            "aria-controls": u.contentId,
                            "aria-expanded": u.open,
                            "aria-required": u.required,
                            "aria-autocomplete": "none",
                            dir: u.dir,
                            "data-state": u.open ? "open" : "closed",
                            disabled: c,
                            "data-disabled": c ? "" : void 0,
                            "data-placeholder": eS(u.value) ? "" : void 0,
                            ...a,
                            ref: d,
                            onClick: (0, o.m)(a.onClick, e => {
                                e.currentTarget.focus(), "mouse" !== f.current && w(e)
                            }),
                            onPointerDown: (0, o.m)(a.onPointerDown, e => {
                                f.current = e.pointerType;
                                let t = e.target;
                                t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), 0 === e.button && !1 === e.ctrlKey && "mouse" === e.pointerType && (w(e), e.preventDefault())
                            }),
                            onKeyDown: (0, o.m)(a.onKeyDown, e => {
                                let t = "" !== h.current;
                                e.ctrlKey || e.altKey || e.metaKey || 1 !== e.key.length || v(e.key), (!t || " " !== e.key) && S.includes(e.key) && (w(), e.preventDefault())
                            })
                        })
                    })
                });
            H.displayName = U;
            var B = "SelectValue",
                W = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        className: n,
                        style: i,
                        children: a,
                        placeholder: o = "",
                        ...s
                    } = e, u = j(B, r), {
                        onValueNodeHasChildrenChange: c
                    } = u, d = void 0 !== a, p = (0, l.s)(t, u.onValueNodeChange);
                    return (0, _.N)(() => {
                        c(d)
                    }, [c, d]), (0, E.jsx)(g.sG.span, { ...s,
                        ref: p,
                        style: {
                            pointerEvents: "none"
                        },
                        children: eS(u.value) ? (0, E.jsx)(E.Fragment, {
                            children: o
                        }) : a
                    })
                });
            W.displayName = B;
            var V = n.forwardRef((e, t) => {
                let {
                    __scopeSelect: r,
                    children: n,
                    ...i
                } = e;
                return (0, E.jsx)(g.sG.span, {
                    "aria-hidden": !0,
                    ...i,
                    ref: t,
                    children: n || "▼"
                })
            });
            V.displayName = "SelectIcon";
            var $ = e => (0, E.jsx)(v.Z, {
                asChild: !0,
                ...e
            });
            $.displayName = "SelectPortal";
            var K = "SelectContent",
                G = n.forwardRef((e, t) => {
                    let r = j(K, e.__scopeSelect),
                        [a, o] = n.useState();
                    return ((0, _.N)(() => {
                        o(new DocumentFragment)
                    }, []), r.open) ? (0, E.jsx)(Q, { ...e,
                        ref: t
                    }) : a ? i.createPortal((0, E.jsx)(Y, {
                        scope: e.__scopeSelect,
                        children: (0, E.jsx)(O.Slot, {
                            scope: e.__scopeSelect,
                            children: (0, E.jsx)("div", {
                                children: e.children
                            })
                        })
                    }), a) : null
                });
            G.displayName = K;
            var [Y, q] = P(K), X = (0, y.TL)("SelectContent.RemoveScroll"), Q = n.forwardRef((e, t) => {
                let {
                    __scopeSelect: r,
                    position: i = "item-aligned",
                    onCloseAutoFocus: a,
                    onEscapeKeyDown: s,
                    onPointerDownOutside: u,
                    side: c,
                    sideOffset: h,
                    align: m,
                    alignOffset: v,
                    arrowPadding: g,
                    collisionBoundary: y,
                    collisionPadding: w,
                    sticky: b,
                    hideWhenDetached: _,
                    avoidCollisions: x,
                    ...C
                } = e, S = j(K, r), [A, R] = n.useState(null), [O, M] = n.useState(null), P = (0, l.s)(t, e => R(e)), [N, L] = n.useState(null), [D, F] = n.useState(null), Z = I(r), [z, U] = n.useState(!1), H = n.useRef(!1);
                n.useEffect(() => {
                    if (A) return (0, k.Eq)(A)
                }, [A]), (0, p.Oh)();
                let B = n.useCallback(e => {
                        let [t, ...r] = Z().map(e => e.ref.current), [n] = r.slice(-1), i = document.activeElement;
                        for (let r of e)
                            if (r === i || (r ? .scrollIntoView({
                                    block: "nearest"
                                }), r === t && O && (O.scrollTop = 0), r === n && O && (O.scrollTop = O.scrollHeight), r ? .focus(), document.activeElement !== i)) return
                    }, [Z, O]),
                    W = n.useCallback(() => B([N, A]), [B, N, A]);
                n.useEffect(() => {
                    z && W()
                }, [z, W]);
                let {
                    onOpenChange: V,
                    triggerPointerDownPosRef: $
                } = S;
                n.useEffect(() => {
                    if (A) {
                        let e = {
                                x: 0,
                                y: 0
                            },
                            t = t => {
                                e = {
                                    x: Math.abs(Math.round(t.pageX) - ($.current ? .x ? ? 0)),
                                    y: Math.abs(Math.round(t.pageY) - ($.current ? .y ? ? 0))
                                }
                            },
                            r = r => {
                                e.x <= 10 && e.y <= 10 ? r.preventDefault() : A.contains(r.target) || V(!1), document.removeEventListener("pointermove", t), $.current = null
                            };
                        return null !== $.current && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", r, {
                            capture: !0,
                            once: !0
                        })), () => {
                            document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", r, {
                                capture: !0
                            })
                        }
                    }
                }, [A, V, $]), n.useEffect(() => {
                    let e = () => V(!1);
                    return window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
                        window.removeEventListener("blur", e), window.removeEventListener("resize", e)
                    }
                }, [V]);
                let [G, q] = eA(e => {
                    let t = Z().filter(e => !e.disabled),
                        r = t.find(e => e.ref.current === document.activeElement),
                        n = eR(t, e, r);
                    n && setTimeout(() => n.ref.current.focus())
                }), Q = n.useCallback((e, t, r) => {
                    let n = !H.current && !r;
                    (void 0 !== S.value && S.value === t || n) && (L(e), n && (H.current = !0))
                }, [S.value]), et = n.useCallback(() => A ? .focus(), [A]), er = n.useCallback((e, t, r) => {
                    let n = !H.current && !r;
                    (void 0 !== S.value && S.value === t || n) && F(e)
                }, [S.value]), en = "popper" === i ? ee : J, ei = en === ee ? {
                    side: c,
                    sideOffset: h,
                    align: m,
                    alignOffset: v,
                    arrowPadding: g,
                    collisionBoundary: y,
                    collisionPadding: w,
                    sticky: b,
                    hideWhenDetached: _,
                    avoidCollisions: x
                } : {};
                return (0, E.jsx)(Y, {
                    scope: r,
                    content: A,
                    viewport: O,
                    onViewportChange: M,
                    itemRefCallback: Q,
                    selectedItem: N,
                    onItemLeave: et,
                    itemTextRefCallback: er,
                    focusSelectedItem: W,
                    selectedItemText: D,
                    position: i,
                    isPositioned: z,
                    searchRef: G,
                    children: (0, E.jsx)(T.A, {
                        as: X,
                        allowPinchZoom: !0,
                        children: (0, E.jsx)(f.n, {
                            asChild: !0,
                            trapped: S.open,
                            onMountAutoFocus: e => {
                                e.preventDefault()
                            },
                            onUnmountAutoFocus: (0, o.m)(a, e => {
                                S.trigger ? .focus({
                                    preventScroll: !0
                                }), e.preventDefault()
                            }),
                            children: (0, E.jsx)(d.qW, {
                                asChild: !0,
                                disableOutsidePointerEvents: !0,
                                onEscapeKeyDown: s,
                                onPointerDownOutside: u,
                                onFocusOutside: e => e.preventDefault(),
                                onDismiss: () => S.onOpenChange(!1),
                                children: (0, E.jsx)(en, {
                                    role: "listbox",
                                    id: S.contentId,
                                    "data-state": S.open ? "open" : "closed",
                                    dir: S.dir,
                                    onContextMenu: e => e.preventDefault(),
                                    ...C,
                                    ...ei,
                                    onPlaced: () => U(!0),
                                    ref: P,
                                    style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        outline: "none",
                                        ...C.style
                                    },
                                    onKeyDown: (0, o.m)(C.onKeyDown, e => {
                                        let t = e.ctrlKey || e.altKey || e.metaKey;
                                        if ("Tab" === e.key && e.preventDefault(), t || 1 !== e.key.length || q(e.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
                                            let t = Z().filter(e => !e.disabled).map(e => e.ref.current);
                                            if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
                                                let r = e.target,
                                                    n = t.indexOf(r);
                                                t = t.slice(n + 1)
                                            }
                                            setTimeout(() => B(t)), e.preventDefault()
                                        }
                                    })
                                })
                            })
                        })
                    })
                })
            });
            Q.displayName = "SelectContentImpl";
            var J = n.forwardRef((e, t) => {
                let {
                    __scopeSelect: r,
                    onPlaced: i,
                    ...o
                } = e, s = j(K, r), u = q(K, r), [c, d] = n.useState(null), [p, f] = n.useState(null), h = (0, l.s)(t, e => f(e)), m = I(r), v = n.useRef(!1), y = n.useRef(!0), {
                    viewport: w,
                    selectedItem: b,
                    selectedItemText: x,
                    focusSelectedItem: C
                } = u, k = n.useCallback(() => {
                    if (s.trigger && s.valueNode && c && p && w && b && x) {
                        let e = s.trigger.getBoundingClientRect(),
                            t = p.getBoundingClientRect(),
                            r = s.valueNode.getBoundingClientRect(),
                            n = x.getBoundingClientRect();
                        if ("rtl" !== s.dir) {
                            let i = n.left - t.left,
                                o = r.left - i,
                                s = e.left - o,
                                l = e.width + s,
                                u = Math.max(l, t.width),
                                d = window.innerWidth - 10,
                                p = (0, a.q)(o, [10, Math.max(10, d - u)]);
                            c.style.minWidth = l + "px", c.style.left = p + "px"
                        } else {
                            let i = t.right - n.right,
                                o = window.innerWidth - r.right - i,
                                s = window.innerWidth - e.right - o,
                                l = e.width + s,
                                u = Math.max(l, t.width),
                                d = window.innerWidth - 10,
                                p = (0, a.q)(o, [10, Math.max(10, d - u)]);
                            c.style.minWidth = l + "px", c.style.right = p + "px"
                        }
                        let o = m(),
                            l = window.innerHeight - 20,
                            u = w.scrollHeight,
                            d = window.getComputedStyle(p),
                            f = parseInt(d.borderTopWidth, 10),
                            h = parseInt(d.paddingTop, 10),
                            g = parseInt(d.borderBottomWidth, 10),
                            y = f + h + u + parseInt(d.paddingBottom, 10) + g,
                            _ = Math.min(5 * b.offsetHeight, y),
                            C = window.getComputedStyle(w),
                            k = parseInt(C.paddingTop, 10),
                            T = parseInt(C.paddingBottom, 10),
                            E = e.top + e.height / 2 - 10,
                            S = b.offsetHeight / 2,
                            A = f + h + (b.offsetTop + S);
                        if (A <= E) {
                            let e = o.length > 0 && b === o[o.length - 1].ref.current;
                            c.style.bottom = "0px";
                            let t = Math.max(l - E, S + (e ? T : 0) + (p.clientHeight - w.offsetTop - w.offsetHeight) + g);
                            c.style.height = A + t + "px"
                        } else {
                            let e = o.length > 0 && b === o[0].ref.current;
                            c.style.top = "0px";
                            let t = Math.max(E, f + w.offsetTop + (e ? k : 0) + S);
                            c.style.height = t + (y - A) + "px", w.scrollTop = A - E + w.offsetTop
                        }
                        c.style.margin = "10px 0", c.style.minHeight = _ + "px", c.style.maxHeight = l + "px", i ? .(), requestAnimationFrame(() => v.current = !0)
                    }
                }, [m, s.trigger, s.valueNode, c, p, w, b, x, s.dir, i]);
                (0, _.N)(() => k(), [k]);
                let [T, S] = n.useState();
                (0, _.N)(() => {
                    p && S(window.getComputedStyle(p).zIndex)
                }, [p]);
                let A = n.useCallback(e => {
                    e && !0 === y.current && (k(), C ? .(), y.current = !1)
                }, [k, C]);
                return (0, E.jsx)(et, {
                    scope: r,
                    contentWrapper: c,
                    shouldExpandOnScrollRef: v,
                    onScrollButtonChange: A,
                    children: (0, E.jsx)("div", {
                        ref: d,
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            position: "fixed",
                            zIndex: T
                        },
                        children: (0, E.jsx)(g.sG.div, { ...o,
                            ref: h,
                            style: {
                                boxSizing: "border-box",
                                maxHeight: "100%",
                                ...o.style
                            }
                        })
                    })
                })
            });
            J.displayName = "SelectItemAlignedPosition";
            var ee = n.forwardRef((e, t) => {
                let {
                    __scopeSelect: r,
                    align: n = "start",
                    collisionPadding: i = 10,
                    ...a
                } = e, o = L(r);
                return (0, E.jsx)(m.UC, { ...o,
                    ...a,
                    ref: t,
                    align: n,
                    collisionPadding: i,
                    style: {
                        boxSizing: "border-box",
                        ...a.style,
                        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
                        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
                        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
                        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
                        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
                    }
                })
            });
            ee.displayName = "SelectPopperPosition";
            var [et, er] = P(K, {}), en = "SelectViewport", ei = n.forwardRef((e, t) => {
                let {
                    __scopeSelect: r,
                    nonce: i,
                    ...a
                } = e, s = q(en, r), u = er(en, r), c = (0, l.s)(t, s.onViewportChange), d = n.useRef(0);
                return (0, E.jsxs)(E.Fragment, {
                    children: [(0, E.jsx)("style", {
                        dangerouslySetInnerHTML: {
                            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
                        },
                        nonce: i
                    }), (0, E.jsx)(O.Slot, {
                        scope: r,
                        children: (0, E.jsx)(g.sG.div, {
                            "data-radix-select-viewport": "",
                            role: "presentation",
                            ...a,
                            ref: c,
                            style: {
                                position: "relative",
                                flex: 1,
                                overflow: "hidden auto",
                                ...a.style
                            },
                            onScroll: (0, o.m)(a.onScroll, e => {
                                let t = e.currentTarget,
                                    {
                                        contentWrapper: r,
                                        shouldExpandOnScrollRef: n
                                    } = u;
                                if (n ? .current && r) {
                                    let e = Math.abs(d.current - t.scrollTop);
                                    if (e > 0) {
                                        let n = window.innerHeight - 20,
                                            i = Math.max(parseFloat(r.style.minHeight), parseFloat(r.style.height));
                                        if (i < n) {
                                            let a = i + e,
                                                o = Math.min(n, a),
                                                s = a - o;
                                            r.style.height = o + "px", "0px" === r.style.bottom && (t.scrollTop = s > 0 ? s : 0, r.style.justifyContent = "flex-end")
                                        }
                                    }
                                }
                                d.current = t.scrollTop
                            })
                        })
                    })]
                })
            });
            ei.displayName = en;
            var ea = "SelectGroup",
                [eo, es] = P(ea),
                el = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        ...n
                    } = e, i = (0, h.B)();
                    return (0, E.jsx)(eo, {
                        scope: r,
                        id: i,
                        children: (0, E.jsx)(g.sG.div, {
                            role: "group",
                            "aria-labelledby": i,
                            ...n,
                            ref: t
                        })
                    })
                });
            el.displayName = ea;
            var eu = "SelectLabel",
                ec = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        ...n
                    } = e, i = es(eu, r);
                    return (0, E.jsx)(g.sG.div, {
                        id: i.id,
                        ...n,
                        ref: t
                    })
                });
            ec.displayName = eu;
            var ed = "SelectItem",
                [ep, ef] = P(ed),
                eh = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        value: i,
                        disabled: a = !1,
                        textValue: s,
                        ...u
                    } = e, c = j(ed, r), d = q(ed, r), p = c.value === i, [f, m] = n.useState(s ? ? ""), [v, y] = n.useState(!1), w = (0, l.s)(t, e => d.itemRefCallback ? .(e, i, a)), b = (0, h.B)(), _ = n.useRef("touch"), x = () => {
                        a || (c.onValueChange(i), c.onOpenChange(!1))
                    };
                    if ("" === i) throw Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
                    return (0, E.jsx)(ep, {
                        scope: r,
                        value: i,
                        disabled: a,
                        textId: b,
                        isSelected: p,
                        onItemTextChange: n.useCallback(e => {
                            m(t => t || (e ? .textContent ? ? "").trim())
                        }, []),
                        children: (0, E.jsx)(O.ItemSlot, {
                            scope: r,
                            value: i,
                            disabled: a,
                            textValue: f,
                            children: (0, E.jsx)(g.sG.div, {
                                role: "option",
                                "aria-labelledby": b,
                                "data-highlighted": v ? "" : void 0,
                                "aria-selected": p && v,
                                "data-state": p ? "checked" : "unchecked",
                                "aria-disabled": a || void 0,
                                "data-disabled": a ? "" : void 0,
                                tabIndex: a ? void 0 : -1,
                                ...u,
                                ref: w,
                                onFocus: (0, o.m)(u.onFocus, () => y(!0)),
                                onBlur: (0, o.m)(u.onBlur, () => y(!1)),
                                onClick: (0, o.m)(u.onClick, () => {
                                    "mouse" !== _.current && x()
                                }),
                                onPointerUp: (0, o.m)(u.onPointerUp, () => {
                                    "mouse" === _.current && x()
                                }),
                                onPointerDown: (0, o.m)(u.onPointerDown, e => {
                                    _.current = e.pointerType
                                }),
                                onPointerMove: (0, o.m)(u.onPointerMove, e => {
                                    _.current = e.pointerType, a ? d.onItemLeave ? .() : "mouse" === _.current && e.currentTarget.focus({
                                        preventScroll: !0
                                    })
                                }),
                                onPointerLeave: (0, o.m)(u.onPointerLeave, e => {
                                    e.currentTarget === document.activeElement && d.onItemLeave ? .()
                                }),
                                onKeyDown: (0, o.m)(u.onKeyDown, e => {
                                    (d.searchRef ? .current === "" || " " !== e.key) && (A.includes(e.key) && x(), " " === e.key && e.preventDefault())
                                })
                            })
                        })
                    })
                });
            eh.displayName = ed;
            var em = "SelectItemText",
                ev = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        className: a,
                        style: o,
                        ...s
                    } = e, u = j(em, r), c = q(em, r), d = ef(em, r), p = Z(em, r), [f, h] = n.useState(null), m = (0, l.s)(t, e => h(e), d.onItemTextChange, e => c.itemTextRefCallback ? .(e, d.value, d.disabled)), v = f ? .textContent, y = n.useMemo(() => (0, E.jsx)("option", {
                        value: d.value,
                        disabled: d.disabled,
                        children: v
                    }, d.value), [d.disabled, d.value, v]), {
                        onNativeOptionAdd: w,
                        onNativeOptionRemove: b
                    } = p;
                    return (0, _.N)(() => (w(y), () => b(y)), [w, b, y]), (0, E.jsxs)(E.Fragment, {
                        children: [(0, E.jsx)(g.sG.span, {
                            id: d.textId,
                            ...s,
                            ref: m
                        }), d.isSelected && u.valueNode && !u.valueNodeHasChildren ? i.createPortal(s.children, u.valueNode) : null]
                    })
                });
            ev.displayName = em;
            var eg = "SelectItemIndicator",
                ey = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        ...n
                    } = e;
                    return ef(eg, r).isSelected ? (0, E.jsx)(g.sG.span, {
                        "aria-hidden": !0,
                        ...n,
                        ref: t
                    }) : null
                });
            ey.displayName = eg;
            var ew = "SelectScrollUpButton",
                eb = n.forwardRef((e, t) => {
                    let r = q(ew, e.__scopeSelect),
                        i = er(ew, e.__scopeSelect),
                        [a, o] = n.useState(!1),
                        s = (0, l.s)(t, i.onScrollButtonChange);
                    return (0, _.N)(() => {
                        if (r.viewport && r.isPositioned) {
                            let e = function() {
                                    o(t.scrollTop > 0)
                                },
                                t = r.viewport;
                            return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e)
                        }
                    }, [r.viewport, r.isPositioned]), a ? (0, E.jsx)(eC, { ...e,
                        ref: s,
                        onAutoScroll: () => {
                            let {
                                viewport: e,
                                selectedItem: t
                            } = r;
                            e && t && (e.scrollTop = e.scrollTop - t.offsetHeight)
                        }
                    }) : null
                });
            eb.displayName = ew;
            var e_ = "SelectScrollDownButton",
                ex = n.forwardRef((e, t) => {
                    let r = q(e_, e.__scopeSelect),
                        i = er(e_, e.__scopeSelect),
                        [a, o] = n.useState(!1),
                        s = (0, l.s)(t, i.onScrollButtonChange);
                    return (0, _.N)(() => {
                        if (r.viewport && r.isPositioned) {
                            let e = function() {
                                    let e = t.scrollHeight - t.clientHeight;
                                    o(Math.ceil(t.scrollTop) < e)
                                },
                                t = r.viewport;
                            return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e)
                        }
                    }, [r.viewport, r.isPositioned]), a ? (0, E.jsx)(eC, { ...e,
                        ref: s,
                        onAutoScroll: () => {
                            let {
                                viewport: e,
                                selectedItem: t
                            } = r;
                            e && t && (e.scrollTop = e.scrollTop + t.offsetHeight)
                        }
                    }) : null
                });
            ex.displayName = e_;
            var eC = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        onAutoScroll: i,
                        ...a
                    } = e, s = q("SelectScrollButton", r), l = n.useRef(null), u = I(r), c = n.useCallback(() => {
                        null !== l.current && (window.clearInterval(l.current), l.current = null)
                    }, []);
                    return n.useEffect(() => () => c(), [c]), (0, _.N)(() => {
                        let e = u().find(e => e.ref.current === document.activeElement);
                        e ? .ref.current ? .scrollIntoView({
                            block: "nearest"
                        })
                    }, [u]), (0, E.jsx)(g.sG.div, {
                        "aria-hidden": !0,
                        ...a,
                        ref: t,
                        style: {
                            flexShrink: 0,
                            ...a.style
                        },
                        onPointerDown: (0, o.m)(a.onPointerDown, () => {
                            null === l.current && (l.current = window.setInterval(i, 50))
                        }),
                        onPointerMove: (0, o.m)(a.onPointerMove, () => {
                            s.onItemLeave ? .(), null === l.current && (l.current = window.setInterval(i, 50))
                        }),
                        onPointerLeave: (0, o.m)(a.onPointerLeave, () => {
                            c()
                        })
                    })
                }),
                ek = n.forwardRef((e, t) => {
                    let {
                        __scopeSelect: r,
                        ...n
                    } = e;
                    return (0, E.jsx)(g.sG.div, {
                        "aria-hidden": !0,
                        ...n,
                        ref: t
                    })
                });
            ek.displayName = "SelectSeparator";
            var eT = "SelectArrow";
            n.forwardRef((e, t) => {
                let {
                    __scopeSelect: r,
                    ...n
                } = e, i = L(r), a = j(eT, r), o = q(eT, r);
                return a.open && "popper" === o.position ? (0, E.jsx)(m.i3, { ...i,
                    ...n,
                    ref: t
                }) : null
            }).displayName = eT;
            var eE = n.forwardRef(({
                __scopeSelect: e,
                value: t,
                ...r
            }, i) => {
                let a = n.useRef(null),
                    o = (0, l.s)(i, a),
                    s = (0, x.Z)(t);
                return n.useEffect(() => {
                    let e = a.current;
                    if (!e) return;
                    let r = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value").set;
                    if (s !== t && r) {
                        let n = new Event("change", {
                            bubbles: !0
                        });
                        r.call(e, t), e.dispatchEvent(n)
                    }
                }, [s, t]), (0, E.jsx)(g.sG.select, { ...r,
                    style: { ...C.Qg,
                        ...r.style
                    },
                    ref: o,
                    defaultValue: t
                })
            });

            function eS(e) {
                return "" === e || void 0 === e
            }

            function eA(e) {
                let t = (0, w.c)(e),
                    r = n.useRef(""),
                    i = n.useRef(0),
                    a = n.useCallback(e => {
                        let n = r.current + e;
                        t(n),
                            function e(t) {
                                r.current = t, window.clearTimeout(i.current), "" !== t && (i.current = window.setTimeout(() => e(""), 1e3))
                            }(n)
                    }, [t]),
                    o = n.useCallback(() => {
                        r.current = "", window.clearTimeout(i.current)
                    }, []);
                return n.useEffect(() => () => window.clearTimeout(i.current), []), [r, a, o]
            }

            function eR(e, t, r) {
                var n, i;
                let a = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t,
                    o = r ? e.indexOf(r) : -1,
                    s = (n = e, i = Math.max(o, 0), n.map((e, t) => n[(i + t) % n.length]));
                1 === a.length && (s = s.filter(e => e !== r));
                let l = s.find(e => e.textValue.toLowerCase().startsWith(a.toLowerCase()));
                return l !== r ? l : void 0
            }
            eE.displayName = "SelectBubbleInput";
            var eO = z,
                eI = H,
                eM = W,
                eP = V,
                eN = $,
                eL = G,
                eD = ei,
                ej = el,
                eF = ec,
                eZ = eh,
                ez = ev,
                eU = ey,
                eH = eb,
                eB = ex,
                eW = ek
        },
        98278: (e, t) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.isNavigator = t.isBrowser = t.off = t.on = t.noop = void 0, t.noop = function() {}, t.on = function(e) {
                for (var t = [], r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
                e && e.addEventListener && e.addEventListener.apply(e, t)
            }, t.off = function(e) {
                for (var t = [], r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
                e && e.removeEventListener && e.removeEventListener.apply(e, t)
            }, t.isBrowser = !0, t.isNavigator = "undefined" != typeof navigator
        }
    }
]);