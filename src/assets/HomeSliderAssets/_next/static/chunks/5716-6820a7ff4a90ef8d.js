"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5716], {
        4902: (e, t, n) => {
            n.d(t, {
                Cl: () => r,
                Tt: () => o,
                fX: () => a
            });
            var r = function() {
                return (r = Object.assign || function(e) {
                    for (var t, n = 1, r = arguments.length; n < r; n++)
                        for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    return e
                }).apply(this, arguments)
            };

            function o(e, t) {
                var n = {};
                for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
                if (null != e && "function" == typeof Object.getOwnPropertySymbols)
                    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++) 0 > t.indexOf(r[o]) && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
                return n
            }
            Object.create;

            function a(e, t, n) {
                if (n || 2 == arguments.length)
                    for (var r, o = 0, a = t.length; o < a; o++) !r && o in t || (r || (r = Array.prototype.slice.call(t, 0, o)), r[o] = t[o]);
                return e.concat(r || Array.prototype.slice.call(t))
            }
            Object.create, "function" == typeof SuppressedError && SuppressedError
        },
        6803: (e, t, n) => {
            n.d(t, {
                f: () => a
            });
            var r = n(4902);

            function o(e) {
                return e
            }

            function a(e) {
                void 0 === e && (e = {});
                var t, n, a, i, c = (t = null, void 0 === n && (n = o), a = [], i = !1, {
                    read: function() {
                        if (i) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
                        return a.length ? a[a.length - 1] : null
                    },
                    useMedium: function(e) {
                        var t = n(e, i);
                        return a.push(t),
                            function() {
                                a = a.filter(function(e) {
                                    return e !== t
                                })
                            }
                    },
                    assignSyncMedium: function(e) {
                        for (i = !0; a.length;) {
                            var t = a;
                            a = [], t.forEach(e)
                        }
                        a = {
                            push: function(t) {
                                return e(t)
                            },
                            filter: function() {
                                return a
                            }
                        }
                    },
                    assignMedium: function(e) {
                        i = !0;
                        var t = [];
                        if (a.length) {
                            var n = a;
                            a = [], n.forEach(e), t = a
                        }
                        var r = function() {
                                var n = t;
                                t = [], n.forEach(e)
                            },
                            o = function() {
                                return Promise.resolve().then(r)
                            };
                        o(), a = {
                            push: function(e) {
                                t.push(e), o()
                            },
                            filter: function(e) {
                                return t = t.filter(e), a
                            }
                        }
                    }
                });
                return c.options = (0, r.Cl)({
                    async: !0,
                    ssr: !1
                }, e), c
            }
        },
        18336: (e, t, n) => {
            n.d(t, {
                jp: () => m
            });
            var r = n(14232),
                o = n(62664),
                a = n(34964),
                i = {
                    left: 0,
                    top: 0,
                    right: 0,
                    gap: 0
                },
                c = function(e) {
                    return parseInt(e || "", 10) || 0
                },
                u = function(e) {
                    var t = window.getComputedStyle(document.body),
                        n = t["padding" === e ? "paddingLeft" : "marginLeft"],
                        r = t["padding" === e ? "paddingTop" : "marginTop"],
                        o = t["padding" === e ? "paddingRight" : "marginRight"];
                    return [c(n), c(r), c(o)]
                },
                l = function(e) {
                    if (void 0 === e && (e = "margin"), "undefined" == typeof window) return i;
                    var t = u(e),
                        n = document.documentElement.clientWidth,
                        r = window.innerWidth;
                    return {
                        left: t[0],
                        top: t[1],
                        right: t[2],
                        gap: Math.max(0, r - n + t[2] - t[0])
                    }
                },
                s = (0, o.T0)(),
                d = "data-scroll-locked",
                f = function(e, t, n, r) {
                    var o = e.left,
                        i = e.top,
                        c = e.right,
                        u = e.gap;
                    return void 0 === n && (n = "margin"), "\n  .".concat(a.E9, " {\n   overflow: hidden ").concat(r, ";\n   padding-right: ").concat(u, "px ").concat(r, ";\n  }\n  body[").concat(d, "] {\n    overflow: hidden ").concat(r, ";\n    overscroll-behavior: contain;\n    ").concat([t && "position: relative ".concat(r, ";"), "margin" === n && "\n    padding-left: ".concat(o, "px;\n    padding-top: ").concat(i, "px;\n    padding-right: ").concat(c, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(u, "px ").concat(r, ";\n    "), "padding" === n && "padding-right: ".concat(u, "px ").concat(r, ";")].filter(Boolean).join(""), "\n  }\n  \n  .").concat(a.Mi, " {\n    right: ").concat(u, "px ").concat(r, ";\n  }\n  \n  .").concat(a.pN, " {\n    margin-right: ").concat(u, "px ").concat(r, ";\n  }\n  \n  .").concat(a.Mi, " .").concat(a.Mi, " {\n    right: 0 ").concat(r, ";\n  }\n  \n  .").concat(a.pN, " .").concat(a.pN, " {\n    margin-right: 0 ").concat(r, ";\n  }\n  \n  body[").concat(d, "] {\n    ").concat(a.xi, ": ").concat(u, "px;\n  }\n")
                },
                p = function() {
                    var e = parseInt(document.body.getAttribute(d) || "0", 10);
                    return isFinite(e) ? e : 0
                },
                v = function() {
                    r.useEffect(function() {
                        return document.body.setAttribute(d, (p() + 1).toString()),
                            function() {
                                var e = p() - 1;
                                e <= 0 ? document.body.removeAttribute(d) : document.body.setAttribute(d, e.toString())
                            }
                    }, [])
                },
                m = function(e) {
                    var t = e.noRelative,
                        n = e.noImportant,
                        o = e.gapMode,
                        a = void 0 === o ? "margin" : o;
                    v();
                    var i = r.useMemo(function() {
                        return l(a)
                    }, [a]);
                    return r.createElement(s, {
                        styles: f(i, !t, a, n ? "" : "!important")
                    })
                }
        },
        22658: (e, t, n) => {
            n.d(t, {
                Oh: () => a
            });
            var r = n(14232),
                o = 0;

            function a() {
                r.useEffect(() => {
                    let e = document.querySelectorAll("[data-radix-focus-guard]");
                    return document.body.insertAdjacentElement("afterbegin", e[0] ? ? i()), document.body.insertAdjacentElement("beforeend", e[1] ? ? i()), o++, () => {
                        1 === o && document.querySelectorAll("[data-radix-focus-guard]").forEach(e => e.remove()), o--
                    }
                }, [])
            }

            function i() {
                let e = document.createElement("span");
                return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e
            }
        },
        34964: (e, t, n) => {
            n.d(t, {
                E9: () => a,
                Mi: () => r,
                pN: () => o,
                xi: () => i
            });
            var r = "right-scroll-bar-position",
                o = "width-before-scroll-bar",
                a = "with-scroll-bars-hidden",
                i = "--removed-body-scroll-bar-size"
        },
        40051: (e, t, n) => {
            n.d(t, {
                m: () => i
            });
            var r = n(4902),
                o = n(14232),
                a = function(e) {
                    var t = e.sideCar,
                        n = (0, r.Tt)(e, ["sideCar"]);
                    if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
                    var a = t.read();
                    if (!a) throw Error("Sidecar medium not found");
                    return o.createElement(a, (0, r.Cl)({}, n))
                };

            function i(e, t) {
                return e.useMedium(t), a
            }
            a.isSideCarExport = !0
        },
        62664: (e, t, n) => {
            n.d(t, {
                T0: () => c
            });
            var r, o = n(14232),
                a = function() {
                    var e = 0,
                        t = null;
                    return {
                        add: function(o) {
                            if (0 == e && (t = function() {
                                    if (!document) return null;
                                    var e = document.createElement("style");
                                    e.type = "text/css";
                                    var t = r || n.nc;
                                    return t && e.setAttribute("nonce", t), e
                                }())) {
                                var a, i;
                                (a = t).styleSheet ? a.styleSheet.cssText = o : a.appendChild(document.createTextNode(o)), i = t, (document.head || document.getElementsByTagName("head")[0]).appendChild(i)
                            }
                            e++
                        },
                        remove: function() {
                            --e || !t || (t.parentNode && t.parentNode.removeChild(t), t = null)
                        }
                    }
                },
                i = function() {
                    var e = a();
                    return function(t, n) {
                        o.useEffect(function() {
                            return e.add(t),
                                function() {
                                    e.remove()
                                }
                        }, [t && n])
                    }
                },
                c = function() {
                    var e = i();
                    return function(t) {
                        return e(t.styles, t.dynamic), null
                    }
                }
        },
        71750: (e, t, n) => {
            n.d(t, {
                A: () => M
            });
            var r = n(4902),
                o = n(14232),
                a = n(34964),
                i = n(89200),
                c = (0, n(6803).f)(),
                u = function() {},
                l = o.forwardRef(function(e, t) {
                    var n = o.useRef(null),
                        a = o.useState({
                            onScrollCapture: u,
                            onWheelCapture: u,
                            onTouchMoveCapture: u
                        }),
                        l = a[0],
                        s = a[1],
                        d = e.forwardProps,
                        f = e.children,
                        p = e.className,
                        v = e.removeScrollBar,
                        m = e.enabled,
                        h = e.shards,
                        g = e.sideCar,
                        y = e.noIsolation,
                        b = e.inert,
                        E = e.allowPinchZoom,
                        w = e.as,
                        C = e.gapMode,
                        x = (0, r.Tt)(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]),
                        S = (0, i.S)([n, t]),
                        N = (0, r.Cl)((0, r.Cl)({}, x), l);
                    return o.createElement(o.Fragment, null, m && o.createElement(g, {
                        sideCar: c,
                        removeScrollBar: v,
                        shards: h,
                        noIsolation: y,
                        inert: b,
                        setCallbacks: s,
                        allowPinchZoom: !!E,
                        lockRef: n,
                        gapMode: C
                    }), d ? o.cloneElement(o.Children.only(f), (0, r.Cl)((0, r.Cl)({}, N), {
                        ref: S
                    })) : o.createElement(void 0 === w ? "div" : w, (0, r.Cl)({}, N, {
                        className: p,
                        ref: S
                    }), f))
                });
            l.defaultProps = {
                enabled: !0,
                removeScrollBar: !0,
                inert: !1
            }, l.classNames = {
                fullWidth: a.pN,
                zeroRight: a.Mi
            };
            var s = n(40051),
                d = n(18336),
                f = n(62664),
                p = !1;
            if ("undefined" != typeof window) try {
                var v = Object.defineProperty({}, "passive", {
                    get: function() {
                        return p = !0, !0
                    }
                });
                window.addEventListener("test", v, v), window.removeEventListener("test", v, v)
            } catch (e) {
                p = !1
            }
            var m = !!p && {
                    passive: !1
                },
                h = function(e, t) {
                    if (!(e instanceof Element)) return !1;
                    var n = window.getComputedStyle(e);
                    return "hidden" !== n[t] && (n.overflowY !== n.overflowX || "TEXTAREA" === e.tagName || "visible" !== n[t])
                },
                g = function(e, t) {
                    var n = t.ownerDocument,
                        r = t;
                    do {
                        if ("undefined" != typeof ShadowRoot && r instanceof ShadowRoot && (r = r.host), y(e, r)) {
                            var o = b(e, r);
                            if (o[1] > o[2]) return !0
                        }
                        r = r.parentNode
                    } while (r && r !== n.body);
                    return !1
                },
                y = function(e, t) {
                    return "v" === e ? h(t, "overflowY") : h(t, "overflowX")
                },
                b = function(e, t) {
                    return "v" === e ? [t.scrollTop, t.scrollHeight, t.clientHeight] : [t.scrollLeft, t.scrollWidth, t.clientWidth]
                },
                E = function(e, t, n, r, o) {
                    var a, i = (a = window.getComputedStyle(t).direction, "h" === e && "rtl" === a ? -1 : 1),
                        c = i * r,
                        u = n.target,
                        l = t.contains(u),
                        s = !1,
                        d = c > 0,
                        f = 0,
                        p = 0;
                    do {
                        var v = b(e, u),
                            m = v[0],
                            h = v[1] - v[2] - i * m;
                        (m || h) && y(e, u) && (f += h, p += m), u = u instanceof ShadowRoot ? u.host : u.parentNode
                    } while (!l && u !== document.body || l && (t.contains(u) || t === u));
                    return d && (o && 1 > Math.abs(f) || !o && c > f) ? s = !0 : !d && (o && 1 > Math.abs(p) || !o && -c > p) && (s = !0), s
                },
                w = function(e) {
                    return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
                },
                C = function(e) {
                    return [e.deltaX, e.deltaY]
                },
                x = function(e) {
                    return e && "current" in e ? e.current : e
                },
                S = 0,
                N = [];
            let R = (0, s.m)(c, function(e) {
                var t = o.useRef([]),
                    n = o.useRef([0, 0]),
                    a = o.useRef(),
                    i = o.useState(S++)[0],
                    c = o.useState(f.T0)[0],
                    u = o.useRef(e);
                o.useEffect(function() {
                    u.current = e
                }, [e]), o.useEffect(function() {
                    if (e.inert) {
                        document.body.classList.add("block-interactivity-".concat(i));
                        var t = (0, r.fX)([e.lockRef.current], (e.shards || []).map(x), !0).filter(Boolean);
                        return t.forEach(function(e) {
                                return e.classList.add("allow-interactivity-".concat(i))
                            }),
                            function() {
                                document.body.classList.remove("block-interactivity-".concat(i)), t.forEach(function(e) {
                                    return e.classList.remove("allow-interactivity-".concat(i))
                                })
                            }
                    }
                }, [e.inert, e.lockRef.current, e.shards]);
                var l = o.useCallback(function(e, t) {
                        if ("touches" in e && 2 === e.touches.length || "wheel" === e.type && e.ctrlKey) return !u.current.allowPinchZoom;
                        var r, o = w(e),
                            i = n.current,
                            c = "deltaX" in e ? e.deltaX : i[0] - o[0],
                            l = "deltaY" in e ? e.deltaY : i[1] - o[1],
                            s = e.target,
                            d = Math.abs(c) > Math.abs(l) ? "h" : "v";
                        if ("touches" in e && "h" === d && "range" === s.type) return !1;
                        var f = g(d, s);
                        if (!f) return !0;
                        if (f ? r = d : (r = "v" === d ? "h" : "v", f = g(d, s)), !f) return !1;
                        if (!a.current && "changedTouches" in e && (c || l) && (a.current = r), !r) return !0;
                        var p = a.current || r;
                        return E(p, t, e, "h" === p ? c : l, !0)
                    }, []),
                    s = o.useCallback(function(e) {
                        if (N.length && N[N.length - 1] === c) {
                            var n = "deltaY" in e ? C(e) : w(e),
                                r = t.current.filter(function(t) {
                                    var r;
                                    return t.name === e.type && (t.target === e.target || e.target === t.shadowParent) && (r = t.delta, r[0] === n[0] && r[1] === n[1])
                                })[0];
                            if (r && r.should) {
                                e.cancelable && e.preventDefault();
                                return
                            }
                            if (!r) {
                                var o = (u.current.shards || []).map(x).filter(Boolean).filter(function(t) {
                                    return t.contains(e.target)
                                });
                                (o.length > 0 ? l(e, o[0]) : !u.current.noIsolation) && e.cancelable && e.preventDefault()
                            }
                        }
                    }, []),
                    p = o.useCallback(function(e, n, r, o) {
                        var a = {
                            name: e,
                            delta: n,
                            target: r,
                            should: o,
                            shadowParent: function(e) {
                                for (var t = null; null !== e;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
                                return t
                            }(r)
                        };
                        t.current.push(a), setTimeout(function() {
                            t.current = t.current.filter(function(e) {
                                return e !== a
                            })
                        }, 1)
                    }, []),
                    v = o.useCallback(function(e) {
                        n.current = w(e), a.current = void 0
                    }, []),
                    h = o.useCallback(function(t) {
                        p(t.type, C(t), t.target, l(t, e.lockRef.current))
                    }, []),
                    y = o.useCallback(function(t) {
                        p(t.type, w(t), t.target, l(t, e.lockRef.current))
                    }, []);
                o.useEffect(function() {
                    return N.push(c), e.setCallbacks({
                            onScrollCapture: h,
                            onWheelCapture: h,
                            onTouchMoveCapture: y
                        }), document.addEventListener("wheel", s, m), document.addEventListener("touchmove", s, m), document.addEventListener("touchstart", v, m),
                        function() {
                            N = N.filter(function(e) {
                                return e !== c
                            }), document.removeEventListener("wheel", s, m), document.removeEventListener("touchmove", s, m), document.removeEventListener("touchstart", v, m)
                        }
                }, []);
                var b = e.removeScrollBar,
                    R = e.inert;
                return o.createElement(o.Fragment, null, R ? o.createElement(c, {
                    styles: "\n  .block-interactivity-".concat(i, " {pointer-events: none;}\n  .allow-interactivity-").concat(i, " {pointer-events: all;}\n")
                }) : null, b ? o.createElement(d.jp, {
                    gapMode: e.gapMode
                }) : null)
            });
            var A = o.forwardRef(function(e, t) {
                return o.createElement(l, (0, r.Cl)({}, e, {
                    ref: t,
                    sideCar: R
                }))
            });
            A.classNames = l.classNames;
            let M = A
        },
        89200: (e, t, n) => {
            n.d(t, {
                S: () => c
            });
            var r = n(14232);

            function o(e, t) {
                return "function" == typeof e ? e(t) : e && (e.current = t), e
            }
            var a = "undefined" != typeof window ? r.useLayoutEffect : r.useEffect,
                i = new WeakMap;

            function c(e, t) {
                var n, c, u, l = (n = t || null, c = function(t) {
                    return e.forEach(function(e) {
                        return o(e, t)
                    })
                }, (u = (0, r.useState)(function() {
                    return {
                        value: n,
                        callback: c,
                        facade: {
                            get current() {
                                return u.value
                            },
                            set current(value) {
                                var e = u.value;
                                e !== value && (u.value = value, u.callback(value, e))
                            }
                        }
                    }
                })[0]).callback = c, u.facade);
                return a(function() {
                    var t = i.get(l);
                    if (t) {
                        var n = new Set(t),
                            r = new Set(e),
                            a = l.current;
                        n.forEach(function(e) {
                            r.has(e) || o(e, null)
                        }), r.forEach(function(e) {
                            n.has(e) || o(e, a)
                        })
                    }
                    i.set(l, e)
                }, [e]), l
            }
        },
        90870: (e, t, n) => {
            n.d(t, {
                n: () => d
            });
            var r = n(14232),
                o = n(10714),
                a = n(66326),
                i = n(62146),
                c = n(37876),
                u = "focusScope.autoFocusOnMount",
                l = "focusScope.autoFocusOnUnmount",
                s = {
                    bubbles: !1,
                    cancelable: !0
                },
                d = r.forwardRef((e, t) => {
                    let {
                        loop: n = !1,
                        trapped: d = !1,
                        onMountAutoFocus: h,
                        onUnmountAutoFocus: g,
                        ...y
                    } = e, [b, E] = r.useState(null), w = (0, i.c)(h), C = (0, i.c)(g), x = r.useRef(null), S = (0, o.s)(t, e => E(e)), N = r.useRef({
                        paused: !1,
                        pause() {
                            this.paused = !0
                        },
                        resume() {
                            this.paused = !1
                        }
                    }).current;
                    r.useEffect(() => {
                        if (d) {
                            let e = function(e) {
                                    if (N.paused || !b) return;
                                    let t = e.target;
                                    b.contains(t) ? x.current = t : v(x.current, {
                                        select: !0
                                    })
                                },
                                t = function(e) {
                                    if (N.paused || !b) return;
                                    let t = e.relatedTarget;
                                    null !== t && (b.contains(t) || v(x.current, {
                                        select: !0
                                    }))
                                };
                            document.addEventListener("focusin", e), document.addEventListener("focusout", t);
                            let n = new MutationObserver(function(e) {
                                if (document.activeElement === document.body)
                                    for (let t of e) t.removedNodes.length > 0 && v(b)
                            });
                            return b && n.observe(b, {
                                childList: !0,
                                subtree: !0
                            }), () => {
                                document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), n.disconnect()
                            }
                        }
                    }, [d, b, N.paused]), r.useEffect(() => {
                        if (b) {
                            m.add(N);
                            let e = document.activeElement;
                            if (!b.contains(e)) {
                                let t = new CustomEvent(u, s);
                                b.addEventListener(u, w), b.dispatchEvent(t), t.defaultPrevented || (function(e, {
                                    select: t = !1
                                } = {}) {
                                    let n = document.activeElement;
                                    for (let r of e)
                                        if (v(r, {
                                                select: t
                                            }), document.activeElement !== n) return
                                }(f(b).filter(e => "A" !== e.tagName), {
                                    select: !0
                                }), document.activeElement === e && v(b))
                            }
                            return () => {
                                b.removeEventListener(u, w), setTimeout(() => {
                                    let t = new CustomEvent(l, s);
                                    b.addEventListener(l, C), b.dispatchEvent(t), t.defaultPrevented || v(e ? ? document.body, {
                                        select: !0
                                    }), b.removeEventListener(l, C), m.remove(N)
                                }, 0)
                            }
                        }
                    }, [b, w, C, N]);
                    let R = r.useCallback(e => {
                        if (!n && !d || N.paused) return;
                        let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey,
                            r = document.activeElement;
                        if (t && r) {
                            let t = e.currentTarget,
                                [o, a] = function(e) {
                                    let t = f(e);
                                    return [p(t, e), p(t.reverse(), e)]
                                }(t);
                            o && a ? e.shiftKey || r !== a ? e.shiftKey && r === o && (e.preventDefault(), n && v(a, {
                                select: !0
                            })) : (e.preventDefault(), n && v(o, {
                                select: !0
                            })) : r === t && e.preventDefault()
                        }
                    }, [n, d, N.paused]);
                    return (0, c.jsx)(a.sG.div, {
                        tabIndex: -1,
                        ...y,
                        ref: S,
                        onKeyDown: R
                    })
                });

            function f(e) {
                let t = [],
                    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
                        acceptNode: e => {
                            let t = "INPUT" === e.tagName && "hidden" === e.type;
                            return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
                        }
                    });
                for (; n.nextNode();) t.push(n.currentNode);
                return t
            }

            function p(e, t) {
                for (let n of e)
                    if (! function(e, {
                            upTo: t
                        }) {
                            if ("hidden" === getComputedStyle(e).visibility) return !0;
                            for (; e && (void 0 === t || e !== t);) {
                                if ("none" === getComputedStyle(e).display) return !0;
                                e = e.parentElement
                            }
                            return !1
                        }(n, {
                            upTo: t
                        })) return n
            }

            function v(e, {
                select: t = !1
            } = {}) {
                if (e && e.focus) {
                    var n;
                    let r = document.activeElement;
                    e.focus({
                        preventScroll: !0
                    }), e !== r && (n = e) instanceof HTMLInputElement && "select" in n && t && e.select()
                }
            }
            d.displayName = "FocusScope";
            var m = function() {
                let e = [];
                return {
                    add(t) {
                        let n = e[0];
                        t !== n && n ? .pause(), (e = h(e, t)).unshift(t)
                    },
                    remove(t) {
                        e = h(e, t), e[0] ? .resume()
                    }
                }
            }();

            function h(e, t) {
                let n = [...e],
                    r = n.indexOf(t);
                return -1 !== r && n.splice(r, 1), n
            }
        },
        94769: (e, t, n) => {
            n.d(t, {
                Eq: () => s
            });
            var r = function(e) {
                    return "undefined" == typeof document ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body
                },
                o = new WeakMap,
                a = new WeakMap,
                i = {},
                c = 0,
                u = function(e) {
                    return e && (e.host || u(e.parentNode))
                },
                l = function(e, t, n, r) {
                    var l = (Array.isArray(e) ? e : [e]).map(function(e) {
                        if (t.contains(e)) return e;
                        var n = u(e);
                        return n && t.contains(n) ? n : (console.error("aria-hidden", e, "in not contained inside", t, ". Doing nothing"), null)
                    }).filter(function(e) {
                        return !!e
                    });
                    i[n] || (i[n] = new WeakMap);
                    var s = i[n],
                        d = [],
                        f = new Set,
                        p = new Set(l),
                        v = function(e) {
                            !e || f.has(e) || (f.add(e), v(e.parentNode))
                        };
                    l.forEach(v);
                    var m = function(e) {
                        !e || p.has(e) || Array.prototype.forEach.call(e.children, function(e) {
                            if (f.has(e)) m(e);
                            else try {
                                var t = e.getAttribute(r),
                                    i = null !== t && "false" !== t,
                                    c = (o.get(e) || 0) + 1,
                                    u = (s.get(e) || 0) + 1;
                                o.set(e, c), s.set(e, u), d.push(e), 1 === c && i && a.set(e, !0), 1 === u && e.setAttribute(n, "true"), i || e.setAttribute(r, "true")
                            } catch (t) {
                                console.error("aria-hidden: cannot operate on ", e, t)
                            }
                        })
                    };
                    return m(t), f.clear(), c++,
                        function() {
                            d.forEach(function(e) {
                                var t = o.get(e) - 1,
                                    i = s.get(e) - 1;
                                o.set(e, t), s.set(e, i), t || (a.has(e) || e.removeAttribute(r), a.delete(e)), i || e.removeAttribute(n)
                            }), --c || (o = new WeakMap, o = new WeakMap, a = new WeakMap, i = {})
                        }
                },
                s = function(e, t, n) {
                    void 0 === n && (n = "data-aria-hidden");
                    var o = Array.from(Array.isArray(e) ? e : [e]),
                        a = t || r(e);
                    return a ? (o.push.apply(o, Array.from(a.querySelectorAll("[aria-live]"))), l(o, a, n, "aria-hidden")) : function() {
                        return null
                    }
                }
        },
        95716: (e, t, n) => {
            n.d(t, {
                UC: () => en,
                VY: () => eo,
                ZL: () => ee,
                bL: () => Q,
                bm: () => ea,
                hE: () => er,
                hJ: () => et,
                l9: () => $
            });
            var r = n(14232),
                o = n(33716),
                a = n(10714),
                i = n(91844),
                c = n(70294),
                u = n(58162),
                l = n(32558),
                s = n(90870),
                d = n(31893),
                f = n(96822),
                p = n(66326),
                v = n(22658),
                m = n(71750),
                h = n(94769),
                g = n(82987),
                y = n(37876),
                b = "Dialog",
                [E, w] = (0, i.A)(b),
                [C, x] = E(b),
                S = e => {
                    let {
                        __scopeDialog: t,
                        children: n,
                        open: o,
                        defaultOpen: a,
                        onOpenChange: i,
                        modal: l = !0
                    } = e, s = r.useRef(null), d = r.useRef(null), [f, p] = (0, u.i)({
                        prop: o,
                        defaultProp: null != a && a,
                        onChange: i,
                        caller: b
                    });
                    return (0, y.jsx)(C, {
                        scope: t,
                        triggerRef: s,
                        contentRef: d,
                        contentId: (0, c.B)(),
                        titleId: (0, c.B)(),
                        descriptionId: (0, c.B)(),
                        open: f,
                        onOpenChange: p,
                        onOpenToggle: r.useCallback(() => p(e => !e), [p]),
                        modal: l,
                        children: n
                    })
                };
            S.displayName = b;
            var N = "DialogTrigger",
                R = r.forwardRef((e, t) => {
                    let {
                        __scopeDialog: n,
                        ...r
                    } = e, i = x(N, n), c = (0, a.s)(t, i.triggerRef);
                    return (0, y.jsx)(p.sG.button, {
                        type: "button",
                        "aria-haspopup": "dialog",
                        "aria-expanded": i.open,
                        "aria-controls": i.contentId,
                        "data-state": G(i.open),
                        ...r,
                        ref: c,
                        onClick: (0, o.m)(e.onClick, i.onOpenToggle)
                    })
                });
            R.displayName = N;
            var A = "DialogPortal",
                [M, T] = E(A, {
                    forceMount: void 0
                }),
                k = e => {
                    let {
                        __scopeDialog: t,
                        forceMount: n,
                        children: o,
                        container: a
                    } = e, i = x(A, t);
                    return (0, y.jsx)(M, {
                        scope: t,
                        forceMount: n,
                        children: r.Children.map(o, e => (0, y.jsx)(f.C, {
                            present: n || i.open,
                            children: (0, y.jsx)(d.Z, {
                                asChild: !0,
                                container: a,
                                children: e
                            })
                        }))
                    })
                };
            k.displayName = A;
            var j = "DialogOverlay",
                D = r.forwardRef((e, t) => {
                    let n = T(j, e.__scopeDialog),
                        {
                            forceMount: r = n.forceMount,
                            ...o
                        } = e,
                        a = x(j, e.__scopeDialog);
                    return a.modal ? (0, y.jsx)(f.C, {
                        present: r || a.open,
                        children: (0, y.jsx)(I, { ...o,
                            ref: t
                        })
                    }) : null
                });
            D.displayName = j;
            var O = (0, g.TL)("DialogOverlay.RemoveScroll"),
                I = r.forwardRef((e, t) => {
                    let {
                        __scopeDialog: n,
                        ...r
                    } = e, o = x(j, n);
                    return (0, y.jsx)(m.A, {
                        as: O,
                        allowPinchZoom: !0,
                        shards: [o.contentRef],
                        children: (0, y.jsx)(p.sG.div, {
                            "data-state": G(o.open),
                            ...r,
                            ref: t,
                            style: {
                                pointerEvents: "auto",
                                ...r.style
                            }
                        })
                    })
                }),
                L = "DialogContent",
                P = r.forwardRef((e, t) => {
                    let n = T(L, e.__scopeDialog),
                        {
                            forceMount: r = n.forceMount,
                            ...o
                        } = e,
                        a = x(L, e.__scopeDialog);
                    return (0, y.jsx)(f.C, {
                        present: r || a.open,
                        children: a.modal ? (0, y.jsx)(F, { ...o,
                            ref: t
                        }) : (0, y.jsx)(W, { ...o,
                            ref: t
                        })
                    })
                });
            P.displayName = L;
            var F = r.forwardRef((e, t) => {
                    let n = x(L, e.__scopeDialog),
                        i = r.useRef(null),
                        c = (0, a.s)(t, n.contentRef, i);
                    return r.useEffect(() => {
                        let e = i.current;
                        if (e) return (0, h.Eq)(e)
                    }, []), (0, y.jsx)(_, { ...e,
                        ref: c,
                        trapFocus: n.open,
                        disableOutsidePointerEvents: !0,
                        onCloseAutoFocus: (0, o.m)(e.onCloseAutoFocus, e => {
                            var t;
                            e.preventDefault(), null == (t = n.triggerRef.current) || t.focus()
                        }),
                        onPointerDownOutside: (0, o.m)(e.onPointerDownOutside, e => {
                            let t = e.detail.originalEvent,
                                n = 0 === t.button && !0 === t.ctrlKey;
                            (2 === t.button || n) && e.preventDefault()
                        }),
                        onFocusOutside: (0, o.m)(e.onFocusOutside, e => e.preventDefault())
                    })
                }),
                W = r.forwardRef((e, t) => {
                    let n = x(L, e.__scopeDialog),
                        o = r.useRef(!1),
                        a = r.useRef(!1);
                    return (0, y.jsx)(_, { ...e,
                        ref: t,
                        trapFocus: !1,
                        disableOutsidePointerEvents: !1,
                        onCloseAutoFocus: t => {
                            var r, i;
                            null == (r = e.onCloseAutoFocus) || r.call(e, t), t.defaultPrevented || (o.current || null == (i = n.triggerRef.current) || i.focus(), t.preventDefault()), o.current = !1, a.current = !1
                        },
                        onInteractOutside: t => {
                            var r, i;
                            null == (r = e.onInteractOutside) || r.call(e, t), t.defaultPrevented || (o.current = !0, "pointerdown" === t.detail.originalEvent.type && (a.current = !0));
                            let c = t.target;
                            (null == (i = n.triggerRef.current) ? void 0 : i.contains(c)) && t.preventDefault(), "focusin" === t.detail.originalEvent.type && a.current && t.preventDefault()
                        }
                    })
                }),
                _ = r.forwardRef((e, t) => {
                    let {
                        __scopeDialog: n,
                        trapFocus: o,
                        onOpenAutoFocus: i,
                        onCloseAutoFocus: c,
                        ...u
                    } = e, d = x(L, n), f = r.useRef(null), p = (0, a.s)(t, f);
                    return (0, v.Oh)(), (0, y.jsxs)(y.Fragment, {
                        children: [(0, y.jsx)(s.n, {
                            asChild: !0,
                            loop: !0,
                            trapped: o,
                            onMountAutoFocus: i,
                            onUnmountAutoFocus: c,
                            children: (0, y.jsx)(l.qW, {
                                role: "dialog",
                                id: d.contentId,
                                "aria-describedby": d.descriptionId,
                                "aria-labelledby": d.titleId,
                                "data-state": G(d.open),
                                ...u,
                                ref: p,
                                onDismiss: () => d.onOpenChange(!1)
                            })
                        }), (0, y.jsxs)(y.Fragment, {
                            children: [(0, y.jsx)(V, {
                                titleId: d.titleId
                            }), (0, y.jsx)(J, {
                                contentRef: f,
                                descriptionId: d.descriptionId
                            })]
                        })]
                    })
                }),
                B = "DialogTitle",
                K = r.forwardRef((e, t) => {
                    let {
                        __scopeDialog: n,
                        ...r
                    } = e, o = x(B, n);
                    return (0, y.jsx)(p.sG.h2, {
                        id: o.titleId,
                        ...r,
                        ref: t
                    })
                });
            K.displayName = B;
            var X = "DialogDescription",
                q = r.forwardRef((e, t) => {
                    let {
                        __scopeDialog: n,
                        ...r
                    } = e, o = x(X, n);
                    return (0, y.jsx)(p.sG.p, {
                        id: o.descriptionId,
                        ...r,
                        ref: t
                    })
                });
            q.displayName = X;
            var Y = "DialogClose",
                Z = r.forwardRef((e, t) => {
                    let {
                        __scopeDialog: n,
                        ...r
                    } = e, a = x(Y, n);
                    return (0, y.jsx)(p.sG.button, {
                        type: "button",
                        ...r,
                        ref: t,
                        onClick: (0, o.m)(e.onClick, () => a.onOpenChange(!1))
                    })
                });

            function G(e) {
                return e ? "open" : "closed"
            }
            Z.displayName = Y;
            var H = "DialogTitleWarning",
                [U, z] = (0, i.q)(H, {
                    contentName: L,
                    titleName: B,
                    docsSlug: "dialog"
                }),
                V = e => {
                    let {
                        titleId: t
                    } = e, n = z(H), o = "`".concat(n.contentName, "` requires a `").concat(n.titleName, "` for the component to be accessible for screen reader users.\n\nIf you want to hide the `").concat(n.titleName, "`, you can wrap it with our VisuallyHidden component.\n\nFor more information, see https://radix-ui.com/primitives/docs/components/").concat(n.docsSlug);
                    return r.useEffect(() => {
                        t && (document.getElementById(t) || console.error(o))
                    }, [o, t]), null
                },
                J = e => {
                    let {
                        contentRef: t,
                        descriptionId: n
                    } = e, o = z("DialogDescriptionWarning"), a = "Warning: Missing `Description` or `aria-describedby={undefined}` for {".concat(o.contentName, "}.");
                    return r.useEffect(() => {
                        var e;
                        let r = null == (e = t.current) ? void 0 : e.getAttribute("aria-describedby");
                        n && r && document.getElementById(n)
                    }, [a, t, n]), null
                },
                Q = S,
                $ = R,
                ee = k,
                et = D,
                en = P,
                er = K,
                eo = q,
                ea = Z
        }
    }
]);