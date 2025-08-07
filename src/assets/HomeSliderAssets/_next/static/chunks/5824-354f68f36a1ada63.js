"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5824], {
        6580: (e, t, n) => {
            n.d(t, {
                Mz: () => D,
                i3: () => B,
                UC: () => _,
                bL: () => O,
                Bk: () => m
            });
            var r = n(14232),
                o = n(94882),
                i = n(28303),
                l = n(80440),
                a = n(66326),
                s = n(37876),
                u = r.forwardRef((e, t) => {
                    let {
                        children: n,
                        width: r = 10,
                        height: o = 5,
                        ...i
                    } = e;
                    return (0, s.jsx)(a.sG.svg, { ...i,
                        ref: t,
                        width: r,
                        height: o,
                        viewBox: "0 0 30 10",
                        preserveAspectRatio: "none",
                        children: e.asChild ? n : (0, s.jsx)("polygon", {
                            points: "0,0 30,0 15,10"
                        })
                    })
                });
            u.displayName = "Arrow";
            var c = n(10714),
                f = n(91844),
                d = n(62146),
                p = n(81285),
                h = "Popper",
                [g, m] = (0, f.A)(h),
                [x, y] = g(h),
                w = e => {
                    let {
                        __scopePopper: t,
                        children: n
                    } = e, [o, i] = r.useState(null);
                    return (0, s.jsx)(x, {
                        scope: t,
                        anchor: o,
                        onAnchorChange: i,
                        children: n
                    })
                };
            w.displayName = h;
            var v = "PopperAnchor",
                b = r.forwardRef((e, t) => {
                    let {
                        __scopePopper: n,
                        virtualRef: o,
                        ...i
                    } = e, l = y(v, n), u = r.useRef(null), f = (0, c.s)(t, u);
                    return r.useEffect(() => {
                        l.onAnchorChange(o ? .current || u.current)
                    }), o ? null : (0, s.jsx)(a.sG.div, { ...i,
                        ref: f
                    })
                });
            b.displayName = v;
            var T = "PopperContent",
                [E, R] = g(T),
                C = r.forwardRef((e, t) => {
                    let {
                        __scopePopper: n,
                        side: u = "bottom",
                        sideOffset: f = 0,
                        align: h = "center",
                        alignOffset: g = 0,
                        arrowPadding: m = 0,
                        avoidCollisions: x = !0,
                        collisionBoundary: w = [],
                        collisionPadding: v = 0,
                        sticky: b = "partial",
                        hideWhenDetached: R = !1,
                        updatePositionStrategy: C = "optimized",
                        onPlaced: L,
                        ...A
                    } = e, k = y(T, n), [O, D] = r.useState(null), _ = (0, c.s)(t, e => D(e)), [B, H] = r.useState(null), M = function(e) {
                        let [t, n] = r.useState(void 0);
                        return (0, p.N)(() => {
                            if (e) {
                                n({
                                    width: e.offsetWidth,
                                    height: e.offsetHeight
                                });
                                let t = new ResizeObserver(t => {
                                    let r, o;
                                    if (!Array.isArray(t) || !t.length) return;
                                    let i = t[0];
                                    if ("borderBoxSize" in i) {
                                        let e = i.borderBoxSize,
                                            t = Array.isArray(e) ? e[0] : e;
                                        r = t.inlineSize, o = t.blockSize
                                    } else r = e.offsetWidth, o = e.offsetHeight;
                                    n({
                                        width: r,
                                        height: o
                                    })
                                });
                                return t.observe(e, {
                                    box: "border-box"
                                }), () => t.unobserve(e)
                            }
                            n(void 0)
                        }, [e]), t
                    }(B), N = M ? .width ? ? 0, I = M ? .height ? ? 0, z = "number" == typeof v ? v : {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        ...v
                    }, F = Array.isArray(w) ? w : [w], V = F.length > 0, W = {
                        padding: z,
                        boundary: F.filter(j),
                        altBoundary: V
                    }, {
                        refs: U,
                        floatingStyles: $,
                        placement: q,
                        isPositioned: J,
                        middlewareData: Y
                    } = (0, o.we)({
                        strategy: "fixed",
                        placement: u + ("center" !== h ? "-" + h : ""),
                        whileElementsMounted: (...e) => (0, i.ll)(...e, {
                            animationFrame: "always" === C
                        }),
                        elements: {
                            reference: k.anchor
                        },
                        middleware: [(0, l.cY)({
                            mainAxis: f + I,
                            alignmentAxis: g
                        }), x && (0, i.BN)({
                            mainAxis: !0,
                            crossAxis: !1,
                            limiter: "partial" === b ? (0, i.ER)() : void 0,
                            ...W
                        }), x && (0, i.UU)({ ...W
                        }), (0, i.Ej)({ ...W,
                            apply: ({
                                elements: e,
                                rects: t,
                                availableWidth: n,
                                availableHeight: r
                            }) => {
                                let {
                                    width: o,
                                    height: i
                                } = t.reference, l = e.floating.style;
                                l.setProperty("--radix-popper-available-width", `${n}px`), l.setProperty("--radix-popper-available-height", `${r}px`), l.setProperty("--radix-popper-anchor-width", `${o}px`), l.setProperty("--radix-popper-anchor-height", `${i}px`)
                            }
                        }), B && (0, o.UE)({
                            element: B,
                            padding: m
                        }), P({
                            arrowWidth: N,
                            arrowHeight: I
                        }), R && (0, i.jD)({
                            strategy: "referenceHidden",
                            ...W
                        })]
                    }), [G, X] = S(q), K = (0, d.c)(L);
                    (0, p.N)(() => {
                        J && K ? .()
                    }, [J, K]);
                    let Q = Y.arrow ? .x,
                        Z = Y.arrow ? .y,
                        ee = Y.arrow ? .centerOffset !== 0,
                        [et, en] = r.useState();
                    return (0, p.N)(() => {
                        O && en(window.getComputedStyle(O).zIndex)
                    }, [O]), (0, s.jsx)("div", {
                        ref: U.setFloating,
                        "data-radix-popper-content-wrapper": "",
                        style: { ...$,
                            transform: J ? $.transform : "translate(0, -200%)",
                            minWidth: "max-content",
                            zIndex: et,
                            "--radix-popper-transform-origin": [Y.transformOrigin ? .x, Y.transformOrigin ? .y].join(" "),
                            ...Y.hide ? .referenceHidden && {
                                visibility: "hidden",
                                pointerEvents: "none"
                            }
                        },
                        dir: e.dir,
                        children: (0, s.jsx)(E, {
                            scope: n,
                            placedSide: G,
                            onArrowChange: H,
                            arrowX: Q,
                            arrowY: Z,
                            shouldHideArrow: ee,
                            children: (0, s.jsx)(a.sG.div, {
                                "data-side": G,
                                "data-align": X,
                                ...A,
                                ref: _,
                                style: { ...A.style,
                                    animation: J ? void 0 : "none"
                                }
                            })
                        })
                    })
                });
            C.displayName = T;
            var L = "PopperArrow",
                A = {
                    top: "bottom",
                    right: "left",
                    bottom: "top",
                    left: "right"
                },
                k = r.forwardRef(function(e, t) {
                    let {
                        __scopePopper: n,
                        ...r
                    } = e, o = R(L, n), i = A[o.placedSide];
                    return (0, s.jsx)("span", {
                        ref: o.onArrowChange,
                        style: {
                            position: "absolute",
                            left: o.arrowX,
                            top: o.arrowY,
                            [i]: 0,
                            transformOrigin: {
                                top: "",
                                right: "0 0",
                                bottom: "center 0",
                                left: "100% 0"
                            }[o.placedSide],
                            transform: {
                                top: "translateY(100%)",
                                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                                bottom: "rotate(180deg)",
                                left: "translateY(50%) rotate(-90deg) translateX(50%)"
                            }[o.placedSide],
                            visibility: o.shouldHideArrow ? "hidden" : void 0
                        },
                        children: (0, s.jsx)(u, { ...r,
                            ref: t,
                            style: { ...r.style,
                                display: "block"
                            }
                        })
                    })
                });

            function j(e) {
                return null !== e
            }
            k.displayName = L;
            var P = e => ({
                name: "transformOrigin",
                options: e,
                fn(t) {
                    let {
                        placement: n,
                        rects: r,
                        middlewareData: o
                    } = t, i = o.arrow ? .centerOffset !== 0, l = i ? 0 : e.arrowWidth, a = i ? 0 : e.arrowHeight, [s, u] = S(n), c = {
                        start: "0%",
                        center: "50%",
                        end: "100%"
                    }[u], f = (o.arrow ? .x ? ? 0) + l / 2, d = (o.arrow ? .y ? ? 0) + a / 2, p = "", h = "";
                    return "bottom" === s ? (p = i ? c : `${f}px`, h = `${-a}px`) : "top" === s ? (p = i ? c : `${f}px`, h = `${r.floating.height+a}px`) : "right" === s ? (p = `${-a}px`, h = i ? c : `${d}px`) : "left" === s && (p = `${r.floating.width+a}px`, h = i ? c : `${d}px`), {
                        data: {
                            x: p,
                            y: h
                        }
                    }
                }
            });

            function S(e) {
                let [t, n = "center"] = e.split("-");
                return [t, n]
            }
            var O = w,
                D = b,
                _ = C,
                B = k
        },
        28303: (e, t, n) => {
            n.d(t, {
                UE: () => I,
                ll: () => _,
                rD: () => F,
                UU: () => H,
                jD: () => N,
                ER: () => z,
                BN: () => B,
                Ej: () => M
            });
            var r = n(81040),
                o = n(80440);

            function i(e) {
                return s(e) ? (e.nodeName || "").toLowerCase() : "#document"
            }

            function l(e) {
                var t;
                return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window
            }

            function a(e) {
                var t;
                return null == (t = (s(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement
            }

            function s(e) {
                return e instanceof Node || e instanceof l(e).Node
            }

            function u(e) {
                return e instanceof Element || e instanceof l(e).Element
            }

            function c(e) {
                return e instanceof HTMLElement || e instanceof l(e).HTMLElement
            }

            function f(e) {
                return "undefined" != typeof ShadowRoot && (e instanceof ShadowRoot || e instanceof l(e).ShadowRoot)
            }

            function d(e) {
                let {
                    overflow: t,
                    overflowX: n,
                    overflowY: r,
                    display: o
                } = m(e);
                return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(o)
            }

            function p(e) {
                let t = h(),
                    n = m(e);
                return "none" !== n.transform || "none" !== n.perspective || !!n.containerType && "normal" !== n.containerType || !t && !!n.backdropFilter && "none" !== n.backdropFilter || !t && !!n.filter && "none" !== n.filter || ["transform", "perspective", "filter"].some(e => (n.willChange || "").includes(e)) || ["paint", "layout", "strict", "content"].some(e => (n.contain || "").includes(e))
            }

            function h() {
                return "undefined" != typeof CSS && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")
            }

            function g(e) {
                return ["html", "body", "#document"].includes(i(e))
            }

            function m(e) {
                return l(e).getComputedStyle(e)
            }

            function x(e) {
                return u(e) ? {
                    scrollLeft: e.scrollLeft,
                    scrollTop: e.scrollTop
                } : {
                    scrollLeft: e.pageXOffset,
                    scrollTop: e.pageYOffset
                }
            }

            function y(e) {
                if ("html" === i(e)) return e;
                let t = e.assignedSlot || e.parentNode || f(e) && e.host || a(e);
                return f(t) ? t.host : t
            }

            function w(e, t, n) {
                var r;
                void 0 === t && (t = []), void 0 === n && (n = !0);
                let o = function e(t) {
                        let n = y(t);
                        return g(n) ? t.ownerDocument ? t.ownerDocument.body : t.body : c(n) && d(n) ? n : e(n)
                    }(e),
                    i = o === (null == (r = e.ownerDocument) ? void 0 : r.body),
                    a = l(o);
                return i ? t.concat(a, a.visualViewport || [], d(o) ? o : [], a.frameElement && n ? w(a.frameElement) : []) : t.concat(o, w(o, [], n))
            }

            function v(e) {
                let t = m(e),
                    n = parseFloat(t.width) || 0,
                    o = parseFloat(t.height) || 0,
                    i = c(e),
                    l = i ? e.offsetWidth : n,
                    a = i ? e.offsetHeight : o,
                    s = (0, r.LI)(n) !== l || (0, r.LI)(o) !== a;
                return s && (n = l, o = a), {
                    width: n,
                    height: o,
                    $: s
                }
            }

            function b(e) {
                return u(e) ? e : e.contextElement
            }

            function T(e) {
                let t = b(e);
                if (!c(t)) return (0, r.Jx)(1);
                let n = t.getBoundingClientRect(),
                    {
                        width: o,
                        height: i,
                        $: l
                    } = v(t),
                    a = (l ? (0, r.LI)(n.width) : n.width) / o,
                    s = (l ? (0, r.LI)(n.height) : n.height) / i;
                return a && Number.isFinite(a) || (a = 1), s && Number.isFinite(s) || (s = 1), {
                    x: a,
                    y: s
                }
            }
            let E = (0, r.Jx)(0);

            function R(e) {
                let t = l(e);
                return h() && t.visualViewport ? {
                    x: t.visualViewport.offsetLeft,
                    y: t.visualViewport.offsetTop
                } : E
            }

            function C(e, t, n, o) {
                var i;
                void 0 === t && (t = !1), void 0 === n && (n = !1);
                let a = e.getBoundingClientRect(),
                    s = b(e),
                    c = (0, r.Jx)(1);
                t && (o ? u(o) && (c = T(o)) : c = T(e));
                let f = (void 0 === (i = n) && (i = !1), o && (!i || o === l(s)) && i) ? R(s) : (0, r.Jx)(0),
                    d = (a.left + f.x) / c.x,
                    p = (a.top + f.y) / c.y,
                    h = a.width / c.x,
                    g = a.height / c.y;
                if (s) {
                    let e = l(s),
                        t = o && u(o) ? l(o) : o,
                        n = e.frameElement;
                    for (; n && o && t !== e;) {
                        let e = T(n),
                            t = n.getBoundingClientRect(),
                            r = m(n),
                            o = t.left + (n.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                            i = t.top + (n.clientTop + parseFloat(r.paddingTop)) * e.y;
                        d *= e.x, p *= e.y, h *= e.x, g *= e.y, d += o, p += i, n = l(n).frameElement
                    }
                }
                return (0, r.B1)({
                    width: h,
                    height: g,
                    x: d,
                    y: p
                })
            }
            let L = [":popover-open", ":modal"];

            function A(e) {
                return L.some(t => {
                    try {
                        return e.matches(t)
                    } catch (e) {
                        return !1
                    }
                })
            }

            function k(e) {
                return C(a(e)).left + x(e).scrollLeft
            }

            function j(e, t, n) {
                let o;
                if ("viewport" === t) o = function(e, t) {
                    let n = l(e),
                        r = a(e),
                        o = n.visualViewport,
                        i = r.clientWidth,
                        s = r.clientHeight,
                        u = 0,
                        c = 0;
                    if (o) {
                        i = o.width, s = o.height;
                        let e = h();
                        (!e || e && "fixed" === t) && (u = o.offsetLeft, c = o.offsetTop)
                    }
                    return {
                        width: i,
                        height: s,
                        x: u,
                        y: c
                    }
                }(e, n);
                else if ("document" === t) o = function(e) {
                    let t = a(e),
                        n = x(e),
                        o = e.ownerDocument.body,
                        i = (0, r.T9)(t.scrollWidth, t.clientWidth, o.scrollWidth, o.clientWidth),
                        l = (0, r.T9)(t.scrollHeight, t.clientHeight, o.scrollHeight, o.clientHeight),
                        s = -n.scrollLeft + k(e),
                        u = -n.scrollTop;
                    return "rtl" === m(o).direction && (s += (0, r.T9)(t.clientWidth, o.clientWidth) - i), {
                        width: i,
                        height: l,
                        x: s,
                        y: u
                    }
                }(a(e));
                else if (u(t)) o = function(e, t) {
                    let n = C(e, !0, "fixed" === t),
                        o = n.top + e.clientTop,
                        i = n.left + e.clientLeft,
                        l = c(e) ? T(e) : (0, r.Jx)(1),
                        a = e.clientWidth * l.x,
                        s = e.clientHeight * l.y;
                    return {
                        width: a,
                        height: s,
                        x: i * l.x,
                        y: o * l.y
                    }
                }(t, n);
                else {
                    let n = R(e);
                    o = { ...t,
                        x: t.x - n.x,
                        y: t.y - n.y
                    }
                }
                return (0, r.B1)(o)
            }

            function P(e, t) {
                return c(e) && "fixed" !== m(e).position ? t ? t(e) : e.offsetParent : null
            }

            function S(e, t) {
                let n = l(e);
                if (!c(e) || A(e)) return n;
                let r = P(e, t);
                for (; r && ["table", "td", "th"].includes(i(r)) && "static" === m(r).position;) r = P(r, t);
                return r && ("html" === i(r) || "body" === i(r) && "static" === m(r).position && !p(r)) ? n : r || function(e) {
                    let t = y(e);
                    for (; c(t) && !g(t);)
                        if (p(t)) return t;
                        else t = y(t);
                    return null
                }(e) || n
            }
            let O = async function(e) {
                    let t = this.getOffsetParent || S,
                        n = this.getDimensions;
                    return {
                        reference: function(e, t, n) {
                            let o = c(t),
                                l = a(t),
                                s = "fixed" === n,
                                u = C(e, !0, s, t),
                                f = {
                                    scrollLeft: 0,
                                    scrollTop: 0
                                },
                                p = (0, r.Jx)(0);
                            if (o || !o && !s)
                                if (("body" !== i(t) || d(l)) && (f = x(t)), o) {
                                    let e = C(t, !0, s, t);
                                    p.x = e.x + t.clientLeft, p.y = e.y + t.clientTop
                                } else l && (p.x = k(l));
                            return {
                                x: u.left + f.scrollLeft - p.x,
                                y: u.top + f.scrollTop - p.y,
                                width: u.width,
                                height: u.height
                            }
                        }(e.reference, await t(e.floating), e.strategy),
                        floating: {
                            x: 0,
                            y: 0,
                            ...await n(e.floating)
                        }
                    }
                },
                D = {
                    convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
                        let {
                            elements: t,
                            rect: n,
                            offsetParent: o,
                            strategy: l
                        } = e, s = "fixed" === l, u = a(o), f = !!t && A(t.floating);
                        if (o === u || f && s) return n;
                        let p = {
                                scrollLeft: 0,
                                scrollTop: 0
                            },
                            h = (0, r.Jx)(1),
                            g = (0, r.Jx)(0),
                            m = c(o);
                        if ((m || !m && !s) && (("body" !== i(o) || d(u)) && (p = x(o)), c(o))) {
                            let e = C(o);
                            h = T(o), g.x = e.x + o.clientLeft, g.y = e.y + o.clientTop
                        }
                        return {
                            width: n.width * h.x,
                            height: n.height * h.y,
                            x: n.x * h.x - p.scrollLeft * h.x + g.x,
                            y: n.y * h.y - p.scrollTop * h.y + g.y
                        }
                    },
                    getDocumentElement: a,
                    getClippingRect: function(e) {
                        let {
                            element: t,
                            boundary: n,
                            rootBoundary: o,
                            strategy: l
                        } = e, a = [..."clippingAncestors" === n ? function(e, t) {
                            let n = t.get(e);
                            if (n) return n;
                            let r = w(e, [], !1).filter(e => u(e) && "body" !== i(e)),
                                o = null,
                                l = "fixed" === m(e).position,
                                a = l ? y(e) : e;
                            for (; u(a) && !g(a);) {
                                let t = m(a),
                                    n = p(a);
                                n || "fixed" !== t.position || (o = null), (l ? !n && !o : !n && "static" === t.position && !!o && ["absolute", "fixed"].includes(o.position) || d(a) && !n && function e(t, n) {
                                    let r = y(t);
                                    return !(r === n || !u(r) || g(r)) && ("fixed" === m(r).position || e(r, n))
                                }(e, a)) ? r = r.filter(e => e !== a) : o = t, a = y(a)
                            }
                            return t.set(e, r), r
                        }(t, this._c) : [].concat(n), o], s = a[0], c = a.reduce((e, n) => {
                            let o = j(t, n, l);
                            return e.top = (0, r.T9)(o.top, e.top), e.right = (0, r.jk)(o.right, e.right), e.bottom = (0, r.jk)(o.bottom, e.bottom), e.left = (0, r.T9)(o.left, e.left), e
                        }, j(t, s, l));
                        return {
                            width: c.right - c.left,
                            height: c.bottom - c.top,
                            x: c.left,
                            y: c.top
                        }
                    },
                    getOffsetParent: S,
                    getElementRects: O,
                    getClientRects: function(e) {
                        return Array.from(e.getClientRects())
                    },
                    getDimensions: function(e) {
                        let {
                            width: t,
                            height: n
                        } = v(e);
                        return {
                            width: t,
                            height: n
                        }
                    },
                    getScale: T,
                    isElement: u,
                    isRTL: function(e) {
                        return "rtl" === m(e).direction
                    }
                };

            function _(e, t, n, o) {
                let i;
                void 0 === o && (o = {});
                let {
                    ancestorScroll: l = !0,
                    ancestorResize: s = !0,
                    elementResize: u = "function" == typeof ResizeObserver,
                    layoutShift: c = "function" == typeof IntersectionObserver,
                    animationFrame: f = !1
                } = o, d = b(e), p = l || s ? [...d ? w(d) : [], ...w(t)] : [];
                p.forEach(e => {
                    l && e.addEventListener("scroll", n, {
                        passive: !0
                    }), s && e.addEventListener("resize", n)
                });
                let h = d && c ? function(e, t) {
                        let n, o = null,
                            i = a(e);

                        function l() {
                            var e;
                            clearTimeout(n), null == (e = o) || e.disconnect(), o = null
                        }
                        return ! function a(s, u) {
                            void 0 === s && (s = !1), void 0 === u && (u = 1), l();
                            let {
                                left: c,
                                top: f,
                                width: d,
                                height: p
                            } = e.getBoundingClientRect();
                            if (s || t(), !d || !p) return;
                            let h = (0, r.RI)(f),
                                g = (0, r.RI)(i.clientWidth - (c + d)),
                                m = {
                                    rootMargin: -h + "px " + -g + "px " + -(0, r.RI)(i.clientHeight - (f + p)) + "px " + -(0, r.RI)(c) + "px",
                                    threshold: (0, r.T9)(0, (0, r.jk)(1, u)) || 1
                                },
                                x = !0;

                            function y(e) {
                                let t = e[0].intersectionRatio;
                                if (t !== u) {
                                    if (!x) return a();
                                    t ? a(!1, t) : n = setTimeout(() => {
                                        a(!1, 1e-7)
                                    }, 100)
                                }
                                x = !1
                            }
                            try {
                                o = new IntersectionObserver(y, { ...m,
                                    root: i.ownerDocument
                                })
                            } catch (e) {
                                o = new IntersectionObserver(y, m)
                            }
                            o.observe(e)
                        }(!0), l
                    }(d, n) : null,
                    g = -1,
                    m = null;
                u && (m = new ResizeObserver(e => {
                    let [r] = e;
                    r && r.target === d && m && (m.unobserve(t), cancelAnimationFrame(g), g = requestAnimationFrame(() => {
                        var e;
                        null == (e = m) || e.observe(t)
                    })), n()
                }), d && !f && m.observe(d), m.observe(t));
                let x = f ? C(e) : null;
                return f && function t() {
                    let r = C(e);
                    x && (r.x !== x.x || r.y !== x.y || r.width !== x.width || r.height !== x.height) && n(), x = r, i = requestAnimationFrame(t)
                }(), n(), () => {
                    var e;
                    p.forEach(e => {
                        l && e.removeEventListener("scroll", n), s && e.removeEventListener("resize", n)
                    }), null == h || h(), null == (e = m) || e.disconnect(), m = null, f && cancelAnimationFrame(i)
                }
            }
            let B = o.BN,
                H = o.UU,
                M = o.Ej,
                N = o.jD,
                I = o.UE,
                z = o.ER,
                F = (e, t, n) => {
                    let r = new Map,
                        i = {
                            platform: D,
                            ...n
                        },
                        l = { ...i.platform,
                            _c: r
                        };
                    return (0, o.rD)(e, t, { ...i,
                        platform: l
                    })
                }
        },
        55824: (e, t, n) => {
            n.d(t, {
                Kq: () => F,
                UC: () => U,
                bL: () => V,
                i3: () => $,
                l9: () => W
            });
            var r = n(14232),
                o = n(33716),
                i = n(10714),
                l = n(91844),
                a = n(32558),
                s = n(70294),
                u = n(6580),
                c = (n(31893), n(96822)),
                f = n(66326),
                d = n(82987),
                p = n(58162),
                h = n(82457),
                g = n(37876),
                [m, x] = (0, l.A)("Tooltip", [u.Bk]),
                y = (0, u.Bk)(),
                w = "TooltipProvider",
                v = "tooltip.open",
                [b, T] = m(w),
                E = e => {
                    let {
                        __scopeTooltip: t,
                        delayDuration: n = 700,
                        skipDelayDuration: o = 300,
                        disableHoverableContent: i = !1,
                        children: l
                    } = e, a = r.useRef(!0), s = r.useRef(!1), u = r.useRef(0);
                    return r.useEffect(() => {
                        let e = u.current;
                        return () => window.clearTimeout(e)
                    }, []), (0, g.jsx)(b, {
                        scope: t,
                        isOpenDelayedRef: a,
                        delayDuration: n,
                        onOpen: r.useCallback(() => {
                            window.clearTimeout(u.current), a.current = !1
                        }, []),
                        onClose: r.useCallback(() => {
                            window.clearTimeout(u.current), u.current = window.setTimeout(() => a.current = !0, o)
                        }, [o]),
                        isPointerInTransitRef: s,
                        onPointerInTransitChange: r.useCallback(e => {
                            s.current = e
                        }, []),
                        disableHoverableContent: i,
                        children: l
                    })
                };
            E.displayName = w;
            var R = "Tooltip",
                [C, L] = m(R),
                A = e => {
                    let {
                        __scopeTooltip: t,
                        children: n,
                        open: o,
                        defaultOpen: i,
                        onOpenChange: l,
                        disableHoverableContent: a,
                        delayDuration: c
                    } = e, f = T(R, e.__scopeTooltip), d = y(t), [h, m] = r.useState(null), x = (0, s.B)(), w = r.useRef(0), b = a ? ? f.disableHoverableContent, E = c ? ? f.delayDuration, L = r.useRef(!1), [A, k] = (0, p.i)({
                        prop: o,
                        defaultProp: i ? ? !1,
                        onChange: e => {
                            e ? (f.onOpen(), document.dispatchEvent(new CustomEvent(v))) : f.onClose(), l ? .(e)
                        },
                        caller: R
                    }), j = r.useMemo(() => A ? L.current ? "delayed-open" : "instant-open" : "closed", [A]), P = r.useCallback(() => {
                        window.clearTimeout(w.current), w.current = 0, L.current = !1, k(!0)
                    }, [k]), S = r.useCallback(() => {
                        window.clearTimeout(w.current), w.current = 0, k(!1)
                    }, [k]), O = r.useCallback(() => {
                        window.clearTimeout(w.current), w.current = window.setTimeout(() => {
                            L.current = !0, k(!0), w.current = 0
                        }, E)
                    }, [E, k]);
                    return r.useEffect(() => () => {
                        w.current && (window.clearTimeout(w.current), w.current = 0)
                    }, []), (0, g.jsx)(u.bL, { ...d,
                        children: (0, g.jsx)(C, {
                            scope: t,
                            contentId: x,
                            open: A,
                            stateAttribute: j,
                            trigger: h,
                            onTriggerChange: m,
                            onTriggerEnter: r.useCallback(() => {
                                f.isOpenDelayedRef.current ? O() : P()
                            }, [f.isOpenDelayedRef, O, P]),
                            onTriggerLeave: r.useCallback(() => {
                                b ? S() : (window.clearTimeout(w.current), w.current = 0)
                            }, [S, b]),
                            onOpen: P,
                            onClose: S,
                            disableHoverableContent: b,
                            children: n
                        })
                    })
                };
            A.displayName = R;
            var k = "TooltipTrigger",
                j = r.forwardRef((e, t) => {
                    let {
                        __scopeTooltip: n,
                        ...l
                    } = e, a = L(k, n), s = T(k, n), c = y(n), d = r.useRef(null), p = (0, i.s)(t, d, a.onTriggerChange), h = r.useRef(!1), m = r.useRef(!1), x = r.useCallback(() => h.current = !1, []);
                    return r.useEffect(() => () => document.removeEventListener("pointerup", x), [x]), (0, g.jsx)(u.Mz, {
                        asChild: !0,
                        ...c,
                        children: (0, g.jsx)(f.sG.button, {
                            "aria-describedby": a.open ? a.contentId : void 0,
                            "data-state": a.stateAttribute,
                            ...l,
                            ref: p,
                            onPointerMove: (0, o.m)(e.onPointerMove, e => {
                                "touch" !== e.pointerType && (m.current || s.isPointerInTransitRef.current || (a.onTriggerEnter(), m.current = !0))
                            }),
                            onPointerLeave: (0, o.m)(e.onPointerLeave, () => {
                                a.onTriggerLeave(), m.current = !1
                            }),
                            onPointerDown: (0, o.m)(e.onPointerDown, () => {
                                a.open && a.onClose(), h.current = !0, document.addEventListener("pointerup", x, {
                                    once: !0
                                })
                            }),
                            onFocus: (0, o.m)(e.onFocus, () => {
                                h.current || a.onOpen()
                            }),
                            onBlur: (0, o.m)(e.onBlur, a.onClose),
                            onClick: (0, o.m)(e.onClick, a.onClose)
                        })
                    })
                });
            j.displayName = k;
            var [P, S] = m("TooltipPortal", {
                forceMount: void 0
            }), O = "TooltipContent", D = r.forwardRef((e, t) => {
                let n = S(O, e.__scopeTooltip),
                    {
                        forceMount: r = n.forceMount,
                        side: o = "top",
                        ...i
                    } = e,
                    l = L(O, e.__scopeTooltip);
                return (0, g.jsx)(c.C, {
                    present: r || l.open,
                    children: l.disableHoverableContent ? (0, g.jsx)(N, {
                        side: o,
                        ...i,
                        ref: t
                    }) : (0, g.jsx)(_, {
                        side: o,
                        ...i,
                        ref: t
                    })
                })
            }), _ = r.forwardRef((e, t) => {
                let n = L(O, e.__scopeTooltip),
                    o = T(O, e.__scopeTooltip),
                    l = r.useRef(null),
                    a = (0, i.s)(t, l),
                    [s, u] = r.useState(null),
                    {
                        trigger: c,
                        onClose: f
                    } = n,
                    d = l.current,
                    {
                        onPointerInTransitChange: p
                    } = o,
                    h = r.useCallback(() => {
                        u(null), p(!1)
                    }, [p]),
                    m = r.useCallback((e, t) => {
                        let n = e.currentTarget,
                            r = {
                                x: e.clientX,
                                y: e.clientY
                            },
                            o = function(e, t) {
                                let n = Math.abs(t.top - e.y),
                                    r = Math.abs(t.bottom - e.y),
                                    o = Math.abs(t.right - e.x),
                                    i = Math.abs(t.left - e.x);
                                switch (Math.min(n, r, o, i)) {
                                    case i:
                                        return "left";
                                    case o:
                                        return "right";
                                    case n:
                                        return "top";
                                    case r:
                                        return "bottom";
                                    default:
                                        throw Error("unreachable")
                                }
                            }(r, n.getBoundingClientRect());
                        u(function(e) {
                            let t = e.slice();
                            return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : 1 * !!(e.y > t.y)),
                                function(e) {
                                    if (e.length <= 1) return e.slice();
                                    let t = [];
                                    for (let n = 0; n < e.length; n++) {
                                        let r = e[n];
                                        for (; t.length >= 2;) {
                                            let e = t[t.length - 1],
                                                n = t[t.length - 2];
                                            if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
                                            else break
                                        }
                                        t.push(r)
                                    }
                                    t.pop();
                                    let n = [];
                                    for (let t = e.length - 1; t >= 0; t--) {
                                        let r = e[t];
                                        for (; n.length >= 2;) {
                                            let e = n[n.length - 1],
                                                t = n[n.length - 2];
                                            if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
                                            else break
                                        }
                                        n.push(r)
                                    }
                                    return (n.pop(), 1 === t.length && 1 === n.length && t[0].x === n[0].x && t[0].y === n[0].y) ? t : t.concat(n)
                                }(t)
                        }([... function(e, t, n = 5) {
                            let r = [];
                            switch (t) {
                                case "top":
                                    r.push({
                                        x: e.x - n,
                                        y: e.y + n
                                    }, {
                                        x: e.x + n,
                                        y: e.y + n
                                    });
                                    break;
                                case "bottom":
                                    r.push({
                                        x: e.x - n,
                                        y: e.y - n
                                    }, {
                                        x: e.x + n,
                                        y: e.y - n
                                    });
                                    break;
                                case "left":
                                    r.push({
                                        x: e.x + n,
                                        y: e.y - n
                                    }, {
                                        x: e.x + n,
                                        y: e.y + n
                                    });
                                    break;
                                case "right":
                                    r.push({
                                        x: e.x - n,
                                        y: e.y - n
                                    }, {
                                        x: e.x - n,
                                        y: e.y + n
                                    })
                            }
                            return r
                        }(r, o), ... function(e) {
                            let {
                                top: t,
                                right: n,
                                bottom: r,
                                left: o
                            } = e;
                            return [{
                                x: o,
                                y: t
                            }, {
                                x: n,
                                y: t
                            }, {
                                x: n,
                                y: r
                            }, {
                                x: o,
                                y: r
                            }]
                        }(t.getBoundingClientRect())])), p(!0)
                    }, [p]);
                return r.useEffect(() => () => h(), [h]), r.useEffect(() => {
                    if (c && d) {
                        let e = e => m(e, d),
                            t = e => m(e, c);
                        return c.addEventListener("pointerleave", e), d.addEventListener("pointerleave", t), () => {
                            c.removeEventListener("pointerleave", e), d.removeEventListener("pointerleave", t)
                        }
                    }
                }, [c, d, m, h]), r.useEffect(() => {
                    if (s) {
                        let e = e => {
                            let t = e.target,
                                n = {
                                    x: e.clientX,
                                    y: e.clientY
                                },
                                r = c ? .contains(t) || d ? .contains(t),
                                o = ! function(e, t) {
                                    let {
                                        x: n,
                                        y: r
                                    } = e, o = !1;
                                    for (let e = 0, i = t.length - 1; e < t.length; i = e++) {
                                        let l = t[e],
                                            a = t[i],
                                            s = l.x,
                                            u = l.y,
                                            c = a.x,
                                            f = a.y;
                                        u > r != f > r && n < (c - s) * (r - u) / (f - u) + s && (o = !o)
                                    }
                                    return o
                                }(n, s);
                            r ? h() : o && (h(), f())
                        };
                        return document.addEventListener("pointermove", e), () => document.removeEventListener("pointermove", e)
                    }
                }, [c, d, s, f, h]), (0, g.jsx)(N, { ...e,
                    ref: a
                })
            }), [B, H] = m(R, {
                isInside: !1
            }), M = (0, d.Dc)("TooltipContent"), N = r.forwardRef((e, t) => {
                let {
                    __scopeTooltip: n,
                    children: o,
                    "aria-label": i,
                    onEscapeKeyDown: l,
                    onPointerDownOutside: s,
                    ...c
                } = e, f = L(O, n), d = y(n), {
                    onClose: p
                } = f;
                return r.useEffect(() => (document.addEventListener(v, p), () => document.removeEventListener(v, p)), [p]), r.useEffect(() => {
                    if (f.trigger) {
                        let e = e => {
                            let t = e.target;
                            t ? .contains(f.trigger) && p()
                        };
                        return window.addEventListener("scroll", e, {
                            capture: !0
                        }), () => window.removeEventListener("scroll", e, {
                            capture: !0
                        })
                    }
                }, [f.trigger, p]), (0, g.jsx)(a.qW, {
                    asChild: !0,
                    disableOutsidePointerEvents: !1,
                    onEscapeKeyDown: l,
                    onPointerDownOutside: s,
                    onFocusOutside: e => e.preventDefault(),
                    onDismiss: p,
                    children: (0, g.jsxs)(u.UC, {
                        "data-state": f.stateAttribute,
                        ...d,
                        ...c,
                        ref: t,
                        style: { ...c.style,
                            "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                            "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                            "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                            "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                        },
                        children: [(0, g.jsx)(M, {
                            children: o
                        }), (0, g.jsx)(B, {
                            scope: n,
                            isInside: !0,
                            children: (0, g.jsx)(h.bL, {
                                id: f.contentId,
                                role: "tooltip",
                                children: i || o
                            })
                        })]
                    })
                })
            });
            D.displayName = O;
            var I = "TooltipArrow",
                z = r.forwardRef((e, t) => {
                    let {
                        __scopeTooltip: n,
                        ...r
                    } = e, o = y(n);
                    return H(I, n).isInside ? null : (0, g.jsx)(u.i3, { ...o,
                        ...r,
                        ref: t
                    })
                });
            z.displayName = I;
            var F = E,
                V = A,
                W = j,
                U = D,
                $ = z
        },
        80440: (e, t, n) => {
            n.d(t, {
                BN: () => h,
                ER: () => g,
                Ej: () => m,
                UE: () => a,
                UU: () => s,
                cY: () => p,
                jD: () => f,
                rD: () => i
            });
            var r = n(81040);

            function o(e, t, n) {
                let o, {
                        reference: i,
                        floating: l
                    } = e,
                    a = (0, r.TV)(t),
                    s = (0, r.Dz)(t),
                    u = (0, r.sq)(s),
                    c = (0, r.C0)(t),
                    f = "y" === a,
                    d = i.x + i.width / 2 - l.width / 2,
                    p = i.y + i.height / 2 - l.height / 2,
                    h = i[u] / 2 - l[u] / 2;
                switch (c) {
                    case "top":
                        o = {
                            x: d,
                            y: i.y - l.height
                        };
                        break;
                    case "bottom":
                        o = {
                            x: d,
                            y: i.y + i.height
                        };
                        break;
                    case "right":
                        o = {
                            x: i.x + i.width,
                            y: p
                        };
                        break;
                    case "left":
                        o = {
                            x: i.x - l.width,
                            y: p
                        };
                        break;
                    default:
                        o = {
                            x: i.x,
                            y: i.y
                        }
                }
                switch ((0, r.Sg)(t)) {
                    case "start":
                        o[s] -= h * (n && f ? -1 : 1);
                        break;
                    case "end":
                        o[s] += h * (n && f ? -1 : 1)
                }
                return o
            }
            let i = async (e, t, n) => {
                let {
                    placement: r = "bottom",
                    strategy: i = "absolute",
                    middleware: l = [],
                    platform: a
                } = n, s = l.filter(Boolean), u = await (null == a.isRTL ? void 0 : a.isRTL(t)), c = await a.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: i
                }), {
                    x: f,
                    y: d
                } = o(c, r, u), p = r, h = {}, g = 0;
                for (let n = 0; n < s.length; n++) {
                    let {
                        name: l,
                        fn: m
                    } = s[n], {
                        x: x,
                        y: y,
                        data: w,
                        reset: v
                    } = await m({
                        x: f,
                        y: d,
                        initialPlacement: r,
                        placement: p,
                        strategy: i,
                        middlewareData: h,
                        rects: c,
                        platform: a,
                        elements: {
                            reference: e,
                            floating: t
                        }
                    });
                    f = null != x ? x : f, d = null != y ? y : d, h = { ...h,
                        [l]: { ...h[l],
                            ...w
                        }
                    }, v && g <= 50 && (g++, "object" == typeof v && (v.placement && (p = v.placement), v.rects && (c = !0 === v.rects ? await a.getElementRects({
                        reference: e,
                        floating: t,
                        strategy: i
                    }) : v.rects), {
                        x: f,
                        y: d
                    } = o(c, p, u)), n = -1)
                }
                return {
                    x: f,
                    y: d,
                    placement: p,
                    strategy: i,
                    middlewareData: h
                }
            };
            async function l(e, t) {
                var n;
                void 0 === t && (t = {});
                let {
                    x: o,
                    y: i,
                    platform: l,
                    rects: a,
                    elements: s,
                    strategy: u
                } = e, {
                    boundary: c = "clippingAncestors",
                    rootBoundary: f = "viewport",
                    elementContext: d = "floating",
                    altBoundary: p = !1,
                    padding: h = 0
                } = (0, r._3)(t, e), g = (0, r.nI)(h), m = s[p ? "floating" === d ? "reference" : "floating" : d], x = (0, r.B1)(await l.getClippingRect({
                    element: null == (n = await (null == l.isElement ? void 0 : l.isElement(m))) || n ? m : m.contextElement || await (null == l.getDocumentElement ? void 0 : l.getDocumentElement(s.floating)),
                    boundary: c,
                    rootBoundary: f,
                    strategy: u
                })), y = "floating" === d ? { ...a.floating,
                    x: o,
                    y: i
                } : a.reference, w = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(s.floating)), v = await (null == l.isElement ? void 0 : l.isElement(w)) && await (null == l.getScale ? void 0 : l.getScale(w)) || {
                    x: 1,
                    y: 1
                }, b = (0, r.B1)(l.convertOffsetParentRelativeRectToViewportRelativeRect ? await l.convertOffsetParentRelativeRectToViewportRelativeRect({
                    elements: s,
                    rect: y,
                    offsetParent: w,
                    strategy: u
                }) : y);
                return {
                    top: (x.top - b.top + g.top) / v.y,
                    bottom: (b.bottom - x.bottom + g.bottom) / v.y,
                    left: (x.left - b.left + g.left) / v.x,
                    right: (b.right - x.right + g.right) / v.x
                }
            }
            let a = e => ({
                    name: "arrow",
                    options: e,
                    async fn(t) {
                        let {
                            x: n,
                            y: o,
                            placement: i,
                            rects: l,
                            platform: a,
                            elements: s,
                            middlewareData: u
                        } = t, {
                            element: c,
                            padding: f = 0
                        } = (0, r._3)(e, t) || {};
                        if (null == c) return {};
                        let d = (0, r.nI)(f),
                            p = {
                                x: n,
                                y: o
                            },
                            h = (0, r.Dz)(i),
                            g = (0, r.sq)(h),
                            m = await a.getDimensions(c),
                            x = "y" === h,
                            y = x ? "clientHeight" : "clientWidth",
                            w = l.reference[g] + l.reference[h] - p[h] - l.floating[g],
                            v = p[h] - l.reference[h],
                            b = await (null == a.getOffsetParent ? void 0 : a.getOffsetParent(c)),
                            T = b ? b[y] : 0;
                        T && await (null == a.isElement ? void 0 : a.isElement(b)) || (T = s.floating[y] || l.floating[g]);
                        let E = T / 2 - m[g] / 2 - 1,
                            R = (0, r.jk)(d[x ? "top" : "left"], E),
                            C = (0, r.jk)(d[x ? "bottom" : "right"], E),
                            L = T - m[g] - C,
                            A = T / 2 - m[g] / 2 + (w / 2 - v / 2),
                            k = (0, r.qE)(R, A, L),
                            j = !u.arrow && null != (0, r.Sg)(i) && A !== k && l.reference[g] / 2 - (A < R ? R : C) - m[g] / 2 < 0,
                            P = j ? A < R ? A - R : A - L : 0;
                        return {
                            [h]: p[h] + P,
                            data: {
                                [h]: k,
                                centerOffset: A - k - P,
                                ...j && {
                                    alignmentOffset: P
                                }
                            },
                            reset: j
                        }
                    }
                }),
                s = function(e) {
                    return void 0 === e && (e = {}), {
                        name: "flip",
                        options: e,
                        async fn(t) {
                            var n, o, i, a, s;
                            let {
                                placement: u,
                                middlewareData: c,
                                rects: f,
                                initialPlacement: d,
                                platform: p,
                                elements: h
                            } = t, {
                                mainAxis: g = !0,
                                crossAxis: m = !0,
                                fallbackPlacements: x,
                                fallbackStrategy: y = "bestFit",
                                fallbackAxisSideDirection: w = "none",
                                flipAlignment: v = !0,
                                ...b
                            } = (0, r._3)(e, t);
                            if (null != (n = c.arrow) && n.alignmentOffset) return {};
                            let T = (0, r.C0)(u),
                                E = (0, r.C0)(d) === d,
                                R = await (null == p.isRTL ? void 0 : p.isRTL(h.floating)),
                                C = x || (E || !v ? [(0, r.bV)(d)] : (0, r.WJ)(d));
                            x || "none" === w || C.push(...(0, r.lP)(d, v, w, R));
                            let L = [d, ...C],
                                A = await l(t, b),
                                k = [],
                                j = (null == (o = c.flip) ? void 0 : o.overflows) || [];
                            if (g && k.push(A[T]), m) {
                                let e = (0, r.w7)(u, f, R);
                                k.push(A[e[0]], A[e[1]])
                            }
                            if (j = [...j, {
                                    placement: u,
                                    overflows: k
                                }], !k.every(e => e <= 0)) {
                                let e = ((null == (i = c.flip) ? void 0 : i.index) || 0) + 1,
                                    t = L[e];
                                if (t) return {
                                    data: {
                                        index: e,
                                        overflows: j
                                    },
                                    reset: {
                                        placement: t
                                    }
                                };
                                let n = null == (a = j.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]) ? void 0 : a.placement;
                                if (!n) switch (y) {
                                    case "bestFit":
                                        {
                                            let e = null == (s = j.map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]) ? void 0 : s[0];e && (n = e);
                                            break
                                        }
                                    case "initialPlacement":
                                        n = d
                                }
                                if (u !== n) return {
                                    reset: {
                                        placement: n
                                    }
                                }
                            }
                            return {}
                        }
                    }
                };

            function u(e, t) {
                return {
                    top: e.top - t.height,
                    right: e.right - t.width,
                    bottom: e.bottom - t.height,
                    left: e.left - t.width
                }
            }

            function c(e) {
                return r.r_.some(t => e[t] >= 0)
            }
            let f = function(e) {
                return void 0 === e && (e = {}), {
                    name: "hide",
                    options: e,
                    async fn(t) {
                        let {
                            rects: n
                        } = t, {
                            strategy: o = "referenceHidden",
                            ...i
                        } = (0, r._3)(e, t);
                        switch (o) {
                            case "referenceHidden":
                                {
                                    let e = u(await l(t, { ...i,
                                        elementContext: "reference"
                                    }), n.reference);
                                    return {
                                        data: {
                                            referenceHiddenOffsets: e,
                                            referenceHidden: c(e)
                                        }
                                    }
                                }
                            case "escaped":
                                {
                                    let e = u(await l(t, { ...i,
                                        altBoundary: !0
                                    }), n.floating);
                                    return {
                                        data: {
                                            escapedOffsets: e,
                                            escaped: c(e)
                                        }
                                    }
                                }
                            default:
                                return {}
                        }
                    }
                }
            };
            async function d(e, t) {
                let {
                    placement: n,
                    platform: o,
                    elements: i
                } = e, l = await (null == o.isRTL ? void 0 : o.isRTL(i.floating)), a = (0, r.C0)(n), s = (0, r.Sg)(n), u = "y" === (0, r.TV)(n), c = ["left", "top"].includes(a) ? -1 : 1, f = l && u ? -1 : 1, d = (0, r._3)(t, e), {
                    mainAxis: p,
                    crossAxis: h,
                    alignmentAxis: g
                } = "number" == typeof d ? {
                    mainAxis: d,
                    crossAxis: 0,
                    alignmentAxis: null
                } : {
                    mainAxis: 0,
                    crossAxis: 0,
                    alignmentAxis: null,
                    ...d
                };
                return s && "number" == typeof g && (h = "end" === s ? -1 * g : g), u ? {
                    x: h * f,
                    y: p * c
                } : {
                    x: p * c,
                    y: h * f
                }
            }
            let p = function(e) {
                    return void 0 === e && (e = 0), {
                        name: "offset",
                        options: e,
                        async fn(t) {
                            var n, r;
                            let {
                                x: o,
                                y: i,
                                placement: l,
                                middlewareData: a
                            } = t, s = await d(t, e);
                            return l === (null == (n = a.offset) ? void 0 : n.placement) && null != (r = a.arrow) && r.alignmentOffset ? {} : {
                                x: o + s.x,
                                y: i + s.y,
                                data: { ...s,
                                    placement: l
                                }
                            }
                        }
                    }
                },
                h = function(e) {
                    return void 0 === e && (e = {}), {
                        name: "shift",
                        options: e,
                        async fn(t) {
                            let {
                                x: n,
                                y: o,
                                placement: i
                            } = t, {
                                mainAxis: a = !0,
                                crossAxis: s = !1,
                                limiter: u = {
                                    fn: e => {
                                        let {
                                            x: t,
                                            y: n
                                        } = e;
                                        return {
                                            x: t,
                                            y: n
                                        }
                                    }
                                },
                                ...c
                            } = (0, r._3)(e, t), f = {
                                x: n,
                                y: o
                            }, d = await l(t, c), p = (0, r.TV)((0, r.C0)(i)), h = (0, r.PG)(p), g = f[h], m = f[p];
                            if (a) {
                                let e = "y" === h ? "top" : "left",
                                    t = "y" === h ? "bottom" : "right",
                                    n = g + d[e],
                                    o = g - d[t];
                                g = (0, r.qE)(n, g, o)
                            }
                            if (s) {
                                let e = "y" === p ? "top" : "left",
                                    t = "y" === p ? "bottom" : "right",
                                    n = m + d[e],
                                    o = m - d[t];
                                m = (0, r.qE)(n, m, o)
                            }
                            let x = u.fn({ ...t,
                                [h]: g,
                                [p]: m
                            });
                            return { ...x,
                                data: {
                                    x: x.x - n,
                                    y: x.y - o
                                }
                            }
                        }
                    }
                },
                g = function(e) {
                    return void 0 === e && (e = {}), {
                        options: e,
                        fn(t) {
                            let {
                                x: n,
                                y: o,
                                placement: i,
                                rects: l,
                                middlewareData: a
                            } = t, {
                                offset: s = 0,
                                mainAxis: u = !0,
                                crossAxis: c = !0
                            } = (0, r._3)(e, t), f = {
                                x: n,
                                y: o
                            }, d = (0, r.TV)(i), p = (0, r.PG)(d), h = f[p], g = f[d], m = (0, r._3)(s, t), x = "number" == typeof m ? {
                                mainAxis: m,
                                crossAxis: 0
                            } : {
                                mainAxis: 0,
                                crossAxis: 0,
                                ...m
                            };
                            if (u) {
                                let e = "y" === p ? "height" : "width",
                                    t = l.reference[p] - l.floating[e] + x.mainAxis,
                                    n = l.reference[p] + l.reference[e] - x.mainAxis;
                                h < t ? h = t : h > n && (h = n)
                            }
                            if (c) {
                                var y, w;
                                let e = "y" === p ? "width" : "height",
                                    t = ["top", "left"].includes((0, r.C0)(i)),
                                    n = l.reference[d] - l.floating[e] + (t && (null == (y = a.offset) ? void 0 : y[d]) || 0) + (t ? 0 : x.crossAxis),
                                    o = l.reference[d] + l.reference[e] + (t ? 0 : (null == (w = a.offset) ? void 0 : w[d]) || 0) - (t ? x.crossAxis : 0);
                                g < n ? g = n : g > o && (g = o)
                            }
                            return {
                                [p]: h,
                                [d]: g
                            }
                        }
                    }
                },
                m = function(e) {
                    return void 0 === e && (e = {}), {
                        name: "size",
                        options: e,
                        async fn(t) {
                            let n, o, {
                                    placement: i,
                                    rects: a,
                                    platform: s,
                                    elements: u
                                } = t,
                                {
                                    apply: c = () => {},
                                    ...f
                                } = (0, r._3)(e, t),
                                d = await l(t, f),
                                p = (0, r.C0)(i),
                                h = (0, r.Sg)(i),
                                g = "y" === (0, r.TV)(i),
                                {
                                    width: m,
                                    height: x
                                } = a.floating;
                            "top" === p || "bottom" === p ? (n = p, o = h === (await (null == s.isRTL ? void 0 : s.isRTL(u.floating)) ? "start" : "end") ? "left" : "right") : (o = p, n = "end" === h ? "top" : "bottom");
                            let y = x - d[n],
                                w = m - d[o],
                                v = !t.middlewareData.shift,
                                b = y,
                                T = w;
                            if (g) {
                                let e = m - d.left - d.right;
                                T = h || v ? (0, r.jk)(w, e) : e
                            } else {
                                let e = x - d.top - d.bottom;
                                b = h || v ? (0, r.jk)(y, e) : e
                            }
                            if (v && !h) {
                                let e = (0, r.T9)(d.left, 0),
                                    t = (0, r.T9)(d.right, 0),
                                    n = (0, r.T9)(d.top, 0),
                                    o = (0, r.T9)(d.bottom, 0);
                                g ? T = m - 2 * (0 !== e || 0 !== t ? e + t : (0, r.T9)(d.left, d.right)) : b = x - 2 * (0 !== n || 0 !== o ? n + o : (0, r.T9)(d.top, d.bottom))
                            }
                            await c({ ...t,
                                availableWidth: T,
                                availableHeight: b
                            });
                            let E = await s.getDimensions(u.floating);
                            return m !== E.width || x !== E.height ? {
                                reset: {
                                    rects: !0
                                }
                            } : {}
                        }
                    }
                }
        },
        81040: (e, t, n) => {
            n.d(t, {
                B1: () => C,
                C0: () => p,
                Dz: () => y,
                Jx: () => s,
                LI: () => l,
                PG: () => g,
                RI: () => a,
                Sg: () => h,
                T9: () => i,
                TV: () => x,
                WJ: () => v,
                _3: () => d,
                bV: () => E,
                jk: () => o,
                lP: () => T,
                nI: () => R,
                qE: () => f,
                r_: () => r,
                sq: () => m,
                w7: () => w
            });
            let r = ["top", "right", "bottom", "left"],
                o = Math.min,
                i = Math.max,
                l = Math.round,
                a = Math.floor,
                s = e => ({
                    x: e,
                    y: e
                }),
                u = {
                    left: "right",
                    right: "left",
                    bottom: "top",
                    top: "bottom"
                },
                c = {
                    start: "end",
                    end: "start"
                };

            function f(e, t, n) {
                return i(e, o(t, n))
            }

            function d(e, t) {
                return "function" == typeof e ? e(t) : e
            }

            function p(e) {
                return e.split("-")[0]
            }

            function h(e) {
                return e.split("-")[1]
            }

            function g(e) {
                return "x" === e ? "y" : "x"
            }

            function m(e) {
                return "y" === e ? "height" : "width"
            }

            function x(e) {
                return ["top", "bottom"].includes(p(e)) ? "y" : "x"
            }

            function y(e) {
                return g(x(e))
            }

            function w(e, t, n) {
                void 0 === n && (n = !1);
                let r = h(e),
                    o = y(e),
                    i = m(o),
                    l = "x" === o ? r === (n ? "end" : "start") ? "right" : "left" : "start" === r ? "bottom" : "top";
                return t.reference[i] > t.floating[i] && (l = E(l)), [l, E(l)]
            }

            function v(e) {
                let t = E(e);
                return [b(e), t, b(t)]
            }

            function b(e) {
                return e.replace(/start|end/g, e => c[e])
            }

            function T(e, t, n, r) {
                let o = h(e),
                    i = function(e, t, n) {
                        let r = ["left", "right"],
                            o = ["right", "left"];
                        switch (e) {
                            case "top":
                            case "bottom":
                                if (n) return t ? o : r;
                                return t ? r : o;
                            case "left":
                            case "right":
                                return t ? ["top", "bottom"] : ["bottom", "top"];
                            default:
                                return []
                        }
                    }(p(e), "start" === n, r);
                return o && (i = i.map(e => e + "-" + o), t && (i = i.concat(i.map(b)))), i
            }

            function E(e) {
                return e.replace(/left|right|bottom|top/g, e => u[e])
            }

            function R(e) {
                return "number" != typeof e ? {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    ...e
                } : {
                    top: e,
                    right: e,
                    bottom: e,
                    left: e
                }
            }

            function C(e) {
                return { ...e,
                    top: e.y,
                    left: e.x,
                    right: e.x + e.width,
                    bottom: e.y + e.height
                }
            }
        },
        82457: (e, t, n) => {
            n.d(t, {
                Qg: () => l,
                bL: () => s
            });
            var r = n(14232),
                o = n(66326),
                i = n(37876),
                l = Object.freeze({
                    position: "absolute",
                    border: 0,
                    width: 1,
                    height: 1,
                    padding: 0,
                    margin: -1,
                    overflow: "hidden",
                    clip: "rect(0, 0, 0, 0)",
                    whiteSpace: "nowrap",
                    wordWrap: "normal"
                }),
                a = r.forwardRef((e, t) => (0, i.jsx)(o.sG.span, { ...e,
                    ref: t,
                    style: { ...l,
                        ...e.style
                    }
                }));
            a.displayName = "VisuallyHidden";
            var s = a
        },
        94882: (e, t, n) => {
            n.d(t, {
                UE: () => l,
                we: () => d
            });
            var r = n(28303),
                o = n(14232),
                i = n(98477);
            let l = e => ({
                name: "arrow",
                options: e,
                fn(t) {
                    let {
                        element: n,
                        padding: o
                    } = "function" == typeof e ? e(t) : e;
                    if (n && ({}).hasOwnProperty.call(n, "current")) {
                        if (null != n.current) return (0, r.UE)({
                            element: n.current,
                            padding: o
                        }).fn(t)
                    } else if (n) return (0, r.UE)({
                        element: n,
                        padding: o
                    }).fn(t);
                    return {}
                }
            });
            var a = "undefined" != typeof document ? o.useLayoutEffect : o.useEffect;

            function s(e, t) {
                let n, r, o;
                if (e === t) return !0;
                if (typeof e != typeof t) return !1;
                if ("function" == typeof e && e.toString() === t.toString()) return !0;
                if (e && t && "object" == typeof e) {
                    if (Array.isArray(e)) {
                        if ((n = e.length) != t.length) return !1;
                        for (r = n; 0 != r--;)
                            if (!s(e[r], t[r])) return !1;
                        return !0
                    }
                    if ((n = (o = Object.keys(e)).length) !== Object.keys(t).length) return !1;
                    for (r = n; 0 != r--;)
                        if (!({}).hasOwnProperty.call(t, o[r])) return !1;
                    for (r = n; 0 != r--;) {
                        let n = o[r];
                        if (("_owner" !== n || !e.$$typeof) && !s(e[n], t[n])) return !1
                    }
                    return !0
                }
                return e != e && t != t
            }

            function u(e) {
                return "undefined" == typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
            }

            function c(e, t) {
                let n = u(e);
                return Math.round(t * n) / n
            }

            function f(e) {
                let t = o.useRef(e);
                return a(() => {
                    t.current = e
                }), t
            }

            function d(e) {
                void 0 === e && (e = {});
                let {
                    placement: t = "bottom",
                    strategy: n = "absolute",
                    middleware: l = [],
                    platform: d,
                    elements: {
                        reference: p,
                        floating: h
                    } = {},
                    transform: g = !0,
                    whileElementsMounted: m,
                    open: x
                } = e, [y, w] = o.useState({
                    x: 0,
                    y: 0,
                    strategy: n,
                    placement: t,
                    middlewareData: {},
                    isPositioned: !1
                }), [v, b] = o.useState(l);
                s(v, l) || b(l);
                let [T, E] = o.useState(null), [R, C] = o.useState(null), L = o.useCallback(e => {
                    e != P.current && (P.current = e, E(e))
                }, [E]), A = o.useCallback(e => {
                    e !== S.current && (S.current = e, C(e))
                }, [C]), k = p || T, j = h || R, P = o.useRef(null), S = o.useRef(null), O = o.useRef(y), D = f(m), _ = f(d), B = o.useCallback(() => {
                    if (!P.current || !S.current) return;
                    let e = {
                        placement: t,
                        strategy: n,
                        middleware: v
                    };
                    _.current && (e.platform = _.current), (0, r.rD)(P.current, S.current, e).then(e => {
                        let t = { ...e,
                            isPositioned: !0
                        };
                        H.current && !s(O.current, t) && (O.current = t, i.flushSync(() => {
                            w(t)
                        }))
                    })
                }, [v, t, n, _]);
                a(() => {
                    !1 === x && O.current.isPositioned && (O.current.isPositioned = !1, w(e => ({ ...e,
                        isPositioned: !1
                    })))
                }, [x]);
                let H = o.useRef(!1);
                a(() => (H.current = !0, () => {
                    H.current = !1
                }), []), a(() => {
                    if (k && (P.current = k), j && (S.current = j), k && j)
                        if (D.current) return D.current(k, j, B);
                        else B()
                }, [k, j, B, D]);
                let M = o.useMemo(() => ({
                        reference: P,
                        floating: S,
                        setReference: L,
                        setFloating: A
                    }), [L, A]),
                    N = o.useMemo(() => ({
                        reference: k,
                        floating: j
                    }), [k, j]),
                    I = o.useMemo(() => {
                        let e = {
                            position: n,
                            left: 0,
                            top: 0
                        };
                        if (!N.floating) return e;
                        let t = c(N.floating, y.x),
                            r = c(N.floating, y.y);
                        return g ? { ...e,
                            transform: "translate(" + t + "px, " + r + "px)",
                            ...u(N.floating) >= 1.5 && {
                                willChange: "transform"
                            }
                        } : {
                            position: n,
                            left: t,
                            top: r
                        }
                    }, [n, g, N.floating, y.x, y.y]);
                return o.useMemo(() => ({ ...y,
                    update: B,
                    refs: M,
                    elements: N,
                    floatingStyles: I
                }), [y, B, M, N, I])
            }
        }
    }
]);