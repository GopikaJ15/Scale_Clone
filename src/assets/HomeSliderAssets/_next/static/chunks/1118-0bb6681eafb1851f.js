(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1118], {
        7080: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => m
            });
            var n = r(37876),
                o = r(14232),
                s = r(98477),
                i = r(69241),
                a = r(31938),
                l = r.n(a),
                c = r(17664),
                d = r.n(c);
            let m = e => {
                let {
                    isShowing: t,
                    hide: r,
                    children: a,
                    title: c,
                    hideCloseButton: m = !1,
                    contentClassName: p = ""
                } = e;
                (0, o.useEffect)(() => {
                    let e = e => {
                        "Escape" === e.key && r()
                    };
                    return t ? document.body.style.overflow = "hidden" : document.body.style.overflow = "", document.addEventListener("keydown", e), () => {
                        document.removeEventListener("keydown", e)
                    }
                }, [r, t]);
                let u = (0, o.useCallback)(e => {
                    e.target.closest("[data-modal]") || r()
                }, [r]);
                return t ? (0, n.jsx)(n.Fragment, {
                    children: (0, s.createPortal)((0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsx)("div", {
                            className: "".concat(d().modalOverlay, " bg-[#060606]/70 fixed w-screen h-screen inset-0"),
                            style: {
                                zIndex: 60
                            }
                        }), (0, n.jsx)("div", {
                            className: "".concat(d().modal, " w-full fixed inset-0 outline-none h-screen overflow-y-scroll sm:p-y-10"),
                            style: {
                                zIndex: 60
                            },
                            "aria-modal": !0,
                            "aria-hidden": !0,
                            tabIndex: -1,
                            role: "dialog",
                            onClick: u,
                            children: (0, n.jsx)("div", {
                                className: "relative z-40 flex items-center justify-center min-h-screen sm:py-6",
                                children: (0, n.jsxs)("div", {
                                    className: (0, i.A)("relative flex flex-col md:text-center bg-neutral-950 sm:min-h-[auto] rounded-2xl pb-8 sm:pb-0 ", l().form__wrapper__modal, p),
                                    "data-modal": !0,
                                    children: [(0, n.jsxs)("div", {
                                        className: (0, i.A)({
                                            "p-4 flex justify-between items-center": c
                                        }),
                                        children: [c && (0, n.jsx)("h3", {
                                            className: "text-2xl font-normal text-left text-white tracking-2",
                                            children: c
                                        }), (0, n.jsx)("button", {
                                            className: (0, i.A)("bg-white/20 w-6 h-6 rounded-full flex items-center justify-center", [{
                                                hidden: m
                                            }]),
                                            type: "button",
                                            "data-dismiss": "modal",
                                            "aria-label": "Close",
                                            onClick: r,
                                            children: (0, n.jsx)("span", {
                                                "aria-hidden": "true",
                                                children: (0, n.jsx)("svg", {
                                                    xmlns: "http://www.w3.org/2000/svg",
                                                    className: "w-[10px] h-[10px]",
                                                    fill: "none",
                                                    viewBox: "0 0 10 10",
                                                    children: (0, n.jsx)("path", {
                                                        fill: "white",
                                                        fillRule: "evenodd",
                                                        d: "M9.817 9.823a.625.625 0 0 1-.885 0L4.995 5.886 1.061 9.82a.626.626 0 0 1-.884-.884L4.11 5.002.177 1.069a.625.625 0 1 1 .885-.885l3.933 3.933L8.931.18a.625.625 0 0 1 .885.885L5.88 5.002l3.937 3.937a.625.625 0 0 1 0 .885Z",
                                                        clipRule: "evenodd"
                                                    })
                                                })
                                            })
                                        })]
                                    }), (0, n.jsx)("div", {
                                        className: (0, i.A)("h-auto px-4 pb-4 overflow-hidden text-gray-300", {
                                            "pt-4": m
                                        }),
                                        children: a
                                    })]
                                })
                            })
                        })]
                    }), document.body)
                }) : null
            }
        },
        7576: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => o
            });
            var n = r(37876);
            r(14232);
            let o = e => (0, n.jsx)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                ...e,
                children: (0, n.jsx)("path", {
                    d: "M22.223 0H1.772C.792 0 0 .773 0 1.73v20.536C0 23.222.792 24 1.772 24h20.451c.98 0 1.777-.778 1.777-1.73V1.73C24 .773 23.203 0 22.223 0zM7.12 20.452H3.558V8.995H7.12v11.457zM5.34 7.434a2.064 2.064 0 110-4.125 2.063 2.063 0 010 4.125zm15.112 13.018h-3.558v-5.57c0-1.326-.024-3.037-1.852-3.037-1.851 0-2.133 1.449-2.133 2.944v5.663H9.356V8.995h3.413v1.566h.047c.473-.9 1.636-1.852 3.365-1.852 3.605 0 4.27 2.372 4.27 5.457v6.286z"
                })
            })
        },
        7723: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => h
            });
            var n = r(37876),
                o = r(14232),
                s = r(18847),
                i = r.n(s),
                a = r(69241),
                l = r(54587),
                c = r.n(l),
                d = r(70294),
                m = r(50881),
                p = r.n(m);
            let u = i()(r.e(4568).then(r.t.bind(r, 14568, 23)), {
                    loadableGenerated: {
                        webpack: () => [14568]
                    },
                    ssr: !1
                }),
                x = (0, o.forwardRef)((e, t) => {
                    let r, {
                            className: s,
                            poster: i,
                            width: l,
                            height: m,
                            url: x,
                            caption: h,
                            playing: g,
                            fixOnScroll: f,
                            smallButton: v,
                            blackButton: b = !1,
                            controls: w,
                            onModalClick: j,
                            muted: y = !0,
                            ..._
                        } = e,
                        k = (0, d.B)(),
                        N = (0, o.useRef)(null),
                        [C, A] = (0, o.useState)({
                            playing: g,
                            fixedVideo: !1,
                            animate: !1
                        }),
                        [I, R] = (0, o.useState)(!1),
                        S = (0, o.useMemo)(() => I && (g || C.playing), [I, g, C.playing]),
                        E = (0, o.useCallback)(() => {
                            window.scrollY > N.current.offsetTop + N.current.offsetHeight ? C.playing && !C.fixedVideo && A(e => ({ ...e,
                                fixedVideo: !0
                            })) : C.fixedVideo && A(e => ({ ...e,
                                fixedVideo: !1
                            }))
                        }, [C.playing, C.fixedVideo]),
                        F = (0, o.useCallback)(() => {
                            C.animate ? A(e => ({ ...e,
                                playing: !C.playing
                            })) : A(e => ({ ...e,
                                animate: !0,
                                playing: !0
                            }))
                        }, [C.playing, C.animate]),
                        z = (0, o.useCallback)(() => {
                            A(e => ({ ...e,
                                playing: !1
                            }))
                        }, []);
                    (0, o.useEffect)(() => (f && window.addEventListener("scroll", E), () => {
                        f && window.removeEventListener("scroll", E)
                    }), [C.imageLoaded, E, f]);
                    let T = (0, o.useMemo)(() => {
                            let e = null == x ? void 0 : x.includes("stream.mux.com"),
                                t = null == x ? void 0 : x.includes("wistia.com");
                            return e ? {
                                file: {
                                    forceHls: !0
                                }
                            } : t ? {
                                wistia: {
                                    playerId: k,
                                    playButton: !1,
                                    playerColor: "ff0000"
                                }
                            } : void 0
                        }, [x]),
                        M = null == x ? void 0 : x.startsWith("https://www.youtube.com");
                    if (M && ([, r] = x.split("v="), r)) {
                        let e = r.indexOf("&"); - 1 !== e && (r = r.substring(0, e))
                    }
                    let B = !i && M && r;
                    return (0, n.jsxs)("div", {
                        className: s,
                        children: [(0, n.jsxs)("div", {
                            className: (0, a.A)(p().wrapper, "aspect-video", {
                                [p().fixed]: C.fixedVideo
                            }),
                            ref: N,
                            children: [j && (0, n.jsx)("div", {
                                onClick: j,
                                className: "absolute inset-0 z-10 hidden cursor-pointer lg:block"
                            }), (0, n.jsx)("div", {
                                className: (0, a.A)(p()["video-container"]),
                                children: (0, n.jsx)("div", {
                                    className: "aspect-video",
                                    children: (0, n.jsx)(u, {
                                        className: "absolute inset-0",
                                        height: "100%",
                                        width: "100%",
                                        ..._,
                                        controls: w,
                                        playing: S,
                                        muted: y,
                                        url: x,
                                        onEnded: z,
                                        config: T,
                                        ref: t,
                                        onReady: () => {
                                            R(!0)
                                        }
                                    })
                                })
                            }), (0, n.jsx)("div", {
                                className: (0, a.A)("group absolute -inset-4", !g && p()["play-trap"], {
                                    [p().animate]: C.animate
                                }),
                                onClick: F,
                                children: (i || B) && !S && I && (0, n.jsxs)(n.Fragment, {
                                    children: [(0, n.jsx)("div", {
                                        className: (0, a.A)(p()["photo-wrapper"], {
                                            [p().animate]: C.animate
                                        }),
                                        children: (0, n.jsx)(c(), {
                                            src: null != i ? i : "https://img.youtube.com/vi/".concat(r, "/maxresdefault.jpg"),
                                            objectFit: "cover",
                                            layout: "fill",
                                            loading: "eager",
                                            quality: 100,
                                            priority: !0,
                                            alt: ""
                                        })
                                    }), (0, n.jsx)("div", {
                                        className: (0, a.A)(p()["play-button"], b && p()["black-button"]),
                                        children: v ? (0, n.jsx)("span", {
                                            className: "w-[80px] h-[80px]",
                                            children: (0, n.jsx)("svg", {
                                                width: 36,
                                                height: 36,
                                                xmlns: "http://www.w3.org/2000/svg",
                                                viewBox: "0 0 60 60",
                                                children: (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M48.79 26.129l-33-19.508C13.104 5.035 9 6.574 9 10.492V49.5c0 3.516 3.816 5.637 6.79 3.871l33-19.5c2.94-1.734 2.952-6.008 0-7.742zm0 0"
                                                })
                                            })
                                        }) : (0, n.jsx)("span", {
                                            className: "w-[124px] h-[124px]",
                                            children: (0, n.jsx)("svg", {
                                                width: 60,
                                                height: 60,
                                                xmlns: "http://www.w3.org/2000/svg",
                                                viewBox: "0 0 60 60",
                                                children: (0, n.jsx)("path", {
                                                    fill: "#FFF",
                                                    d: "M48.79 26.129l-33-19.508C13.104 5.035 9 6.574 9 10.492V49.5c0 3.516 3.816 5.637 6.79 3.871l33-19.5c2.94-1.734 2.952-6.008 0-7.742zm0 0"
                                                })
                                            })
                                        })
                                    })]
                                })
                            })]
                        }), h && (0, n.jsx)("div", {
                            className: "mt-5 text-silver text-base leading-6 tracking-[-0.01em]",
                            children: h
                        })]
                    })
                });
            x.displayName = "Video", x.defaultProps = {
                width: 1920,
                height: 1080,
                fixOnScroll: !1,
                poster: void 0,
                url: void 0,
                caption: void 0,
                smallButton: !1,
                controls: !0,
                onModalClick: !1
            };
            let h = x
        },
        17664: e => {
            e.exports = {
                modalOverlay: "Modal_modalOverlay__eCLBE",
                fadeIn: "Modal_fadeIn__0Txcb",
                modalContent: "Modal_modalContent__i6leT",
                modal: "Modal_modal__PHJty",
                showUp: "Modal_showUp__lGivX",
                form__wrapper__modal: "Modal_form__wrapper__modal___2PRr"
            }
        },
        19760: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => eR
            });
            var n = r(37876),
                o = r(14232),
                s = r(48230),
                i = r.n(s),
                a = r(62867),
                l = r(69241),
                c = r(95011),
                d = r(41813),
                m = r(99757),
                p = r(54587),
                u = r.n(p);
            let x = () => {
                let [e, t] = (0, o.useState)({
                    width: void 0,
                    height: void 0
                });
                return (0, o.useEffect)(() => {
                    function e() {
                        t({
                            width: window.innerWidth,
                            height: window.innerHeight
                        })
                    }
                    return window.addEventListener("resize", e), e(), () => window.removeEventListener("resize", e)
                }, []), e
            };
            var h = r(7723),
                g = r(7080);
            let f = (0, o.forwardRef)((e, t) => {
                let {
                    isShowing: r,
                    close: o,
                    time: s,
                    url: i
                } = e;
                return (0, n.jsx)(g.A, {
                    isShowing: r,
                    hide: o,
                    borderColor: !1,
                    contentClassName: "w-[95vw] md:w-[80vw] lg:w-[70vw] backdrop-blur-xl bg-white rounded-2xl bg-opacity-[15%]",
                    hideCloseButton: !0,
                    children: (0, n.jsx)(h.A, {
                        onReady: () => t.current.seekTo(s, "seconds"),
                        ref: t,
                        controls: !0,
                        url: i,
                        playing: !0
                    })
                })
            });
            var v = r(84674);
            let b = () => {
                let e = (0, v.A)(),
                    t = (0, o.useRef)(null),
                    [r, s] = (0, o.useState)("");
                return (0, o.useEffect)(() => {
                    let {
                        search: t
                    } = window.location;
                    s(new URLSearchParams(t).get("overlay")), -1 !== window.location.href.indexOf("overlay") && "" !== r && e.toggle()
                }, [r]), (0, n.jsx)("div", {
                    className: "w-full text-center transition-transform duration-200 ease-in-out group",
                    children: (0, n.jsx)(f, {
                        ref: t,
                        url: "https://scaleai.wistia.com/medias/".concat(r),
                        ...e
                    })
                })
            };
            var w = r(93493),
                j = r(51300),
                y = r(36721);
            let _ = e => {
                let {
                    title: t,
                    href: r,
                    color: o
                } = e;
                return (0, n.jsx)("li", {
                    className: "relative py-2 lg:p-0 lg:mr-6 last:mr-0",
                    children: (0, n.jsx)(i(), {
                        href: r,
                        className: (0, l.A)("font-normal text-xs md:text-sm leading-5 block select-none cursor-pointer transition-all duration-300 hover:text-opacity-75", o),
                        children: t
                    })
                })
            };
            var k = r(23060);
            let N = e => {
                let {
                    children: t,
                    onMouseLeave: r
                } = e;
                return (0, n.jsx)("nav", {
                    className: "m-auto",
                    onMouseLeave: r,
                    children: (0, n.jsx)("ul", {
                        className: "flex justify-center list-none m-0",
                        children: t
                    })
                })
            };
            var C = r(95062),
                A = r.n(C);
            let I = e => {
                let {
                    title: t,
                    children: r,
                    index: o,
                    onMouseEnter: s,
                    theme: i
                } = e, a = () => {
                    s(o)
                };
                return (0, n.jsxs)("div", {
                    className: "relative",
                    onMouseEnter: a,
                    onFocus: a,
                    style: {
                        zIndex: 60
                    },
                    children: [(0, n.jsx)("button", {
                        className: (0, l.A)(i.logo, "bg-transparent text-sm flex justify-center px-2 xl:px-4 border-0 relative z-10 hover:text-opacity-70"),
                        type: "button",
                        children: t
                    }), (0, n.jsx)("div", {
                        className: "absolute pt-8 transform -translate-x-1/2 left-1/2",
                        style: {
                            perspective: "1500px"
                        },
                        children: r
                    })]
                })
            };
            I.propTypes = {
                onMouseEnter: A().func.isRequired,
                title: A().string.isRequired,
                index: A().number.isRequired
            };
            let R = e => {
                let {
                    title: t,
                    href: r,
                    theme: o,
                    onMouseEnter: s
                } = e;
                return (0, n.jsx)(i(), {
                    onMouseEnter: s,
                    onFocus: s,
                    href: r,
                    prefetch: !1,
                    className: (0, l.A)(o.logo, "bg-transparent text-sm flex justify-center px-2 xl:px-4 border-0 relative z-10 hover:text-opacity-70"),
                    children: t
                })
            };
            var S = r(28888),
                E = r(80427);

            function F() {
                let e = (0, S._)(["\n  from {\n    transform: ", ";\n    opacity: ", ";\n  }\n  to {\n    transform: ", ";\n    opacity: ", ";\n  }\n"]);
                return F = function() {
                    return e
                }, e
            }

            function z() {
                let e = (0, S._)(["\n  transform-origin: 0 0;\n  will-change: transform;\n  animation-name: ", ";\n  animation-duration: ", "ms;\n  /* use 'forwards' to prevent flicker on leave animation */\n  animation-fill-mode: forwards;\n  /* flex styles will center the caret child component */\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  position: relative;\n  top: -20px;\n"]);
                return z = function() {
                    return e
                }, e
            }

            function T() {
                let e = (0, S._)(["\n  width: 15px;\n  height: 15px;\n  background: ", ";\n  box-shadow: inset 2px 2px 0 0 ", ";\n  position: relative;\n  top: 8px;\n  border-radius: 4px 0 0 0;\n  transform: rotate(45deg);\n"]);
                return T = function() {
                    return e
                }, e
            }

            function M() {
                let e = (0, S._)(["\n  transform-origin: 0 0;\n  border-radius: 16px;\n  overflow: hidden;\n  position: relative;\n  box-shadow: inset 0 2px 0 0 ", ";\n  will-change: transform;\n"]);
                return M = function() {
                    return e
                }, e
            }

            function B() {
                let e = (0, S._)(["\n  background-color: transparent;\n  width: 300%;\n  height: 100%;\n  position: absolute;\n  top: 0;\n  left: -100%;\n  transform-origin: 0 0;\n  z-index: 0;\n  transition: transform ", "ms;\n"]);
                return B = function() {
                    return e
                }, e
            }

            function H() {
                let e = (0, S._)(["\n  will-change: transform;\n  position: ", ";\n  top: 0;\n  left: 0;\n  &:first-of-type {\n    z-index: 1;\n  }\n  &:not(:first-of-type) {\n    z-index: -1;\n  }\n"]);
                return H = function() {
                    return e
                }, e
            }
            let L = E.Ay.div(z(), e => {
                    let {
                        animatingOut: t,
                        direction: r
                    } = e;
                    return !t && r ? null : (0, E.i7)(F(), t ? "rotateX(0)" : "rotateX(-15deg)", +!!t, t ? "rotateX(-15deg)" : "rotateX(0)", +!t)
                }, e => e.duration),
                D = E.Ay.div(T(), e => e.color.background, e => e.color.border),
                O = E.Ay.div(M(), e => e.shadow),
                P = E.Ay.div(B(), e => e.duration),
                V = E.Ay.div(H(), e => e.absolute ? "absolute" : "relative");

            function G() {
                let e = (0, S._)(["\n  to {\n    transform: translateX(0px);\n    opacity: ", ";\n  }\n"]);
                return G = function() {
                    return e
                }, e
            }

            function U() {
                let e = (0, S._)(["\n  will-change: transform;\n  animation-name: ", ";\n  animation-duration: ", "ms;\n  animation-fill-mode: forwards;\n  opacity: ", ";\n  top: 0;\n  left: 0;\n"]);
                return U = function() {
                    return e
                }, e
            }
            let q = E.Ay.div(U(), e => {
                    let {
                        animatingOut: t,
                        direction: r
                    } = e;
                    if (r) return (0, E.i7)(G(), +!t)
                }, e => e.duration, e => e.direction && !e.animatingOut ? 0 : 1),
                J = (0, o.forwardRef)((e, t) => {
                    let {
                        children: r,
                        duration: o,
                        animatingOut: s,
                        direction: i
                    } = e;
                    return (0, n.jsx)(q, {
                        "aria-hidden": s,
                        animatingOut: s,
                        direction: i,
                        duration: o,
                        ref: t,
                        children: r
                    })
                });
            J.propTypes = {
                duration: A().number,
                direction: A().oneOf(["right", "left"]),
                animatingOut: A().bool,
                children: A().node
            };
            let W = e => e && e.querySelector && e.querySelector("*[data-first-dropdown-section]") ? e.querySelector("*[data-first-dropdown-section]").offsetHeight : 0,
                Y = e => {
                    let {
                        altBackground: t,
                        prevDropdown: r,
                        currentDropdown: n
                    } = e, o = W(r), s = W(n), i = (e, t) => {
                        e.style.transform = "translateY(".concat(t, "px)"), e.style.transition = "transform 0s", requestAnimationFrame(() => e.style.transitionDuration = "")
                    };
                    o ? (i(t, o), requestAnimationFrame(() => {
                        t.style.transform = "translateY(".concat(s, "px)")
                    })) : i(t, s)
                };
            class X extends o.Component {
                componentDidMount() {
                    Y({
                        altBackground: this.altBackgroundEl,
                        prevDropdown: this.prevDropdownEl.current,
                        currentDropdown: this.currentDropdownEl.current,
                        duration: this.props.duration
                    })
                }
                render() {
                    let {
                        children: e,
                        direction: t,
                        animatingOut: r,
                        duration: s,
                        theme: i,
                        centered: a
                    } = this.props, [l, c] = o.Children.toArray(e);
                    return (0, n.jsxs)(L, {
                        direction: t,
                        animatingOut: r,
                        duration: s,
                        children: [(0, n.jsx)(k.lf, {
                            flipId: "dropdown-caret",
                            children: (0, n.jsx)("div", {
                                className: "relative z-50",
                                children: (0, n.jsx)(D, {
                                    color: i.dropdown.caret
                                })
                            })
                        }), (0, n.jsx)(k.lf, {
                            flipId: "dropdown",
                            children: (0, n.jsx)("div", {
                                className: "relative shadow-md rounded-2xl",
                                style: {
                                    left: a
                                },
                                children: (0, n.jsxs)(O, {
                                    className: i.dropdown.background,
                                    shadow: i.dropdown.shadow,
                                    children: [(0, n.jsx)(k.lf, {
                                        inverseFlipId: "dropdown",
                                        children: (0, n.jsxs)(V, {
                                            children: [(0, n.jsx)(P, {
                                                ref: e => this.altBackgroundEl = e,
                                                duration: s
                                            }), (0, n.jsx)(J, {
                                                direction: t,
                                                duration: s,
                                                ref: this.currentDropdownEl,
                                                children: l
                                            })]
                                        })
                                    }), (0, n.jsx)(k.lf, {
                                        inverseFlipId: "dropdown",
                                        scale: !0,
                                        children: (0, n.jsx)(V, {
                                            absolute: !0,
                                            children: c && (0, n.jsx)(J, {
                                                animatingOut: !0,
                                                direction: t,
                                                duration: s,
                                                ref: this.prevDropdownEl,
                                                children: c
                                            })
                                        })
                                    })]
                                })
                            })
                        })]
                    })
                }
                constructor(...e) {
                    super(...e), this.currentDropdownEl = (0, o.createRef)(), this.prevDropdownEl = (0, o.createRef)()
                }
            }
            X.propTypes = {
                children: A().node.isRequired,
                animatingOut: A().bool,
                direction: A().oneOf(["left", "right"]),
                duration: A().number
            };
            var Z = r(82009),
                Q = r(37045),
                K = r.n(Q);
            let $ = e => {
                let {
                    href: t,
                    icon: r,
                    title: o,
                    text: s,
                    colors: a,
                    itemType: c,
                    navResponsive: d,
                    titleClassNames: m,
                    iconClassNames: p
                } = e;
                return (0, n.jsx)("li", {
                    className: (0, l.A)(K().dropdownItem, "m-0 p-0 select-none lg:whitespace-nowrap"),
                    children: (0, n.jsx)(i(), {
                        href: t,
                        prefetch: !1,
                        children: (0, n.jsxs)("div", {
                            style: {
                                WebkitBackfaceVisibility: "hidden"
                            },
                            className: (0, l.A)(r && "flex lg:items-center gap-1.5 md:gap-3 group", "font-normal transition-colors duration-300 ease"),
                            children: [r && (0, n.jsx)("span", {
                                className: (0, l.A)("w-4 h-4 block transform transition-transform duration-300 ease shrink-0", "small" === c ? "lg:h-6 lg:w-6" : "big" === c ? "lg:h-12 lg:w-12" : "lg:h-10 lg:w-10", {
                                    ["".concat(a.icon, " rounded-full")]: "bg" === c
                                }, p),
                                children: r
                            }), (0, n.jsxs)("p", {
                                className: "transition-opacity duration-300 opacity-90 group-hover:opacity-100",
                                children: [(0, n.jsx)("span", {
                                    className: (0, l.A)("block text-xs md:text-sm ".concat(a.title), m),
                                    children: o
                                }), s && !d && (0, n.jsx)("span", {
                                    className: (0, l.A)("block text-sm mt-px", a.text),
                                    children: s
                                })]
                            })]
                        })
                    })
                })
            };
            $.defaultProps = {
                text: null,
                itemType: ""
            };
            let ee = e => {
                    let {
                        icon: t
                    } = e;
                    return (0, n.jsx)(u(), {
                        src: "/static/images/global/header/products/".concat(t, ".png"),
                        alt: t,
                        width: 40,
                        height: 40
                    })
                },
                et = e => {
                    let {
                        icon: t
                    } = e;
                    return (0, n.jsx)(u(), {
                        src: "/static/images/global/header/enterprise/".concat(t, ".png"),
                        alt: t,
                        width: 40,
                        height: 40
                    })
                },
                er = e => {
                    let {
                        icon: t
                    } = e;
                    return (0, n.jsx)(u(), {
                        src: "/static/images/global/header/customers/".concat(t, ".png"),
                        alt: t,
                        width: 48,
                        height: 48
                    })
                },
                en = e => {
                    let {
                        icon: t
                    } = e;
                    return (0, n.jsx)(u(), {
                        src: "/static/images/global/header/government/".concat(t, ".png"),
                        alt: t,
                        width: 24,
                        height: 24
                    })
                },
                eo = e => {
                    let {
                        icon: t
                    } = e;
                    return (0, n.jsx)(u(), {
                        src: "/static/images/global/header/resources/".concat(t, ".svg"),
                        alt: t,
                        width: 24,
                        height: 24
                    })
                },
                es = e => {
                    let {
                        icon: t
                    } = e;
                    return (0, n.jsx)(u(), {
                        src: "/static/images/global/header/company/".concat(t, ".png"),
                        alt: t,
                        width: 40,
                        height: 40
                    })
                },
                ei = {
                    section1: {
                        title: "Build AI",
                        row1: {
                            content: [{
                                href: "/data-engine",
                                icon: (0, n.jsx)(ee, {
                                    icon: "engine"
                                }),
                                title: "Scale Data Engine",
                                text: "Data for training models"
                            }]
                        },
                        row2: {
                            subContent: [{
                                href: "/generative-ai-data-engine",
                                icon: (0, n.jsx)(ee, {
                                    icon: "genai"
                                }),
                                title: "For Generative Al",
                                text: "Supervised fine-tuning and RLHF"
                            }, {
                                href: "/public-sector-data-engine",
                                icon: (0, n.jsx)(ee, {
                                    icon: "gov"
                                }),
                                title: "For Government",
                                text: "High-quality data for public sector"
                            }, {
                                href: "/automotive",
                                icon: (0, n.jsx)(ee, {
                                    icon: "automotive"
                                }),
                                title: "For Automotive",
                                text: "Unlock L2 to L5 autonomy"
                            }]
                        }
                    },
                    section2: {
                        title: "Apply AI",
                        row1: {
                            content: [{
                                href: "/donovan",
                                icon: (0, n.jsx)(ee, {
                                    icon: "donovan"
                                }),
                                title: "Scale Donovan",
                                text: "Mission-critical Agentic AI"
                            }, {
                                href: "/genai-platform",
                                icon: (0, n.jsx)(ee, {
                                    icon: "platform"
                                }),
                                title: "Scale GenAI Platform",
                                text: "Full-stack Generative AI"
                            }]
                        }
                    },
                    section3: {
                        title: "Evaluate AI",
                        row1: {
                            content: [{
                                href: "/evaluation/model-developers",
                                icon: (0, n.jsx)(ee, {
                                    icon: "evaluation"
                                }),
                                title: "Scale Evaluation",
                                text: "Evaluation of AI models and applications"
                            }]
                        },
                        row2: {
                            subContent: [{
                                href: "/evaluation/model-developers",
                                icon: (0, n.jsx)(ee, {
                                    icon: "devs"
                                }),
                                title: "For Model Developers",
                                text: "Model evaluations and red teaming"
                            }, {
                                href: "/evaluation/public-sector",
                                icon: (0, n.jsx)(ee, {
                                    icon: "public"
                                }),
                                title: "For Public Sector",
                                text: "Evaluation for AI systems"
                            }, {
                                href: "/evaluation/enterprise",
                                icon: (0, n.jsx)(ee, {
                                    icon: "enterprise"
                                }),
                                title: "For Enterprise",
                                text: "Evaluation and monitoring for Enterprise AI apps"
                            }]
                        }
                    }
                },
                ea = {
                    section: {
                        offerings: [{
                            href: "/enterprise/agentic-solutions",
                            icon: (0, n.jsx)(et, {
                                icon: "solutions"
                            }),
                            title: "Agentic Solutions for Enterprise",
                            text: "Accelerate Your AI Transformation"
                        }]
                    }
                },
                el = {
                    section: {
                        offerings: [{
                            href: "/enterprise/agentic-solutions",
                            icon: (0, n.jsx)(et, {
                                icon: "solutions"
                            }),
                            title: "Agentic Solutions for Enterprise"
                        }]
                    }
                },
                ec = {
                    generativeAi: [{
                        href: "/blog/how-to-label-1m-data-points-week",
                        icon: (0, n.jsx)(er, {
                            icon: "open-ai"
                        }),
                        title: "Open AI"
                    }, {
                        href: "/customers/cohere",
                        icon: (0, n.jsx)(er, {
                            icon: "co:here"
                        }),
                        title: "Cohere"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "adept"
                        }),
                        title: "Adept"
                    }],
                    government: [{
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "usarmy"
                        }),
                        title: "US Army"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "airforce"
                        }),
                        title: "US Air Force"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "diu"
                        }),
                        title: "Defense Innovation Unit"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "cdao"
                        }),
                        title: "CDAO"
                    }],
                    enterprises: [{
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "cisco"
                        }),
                        title: "Cisco"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "meta"
                        }),
                        title: "Meta"
                    }, {
                        href: "/customers/time",
                        icon: (0, n.jsx)(er, {
                            icon: "time"
                        }),
                        title: "TIME"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "DLAPiper"
                        }),
                        title: "DLA Piper"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "gm"
                        }),
                        title: "GM"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "gafg"
                        }),
                        title: "GAFG"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "bcg"
                        }),
                        title: "BCG"
                    }, {
                        href: "/customers",
                        icon: (0, n.jsx)(er, {
                            icon: "HH"
                        }),
                        title: "Howard Hughes"
                    }]
                },
                ed = [{
                    href: "/blog/how-to-label-1m-data-points-week",
                    icon: (0, n.jsx)(er, {
                        icon: "open-ai"
                    }),
                    title: "Open AI"
                }, {
                    href: "/customers/brex",
                    icon: (0, n.jsx)(er, {
                        icon: "brex"
                    }),
                    title: "Brex"
                }, {
                    href: "/customers/flexport",
                    icon: (0, n.jsx)(er, {
                        icon: "flexport"
                    }),
                    title: "Flexport"
                }, {
                    href: "/customers/opensea",
                    icon: (0, n.jsx)(er, {
                        icon: "opensea"
                    }),
                    title: "OpenSea"
                }],
                em = [{
                    href: "/defense",
                    icon: (0, n.jsx)(en, {
                        icon: "defense"
                    }),
                    title: "Defense",
                    type: "small"
                }, {
                    href: "/federal",
                    icon: (0, n.jsx)(en, {
                        icon: "federal"
                    }),
                    title: "Federal",
                    type: "small"
                }, {
                    href: "/public-sector",
                    icon: (0, n.jsx)(en, {
                        icon: "public-sector"
                    }),
                    title: "Public Sector",
                    type: "small"
                }, {
                    href: "/stl",
                    icon: (0, n.jsx)(en, {
                        icon: "stl"
                    }),
                    title: "STL",
                    type: "small"
                }],
                ep = [{
                    href: "/about",
                    icon: (0, n.jsx)(eo, {
                        icon: "about"
                    }),
                    title: "About",
                    type: "small"
                }, {
                    href: "/contact-us",
                    icon: (0, n.jsx)(eo, {
                        icon: "contact-us"
                    }),
                    title: "Contact Us",
                    type: "small"
                }, {
                    href: "/security",
                    icon: (0, n.jsx)(eo, {
                        icon: "security"
                    }),
                    title: "Security",
                    type: "small"
                }, {
                    href: "/blog",
                    icon: (0, n.jsx)(eo, {
                        icon: "blog"
                    }),
                    title: "Blog",
                    type: "small"
                }, {
                    href: "/guides",
                    icon: (0, n.jsx)(eo, {
                        icon: "guides"
                    }),
                    title: "Guides",
                    type: "small"
                }, {
                    href: "/events",
                    icon: (0, n.jsx)(eo, {
                        icon: "events"
                    }),
                    title: "Events",
                    type: "small"
                }, {
                    href: "/careers",
                    icon: (0, n.jsx)(eo, {
                        icon: "careers"
                    }),
                    title: "Careers",
                    type: "small"
                }, {
                    href: "/docs",
                    icon: (0, n.jsx)(eo, {
                        icon: "documentation"
                    }),
                    title: "Documentation",
                    type: "small"
                }, {
                    href: "/research",
                    icon: (0, n.jsx)(eo, {
                        icon: "research"
                    }),
                    title: "Research",
                    type: "small"
                }, {
                    href: "/ai-readiness-report",
                    icon: (0, n.jsx)(eo, {
                        icon: "ai-readiness-report"
                    }),
                    title: "AI Readiness Report 2024",
                    type: "small"
                }],
                eu = {
                    products: ei,
                    enterprise: {
                        desktop: ea,
                        mobile: el
                    },
                    customers: {
                        desktop: ec,
                        mobile: ed
                    },
                    resources: {
                        desktop: ep,
                        mobile: [{
                            href: "/about",
                            icon: (0, n.jsx)(eo, {
                                icon: "about"
                            }),
                            title: "About"
                        }, {
                            href: "/contact-us",
                            icon: (0, n.jsx)(eo, {
                                icon: "contact-us"
                            }),
                            title: "Contact Us"
                        }, {
                            href: "/security",
                            icon: (0, n.jsx)(eo, {
                                icon: "security"
                            }),
                            title: "Security"
                        }, {
                            href: "/blog",
                            icon: (0, n.jsx)(eo, {
                                icon: "blog"
                            }),
                            title: "Blog"
                        }, {
                            href: "/guides",
                            icon: (0, n.jsx)(eo, {
                                icon: "guides"
                            }),
                            title: "Guides"
                        }, {
                            href: "/events",
                            icon: (0, n.jsx)(eo, {
                                icon: "events"
                            }),
                            title: "Events"
                        }, {
                            href: "/careers",
                            icon: (0, n.jsx)(eo, {
                                icon: "careers"
                            }),
                            title: "Careers"
                        }, {
                            href: "/docs",
                            icon: (0, n.jsx)(eo, {
                                icon: "documentation"
                            }),
                            title: "Documentation"
                        }, {
                            href: "/research",
                            icon: (0, n.jsx)(eo, {
                                icon: "research"
                            }),
                            title: "Research"
                        }, {
                            href: "/ai-readiness-report",
                            icon: (0, n.jsx)(eo, {
                                icon: "ai-readiness-report"
                            }),
                            title: "AI Readiness Report 2024"
                        }]
                    },
                    company: [{
                        href: "/about",
                        icon: (0, n.jsx)(es, {
                            icon: "about"
                        }),
                        title: "About"
                    }, {
                        href: "/sales",
                        icon: (0, n.jsx)(es, {
                            icon: "sales"
                        }),
                        title: "Contact"
                    }, {
                        href: "/security",
                        icon: (0, n.jsx)(es, {
                            icon: "security"
                        }),
                        title: "Security"
                    }, {
                        href: "/legal/terms",
                        icon: (0, n.jsx)(es, {
                            icon: "legal"
                        }),
                        title: "Legal"
                    }],
                    government: em
                },
                ex = e => {
                    let {
                        theme: t,
                        dropdown: r,
                        navResponsive: o
                    } = e;
                    return (0, n.jsxs)("div", {
                        children: [(0, n.jsx)("div", {
                            className: "p-10",
                            "data-first-dropdown-section": !0,
                            children: (0, n.jsxs)("div", {
                                className: "flex grid-cols-2 gap-[86px] xl:grid-cols-3 min-w-max",
                                children: [(0, n.jsxs)("div", {
                                    children: [(0, n.jsx)("p", {
                                        className: "mb-7 text-sm leading-4 tracking-normal text-neutral-400",
                                        children: "Generative AI"
                                    }), (0, n.jsx)("ul", {
                                        className: "space-y-5 w-max",
                                        children: eu[r].desktop.generativeAi.map(e => (0, n.jsx)($, {
                                            href: e.href,
                                            title: e.title,
                                            text: e.text,
                                            colors: t.dropdown.items,
                                            itemType: e.type,
                                            navResponsive: o
                                        }, e.title))
                                    })]
                                }), (0, n.jsxs)("div", {
                                    children: [(0, n.jsx)("p", {
                                        className: "mb-7 text-sm leading-4 tracking-normal text-neutral-400",
                                        children: "U.S. Government"
                                    }), (0, n.jsx)("ul", {
                                        className: "space-y-5 w-max",
                                        children: eu[r].desktop.government.map(e => (0, n.jsx)($, {
                                            href: e.href,
                                            title: e.title,
                                            text: e.text,
                                            colors: t.dropdown.items,
                                            itemType: e.type,
                                            navResponsive: o
                                        }, e.title))
                                    })]
                                }), (0, n.jsxs)("div", {
                                    children: [(0, n.jsx)("p", {
                                        className: "mb-7 text-sm leading-4 tracking-normal text-neutral-400",
                                        children: "Enterprises"
                                    }), (0, n.jsx)("ul", {
                                        className: "grid grid-cols-2 gap-y-5 gap-x-1.5 [&>li]:max-w-[128px]",
                                        children: eu[r].desktop.enterprises.map(e => (0, n.jsx)($, {
                                            href: e.href,
                                            title: e.title,
                                            text: e.text,
                                            colors: t.dropdown.items,
                                            itemType: e.type,
                                            navResponsive: o
                                        }, e.title))
                                    })]
                                })]
                            })
                        }), (0, n.jsx)("div", {
                            className: "px-10 py-3.5 mt-1 border-t border-neutral-800 text-sm",
                            children: (0, n.jsx)(Z.A, {
                                href: "/customers",
                                text: "See all Customers",
                                openInNewTab: !1
                            })
                        })]
                    })
                };
            ex.defaultProps = {
                dropdown: "customers",
                navResponsive: !1
            };
            let eh = e => {
                    var t, r;
                    let {
                        section: o,
                        theme: s,
                        navResponsive: i,
                        titleClassName: a
                    } = e;
                    return (0, n.jsxs)("div", {
                        className: "flex-shrink-0 min-w-max",
                        children: [(0, n.jsx)("h4", {
                            className: (0, l.A)("mb-[22px] text-sm leading-6 tracking-wide", a),
                            children: o.title
                        }), o.row1.title && (0, n.jsx)("h5", {
                            className: (0, l.A)("mb-5 text-sm leading-6 font-normal text-neutral-300", ef[s.theme]),
                            children: o.row1.title
                        }), (0, n.jsx)("ul", {
                            className: "flex flex-col gap-4",
                            children: o.row1.content.map(e => (0, n.jsx)($, {
                                titleClassNames: "md:!text-base",
                                href: e.href,
                                icon: e.icon,
                                title: e.title,
                                text: e.text,
                                colors: s.dropdown.items,
                                itemType: e.type,
                                navResponsive: i,
                                iconClassNames: "mr-1"
                            }, e.title))
                        }), o.row2 && (0, n.jsxs)("div", {
                            className: "flex-shrink-0 pl-[50px] mt-4",
                            children: [(0, n.jsx)("h5", {
                                className: (0, l.A)("mb-4 text-sm leading-6 font-normal text-neutral-300", ef[s.theme]),
                                children: null == (t = o.row2) ? void 0 : t.title
                            }), (0, n.jsx)("ul", {
                                className: "flex flex-col gap-4",
                                children: null == (r = o.row2) ? void 0 : r.subContent.map(e => (0, n.jsx)($, {
                                    titleClassNames: "md:!text-base",
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: s.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: i
                                }, e.title))
                            })]
                        })]
                    })
                },
                eg = e => {
                    let {
                        theme: t,
                        dropdown: r,
                        navResponsive: o
                    } = e;
                    return (0, n.jsxs)("div", {
                        className: "flex gap-6 xl:gap-14 pt-10 pb-10 px-10",
                        "data-first-dropdown-section": !0,
                        children: [(0, n.jsx)(eh, {
                            section: eu[r].section1,
                            theme: t,
                            navResponsive: o,
                            titleClassName: "text-scale-mauve"
                        }), (0, n.jsx)(eh, {
                            section: eu[r].section2,
                            theme: t,
                            navResponsive: o,
                            titleClassName: "text-scale-periwinkle"
                        }), (0, n.jsx)(eh, {
                            section: eu[r].section3,
                            theme: t,
                            navResponsive: o,
                            titleClassName: "text-scale-skyblue"
                        })]
                    })
                },
                ef = {
                    dark: "text-neutral-400",
                    light: "text-neutral-400"
                };
            eg.defaultProps = {
                dropdown: "products",
                navResponsive: !1
            };
            let ev = e => {
                    let {
                        section: t,
                        theme: r,
                        navResponsive: o
                    } = e;
                    return (0, n.jsx)("div", {
                        children: (0, n.jsx)("div", {
                            children: (0, n.jsx)("div", {
                                className: "flex grid-cols-2 gap-[86px] min-w-max",
                                children: (0, n.jsx)("div", {
                                    className: "flex-shrink-0 min-w-max",
                                    children: (0, n.jsx)("ul", {
                                        className: "space-y-5 w-max",
                                        children: t.offerings.map(e => (0, n.jsx)($, {
                                            titleClassNames: "md:!text-base",
                                            href: e.href,
                                            icon: e.icon,
                                            title: e.title,
                                            text: e.text,
                                            colors: r.dropdown.items,
                                            itemType: e.type,
                                            navResponsive: o,
                                            iconClassNames: "mr-1"
                                        }, e.title))
                                    })
                                })
                            })
                        })
                    })
                },
                eb = e => {
                    let {
                        theme: t,
                        dropdown: r,
                        navResponsive: o
                    } = e;
                    return (0, n.jsx)("div", {
                        className: "flex gap-6 px-10 pt-10 pb-10 xl:gap-14",
                        "data-first-dropdown-section": !0,
                        children: (0, n.jsx)(ev, {
                            section: eu[r].desktop.section,
                            theme: t,
                            navResponsive: o,
                            titleClassName: "text-scale-periwinkle"
                        })
                    })
                };
            eb.defaultProps = {
                dropdown: "enterprise",
                navResponsive: !1
            };
            let ew = e => {
                let {
                    theme: t,
                    dropdown: r,
                    navResponsive: o
                } = e;
                return (0, n.jsx)("div", {
                    children: (0, n.jsx)("div", {
                        className: "p-10",
                        "data-first-dropdown-section": !0,
                        children: (0, n.jsx)("div", {
                            children: (0, n.jsx)("ul", {
                                className: "grid gap-y-4",
                                children: eu[r].desktop.map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: t.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title))
                            })
                        })
                    })
                })
            };
            ew.defaultProps = {
                dropdown: "resources",
                navResponsive: !1
            };
            let ej = e => {
                let {
                    theme: t,
                    dropdown: r,
                    navResponsive: o
                } = e;
                return (0, n.jsx)("div", {
                    children: (0, n.jsx)("div", {
                        className: "p-10",
                        "data-first-dropdown-section": !0,
                        children: (0, n.jsx)("div", {
                            children: (0, n.jsx)("ul", {
                                className: "grid grid-cols-none gap-y-4",
                                children: eu[r].map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: t.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title))
                            })
                        })
                    })
                })
            };
            ej.defaultProps = {
                dropdown: "government",
                navResponsive: !1
            };
            let ey = [{
                title: "Products",
                dropdown: eg,
                centered: 270
            }, {
                title: "Leaderboards",
                href: "/leaderboard",
                centered: 0
            }, {
                title: "Enterprise",
                dropdown: eb,
                centered: 0
            }, {
                title: "Government",
                dropdown: ej,
                centered: 0
            }, {
                title: "Customers",
                dropdown: ex,
                centered: 0
            }, {
                title: "Resources",
                dropdown: ew
            }];
            class e_ extends o.Component {
                render() {
                    let e, t, {
                            duration: r,
                            theme: o
                        } = this.props,
                        s = this.state.activeIndices[this.state.activeIndices.length - 1],
                        i = this.state.activeIndices.length > 1 && this.state.activeIndices[this.state.activeIndices.length - 2];
                    return "number" == typeof s && (e = ey[s].dropdown), "number" == typeof i && (t = s > i ? "right" : "left"), (0, n.jsx)(k.ZI, {
                        flipKey: s,
                        spring: 300 === r ? "noWobble" : {
                            stiffness: 10,
                            damping: 10
                        },
                        children: (0, n.jsx)(N, {
                            onMouseLeave: this.onMouseLeave,
                            children: ey.map((i, a) => (0, n.jsxs)("li", {
                                className: "relative",
                                style: {
                                    zIndex: 60
                                },
                                children: [i.dropdown && (0, n.jsx)(I, {
                                    title: i.title,
                                    index: a,
                                    onMouseEnter: this.onMouseEnter,
                                    theme: o,
                                    children: s === a && (0, n.jsx)(X, {
                                        direction: t,
                                        animatingOut: this.state.animatingOut,
                                        duration: r,
                                        theme: o,
                                        centered: i.centered,
                                        children: (0, n.jsx)(e, {
                                            theme: o
                                        })
                                    })
                                }, i.title), i.href && (0, n.jsx)(R, {
                                    title: i.title,
                                    href: i.href,
                                    theme: o,
                                    onMouseEnter: this.onMouseLeave
                                })]
                            }, i.title))
                        })
                    })
                }
                constructor(e) {
                    super(e), this.resetDropdownState = e => {
                        this.setState({
                            activeIndices: "number" == typeof e ? [e] : [],
                            animatingOut: !1
                        }), delete this.animatingOutTimeout
                    }, this.onMouseEnter = e => {
                        if (this.animatingOutTimeout) {
                            clearTimeout(this.animatingOutTimeout), this.resetDropdownState(e);
                            return
                        }
                        this.state.activeIndices[this.state.activeIndices.length - 1] !== e && this.setState(t => ({
                            activeIndices: t.activeIndices.concat(e),
                            animatingOut: !1
                        }))
                    }, this.onMouseLeave = () => {
                        this.setState({
                            animatingOut: !0
                        }), this.animatingOutTimeout = setTimeout(this.resetDropdownState, this.props.duration)
                    }, this.state = {
                        activeIndices: []
                    }
                }
            }
            let ek = e => {
                    var t;
                    let {
                        theme: r,
                        navResponsive: o
                    } = e;
                    return (0, n.jsxs)("div", {
                        children: [(0, n.jsx)("h4", {
                            className: "".concat(r.dropdown.title, " block uppercase text-xs tracking-wider"),
                            children: "Products"
                        }), (0, n.jsxs)("ul", {
                            className: "grid grid-cols-2 gap-y-4 mt-4 pb-4 border-b ".concat(r.dropdown.border),
                            children: [(0, n.jsxs)("div", {
                                className: "space-y-4",
                                children: [eu.products.section1.row1.content.map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: r.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title)), eu.products.section1.row2.subContent.map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: r.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title)), eu.products.section2.row1.content.map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: r.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title))]
                            }), (0, n.jsxs)("div", {
                                className: "space-y-4",
                                children: [eu.products.section3.row1.content.map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: r.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title)), null == (t = eu.products.section3.row2) ? void 0 : t.subContent.map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: r.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title))]
                            })]
                        }), (0, n.jsxs)("div", {
                            className: "pb-4 border-b ".concat(r.dropdown.border),
                            children: [(0, n.jsx)("h4", {
                                className: "".concat(r.dropdown.title, " block mt-4 uppercase text-xs tracking-wider"),
                                children: "Enterprise"
                            }), (0, n.jsx)("ul", {
                                className: "grid grid-cols-2 mt-4 gap-y-4",
                                children: eu.enterprise.mobile.section.offerings.map(e => (0, n.jsx)($, {
                                    href: e.href,
                                    icon: e.icon,
                                    title: e.title,
                                    text: e.text,
                                    colors: r.dropdown.items,
                                    itemType: e.type,
                                    navResponsive: o
                                }, e.title))
                            }), (0, n.jsx)(i(), {
                                href: "/enterprise/prebuilt-applications",
                                className: "inline-block pb-4 mt-4 text-xs",
                                children: "See all prebuilt applications →"
                            })]
                        }), (0, n.jsx)("h4", {
                            className: "".concat(r.dropdown.title, " block mt-4 uppercase text-xs tracking-wider"),
                            children: "Government"
                        }), (0, n.jsx)("ul", {
                            className: "grid grid-cols-2 gap-y-4 mt-4 pb-4 border-b ".concat(r.dropdown.border),
                            children: eu.government.map(e => (0, n.jsx)($, {
                                href: e.href,
                                icon: e.icon,
                                title: e.title,
                                text: e.text,
                                colors: r.dropdown.items,
                                itemType: e.type,
                                navResponsive: o
                            }, e.title))
                        }), (0, n.jsx)("h4", {
                            className: "".concat(r.dropdown.title, " block mt-4 uppercase text-xs tracking-wider"),
                            children: "Resources"
                        }), (0, n.jsx)("ul", {
                            className: "grid grid-cols-2 gap-y-4 mt-4 pb-4 border-b ".concat(r.dropdown.border),
                            children: eu.resources.mobile.map(e => (0, n.jsx)($, {
                                href: e.href,
                                icon: e.icon,
                                title: e.title,
                                text: e.text,
                                colors: r.dropdown.items,
                                itemType: e.type,
                                navResponsive: o
                            }, e.title))
                        }), (0, n.jsx)("h4", {
                            className: "".concat(r.dropdown.title, " block mt-4 uppercase text-xs tracking-wider"),
                            children: "Customers"
                        }), (0, n.jsx)("ul", {
                            className: "grid grid-cols-2 mt-4 gap-y-4",
                            children: eu.customers.mobile.map(e => (0, n.jsx)($, {
                                href: e.href,
                                icon: e.icon,
                                title: e.title,
                                text: e.text,
                                colors: r.dropdown.items,
                                itemType: e.type,
                                navResponsive: o
                            }, e.title))
                        }), (0, n.jsx)(i(), {
                            href: "/customers",
                            className: "inline-block mt-4 text-xs",
                            children: "See all customers →"
                        }), (0, n.jsx)("h4", {
                            className: "".concat(r.dropdown.items, " block mt-4 pt-4 uppercase text-xs tracking-wider border-t font-unicode ").concat(r.dropdown.border),
                            children: (0, n.jsx)(i(), {
                                href: "/leaderboard",
                                children: "Leaderboards →"
                            })
                        })]
                    })
                },
                eN = e => {
                    let t;
                    return "string" == typeof e ? "dark" === e ? y.Q : y.e : e
                },
                eC = e => {
                    let {
                        theme: t,
                        background: r,
                        border: s,
                        videoOverlay: i,
                        demoMode: p,
                        signupURL: u,
                        className: h,
                        ...g
                    } = e, [f, v] = (0, o.useState)(!1), y = (0, w.m)(), k = (0, j.y)(), N = () => {
                        v(!f)
                    }, {
                        width: C
                    } = x(), A = C < 1024, I = eN(t), R = (0, c.zh)({
                        opacity: +!!f,
                        transform: f ? "scale(1)" : "scale(0.95)",
                        config: c.$W.stiff,
                        from: {
                            opacity: 0,
                            transform: "scale(0.95)"
                        }
                    });
                    return p ? (0, n.jsxs)("header", {
                        className: (0, l.A)(h, r || I.mainBackground, "text-left relative z-50", {
                            "backdrop-blur": g.isNewVersion
                        }),
                        children: [(0, n.jsx)(m.A, {}), (0, n.jsx)("div", {
                            className: "container",
                            children: (0, n.jsx)("div", {
                                className: "flex items-center h-14 sm:h-20 lg:h-24",
                                children: (0, n.jsx)(eA, {})
                            })
                        })]
                    }) : (0, n.jsxs)(n.Fragment, {
                        children: [g.title && (0, n.jsx)(a.bV, {
                            openGraph: !!g.ogImg && {
                                images: [{
                                    url: g.ogImg,
                                    width: 1200,
                                    height: 630,
                                    alt: "Og Image Alt",
                                    type: "image/jpeg"
                                }]
                            },
                            ...g
                        }), (0, n.jsxs)("header", {
                            className: (0, l.A)(h, r || I.mainBackground, "text-left relative z-50", {
                                "bg-offpurple/20 backdrop-blur-[6px] md:backdrop-blur-0 md:bg-transparent": g.isNewVersion
                            }),
                            children: [g.isNewVersion && s && (0, n.jsx)("hr", {
                                style: {
                                    backgroundImage: "linear-gradient(270deg, rgba(255, 255, 255, 0.00) 0%, #FFF 52.07%, rgba(255, 255, 255, 0.00) 100%)"
                                },
                                className: "absolute bottom-0 w-full h-px -translate-x-1/2 border-0 opacity-10 left-1/2"
                            }), (0, n.jsx)(m.A, {}), (0, n.jsx)("div", {
                                children: y && g.AnnouncementBannerComponent ? (0, n.jsx)(g.AnnouncementBannerComponent, { ...y
                                }) : null
                            }), i && (0, n.jsx)(b, {}), (0, n.jsx)("div", {
                                className: "container",
                                children: (0, n.jsxs)("div", {
                                    className: (0, l.A)("flex items-center lg:relative lg:justify-between h-14", g.isNewVersion ? "lg:h-18" : "lg:h-24"),
                                    children: [(0, n.jsxs)("div", {
                                        className: "flex justify-between w-full lg:w-auto lg:relative lg:z-10",
                                        children: [(0, n.jsx)("div", {
                                            className: "flex items-center",
                                            children: (0, n.jsx)(eA, {
                                                color: I.logo
                                            })
                                        }), (0, n.jsx)(eI, {
                                            onClick: N,
                                            color: I.logo
                                        })]
                                    }), (0, n.jsx)(c.CS.div, {
                                        className: (0, l.A)("opacity-0 lg:opacity-100 absolute lg:static", f && A ? "pointer-events-auto" : "pointer-events-none lg:pointer-events-auto", {
                                            "inset-0 m-3 z-40 origin-top-right transform scale-100": A
                                        }),
                                        style: f ? R : null,
                                        children: (0, n.jsxs)("div", {
                                            className: (0, l.A)({
                                                ["".concat(I.background, " shadow-lg rounded-lg overflow-hidden")]: A
                                            }),
                                            children: [A && (0, n.jsx)("div", {
                                                className: (0, l.A)({
                                                    [" right-4 z-10 top-4 flex items-center justify-center w-6 h-6 ".concat(I.closeButton.background, " rounded-full cursor-pointer absolute")]: A
                                                }),
                                                onClick: N,
                                                children: (0, n.jsxs)("svg", {
                                                    width: "8",
                                                    height: "8",
                                                    viewBox: "0 0 12 12",
                                                    children: [(0, n.jsx)("rect", {
                                                        width: "15.3125",
                                                        height: "1.48871",
                                                        transform: "matrix(0.701055 -0.713108 0.701055 0.713108 0 10.9385)",
                                                        fill: I.closeButton.cross
                                                    }), (0, n.jsx)("rect", {
                                                        width: "15.3125",
                                                        height: "1.48871",
                                                        transform: "matrix(0.701055 0.713108 -0.701055 0.713108 1.26514 0)",
                                                        fill: I.closeButton.cross
                                                    })]
                                                })
                                            }), (0, n.jsx)("div", {
                                                className: "z-auto hidden -translate-y-1/2 top-1/2 lg:absolute lg:left-0 lg:right-0 lg:justify-center lg:items-center lg:flex",
                                                children: (0, n.jsx)(e_, {
                                                    theme: I,
                                                    duration: 300
                                                })
                                            }), (0, n.jsx)("div", {
                                                className: "z-auto p-4 lg:hidden",
                                                children: (0, n.jsx)(ek, {
                                                    theme: I,
                                                    navResponsive: A
                                                })
                                            }), (0, n.jsx)("nav", {
                                                className: "".concat(I.dropdown.backgroundBottomMobile, " lg:bg-transparent text-center lg:text-left list-none lg:flex py-2 lg:py-0 overflow-hidden md:overflow-visible"),
                                                children: (0, n.jsxs)("ul", {
                                                    className: "flex items-center justify-center py-0 text-center list-none -translate-x-2 bg-transparent gap-x-6 md:-translate-x-0 md:gap-x-0 md:grid md:grid-cols-2 justify-items-center lg:flex lg:text-left",
                                                    children: [g.isNewVersion ? (0, n.jsx)("li", {
                                                        className: "md:mr-[14px]",
                                                        children: (0, n.jsx)(d.B, {
                                                            href: "/demo",
                                                            size: A ? "small" : "medium",
                                                            children: "Book a Demo"
                                                        })
                                                    }) : (0, n.jsx)(_, {
                                                        title: "Book a Demo",
                                                        href: "/demo",
                                                        color: I.logo
                                                    }), (0, n.jsx)(_, {
                                                        title: "Log In",
                                                        href: u || (() => {
                                                            switch (null == k ? void 0 : k.asPath) {
                                                                case "/nucleus":
                                                                    return "https://dashboard.scale.com/login?redirect_url=nucleus";
                                                                case "/studio":
                                                                    return "https://dashboard.scale.com/signup?product=studio";
                                                                case "/lex":
                                                                    return "https://dashboard.scale.com/signup?product=rapid&utm_medium=lex-podcast&utm_source=podcast&utm_campaign=acquisition-rapid-lex-podcast&utm_content=lex&referral_code=lex";
                                                                default:
                                                                    return "https://dashboard.scale.com/login"
                                                            }
                                                        })(),
                                                        color: I.logo
                                                    })]
                                                })
                                            })]
                                        })
                                    })]
                                })
                            })]
                        })]
                    })
                },
                eA = () => (0, n.jsx)("div", {
                    className: "h-5 -mt-1",
                    children: (0, n.jsxs)(i(), {
                        href: "/",
                        "aria-label": "Scale",
                        children: [(0, n.jsx)("h2", {
                            className: "sr-only",
                            children: "Scale AI logo"
                        }), (0, n.jsx)(u(), {
                            src: "/static/Scale AI logo.svg",
                            alt: "Scale AI logo",
                            width: 63,
                            height: 20,
                            priority: !0
                        })]
                    })
                }),
                eI = e => {
                    let {
                        onClick: t,
                        color: r
                    } = e;
                    return (0, n.jsx)("div", {
                        className: "flex items-center cursor-pointer lg:hidden",
                        onClick: t,
                        children: (0, n.jsxs)("svg", {
                            className: (0, l.A)("w-6 h-auto fill-current", r),
                            viewBox: "0 0 24 12",
                            children: [(0, n.jsx)("rect", {
                                width: "24",
                                height: "2"
                            }), (0, n.jsx)("rect", {
                                y: "5",
                                width: "24",
                                height: "2"
                            }), (0, n.jsx)("rect", {
                                y: "10",
                                width: "24",
                                height: "2"
                            })]
                        })
                    })
                };
            eC.defaultProps = {
                demoMode: !1,
                theme: "dark",
                border: !0,
                videoOverlay: !1
            };
            let eR = eC
        },
        31938: e => {
            e.exports = {
                "hs-form": "form-content_hs-form__nc3n2",
                "form-columns-2": "form-content_form-columns-2__7UV2J",
                field: "form-content_field__1EGOJ",
                "hs-fieldtype-intl-phone": "form-content_hs-fieldtype-intl-phone__CfCEG",
                "hs-input": "form-content_hs-input__ib3Qv",
                "hs-form-required": "form-content_hs-form-required__0WbH0",
                "hs-form-checkbox-display": "form-content_hs-form-checkbox-display__hzUHx",
                "hs-form-radio-display": "form-content_hs-form-radio-display__khxtN",
                hs_error_rollup: "form-content_hs_error_rollup__YU_ZF",
                "hs-error-msgs": "form-content_hs-error-msgs__J9m_b",
                "hs-error-msg": "form-content_hs-error-msg__54ETs",
                form__submitted: "form-content_form__submitted__qAIy1",
                form__wrapper: "form-content_form__wrapper__l65tO",
                form__wrapper__modal: "form-content_form__wrapper__modal__h8j_o",
                formContainer: "form-content_formContainer__lCoid",
                form__wrapper__style: "form-content_form__wrapper__style__CPUFn"
            }
        },
        36721: (e, t, r) => {
            "use strict";
            r.d(t, {
                Q: () => s,
                e: () => o
            });
            let n = r(45240),
                o = {
                    theme: "light",
                    background: "bg-white",
                    mainBackground: "bg-white",
                    logo: "text-black",
                    dropdown: {
                        background: "bg-white",
                        shadow: "#F1F5F9",
                        backgroundSolutions: "bg-neutral-100",
                        backgroundBottomMobile: "bg-neutral-200",
                        border: "border-neutral-200",
                        title: "text-neutral-600",
                        items: {
                            icon: "bg-neutral-400",
                            title: "text-black",
                            text: "text-neutral-400"
                        },
                        caret: {
                            background: "#ffffff",
                            border: "#F1F5F9"
                        }
                    },
                    closeButton: {
                        cross: n.black,
                        background: "bg-blue-neutral-200"
                    },
                    rapid: {
                        background: "bg-white",
                        text: "text-black",
                        gradient: !0
                    },
                    labeled: "bg-black text-white"
                },
                s = {
                    theme: "dark",
                    background: "bg-black",
                    mainBackground: "bg-black",
                    logo: "text-white",
                    dropdown: {
                        background: "bg-neutral-950",
                        shadow: "bg-neutral-950",
                        backgroundSolutions: "bg-neutral-950",
                        backgroundBottomMobile: "bg-neutral-800",
                        border: "border-neutral-800",
                        title: "text-neutral-400",
                        items: {
                            icon: "bg-neutral-800",
                            title: "text-white",
                            text: "text-neutral-400"
                        },
                        caret: {
                            background: "#101010",
                            border: "#111"
                        }
                    },
                    closeButton: {
                        cross: n.white,
                        background: "bg-neutral-600"
                    },
                    rapid: {
                        background: "bg-neutral-900",
                        text: "text-white",
                        gradient: !0
                    },
                    labeled: "bg-white text-black"
                };
            n.white
        },
        37045: e => {
            e.exports = {
                dropdownItem: "DropdownItem_dropdownItem__iI2LA"
            }
        },
        41813: (e, t, r) => {
            "use strict";
            r.d(t, {
                B: () => p,
                X: () => m
            });
            var n = r(37876),
                o = r(14232),
                s = r(69241),
                i = r(48230),
                a = r.n(i),
                l = r(69518),
                c = r(83882),
                d = r.n(c);
            let m = o.forwardRef((e, t) => {
                let {
                    children: r,
                    className: o,
                    color: i,
                    size: a,
                    ...l
                } = e;
                return (0, n.jsx)("button", { ...l,
                    type: "button",
                    ref: t,
                    style: {
                        WebkitTapHighlightColor: "transparent"
                    },
                    className: (0, s.A)(o, "transparent" === i && "text-[#F4F0FF] hover:text-white transition-colors duration-300 py-2 font-medium whitespace-nowrap text-sm leading-5", "relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px]"),
                    children: (0, n.jsx)(x, {
                        color: i,
                        size: a,
                        children: r
                    })
                })
            });
            m.displayName = "NewButton";
            let p = o.forwardRef((e, t) => {
                let {
                    children: r,
                    className: o,
                    color: i,
                    size: l,
                    href: c,
                    ...d
                } = e;
                return (0, n.jsx)(a(), { ...d,
                    href: null != c ? c : "#",
                    ref: t,
                    style: {
                        WebkitTapHighlightColor: "transparent"
                    },
                    className: (0, s.A)("transparent" === i && "text-[#F4F0FF] hover:text-white transition-colors duration-300 py-2 font-medium whitespace-nowrap text-sm leading-5 group", "relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px] inline-block", o),
                    children: (0, n.jsx)(x, {
                        color: i,
                        size: l,
                        children: r
                    })
                })
            });
            p.displayName = "NewButtonLink";
            let u = (0, l.F)((0, s.A)(d()["button--primary"], "font-medium justify-center flex flex-nowrap whitespace-nowrap transition-translate duration-300 cursor-pointer group items-center h-full group leading-[150%]"), {
                    variants: {
                        color: {
                            purple: d()["button--purple"],
                            pink: d()["button--pink"],
                            transparent: ""
                        },
                        size: {
                            small: "text-xs sm:text-sm px-3 py-1",
                            medium: "text-sm px-[30px] py-[14px]"
                        }
                    },
                    defaultVariants: {
                        color: "purple",
                        size: "medium"
                    }
                }),
                x = e => {
                    let {
                        children: t,
                        color: r,
                        size: o
                    } = e;
                    return "transparent" !== r ? (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsxs)("div", {
                            className: u({
                                color: r,
                                size: o
                            }),
                            children: [t, (0, n.jsx)("span", {
                                className: "inline-block ml-1 font-normal duration-300 w-fit transition-translate group-hover:translate-x-1 font-unicode",
                                children: "→"
                            })]
                        }), (0, n.jsx)("span", {
                            className: (0, s.A)("after:content-[''] after:inline-block absolute inset-0 after:inset-0 after:absolute select-none pointer-events-none after:rounded-[11px] rounded-[11px] shadow-[inset_0_0_0_1px_rgba(255,255,255,1)]", "pink" === r ? "after:shadow-[inset_0_0_0_1px_rgba(200,139,196,0.4)]" : "after:shadow-[inset_0_0_0_1px_rgba(105,57,193,0.4)]")
                        })]
                    }) : (0, n.jsxs)(n.Fragment, {
                        children: [t, (0, n.jsx)("span", {
                            className: "inline-block ml-1 font-normal duration-300 w-fit transition-translate group-hover:translate-x-1 font-unicode",
                            children: "→"
                        })]
                    })
                }
        },
        50881: e => {
            e.exports = {
                wrapper: "video_wrapper__Jt8GI",
                "video-position": "video_video-position__sOFwd",
                "play-button": "video_play-button__yYB5Z",
                "photo-wrapper": "video_photo-wrapper__xYOa4",
                "play-trap": "video_play-trap__bfGJJ",
                animate: "video_animate__iEmvV",
                "black-button": "video_black-button__SZcbU",
                "video-container": "video_video-container__l5Laj",
                photo: "video_photo__yany9",
                fixed: "video_fixed__Q6M_9",
                fadeInVideo: "video_fadeInVideo__zR6Pl"
            }
        },
        51300: (e, t, r) => {
            "use strict";
            r.d(t, {
                y: () => o
            });
            var n = r(89099);
            let o = () => {
                try {
                    return (0, n.useRouter)()
                } catch (e) {
                    return null
                }
            }
        },
        54578: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => o
            });
            var n = r(37876);
            r(14232);
            let o = e => (0, n.jsx)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                ...e,
                children: (0, n.jsx)("path", {
                    d: "M24.147 12.073C24.147 5.405 18.74 0 12.073 0S0 5.405 0 12.073C0 18.1 4.415 23.094 10.187 24v-8.437H7.12v-3.49h3.066v-2.66c0-3.025 1.802-4.697 4.56-4.697 1.32 0 2.703.236 2.703.236v2.971h-1.523c-1.5 0-1.967.93-1.967 1.887v2.263h3.348l-.535 3.49H13.96V24c5.772-.906 10.187-5.9 10.187-11.927z"
                })
            })
        },
        67405: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => o
            });
            var n = r(37876);
            r(14232);
            let o = e => (0, n.jsx)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                role: "img",
                ...e,
                children: (0, n.jsx)("path", {
                    d: "M18.205 2.25h3.308l-7.227 8.26 8.502 11.24H16.13l-5.214-6.817L4.95 21.75H1.64l7.73-8.835L1.215 2.25H8.04l4.713 6.231 5.45-6.231h.002zm-1.16 17.52h1.832L7.045 4.126H5.078L17.044 19.77z"
                })
            })
        },
        70519: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => w
            });
            var n = r(37876);
            r(14232);
            var o = r(69241),
                s = r(48230),
                i = r.n(s),
                a = r(67405),
                l = r(54578),
                c = r(7576);
            let d = {
                    textColor: "text-neutral-400",
                    textHoverColor: "text-white",
                    borderColor: "border-neutral-800"
                },
                m = {
                    borderColor: "border-neutral-200",
                    textColor: "text-black",
                    textHoverColor: "text-grey-800"
                },
                p = [{
                    slug: "/data-engine",
                    name: "Scale Data Engine"
                }, {
                    slug: "/genai-platform",
                    name: "Scale GenAI Platform"
                }, {
                    slug: "/donovan",
                    name: "Scale Donovan"
                }],
                u = [{
                    slug: "/defense",
                    name: "Defense"
                }, {
                    slug: "/federal",
                    name: "Federal"
                }, {
                    slug: "/public-sector",
                    name: "Public Sector"
                }],
                x = [{
                    slug: "/about",
                    name: "About"
                }, {
                    slug: "/careers",
                    name: "Careers"
                }, {
                    slug: "/security",
                    name: "Security"
                }, {
                    slug: "/legal/terms",
                    name: "Terms"
                }, {
                    slug: "/legal/privacy",
                    name: "Privacy"
                }, {
                    slug: "/careers/new-grad/strategic-projects",
                    name: "SPL Program 2026"
                }],
                h = [{
                    slug: "/blog",
                    name: "Blog"
                }, {
                    slug: "/contact-us",
                    name: "Contact Us"
                }, {
                    slug: "/customers",
                    name: "Customers"
                }, {
                    slug: "/events",
                    name: "Events"
                }, {
                    slug: "/open-av-datasets",
                    name: "Open Datasets"
                }, {
                    slug: "/docs",
                    name: "Documentation"
                }, {
                    slug: "/guides",
                    name: "Guides"
                }, {
                    slug: "https://exchange.scale.com/",
                    name: "Community"
                }, {
                    slug: "/ai-readiness-report",
                    name: "AI Readiness Report 2024"
                }, {
                    slug: "/research/mhj",
                    name: "Research"
                }],
                g = [{
                    slug: "/guides/data-labeling-annotation-guide",
                    name: "Data Labeling"
                }, {
                    slug: "/guides/model-training-building",
                    name: "ML Model Training"
                }, {
                    slug: "/guides/diffusion-models-guide",
                    name: "Diffusion Models"
                }, {
                    slug: "/guides/ai-for-ecommerce",
                    name: "Guide to AI for eCommerce"
                }, {
                    slug: "/guides/computer-vision",
                    name: "Computer Vision Applications"
                }, {
                    slug: "/guides/large-language-models",
                    name: "Large Language Models"
                }],
                f = e => "string" == typeof e ? "dark" === e ? d : m : e,
                v = e => {
                    let {
                        theme: t,
                        border: r,
                        guides: s = g,
                        className: d
                    } = e, m = f(t);
                    return (0, n.jsx)("footer", {
                        className: (0, o.A)({
                            ["".concat(m.borderColor, " border-t")]: r
                        }, d),
                        children: (0, n.jsxs)("div", {
                            className: "container pt-12 md:pt-20 md:pb-20",
                            children: [(0, n.jsx)("nav", {
                                children: (0, n.jsxs)("ul", {
                                    className: "grid grid-cols-2 gap-y-2 gap-x-10 md:gap-10 xl:gap-0 md:grid-cols-3 xl:justify-between xl:flex xl:flex-wrap",
                                    children: [(0, n.jsx)(b, {
                                        title: "Products",
                                        items: p,
                                        textColor: m.textColor,
                                        textHoverColor: m.textHoverColor,
                                        width: "w-1/2",
                                        children: (0, n.jsx)(b, {
                                            title: "Government",
                                            items: u,
                                            textColor: m.textColor,
                                            textHoverColor: m.textHoverColor,
                                            width: "w-1/2",
                                            marginTop: !0
                                        })
                                    }), (0, n.jsx)(b, {
                                        title: "Company",
                                        items: x,
                                        textColor: m.textColor,
                                        textHoverColor: m.textHoverColor,
                                        width: "w-1/2"
                                    }), (0, n.jsx)(b, {
                                        title: "Resources",
                                        items: h,
                                        textColor: m.textColor,
                                        textHoverColor: m.textHoverColor,
                                        width: "w-1/2"
                                    }), (0, n.jsx)(b, {
                                        title: "Guides",
                                        items: s,
                                        textColor: m.textColor,
                                        textHoverColor: m.textHoverColor,
                                        width: "w-1/2"
                                    }), (0, n.jsx)(b, {
                                        title: "Follow Us",
                                        textColor: m.textColor,
                                        textHoverColor: m.textHoverColor,
                                        width: "w-1/2",
                                        children: (0, n.jsxs)("li", {
                                            className: "flex gap-3 mt-8 ".concat(m.textColor),
                                            children: [(0, n.jsx)(i(), {
                                                href: "https://x.com/scale_ai",
                                                "aria-label": "Twitter",
                                                children: (0, n.jsx)(a.A, {
                                                    className: "w-5 h-5 duration-300 ease-in-out fill-current transition-color hover:".concat(m.textHoverColor)
                                                })
                                            }), (0, n.jsx)(i(), {
                                                href: "https://www.facebook.com/scaleapi",
                                                "aria-label": "Facebook",
                                                children: (0, n.jsx)(l.A, {
                                                    className: "w-5 h-5 duration-300 ease-in-out fill-current transition-color hover:".concat(m.textHoverColor)
                                                })
                                            }), (0, n.jsx)(i(), {
                                                href: "https://www.linkedin.com/company/scaleai",
                                                "aria-label": "LinkedIn",
                                                children: (0, n.jsx)(c.A, {
                                                    className: "w-5 h-5 duration-300 ease-in-out fill-current transition-color hover:".concat(m.textHoverColor)
                                                })
                                            })]
                                        })
                                    })]
                                })
                            }), (0, n.jsxs)("div", {
                                className: "flex text-xs md:text-sm  justify-between flex-col md:flex-row pt-6 md:mt-12 pb-12 ".concat(m.borderColor, " border-t"),
                                children: [(0, n.jsxs)("span", {
                                    className: "".concat(m.textColor),
                                    children: ["Copyright \xa9 ", new Date().getFullYear(), " Scale AI, Inc. All rights reserved."]
                                }), (0, n.jsxs)("span", {
                                    className: "mt-4 md:mt-0 ".concat(m.textColor),
                                    children: [(0, n.jsx)(i(), {
                                        href: "/legal/[slug]",
                                        as: "/legal/terms",
                                        className: "".concat(m.textColor, " font-normal"),
                                        children: "Terms of Use"
                                    }), " ", "&", " ", (0, n.jsx)(i(), {
                                        href: "/legal/[slug]",
                                        as: "/legal/privacy",
                                        className: "".concat(m.textColor, " font-normal"),
                                        children: "Privacy Policy"
                                    })]
                                })]
                            })]
                        })
                    })
                };
            v.defaultProps = {
                icon: "/static/images/icon.svg",
                theme: "dark"
            };
            let b = e => {
                    let {
                        title: t,
                        items: r,
                        children: s,
                        textColor: a,
                        textHoverColor: l,
                        marginTop: c
                    } = e;
                    return (0, n.jsxs)("li", {
                        className: (0, o.A)("mb-8 md:w-auto md:mb-0", {
                            "mt-8 mb-0": c
                        }),
                        children: [(0, n.jsx)("h2", {
                            className: "".concat(a, " text-xs sm:text-sm font-medium mb-4 md:mb-6 uppercase tracking-widest"),
                            children: t
                        }), (0, n.jsxs)("ul", {
                            children: [r && r.map(e => {
                                var t, r, o;
                                return (0, n.jsx)("li", {
                                    className: "flex mb-3 text-xs md:text-sm md:mb-3",
                                    children: (0, n.jsx)(i(), {
                                        href: (null == e || null == (t = e.data) ? void 0 : t.url) || e.slug,
                                        className: "font-normal ".concat(a, " hover:").concat(l),
                                        children: (null == e || null == (r = e.data) ? void 0 : r.shortTitle) || e.name
                                    })
                                }, (null == e || null == (o = e.data) ? void 0 : o.url) || e.slug)
                            }), s]
                        })]
                    })
                },
                w = v
        },
        82009: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => c
            });
            var n = r(37876),
                o = r(48230),
                s = r.n(o),
                i = r(69241);
            let a = e => {
                    let {
                        href: t,
                        openInNewTab: r = !1,
                        text: o,
                        theme: a = "dark",
                        dir: c = "left"
                    } = e, d = "left" === c;
                    return (0, n.jsxs)(s(), {
                        href: t,
                        className: (0, i.A)("group", l[a]),
                        target: r ? "_blank" : "_self",
                        children: [(0, n.jsx)("span", {
                            className: "font-medium",
                            children: o
                        }), " ", (0, n.jsx)("span", {
                            className: (0, i.A)("transition-transform duration-500 ease-out inline-block arrow font-unicode", d ? "group-hover:translate-x-1" : "group-hover:translate-y-1"),
                            children: d ? "→" : "↓"
                        })]
                    })
                },
                l = {
                    dark: "text-white",
                    light: "text-link"
                };
            a.defaultProps = {
                theme: "dark",
                href: "#",
                openInNewTab: !1
            };
            let c = a
        },
        83882: e => {
            e.exports = {
                "button--primary": "new-button_button--primary__EJ4AI",
                "button--purple": "new-button_button--purple__hhI2y",
                "button--pink": "new-button_button--pink__gdR3d"
            }
        },
        84674: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => o
            });
            var n = r(14232);
            let o = () => {
                let [e, t] = (0, n.useState)(!1), r = (0, n.useCallback)(() => t(e => !e), []), o = (0, n.useCallback)(() => t(!1), []), s = (0, n.useCallback)(() => () => t(!0), []);
                return {
                    isShowing: e,
                    setIsShowing: t,
                    toggle: r,
                    close: o,
                    open: s
                }
            }
        },
        93493: (e, t, r) => {
            "use strict";
            r.d(t, {
                V: () => i,
                m: () => a
            });
            var n = r(37876),
                o = r(14232);
            let s = o.createContext(void 0),
                i = e => {
                    let {
                        children: t,
                        ...r
                    } = e;
                    return (0, n.jsx)(s.Provider, {
                        value: {
                            banner: r
                        },
                        children: t
                    })
                },
                a = () => {
                    let e = o.useContext(s);
                    return !(null == e || e.banner), null == e ? void 0 : e.banner
                }
        },
        99757: (e, t, r) => {
            "use strict";
            let n;
            r.d(t, {
                A: () => x
            });
            var o = r(37876),
                s = r(94250),
                i = r.n(s),
                a = r(72323),
                l = r.n(a);
            r(14232);
            var c = r(16889),
                d = r(89099),
                m = r.n(d);
            let p = (0, c.A)();

            function u() {
                n ? (clearTimeout(n), n = null) : l().done()
            }
            m().onRouteChangeStart = e => p.emit("routeChangeStart", e), m().onRouteChangeComplete = e => p.emit("routeChangeComplete", e), m().onRouteChangeError = (e, t) => p.emit("routeChangeError", {
                err: e,
                url: t
            }), p.on("routeChangeStart", function() {
                n || (n = setTimeout(() => {
                    l().start(), n = null
                }, 1e3))
            }), p.on("routeChangeComplete", u), p.on("routeChangeError", u), l().configure({
                showSpinner: !1
            });
            let x = () => (0, o.jsx)(i(), {
                id: "9865718e4b5d306f",
                children: "#nprogress{pointer-events:none}#nprogress .bar{background:#69ba6d;position:fixed;z-index:100002;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0px;width:100px;height:100%;-webkit-box-shadow:0 0 10px#29d,0 0 5px#29d;-moz-box-shadow:0 0 10px#29d,0 0 5px#29d;box-shadow:0 0 10px#29d,0 0 5px#29d;opacity:1;-webkit-transform:rotate(3deg)translate(0px,-4px);-ms-transform:rotate(3deg)translate(0px,-4px);-moz-transform:rotate(3deg)translate(0px,-4px);-o-transform:rotate(3deg)translate(0px,-4px);transform:rotate(3deg)translate(0px,-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box;border:solid 2px transparent;border-top-color:#29d;border-left-color:#29d;-webkit-border-radius:50%;-moz-border-radius:50%;border-radius:50%;-webkit-animation:nprogress-spinner 400ms linear infinite;-moz-animation:nprogress-spinner 400ms linear infinite;-o-animation:nprogress-spinner 400ms linear infinite;animation:nprogress-spinner 400ms linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .spinner,.nprogress-custom-parent #nprogress .bar{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}100%{-webkit-transform:rotate(360deg)}}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}100%{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@-moz-keyframes nprogress-spinner{0%{-moz-transform:rotate(0deg);transform:rotate(0deg)}100%{-moz-transform:rotate(360deg);transform:rotate(360deg)}}@-o-keyframes nprogress-spinner{0%{-o-transform:rotate(0deg);transform:rotate(0deg)}100%{-o-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);-moz-transform:rotate(0deg);-o-transform:rotate(0deg);transform:rotate(0deg)}100%{-webkit-transform:rotate(360deg);-moz-transform:rotate(360deg);-o-transform:rotate(360deg);transform:rotate(360deg)}}"
            })
        }
    }
]);