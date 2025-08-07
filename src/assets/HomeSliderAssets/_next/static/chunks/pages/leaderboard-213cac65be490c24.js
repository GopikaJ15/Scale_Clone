(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6861], {
        13298: (r, e, n) => {
            "use strict";
            n.r(e), n.d(e, {
                __N_SSG: () => a,
                default: () => o
            });
            var _ = n(37876);
            n(14232);
            var t = n(8256),
                u = n(48463),
                a = !0;

            function o(r) {
                let {
                    categories: e,
                    colorConfig: n
                } = r;
                return (0, _.jsx)(u.w, {
                    categories: e,
                    colorConfig: n,
                    draft: !1
                })
            }
            o.getLayout = function(r) {
                return (0, _.jsx)(t.A, {
                    children: r
                })
            }
        },
        74513: (r, e, n) => {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/leaderboard", function() {
                return n(13298)
            }])
        }
    },
    r => {
        var e = e => r(r.s = e);
        r.O(0, [9886, 1791, 7086, 9528, 5824, 5716, 374, 914, 9042, 1886, 636, 6593, 8792], () => e(74513)), _N_E = r.O()
    }
]);