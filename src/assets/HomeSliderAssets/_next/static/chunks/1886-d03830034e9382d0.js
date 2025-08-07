(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1886], {
        3698: () => {},
        7080: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => m
            });
            var s = a(37876),
                r = a(14232),
                n = a(98477),
                l = a(69241),
                i = a(31938),
                o = a.n(i),
                d = a(17664),
                c = a.n(d);
            let m = e => {
                let {
                    isShowing: t,
                    hide: a,
                    children: i,
                    title: d,
                    hideCloseButton: m = !1,
                    contentClassName: p = ""
                } = e;
                (0, r.useEffect)(() => {
                    let e = e => {
                        "Escape" === e.key && a()
                    };
                    return t ? document.body.style.overflow = "hidden" : document.body.style.overflow = "", document.addEventListener("keydown", e), () => {
                        document.removeEventListener("keydown", e)
                    }
                }, [a, t]);
                let x = (0, r.useCallback)(e => {
                    e.target.closest("[data-modal]") || a()
                }, [a]);
                return t ? (0, s.jsx)(s.Fragment, {
                    children: (0, n.createPortal)((0, s.jsxs)(s.Fragment, {
                        children: [(0, s.jsx)("div", {
                            className: "".concat(c().modalOverlay, " bg-[#060606]/70 fixed w-screen h-screen inset-0"),
                            style: {
                                zIndex: 60
                            }
                        }), (0, s.jsx)("div", {
                            className: "".concat(c().modal, " w-full fixed inset-0 outline-none h-screen overflow-y-scroll sm:p-y-10"),
                            style: {
                                zIndex: 60
                            },
                            "aria-modal": !0,
                            "aria-hidden": !0,
                            tabIndex: -1,
                            role: "dialog",
                            onClick: x,
                            children: (0, s.jsx)("div", {
                                className: "relative z-40 flex items-center justify-center min-h-screen sm:py-6",
                                children: (0, s.jsxs)("div", {
                                    className: (0, l.A)("relative flex flex-col md:text-center bg-neutral-950 sm:min-h-[auto] rounded-2xl pb-8 sm:pb-0 ", o().form__wrapper__modal, p),
                                    "data-modal": !0,
                                    children: [(0, s.jsxs)("div", {
                                        className: (0, l.A)({
                                            "p-4 flex justify-between items-center": d
                                        }),
                                        children: [d && (0, s.jsx)("h3", {
                                            className: "text-2xl font-normal text-left text-white tracking-2",
                                            children: d
                                        }), (0, s.jsx)("button", {
                                            className: (0, l.A)("bg-white/20 w-6 h-6 rounded-full flex items-center justify-center", [{
                                                hidden: m
                                            }]),
                                            type: "button",
                                            "data-dismiss": "modal",
                                            "aria-label": "Close",
                                            onClick: a,
                                            children: (0, s.jsx)("span", {
                                                "aria-hidden": "true",
                                                children: (0, s.jsx)("svg", {
                                                    xmlns: "http://www.w3.org/2000/svg",
                                                    className: "w-[10px] h-[10px]",
                                                    fill: "none",
                                                    viewBox: "0 0 10 10",
                                                    children: (0, s.jsx)("path", {
                                                        fill: "white",
                                                        fillRule: "evenodd",
                                                        d: "M9.817 9.823a.625.625 0 0 1-.885 0L4.995 5.886 1.061 9.82a.626.626 0 0 1-.884-.884L4.11 5.002.177 1.069a.625.625 0 1 1 .885-.885l3.933 3.933L8.931.18a.625.625 0 0 1 .885.885L5.88 5.002l3.937 3.937a.625.625 0 0 1 0 .885Z",
                                                        clipRule: "evenodd"
                                                    })
                                                })
                                            })
                                        })]
                                    }), (0, s.jsx)("div", {
                                        className: (0, l.A)("h-auto px-4 pb-4 overflow-hidden text-gray-300", {
                                            "pt-4": m
                                        }),
                                        children: i
                                    })]
                                })
                            })
                        })]
                    }), document.body)
                }) : null
            }
        },
        8256: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => i
            });
            var s = a(37876),
                r = a(21379);

            function n(e) {
                let {
                    children: t,
                    ...a
                } = e;
                return (0, s.jsx)(r.N, { ...a,
                    children: t
                })
            }
            var l = a(67621);

            function i(e) {
                let {
                    children: t
                } = e;
                return (0, s.jsx)(n, {
                    attribute: "class",
                    defaultTheme: "dark",
                    enableSystem: !0,
                    disableTransitionOnChange: !0,
                    children: (0, s.jsx)(l.Bc, {
                        children: t
                    })
                })
            }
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
        23529: e => {
            e.exports = {
                "spinner-wrapper": "spinner_spinner-wrapper__0RvPt",
                center: "spinner_center__T7OL4",
                spinner: "spinner_spinner__IX1OF",
                sssm: "spinner_sssm__9sxU_",
                ssm: "spinner_ssm__An_JO",
                md: "spinner_md__VRV0D",
                lg: "spinner_lg__iqaA_",
                "spinner-fade": "spinner_spinner-fade__ulFUP"
            }
        },
        27757: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => c
            });
            var s = a(37876);
            a(14232);
            var r = a(69241),
                n = a(95062),
                l = a.n(n),
                i = a(23529),
                o = a.n(i);
            let d = e => {
                let {
                    center: t,
                    size: a
                } = e;
                return (0, s.jsx)("div", {
                    className: (0, r.A)(o().spinnerWrapper, t),
                    children: (0, s.jsxs)("div", {
                        className: (0, r.A)(o().spinner, a),
                        children: [(0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {}), (0, s.jsx)("div", {})]
                    })
                })
            };
            d.propTypes = {
                size: l().string,
                center: l().bool
            }, d.defaultProps = {
                size: "sm",
                center: !0
            };
            let c = d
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
        36869: (e, t, a) => {
            "use strict";

            function s(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return t ? "/draft/leaderboard/".concat(e, "?preview_mode=true") : "/leaderboard/".concat(e)
            }
            a.d(t, {
                c: () => s
            })
        },
        41813: (e, t, a) => {
            "use strict";
            a.d(t, {
                B: () => p,
                X: () => m
            });
            var s = a(37876),
                r = a(14232),
                n = a(69241),
                l = a(48230),
                i = a.n(l),
                o = a(69518),
                d = a(83882),
                c = a.n(d);
            let m = r.forwardRef((e, t) => {
                let {
                    children: a,
                    className: r,
                    color: l,
                    size: i,
                    ...o
                } = e;
                return (0, s.jsx)("button", { ...o,
                    type: "button",
                    ref: t,
                    style: {
                        WebkitTapHighlightColor: "transparent"
                    },
                    className: (0, n.A)(r, "transparent" === l && "text-[#F4F0FF] hover:text-white transition-colors duration-300 py-2 font-medium whitespace-nowrap text-sm leading-5", "relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px]"),
                    children: (0, s.jsx)(h, {
                        color: l,
                        size: i,
                        children: a
                    })
                })
            });
            m.displayName = "NewButton";
            let p = r.forwardRef((e, t) => {
                let {
                    children: a,
                    className: r,
                    color: l,
                    size: o,
                    href: d,
                    ...c
                } = e;
                return (0, s.jsx)(i(), { ...c,
                    href: null != d ? d : "#",
                    ref: t,
                    style: {
                        WebkitTapHighlightColor: "transparent"
                    },
                    className: (0, n.A)("transparent" === l && "text-[#F4F0FF] hover:text-white transition-colors duration-300 py-2 font-medium whitespace-nowrap text-sm leading-5 group", "relative focus-visible:outline outline-[rgba(255,255,255,0.64)] rounded-xl outline-offset-[3px] inline-block", r),
                    children: (0, s.jsx)(h, {
                        color: l,
                        size: o,
                        children: a
                    })
                })
            });
            p.displayName = "NewButtonLink";
            let x = (0, o.F)((0, n.A)(c()["button--primary"], "font-medium justify-center flex flex-nowrap whitespace-nowrap transition-translate duration-300 cursor-pointer group items-center h-full group leading-[150%]"), {
                    variants: {
                        color: {
                            purple: c()["button--purple"],
                            pink: c()["button--pink"],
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
                h = e => {
                    let {
                        children: t,
                        color: a,
                        size: r
                    } = e;
                    return "transparent" !== a ? (0, s.jsxs)(s.Fragment, {
                        children: [(0, s.jsxs)("div", {
                            className: x({
                                color: a,
                                size: r
                            }),
                            children: [t, (0, s.jsx)("span", {
                                className: "inline-block ml-1 font-normal duration-300 w-fit transition-translate group-hover:translate-x-1 font-unicode",
                                children: "→"
                            })]
                        }), (0, s.jsx)("span", {
                            className: (0, n.A)("after:content-[''] after:inline-block absolute inset-0 after:inset-0 after:absolute select-none pointer-events-none after:rounded-[11px] rounded-[11px] shadow-[inset_0_0_0_1px_rgba(255,255,255,1)]", "pink" === a ? "after:shadow-[inset_0_0_0_1px_rgba(200,139,196,0.4)]" : "after:shadow-[inset_0_0_0_1px_rgba(105,57,193,0.4)]")
                        })]
                    }) : (0, s.jsxs)(s.Fragment, {
                        children: [t, (0, s.jsx)("span", {
                            className: "inline-block ml-1 font-normal duration-300 w-fit transition-translate group-hover:translate-x-1 font-unicode",
                            children: "→"
                        })]
                    })
                }
        },
        48463: (e, t, a) => {
            "use strict";
            a.d(t, {
                w: () => R
            });
            var s = a(37876),
                r = a(14232),
                n = a(77328),
                l = a.n(n),
                i = a(86461),
                o = a(84037),
                d = a(48230),
                c = a.n(d),
                m = a(36869),
                p = a(89446);
            let x = e => {
                let {
                    item: t,
                    colorConfig: a,
                    draft: r
                } = e;
                return (0, s.jsx)(c(), {
                    href: "".concat((0, m.c)(t.id, r)),
                    className: "rounded-lg p-6 flex flex-col justify-between transition-all duration-300 \n    bg-[#1A1A1A]/80 hover:bg-[#2A2A2A]/80 group relative overflow-hidden",
                    children: (0, s.jsxs)("div", {
                        className: "flex flex-col justify-between h-full",
                        children: [(0, s.jsxs)("div", {
                            children: [(0, s.jsxs)("div", {
                                className: "flex gap-2 mb-2",
                                children: [t.Icon && (0, s.jsx)(t.Icon, {
                                    className: "w-5 h-5 mt-0.5 text-white/75"
                                }), t.Flag && (0, s.jsx)(t.Flag, {
                                    className: "w-5 h-5 mt-0.5 overflow-hidden rounded-[4px] filter grayscale transition-all duration-300 group-hover:filter-none"
                                }), (0, s.jsx)("span", {
                                    className: "text-base font-medium text-white transition-colors text-pretty",
                                    children: t.name
                                })]
                            }), (0, s.jsx)("span", {
                                className: "text-sm transition-colors text-zinc-400",
                                children: t.description
                            })]
                        }), (0, s.jsxs)("div", {
                            children: [t.scores && t.scores.length > 0 && (0, s.jsx)("div", {
                                className: "flex flex-col gap-3 mt-4 mb-4",
                                children: t.scores.slice(0, 3).map(e => {
                                    let t = { ...e,
                                        calibrationError: void 0
                                    };
                                    return (0, s.jsx)("div", {
                                        className: "transition-opacity duration-300 border-white/10",
                                        children: (0, s.jsx)(p.y, {
                                            entry: t,
                                            colorConfig: a
                                        })
                                    }, t.model)
                                })
                            }), (0, s.jsxs)("span", {
                                className: "text-[#a1a1aa] text-sm",
                                children: ["View Full Ranking ", (0, s.jsx)("span", {
                                    className: "font-unicode",
                                    children: "→"
                                })]
                            })]
                        })]
                    })
                }, t.name)
            };
            var h = a(54587),
                u = a.n(h),
                f = a(57312);
            let b = e => {
                let {
                    draft: t
                } = e;
                return (0, s.jsx)("header", {
                    className: "sticky top-0 z-30 w-full border-b bg-black/30 backdrop-blur-md border-white/10",
                    children: (0, s.jsxs)("div", {
                        className: "container flex items-center justify-between h-16",
                        children: [(0, s.jsxs)("div", {
                            className: "flex items-center gap-4",
                            children: [(0, s.jsx)(c(), {
                                href: "/",
                                children: (0, s.jsx)(u(), {
                                    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Frame%201723497217-r6fyGNxZOhJZviU7qnqC1FqRmKVCbu.png",
                                    alt: "Scale AI logo",
                                    width: 100,
                                    height: 24,
                                    className: "w-auto h-6 mb-[4px]"
                                })
                            }), (0, s.jsx)("div", {
                                className: "h-6 after:absolute after:h-6 after:w-px after:bg-white/15"
                            }), (0, s.jsx)(c(), {
                                href: (0, m.c)("", t),
                                children: (0, s.jsx)(u(), {
                                    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-yD5MrXt4Iuu2j415aJjDekOXw0BQbb.png",
                                    alt: "SEAL Logo",
                                    width: 100,
                                    height: 24,
                                    className: "w-auto h-[14px]"
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "flex items-center gap-4",
                            children: (0, s.jsx)(f.v, {})
                        })]
                    })
                })
            };
            var g = a(85674);
            let v = e => {
                let {
                    draft: t
                } = e;
                return (0, s.jsxs)("div", {
                    className: "relative",
                    children: [(0, s.jsxs)("div", {
                        className: "absolute inset-0 w-full h-full overflow-hidden",
                        children: [(0, s.jsx)("div", {
                            className: "absolute inset-0 z-10 bg-gradient-to-b from-black/50 to-black"
                        }), (0, s.jsxs)("video", {
                            autoPlay: !0,
                            muted: !0,
                            loop: !0,
                            playsInline: !0,
                            poster: "https://static.scale.com/uploads/6019a18f03a4ae003acb1113/Leaderboard.png",
                            className: "object-cover w-full h-full",
                            children: [(0, s.jsx)("source", {
                                src: "https://static.scale.com/uploads/6019a18f03a4ae003acb1113/Leaderboard-720p.webm",
                                type: "video/webm"
                            }), (0, s.jsx)("source", {
                                src: "https://static.scale.com/uploads/6019a18f03a4ae003acb1113/Leaderboard-720p.mp4",
                                type: "video/mp4"
                            })]
                        })]
                    }), (0, s.jsx)("div", {
                        className: "container relative z-20 py-20 md:py-[120px]",
                        children: (0, s.jsxs)("div", {
                            className: "flex flex-col items-start md:gap-20 lg:flex-row",
                            children: [(0, s.jsxs)("div", {
                                className: "flex flex-row items-start gap-6",
                                children: [(0, s.jsx)("div", {
                                    className: "h-[120px] md:h-[142px] w-[100px] md:w-[162px] md:mt-[10px]",
                                    children: (0, s.jsxs)("video", {
                                        autoPlay: !0,
                                        muted: !0,
                                        playsInline: !0,
                                        loop: !0,
                                        className: "h-auto w-full max-w-[100px] md:h-auto md:max-h-none md:max-w-[162px]",
                                        children: [(0, s.jsx)("source", {
                                            src: "https://model-eval-leaderboard-git-main-scaleai.vercel.app/assets/SEAL-Alpha-v2.mp4",
                                            type: "video/mp4;codecs=hvc1"
                                        }), (0, s.jsx)("source", {
                                            src: "https://model-eval-leaderboard-git-main-scaleai.vercel.app/assets/SEAL-Alpha-v2.webm",
                                            type: "video/webm"
                                        })]
                                    })
                                }), (0, s.jsxs)("div", {
                                    className: "flex-1 md:pt-[12px]",
                                    children: [(0, s.jsx)(u(), {
                                        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-yD5MrXt4Iuu2j415aJjDekOXw0BQbb.png",
                                        alt: "SEAL Logo",
                                        width: 153,
                                        height: 32,
                                        className: "object-contain w-auto h-6 md:h-8 md:mb-6"
                                    }), (0, s.jsx)("h1", {
                                        className: "text-4xl leading-[80px] tracking-tight sm:text-[68px] font-inter",
                                        children: "Leaderboards"
                                    })]
                                })]
                            }), (0, s.jsx)("div", {
                                children: (0, s.jsxs)("div", {
                                    className: "w-full",
                                    children: [(0, s.jsx)("p", {
                                        className: "mb-8 text-base text-zinc-300 font-inter md:text-[22px] text-pretty",
                                        children: "SEAL LLM Leaderboards evaluate frontier LLM capabilities. These leaderboards provide insight into models through robust datasets and precise criteria to benchmark the latest AI advancements."
                                    }), (0, s.jsx)(g.k, {
                                        buttons: [{
                                            href: "#frontier",
                                            children: "Start Exploring",
                                            color: "purple"
                                        }, {
                                            href: (0, m.c)("methodology", t),
                                            children: "Methodology",
                                            color: "pink"
                                        }]
                                    })]
                                })
                            })]
                        })
                    })]
                })
            };
            var j = a(94803),
                w = a(12080),
                _ = a(47297);
            let y = () => (0, s.jsx)("section", {
                className: "w-full py-20",
                children: (0, s.jsx)("div", {
                    className: "container",
                    children: (0, s.jsxs)("div", {
                        className: "grid w-full gap-8 md:grid-cols-3",
                        children: [(0, s.jsxs)("div", {
                            children: [(0, s.jsx)(j.A, {
                                className: "w-5 h-5 mb-4 text-[#FFB5BA]"
                            }), (0, s.jsx)("h3", {
                                className: "mb-3 text-base font-medium tracking-tight",
                                children: "Frontier AI Evaluations"
                            }), (0, s.jsx)("p", {
                                className: "text-sm leading-relaxed tracking-tight text-zinc-400",
                                children: "We conduct high-complexity evaluations to expose model failures, prevent benchmark saturation, and push model capabilities —while continuously evaluating the latest frontier models."
                            })]
                        }), (0, s.jsxs)("div", {
                            children: [(0, s.jsx)(w.A, {
                                className: "w-5 h-5 mb-4 text-[#B5E6FF]"
                            }), " ", (0, s.jsx)("h3", {
                                className: "mb-3 text-base font-medium tracking-tight",
                                children: "Scaling with Human Expertise"
                            }), (0, s.jsx)("p", {
                                className: "text-sm leading-relaxed tracking-tight text-zinc-400",
                                children: "Humans design complex evaluations and define precise criteria to assess models, while LLMs scale evaluations—ensuring efficiency and alignment with human judgment."
                            })]
                        }), (0, s.jsxs)("div", {
                            children: [(0, s.jsx)(_.A, {
                                className: "w-5 h-5 mb-4 text-[#B5FFD9]"
                            }), " ", (0, s.jsx)("h3", {
                                className: "mb-3 text-base font-medium tracking-tight",
                                children: "Robust Datasets"
                            }), (0, s.jsx)("p", {
                                className: "text-sm leading-relaxed tracking-tight text-zinc-400",
                                children: "Our leaderboards are built on carefully curated evaluation sets, combining private datasets to prevent overfitting and open-source datasets for broad benchmarking and comparability."
                            })]
                        })]
                    })
                })
            });
            var N = a(78572),
                k = a(25222),
                A = a(58020);
            let C = r.forwardRef((e, t) => {
                let {
                    className: a,
                    ...r
                } = e;
                return (0, s.jsx)(k.bL, {
                    className: (0, A.cn)("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", a),
                    ...r,
                    ref: t,
                    children: (0, s.jsx)(k.zi, {
                        className: (0, A.cn)("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0")
                    })
                })
            });
            C.displayName = k.bL.displayName;
            var I = a(59773);
            let S = (0, a(69518).F)("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"),
                F = r.forwardRef((e, t) => {
                    let {
                        className: a,
                        ...r
                    } = e;
                    return (0, s.jsx)(I.b, {
                        ref: t,
                        className: (0, A.cn)(S(), a),
                        ...r
                    })
                });
            F.displayName = I.b.displayName;
            var E = a(67621);
            let L = e => {
                    let {
                        showDeprecated: t,
                        toggleDeprecated: a,
                        deprecated: r,
                        colorConfig: n,
                        draft: l
                    } = e;
                    return (0, s.jsx)("section", {
                        id: "deprecated",
                        className: "w-full",
                        children: (0, s.jsxs)("div", {
                            className: "container",
                            children: [(0, s.jsxs)("div", {
                                className: "flex items-center justify-center w-full gap-2",
                                children: [(0, s.jsx)(C, {
                                    id: "show-deprecated",
                                    checked: t,
                                    onCheckedChange: a,
                                    className: "[&>span]:data-[state=unchecked]:bg-primary"
                                }), (0, s.jsx)(F, {
                                    htmlFor: "show-deprecated",
                                    className: "text-sm cursor-pointer",
                                    children: "Show Deprecated Leaderboards"
                                }), (0, s.jsx)(E.Bc, {
                                    children: (0, s.jsxs)(E.m_, {
                                        children: [(0, s.jsx)(E.k$, {
                                            asChild: !0,
                                            children: (0, s.jsx)("button", {
                                                type: "button",
                                                onClick: e => {
                                                    e.preventDefault(), e.stopPropagation()
                                                },
                                                className: "flex items-center",
                                                "aria-label": "Information about deprecated leaderboards",
                                                children: (0, s.jsx)("div", {
                                                    className: "flex items-center",
                                                    children: (0, s.jsx)(N.A, {
                                                        className: "w-4 h-4 text-zinc-400 hover:text-zinc-300"
                                                    })
                                                })
                                            })
                                        }), (0, s.jsx)(E.ZI, {
                                            side: "top",
                                            sideOffset: 5,
                                            className: "max-w-[calc(100vw-2rem)] w-[400px] z-50",
                                            children: (0, s.jsx)("p", {
                                                className: "text-sm text-balance",
                                                children: "As models advance, benchmarks must evolve. We're retiring the saturated legacy SEAL leaderboards and introducing new benchmarks targeting complex reasoning, robustness, and emerging AI capabilities."
                                            })
                                        })]
                                    })
                                })]
                            }), t && (0, s.jsx)("div", {
                                className: "grid grid-cols-1 gap-6 mt-12 sm:grid-cols-2 lg:grid-cols-3",
                                children: r.map(e => (0, s.jsx)(x, {
                                    item: e,
                                    colorConfig: n,
                                    draft: l
                                }, e.id))
                            })]
                        })
                    })
                },
                z = () => (0, s.jsx)("section", {
                    className: "w-full py-16",
                    children: (0, s.jsx)("div", {
                        className: "container",
                        children: (0, s.jsxs)("div", {
                            className: "bg-[#1A1A1A]/80 rounded-lg p-8 backdrop-blur-sm justify-center items-center flex flex-col",
                            children: [(0, s.jsx)("h3", {
                                className: "mb-4 text-2xl font-medium tracking-tight text-center font-inter",
                                children: "Run evaluations on frontier AI capabilities"
                            }), (0, s.jsxs)("p", {
                                className: "max-w-3xl mx-auto mb-4 text-sm leading-relaxed text-center text-zinc-300",
                                children: ["If you'd like to add your model to this leaderboard or a future version, please contact", " ", (0, s.jsx)("a", {
                                    href: "mailto:leaderboards@scale.com",
                                    className: "text-white underline transition-colors hover:text-zinc-300",
                                    children: "leaderboards@scale.com"
                                }), ". To ensure leaderboard integrity, we require that models can only be featured the FIRST TIME when an organization encounters the prompts."]
                            }), (0, s.jsx)(g.k, {
                                buttons: [{
                                    formId: "066ee34e-76d9-46cd-ad4d-b47ee39ee16a",
                                    children: "Evaluate your Model",
                                    color: "purple"
                                }]
                            })]
                        })
                    })
                }),
                M = () => (0, s.jsx)("footer", {
                    className: "w-full py-6 border-t border-white/10",
                    children: (0, s.jsxs)("div", {
                        className: "container flex flex-col items-center justify-between px-4 mx-auto sm:px-6 max-w-7xl sm:flex-row text-zinc-400",
                        children: [(0, s.jsx)("p", {
                            className: "mb-4 text-xs sm:mb-0",
                            children: "Copyright 2025 Scale Inc. All rights reserved."
                        }), (0, s.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [(0, s.jsx)("a", {
                                href: "#",
                                className: "text-xs transition-colors text-zinc-400 hover:text-white",
                                children: "Terms of Use"
                            }), (0, s.jsx)("span", {
                                children: "&"
                            }), (0, s.jsx)("a", {
                                href: "#",
                                className: "text-xs transition-colors text-zinc-400 hover:text-white",
                                children: "Privacy Policy"
                            })]
                        })]
                    })
                });
            var B = a(34181);

            function R(e) {
                let {
                    categories: t,
                    colorConfig: a,
                    draft: n
                } = e, {
                    initializeWithHomepageData: d
                } = (0, B.T)();
                (0, r.useEffect)(() => {
                    t && Array.isArray(t) && t.length > 0 && d(t)
                }, [t, d]);
                let c = e => {
                        let t = null,
                            a = null;
                        return e.icon && (e.icon in i && (t = i[e.icon]), e.icon in o && (a = o[e.icon])), { ...e,
                            Icon: t,
                            Flag: a,
                            keyword: e.keyword || ""
                        }
                    },
                    [m, p] = (0, r.useState)(!1),
                    h = t.filter(e => !e.isSinglePage && !e.deprecated).map(c),
                    u = t.filter(e => !e.isSinglePage && e.deprecated).map(c);
                return (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsxs)(l(), {
                        children: [(0, s.jsx)("title", {
                            children: "SEAL LLM Leaderboards: Expert-Driven Private Evaluations"
                        }), (0, s.jsx)("meta", {
                            name: "description",
                            content: "Explore the SEAL leaderboards for expert-driven, private, regularly updated LLM rankings and evaluations across domains like coding, instruction following and more!"
                        }), (0, s.jsx)("meta", {
                            property: "og:image",
                            content: "https://site-assets.plasmic.app/5a77999ecfed6c5959c8eafeedd6e33f.png"
                        }), (0, s.jsx)("meta", {
                            name: "viewport",
                            content: "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
                        }), (0, s.jsx)("meta", {
                            name: "twitter:image",
                            content: "https://site-assets.plasmic.app/5a77999ecfed6c5959c8eafeedd6e33f.png"
                        }), (0, s.jsx)("meta", {
                            name: "twitter:card",
                            content: "summary_large_image"
                        })]
                    }), (0, s.jsxs)("div", {
                        className: "min-h-screen text-xs text-white bg-black relative",
                        children: [(0, s.jsx)(b, {
                            draft: n
                        }), (0, s.jsxs)("div", {
                            children: [(0, s.jsx)(v, {
                                draft: n
                            }), (0, s.jsx)("section", {
                                id: "frontier",
                                className: "w-full scroll-m-16",
                                children: (0, s.jsx)("div", {
                                    className: "container",
                                    children: (0, s.jsx)("div", {
                                        className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
                                        children: h.map(e => (0, s.jsx)(x, {
                                            item: e,
                                            colorConfig: a,
                                            draft: n
                                        }, e.id))
                                    })
                                })
                            }), (0, s.jsx)(y, {}), (0, s.jsx)(L, {
                                showDeprecated: m,
                                toggleDeprecated: () => p(!m),
                                deprecated: u,
                                colorConfig: a,
                                draft: n
                            }), (0, s.jsx)(z, {}), (0, s.jsx)(M, {})]
                        })]
                    })]
                })
            }
        },
        51300: (e, t, a) => {
            "use strict";
            a.d(t, {
                y: () => r
            });
            var s = a(89099);
            let r = () => {
                try {
                    return (0, s.useRouter)()
                } catch (e) {
                    return null
                }
            }
        },
        57312: (e, t, a) => {
            "use strict";
            a.d(t, {
                v: () => c
            });
            var s = a(37876),
                r = a(14232),
                n = a(18847),
                l = a.n(n),
                i = a(79516);
            let o = () => ({
                    baseSettings: {
                        apiKey: "d3d9945ebcf7a9e2d6c2e395c6f5543ec7c8080979f4ad70",
                        primaryBrandColor: "#6a5df9",
                        colorMode: {
                            forcedColorMode: "dark"
                        },
                        theme: {
                            zIndex: {
                                overlay: 1e4
                            },
                            styles: [{
                                key: "custom-style",
                                type: "style",
                                value: "\n            .ikp-ai-chat-header {\n              padding-left: 1.25rem!important;\n              padding-right: 1.25rem!important;\n              padding-top: 0.75rem;\n              padding-bottom: 0.25rem;\n              height: 54px;\n              gap: 0.75rem;\n            }\n            .ikp-ai-chat-header__toolbar {\n              padding-left: 0!important;\n              padding-right: 0!important;\n              padding-top: 0;\n              padding-bottom: 0;\n            }\n            .ikp-modal__close {\n              max-width: 24px;\n            }\n            .ikp-ai-chat-message-wrapper, .ikp-ai-chat-footer {\n              padding-left: 1.25rem!important;\n              padding-right: 1.25rem!important;\n            }\n          "
                            }]
                        }
                    },
                    aiChatSettings: {
                        chatSubjectName: "Scale AI",
                        aiAssistantAvatar: "https://storage.googleapis.com/organization-image-assets/scale-botAvatarSrcUrl-1721851768571.svg",
                        getHelpOptions: [{
                            name: "Support",
                            action: {
                                type: "open_link",
                                url: "mailto:support@scale.com"
                            },
                            icon: {
                                builtIn: "IoMail"
                            }
                        }],
                        exampleQuestions: ["What is Humanity's Last Exam and how does it evaluate LLMs?", "How does the MASK leaderboard evaluate model honesty?", "What is the difference between MultiChallenge and EnigmaEval benchmarks?"]
                    },
                    searchSettings: {
                        placeholder: "Search Scale AI documentation...",
                        maxResults: 40,
                        debounceTimeMs: 300,
                        shouldOpenLinksInNewTab: !0,
                        tabs: ["All", "Publications", "GitHub"]
                    },
                    modalSettings: {}
                }),
                d = l()(() => Promise.all([a.e(6593), a.e(8748), a.e(8028), a.e(724), a.e(2909), a.e(4958)]).then(a.bind(a, 54958)).then(e => e.InkeepModalSearchAndChat), {
                    loadableGenerated: {
                        webpack: () => [null]
                    },
                    ssr: !1
                }),
                c = () => {
                    let [e, t] = (0, r.useState)(!1), [a, n] = (0, r.useState)(!1);
                    (0, r.useEffect)(() => {
                        n(!0);
                        let e = e => {
                            (e.metaKey || e.ctrlKey) && "k" === e.key && (e.preventDefault(), t(!0))
                        };
                        return document.addEventListener("keydown", e), () => {
                            document.removeEventListener("keydown", e)
                        }
                    }, []);
                    let {
                        baseSettings: l,
                        aiChatSettings: c,
                        searchSettings: m
                    } = o(), p = (0, r.useCallback)(e => {
                        t(e)
                    }, []);
                    return (0, s.jsxs)("div", {
                        children: [(0, s.jsxs)("button", {
                            type: "button",
                            onClick: () => t(!0),
                            className: "p-2 rounded-full hover:bg-zinc-800/50 transition-colors flex items-center gap-1",
                            "aria-label": "Search & Ask AI",
                            children: [(0, s.jsx)("span", {
                                className: "text-gray-400 text-[10px]",
                                children: "⌘K"
                            }), (0, s.jsx)(i.A, {
                                className: "w-6 h-6 text-gray-400"
                            })]
                        }), a && (0, s.jsx)(d, {
                            baseSettings: l,
                            modalSettings: {
                                isOpen: e,
                                onOpenChange: p
                            },
                            aiChatSettings: c,
                            searchSettings: m
                        })]
                    })
                }
        },
        58020: (e, t, a) => {
            "use strict";
            a.d(t, {
                cn: () => n
            });
            var s = a(69241),
                r = a(29573);

            function n() {
                for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                return (0, r.QP)((0, s.$)(t))
            }
        },
        67621: (e, t, a) => {
            "use strict";
            a.d(t, {
                Bc: () => i,
                ZI: () => c,
                k$: () => d,
                m_: () => o
            });
            var s = a(37876),
                r = a(14232),
                n = a(55824),
                l = a(58020);
            let i = n.Kq,
                o = n.bL,
                d = n.l9,
                c = r.forwardRef((e, t) => {
                    let {
                        className: a,
                        sideOffset: r = 4,
                        ...i
                    } = e;
                    return (0, s.jsx)(n.UC, {
                        ref: t,
                        sideOffset: r,
                        className: (0, l.cn)("z-50 overflow-hidden rounded-md border border-white/20 bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", a),
                        ...i
                    })
                });
            c.displayName = n.UC.displayName
        },
        78770: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => m
            });
            var s = a(37876);
            a(14232);
            var r = a(48230),
                n = a.n(r),
                l = a(69241);
            let i = e => {
                    let {
                        href: t,
                        onClick: a,
                        fullWidth: r = !1,
                        target: i = "",
                        typeButton: o,
                        ...c
                    } = e;
                    return a || o || c.isSubmit ? (0, s.jsx)("button", {
                        type: c.isSubmit ? "submit" : "button",
                        className: (0, l.A)("mx-auto inline-block", null == o ? void 0 : o.className, {
                            "md:w-full": r
                        }),
                        onClick: a,
                        id: null == o ? void 0 : o.id,
                        children: (0, s.jsx)(d, {
                            fullWidth: r,
                            ...c
                        })
                    }) : (0, s.jsx)(n(), {
                        href: t,
                        target: i,
                        className: (0, l.A)("mx-auto inline-block", {
                            "md:w-full ": r
                        }),
                        children: (0, s.jsx)(d, {
                            fullWidth: r,
                            ...c
                        })
                    })
                },
                o = e => (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsx)("span", {
                        className: "text underline-offset-2 hover:underline-offset-4 transition-all duration-[400ms]",
                        children: e
                    }), " ", (0, s.jsx)("span", {
                        className: "inline-block w-fit ml-1 font-normal transition-all duration-[400ms] transform group-hover:translate-x-1 font-unicode",
                        children: "→"
                    })]
                }),
                d = e => {
                    let {
                        text: t,
                        variant: a,
                        type: r,
                        size: n,
                        fullWidth: i,
                        hideArrow: d
                    } = e;
                    return (0, s.jsx)("div", {
                        className: (0, l.A)(c[r][a], {
                            small: "primary" === r ? "text-sm px-4 py-1 leading-6" : "text-sm py-1",
                            medium: "primary" === r ? "text-base px-4 py-2 leading-[150%]" : "text-base py-2"
                        }[n], "font-medium justify-center flex flex-nowrap rounded-full whitespace-nowrap transition-all duration-[400ms] cursor-pointer group items-center h-full group leading-[150%] hover:brightness-75", {
                            "md:w-full text-center": i
                        }),
                        children: d ? t : o(t)
                    })
                },
                c = {
                    primary: {
                        default: "text-white bg-scale-mauve hover:bg-[#A672A2]",
                        black: "text-white bg-black hover:brightne ss-75",
                        "black-transparent": "text-white bg-black/60 hover:bg-brightness-75",
                        "white-transparent": "text-white bg-white/20 hover:bg-white/30",
                        grayscale: "text-black bg-white hover:bg-[#FBFBFB]",
                        blue: "text-white bg-scale-periwinkle hover:bg-[#6B80D2]"
                    },
                    secondary: {
                        default: "text-white",
                        black: "text-black",
                        "black-transparent": "text-black",
                        "white-transparent": "text-white",
                        underlined: "[&>.text]:underline text-white !pl-0"
                    }
                };
            i.defaultProps = {
                text: "Get Started",
                href: "https://dashboard.scale.com/signup",
                type: "primary",
                variant: "default",
                size: "medium",
                hideArrow: !1,
                onClick: null,
                isSubmit: !1
            };
            let m = i
        },
        83882: e => {
            e.exports = {
                "button--primary": "new-button_button--primary__EJ4AI",
                "button--purple": "new-button_button--purple__hhI2y",
                "button--pink": "new-button_button--pink__gdR3d"
            }
        },
        85674: (e, t, a) => {
            "use strict";
            a.d(t, {
                k: () => o
            });
            var s = a(37876);
            a(14232);
            var r = a(95716),
                n = a(69241),
                l = a(96187),
                i = a(41813);
            let o = e => {
                let {
                    buttons: t = [],
                    variant: a = "purple",
                    className: o
                } = e;
                return (0, s.jsx)("div", {
                    className: (0, n.A)(o, "flex items-center", t.length > 1 && "gap-x-6"),
                    children: t.slice(0, 2).map((e, t) => (0 !== t && (e.color = "transparent"), "href" in e && e.href) ? (0, s.jsx)(i.B, { ...e,
                        color: 0 === t ? a : "transparent",
                        size: null == e ? void 0 : e.size,
                        children: e.children
                    }, t) : "hubspotUser" in e && e.hubspotUser ? (0, s.jsxs)(r.bL, {
                        children: [(0, s.jsx)(r.l9, {
                            asChild: !0,
                            children: (0, s.jsx)(i.X, { ...e,
                                children: e.children
                            })
                        }), (0, s.jsxs)(r.ZL, {
                            children: [(0, s.jsx)(r.hJ, {
                                className: "data-[state=open]:animate-overlayShow fixed bg-black bg-opacity-60 z-[998] inset-0"
                            }), (0, s.jsx)(r.UC, {
                                className: "data-[state=open]:animate-contentShow overflow-hidden fixed top-1/2 z-[999] left-1/2 max-h-[90vh] h-fit w-[90vw] max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-gray-950 pt-6 focus:outline-none",
                                children: (0, s.jsx)("iframe", {
                                    title: "hubspot",
                                    className: "w-full h-[680px]",
                                    src: "https://meetings.hubspot.com/".concat(e.hubspotUser, "?embed=true")
                                })
                            })]
                        })]
                    }) : "formId" in e && e.formId ? (0, s.jsx)(l.A, {
                        variant: "new",
                        formId: e.formId,
                        label: e.children,
                        size: null == e ? void 0 : e.size,
                        color: 0 === t ? a : "transparent"
                    }, t) : (console.error("Button doesn't have a href or hubspotUser or formId", e), null))
                })
            }
        },
        89446: (e, t, a) => {
            "use strict";
            a.d(t, {
                y: () => c
            });
            var s = a(37876),
                r = a(14232),
                n = a(67621),
                l = a(86739),
                i = a(69241);
            let o = () => ["rgb(147, 51, 234)", "rgb(236, 72, 153)", "rgb(234, 179, 8)", "rgb(34, 197, 94)", "rgb(14, 165, 233)", "rgb(239, 68, 68)", "rgb(168, 85, 247)"][Math.floor(7 * Math.random())],
                d = e => {
                    let {
                        message: t,
                        children: a
                    } = e, [i, o] = (0, r.useState)(!1);
                    return t ? (0, s.jsx)(n.Bc, {
                        delayDuration: 0,
                        children: (0, s.jsxs)(n.m_, {
                            open: i,
                            onOpenChange: o,
                            children: [(0, s.jsx)(n.k$, {
                                asChild: !0,
                                children: (0, s.jsx)("button", {
                                    type: "button",
                                    className: "overflow-hidden text-left cursor-pointer text-white/70 touch-manipulation",
                                    onClick: e => {
                                        e.preventDefault(), e.stopPropagation(), o(!0)
                                    },
                                    children: (0, s.jsxs)("div", {
                                        className: "flex gap-2 items-center",
                                        children: [a, (0, s.jsx)(l.A, {
                                            className: "flex-shrink-0 inline-block w-4 h-4 mt-[2px]"
                                        })]
                                    })
                                })
                            }), (0, s.jsx)(n.ZI, {
                                side: "top",
                                sideOffset: 5,
                                className: "max-w-[calc(100vw-2rem)] w-[400px] z-50",
                                children: (0, s.jsx)("p", {
                                    children: t
                                })
                            })]
                        })
                    }) : a
                };

            function c(e) {
                var t, a;
                let {
                    entry: r,
                    colorConfig: l
                } = e;
                return "Unknown model" === r.model ? null : (0, s.jsxs)("div", {
                    className: "flex gap-3",
                    children: [(0, s.jsx)("div", {
                        className: "flex flex-shrink-0 justify-center items-center w-10 h-10 text-gray-400 rounded-md bg-stone-800",
                        children: (0, s.jsx)("span", {
                            className: "text-sm",
                            children: r.rank
                        })
                    }), (0, s.jsxs)("div", {
                        className: "flex overflow-hidden flex-col flex-grow justify-between",
                        children: [(0, s.jsxs)("div", {
                            className: "flex items-center align-bottom pb-[2px] h-[22px] gap-x-2",
                            children: [(0, s.jsxs)(d, {
                                message: r.contaminationMessage,
                                children: [(0, s.jsx)("p", {
                                    className: (0, i.A)("text-sm overflow-hidden text-ellipsis whitespace-nowrap min-w-0", r.contaminationMessage ? "text-white/70" : "text-white"),
                                    title: r.model,
                                    children: r.model
                                }), r.isNew ? (0, s.jsx)("div", {
                                    className: "text-black text-[8px] px-[4px] font-bold leading-[16px] h-[16px] mt-[3px] bg-[#9CA3AF] rounded-[4px] tracking-widest",
                                    children: "NEW"
                                }) : null]
                            }), (0, s.jsxs)("p", {
                                className: "ml-auto text-xs text-nowrap space-x-1.5",
                                children: [(0, s.jsx)("span", {
                                    className: "text-white",
                                    children: r.score.toFixed(2)
                                }), (0, s.jsxs)("span", {
                                    className: "text-gray-400",
                                    children: ["\xb1", r.confidenceInterval_upper.toFixed(2)]
                                }), void 0 !== r.calibrationError && null !== r.calibrationError && (0, s.jsxs)("span", {
                                    className: "text-red-200",
                                    children: ["Calib Err:", " ", r.calibrationError % 1 == 0 ? r.calibrationError.toFixed(0) : r.calibrationError.toFixed(2)]
                                })]
                            })]
                        }), (0, s.jsx)(n.Bc, {
                            delayDuration: 300,
                            children: (0, s.jsxs)(n.m_, {
                                children: [(0, s.jsx)(n.k$, {
                                    className: "w-full",
                                    children: (0, s.jsxs)("div", {
                                        className: "relative h-[14px] overflow-hidden rounded-[4px] bg-white/10",
                                        children: [(0, s.jsx)("div", {
                                            className: "absolute top-0 left-0 h-full transition-all rounded-s-[4px] duration-1000",
                                            style: {
                                                width: "".concat((r.score / r.maxScore * 100).toFixed(2), "%"),
                                                backgroundColor: (t = r.company, (null == (a = l.find(e => e.code === t)) ? void 0 : a.color) || o())
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "absolute top-1/2 h-[2px] bg-white",
                                            style: {
                                                left: "".concat(Math.max(0, (r.score - r.confidenceInterval_upper) / r.maxScore * 100).toFixed(2), "%"),
                                                width: "".concat(Math.min(100, 2 * r.confidenceInterval_upper / r.maxScore * 100).toFixed(2), "%"),
                                                transform: "translateY(-50%)"
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "absolute h-2 w-[2px] bg-white",
                                            style: {
                                                left: "".concat(Math.max(0, (r.score - r.confidenceInterval_upper) / r.maxScore * 100).toFixed(2), "%"),
                                                top: "50%",
                                                transform: "translateY(-50%)"
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "absolute h-2 w-[2px] bg-white",
                                            style: {
                                                left: "".concat(Math.min(100, (r.score + r.confidenceInterval_upper) / r.maxScore * 100).toFixed(2), "%"),
                                                top: "50%",
                                                transform: "translateY(-50%)"
                                            }
                                        })]
                                    })
                                }), (0, s.jsxs)(n.ZI, {
                                    children: [(0, s.jsxs)("p", {
                                        children: ["Score: ", r.score, " \xb1 ", r.confidenceInterval_upper]
                                    }), (0, s.jsxs)("p", {
                                        children: ["Range: ", (r.score - r.confidenceInterval_upper).toFixed(2), " to", " ", (r.score + r.confidenceInterval_upper).toFixed(2)]
                                    })]
                                })]
                            })
                        })]
                    })]
                }, r.model)
            }
        },
        96187: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => h
            });
            var s = a(37876),
                r = a(14232),
                n = a(69241),
                l = a(99118),
                i = a(7080),
                o = a(78770),
                d = a(41813),
                c = a(51300),
                m = a(3698),
                p = a.n(m);
            let x = e => {
                let {
                    campaign: t,
                    label: a,
                    title: m,
                    formContainerCN: x,
                    formId: h,
                    theme: u,
                    themeColors: f,
                    type: b = "primary",
                    variant: g = "default",
                    size: v,
                    fullWidth: j,
                    color: w = "pink",
                    className: _
                } = e, y = (0, c.y)(), [N, k] = (0, r.useState)(!1), A = (0, r.useRef)();
                (0, r.useEffect)(() => {
                    "demo" === y.asPath.split("#")[1] && k(!0)
                }, [y]);
                let C = () => {
                    k(!N), t && (null == y || y.replace("".concat(y.pathname, "?utm_campaign=").concat(t)))
                };
                return (0, s.jsxs)("div", {
                    className: _,
                    children: ["new" === g ? (0, s.jsx)(d.X, {
                        onClick: C,
                        color: w,
                        children: a
                    }) : (0, s.jsx)(o.A, {
                        text: a,
                        theme: u,
                        size: v,
                        themeColors: f,
                        onClick: C,
                        type: b,
                        variant: g,
                        fullWidth: j
                    }), (0, s.jsx)(i.A, {
                        title: null != m ? m : a,
                        isShowing: N,
                        hide: () => k(!1),
                        contentClassName: "max-w-lg",
                        children: (0, s.jsx)("div", {
                            className: (0, n.A)(x, p().formModal),
                            ref: A,
                            children: (0, s.jsx)(l.A, {
                                portalId: "4823527",
                                formId: h,
                                formContainerCN: ".".concat(x)
                            })
                        })
                    })]
                })
            };
            x.defaultProps = {
                theme: "light",
                label: "Get Early Access",
                formId: "cd4ebc8d-46b4-4068-9ffe-a308d84d10ae",
                formContainerCN: "hubspot-subscribe",
                campaign: null
            };
            let h = x
        },
        99118: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => c
            });
            var s = a(37876),
                r = a(89444),
                n = a.n(r),
                l = a(14232),
                i = a(41813),
                o = a(27757);

            function d(e) {
                let [t, a] = (0, l.useState)(!1);
                return (0, l.useEffect)(() => {
                    let t = t => {
                        "hsFormCallback" === t.data.type && "onFormSubmitted" === t.data.eventName && t.data.id === e.formId && a(!0)
                    };
                    return window.addEventListener("message", t), () => {
                        window.removeEventListener("message", t)
                    }
                }, []), (0, s.jsxs)("div", {
                    className: "flex flex-col justify-start",
                    children: [(0, s.jsx)(n(), {
                        portalId: "4823527",
                        formId: e.formId,
                        target: ".".concat(e.formContainerCN),
                        cssRequired: "",
                        submitButtonClass: "hidden",
                        onReady: e.onReady,
                        loading: (0, s.jsx)(o.A, {
                            size: "lg"
                        })
                    }), !t && (0, s.jsx)(i.X, {
                        className: "w-fit",
                        onClick: () => {
                            var e;
                            null == (e = document.querySelector('div.hs-submit input[type="submit"]')) || e.click()
                        },
                        children: "Submit"
                    })]
                })
            }
            let c = d;
            d.defaultProps = {
                theme: "light",
                formId: "cd4ebc8d-46b4-4068-9ffe-a308d84d10ae",
                onReady: () => m(),
                formContainerCN: "hubspot-subscribe"
            };
            let m = () => {
                let e = {};
                try {
                    e = JSON.parse(window.localStorage.getItem("utm_params") || "{}"), Object.keys(e).forEach(t => {
                        let a = document.querySelector("input[name=".concat(t, "]"));
                        if (a) {
                            var s;
                            a.value = null != (s = e[t]) ? s : ""
                        }
                    })
                } catch (e) {}
            }
        }
    }
]);