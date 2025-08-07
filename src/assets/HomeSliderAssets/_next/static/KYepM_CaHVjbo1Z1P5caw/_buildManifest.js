self.__BUILD_MANIFEST = function(s, a, e, t, c, d, r, n, i, o, b, u, f, h, p, l, k, j, g, m, v, _, w, y, I, B, F, x, A, N, D, S, E, L, M, T, U, C, H, R, P, q, z, G, J, K, O, Q, V, W, X) {
    return {
        __rewrites: {
            afterFiles: [],
            beforeFiles: [{
                has: e,
                source: "/docs",
                destination: e
            }, {
                has: e,
                source: "/docs/sitemap.xml",
                destination: e
            }, {
                has: e,
                source: "/docs/genai-data-gallery",
                destination: e
            }, {
                has: e,
                source: "/docs/genai-data-gallery/:path*",
                destination: e
            }, {
                has: e,
                source: "/docs/genai-data-gallery/sitemap.xml",
                destination: e
            }, {
                has: e,
                source: "/docs/:path*",
                destination: e
            }, {
                has: e,
                source: "/research/j2/playground",
                destination: e
            }, {
                has: [{
                    type: "header",
                    key: "referer",
                    value: ".*/research/j2/playground.*"
                }],
                source: "/:path*",
                destination: e
            }, {
                has: e,
                source: "/blog",
                destination: "/blog/pages/0"
            }, {
                has: e,
                source: "/draft/blog",
                destination: "/draft/blog/pages/0"
            }, {
                has: e,
                source: "/research",
                destination: "/research/pages/0"
            }, {
                has: e,
                source: "/draft/research",
                destination: "/draft/research/pages/0"
            }, {
                has: e,
                source: "/sales",
                destination: "/demo"
            }],
            fallback: []
        },
        __routerFilterStatic: {
            numItems: 0,
            errorRate: 1e-4,
            numBits: 0,
            numHashes: P,
            bitArray: []
        },
        __routerFilterDynamic: {
            numItems: x,
            errorRate: 1e-4,
            numBits: x,
            numHashes: P,
            bitArray: []
        },
        "/404": [s, a, i, o, c, b, q, "static/chunks/pages/404-567c25d8f601251f.js"],
        "/_error": ["static/chunks/4989-7da60953b7c7df98.js", "static/chunks/pages/_error-8e7d8da7cf7183b3.js"],
        "/ai-readiness-report-2022": [t, f, m, s, a, d, r, h, p, j, v, _, w, "static/chunks/pages/ai-readiness-report-2022-b99f11fb0d31e854.js"],
        "/ai-readiness-report-2022/conclusion": [t, f, m, s, a, d, r, h, p, j, v, _, w, "static/chunks/pages/ai-readiness-report-2022/conclusion-c6359468be75e257.js"],
        "/ai-readiness-report-2022/data-best-practices": [t, f, m, s, a, d, r, h, p, j, v, _, w, "static/chunks/pages/ai-readiness-report-2022/data-best-practices-49d7fa17670d0796.js"],
        "/ai-readiness-report-2022/data-challenges": [t, f, m, s, a, d, r, h, p, j, v, _, w, "static/chunks/pages/ai-readiness-report-2022/data-challenges-4dabfdff74d7e320.js"],
        "/ai-readiness-report-2022/model-best-practices": [t, f, m, s, a, d, r, h, p, j, v, _, w, "static/chunks/pages/ai-readiness-report-2022/model-best-practices-20071e0ee70ff275.js"],
        "/ai-readiness-report-2022/model-challenges": [t, f, m, s, a, d, r, h, p, j, v, _, w, "static/chunks/pages/ai-readiness-report-2022/model-challenges-b0fd82fcd3a6dacc.js"],
        "/ai-readiness-report-2023": [f, "static/chunks/69b51223-fdb1420f158f1174.js", "static/chunks/4559568c-5c6ab7afe8e481d9.js", s, a, d, n, h, l, p, y, L, A, "static/chunks/6370-97948d4d8ce32471.js", "static/css/4f8ab3df2fcdf579.css", "static/chunks/pages/ai-readiness-report-2023-be92fd3aca77c148.js"],
        "/careers/[id]": [s, a, i, n, o, l, y, c, b, "static/css/f55b333f0c489e14.css", "static/chunks/pages/careers/[id]-2f7dfe112b103f41.js"],
        "/draft/leaderboard": [N, D, s, n, u, l, S, z, c, G, J, "static/chunks/pages/draft/leaderboard-bdbd3872e91ca896.js"],
        "/draft/leaderboard/[slug]": [N, D, s, n, u, k, l, I, S, K, O, "static/chunks/pages/draft/leaderboard/[slug]-5d2500f3e1d2f949.js"],
        "/draft/[[...page]]": [t, f, s, a, d, i, n, r, o, u, k, h, l, p, g, j, y, I, E, A, M, c, b, T, U, "static/chunks/pages/draft/[[...page]]-c8ac81dabbbc412d.js"],
        "/forbidden": ["static/chunks/pages/forbidden-e23af3666d3110a4.js"],
        "/leaderboard": [N, D, s, n, u, l, S, z, c, G, J, "static/chunks/pages/leaderboard-213cac65be490c24.js"],
        "/leaderboard/[slug]": [N, D, s, n, u, k, l, I, S, K, O, "static/chunks/pages/leaderboard/[slug]-04f36346732efea5.js"],
        "/maintenance": [C, "static/chunks/pages/maintenance-7b540baa1d3da9a9.js"],
        "/og": [a, E, C, "static/chunks/pages/og-ac8cb35e7b63752e.js"],
        "/open-av-datasets": [t, s, a, d, i, n, r, o, u, k, l, g, y, c, b, B, F, "static/css/48f0f5e6f88f45fc.css", "static/chunks/pages/open-av-datasets-79ec836c35219ec8.js"],
        "/open-av-datasets/nuscenes": [t, s, a, d, i, n, r, o, u, k, g, C, c, b, B, F, H, "static/css/c5ba1625491b2924.css", "static/chunks/pages/open-av-datasets/nuscenes-600a5238ee035746.js"],
        "/open-av-datasets/oxford": [t, s, a, d, i, n, r, o, u, k, g, c, b, B, F, "static/css/ccc767159784144f.css", "static/chunks/pages/open-av-datasets/oxford-b9f00d24771492ea.js"],
        "/open-av-datasets/pandaset": [t, Q, s, a, d, i, n, r, o, u, k, g, L, c, b, B, F, H, V, "static/chunks/pages/open-av-datasets/pandaset-cf06c952df9b99b2.js"],
        "/open-av-datasets/waterloo": [t, Q, s, a, d, i, n, r, o, u, k, g, L, c, b, B, F, H, V, "static/chunks/pages/open-av-datasets/waterloo-38f159dce477bd2f.js"],
        "/open-av-datasets/waterloo/download": [t, s, a, i, o, c, b, W, X, "static/chunks/pages/open-av-datasets/waterloo/download-f4e995faadff092d.js"],
        "/open-av-datasets/waterloo/terms-of-use": [s, a, i, o, c, b, q, "static/chunks/pages/open-av-datasets/waterloo/terms-of-use-806160fde5437ecc.js"],
        "/open-av-datasets/waterloo/thank-you": [t, s, a, i, o, c, b, W, X, "static/chunks/pages/open-av-datasets/waterloo/thank-you-5d3d017cf84ecbd9.js"],
        "/plasmic-studio": [t, f, s, a, d, i, n, r, o, u, k, h, l, p, g, j, y, I, E, A, M, c, b, T, U, "static/chunks/pages/plasmic-studio-cfca1d4f589f0b97.js"],
        "/[[...page]]": [t, f, s, a, d, i, n, r, o, u, k, h, l, p, g, j, y, I, E, A, M, c, b, T, U, "static/chunks/pages/[[...page]]-88c174e59b93fe6e.js"],
        sortedPages: ["/404", "/_app", "/_error", "/ai-readiness-report-2022", "/ai-readiness-report-2022/conclusion", "/ai-readiness-report-2022/data-best-practices", "/ai-readiness-report-2022/data-challenges", "/ai-readiness-report-2022/model-best-practices", "/ai-readiness-report-2022/model-challenges", "/ai-readiness-report-2023", "/careers/[id]", "/draft/leaderboard", "/draft/leaderboard/[slug]", "/draft/[[...page]]", "/forbidden", "/leaderboard", "/leaderboard/[slug]", "/maintenance", "/og", "/open-av-datasets", "/open-av-datasets/nuscenes", "/open-av-datasets/oxford", "/open-av-datasets/pandaset", "/open-av-datasets/waterloo", "/open-av-datasets/waterloo/download", "/open-av-datasets/waterloo/terms-of-use", "/open-av-datasets/waterloo/thank-you", "/plasmic-studio", "/[[...page]]"]
    }
}("static/chunks/7086-8c009ddced096a21.js", "static/chunks/2867-ce18e09cd0bdf661.js", void 0, "static/chunks/98309536-98b66de41e2f37e1.js", "static/css/2320b5a931a3125f.css", "static/chunks/322-eba0b28b0024d414.js", "static/chunks/4378-73f5de5ab6942bdb.js", "static/chunks/9528-5512387839a88daa.js", "static/chunks/1300-432e2a693be04f52.js", "static/chunks/3428-4dd866d7887a49e1.js", "static/chunks/1118-0bb6681eafb1851f.js", "static/chunks/5824-354f68f36a1ada63.js", "static/chunks/281c3f4d-d53438b892423d31.js", "static/chunks/6941-22b3f79d8d370028.js", "static/chunks/1328-20747b82da9e1944.js", "static/chunks/5716-6820a7ff4a90ef8d.js", "static/chunks/8748-e25e1e19a9ea3006.js", "static/chunks/1397-e2aa4772cdcf4954.js", "static/chunks/8028-7daf7b694b4c6411.js", "static/chunks/8e095c31-7021d3be24865049.js", "static/chunks/3318-c5595ce0b992a4f3.js", "static/chunks/4949-d76bd89a9723cadf.js", "static/css/dd184b1794517f92.css", "static/chunks/4085-73845b31cb7eccb5.js", "static/chunks/995-46b40f60c5d469d8.js", "static/css/344fd57209906fec.css", "static/chunks/7018-559ed04962770c48.js", 0, "static/chunks/9121-b01caa18415c9a1e.js", "static/chunks/431abec6-642e4be38c7866d6.js", "static/chunks/5a3e129d-149b76f39f298011.js", "static/chunks/374-247c4d59c95b467b.js", "static/chunks/724-b81e18744164f634.js", "static/chunks/4568-dc457ebfa49e7c24.js", "static/chunks/647-e20f6eadb5d95648.js", "static/css/30d8cc2463d70180.css", "static/chunks/5870-57e709774658108e.js", "static/chunks/8827-45cfc08224bdd586.js", "static/chunks/3168-8ade9bd3f6873428.js", 1e-4, NaN, "static/css/79fe90fd2a6a1cd3.css", "static/chunks/914-fca318ee1df3cb7d.js", "static/chunks/1886-d03830034e9382d0.js", "static/css/48a7423bcc0e3ff6.css", "static/chunks/4057-83d99525e7fb12d6.js", "static/css/c899a09d1a5e27a9.css", "static/chunks/98e2d21d-34e08642ab68cb6b.js", "static/chunks/785-21f570d277b8f84c.js", "static/chunks/7378-8ee714adc2b90212.js", "static/css/015da7210af2027c.css"), self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB();