import { defineConfig } from "vitepress";

export default defineConfig({
    base: "/lo-blog/",
    title: "Lo Blog",
    description: "AI 学习笔记与开源工具。记录实际用过的项目和验证过的方法。",
    lang: "zh-CN",
    cleanUrls: true,
    head: [["link", { rel: "icon", type: "image/png", href: "/lo-blog/favicon.png" }]],
    themeConfig: {
        nav: [
            { text: "首页", link: "/" },
            { text: "开源项目", link: "/projects/", activeMatch: "^/projects/" },
            { text: "学习笔记", link: "/notes/", activeMatch: "^/notes/" },
        ],
        sidebar: {
            "/projects/": [{ text: "开源项目", items: [
                { text: "项目目录", link: "/projects/" },
                { text: "分流检测软件", link: "/projects/diversion-information" },
            ] }],
            "/notes/": [{ text: "学习笔记", items: [
                { text: "笔记目录", link: "/notes/" },
                { text: "读懂出口 IP 与 DNS", link: "/notes/network-routing" },
            ] }],
        },
        outline: { label: "本页目录" },
        docFooter: { prev: "上一篇", next: "下一篇" },
        returnToTopLabel: "返回顶部",
        sidebarMenuLabel: "目录",
        darkModeSwitchLabel: "外观",
        socialLinks: [{ icon: "github", link: "https://github.com/ykljl/lo-blog" }],
        footer: { message: "Lo Blog · AI 学习与开源实践" },
        editLink: {
            pattern: "https://github.com/ykljl/lo-blog/edit/main/docs/:path",
            text: "在 GitHub 上编辑此页",
        },
    },
});
