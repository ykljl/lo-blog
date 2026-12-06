---
description: 分流检测软件的 Windows EXE 和安卓 APK 下载、使用方法及检测范围。
---

# 分流检测软件

一键检测不同网站的网络出口，看看分流规则有没有按预期生效。也能查看 DNS、IP 纯净度，以及 TikTok、社媒运营和 AI 应用的出口质量参考。

[查看淘宝、Google 搜索、ChatGPT 和 Claude 的实测对照](../notes/network-routing#一次四站实测)

## 下载正式版

当前正式版为 **v1.1.3**。

<div class="download-grid">
    <a class="download-card" href="https://github.com/ykljl/diversion-information/releases/download/v1.1.3/Diversion-Information-Windows-x64-v1.1.3.exe">
        <strong>下载 Windows EXE <span aria-hidden="true">↗</span></strong>
        <small>Windows 10 / 11，x64</small>
    </a>
    <a class="download-card" href="https://github.com/ykljl/diversion-information/releases/download/v1.1.3/Diversion-Information-Android-v1.1.3.apk">
        <strong>下载 Android APK <span aria-hidden="true">↗</span></strong>
        <small>Android 7.0 或以上，ARM64 / x86_64</small>
    </a>
</div>

[查看最新发行](https://github.com/ykljl/diversion-information/releases/latest) · [SHA-256 校验文件](https://github.com/ykljl/diversion-information/releases/download/v1.1.3/SHA256SUMS.txt) · [GitHub 源码](https://github.com/ykljl/diversion-information)

## 你可以查什么

- **分流方向**。对比不同站点的出口 IP、地址归属地、响应状态和耗时。
- **DNS 证据**。展开站点查看本轮读取到的 DNS 配置或逐域路由证据。
- **出口质量**。查看 IP 纯净度和所属 ASN 的人机流量比，了解 ChatGPT、Gemini、Claude、TikTok 和社媒运营的场景评分。

## 怎么用

1. Windows 下载后直接打开 EXE。安卓打开 APK 安装，再启动应用。
2. 选择网站分类，点击「开始检测」。Windows 可根据网络设置选系统静态代理、本机网络／虚拟网卡或本机代理端口。
3. 检测完成后，对照同一组站点的出口和状态。点开单个站点可查看证据来源。

安卓可独立检测站点响应和站点回显。部分站点不返回访客 IP，可按[安装说明](https://github.com/ykljl/diversion-information/blob/v1.1.3/%E5%8F%91%E5%B8%83%E4%B8%8E%E5%AE%89%E8%A3%85%E8%AF%B4%E6%98%8E.md)配置 Windows 同代理出口对照。列表中的 `≈` 表示对照出口。

[更新日志](https://github.com/ykljl/diversion-information/blob/v1.1.3/CHANGELOG.md) · [读懂出口 IP 与 DNS](../notes/network-routing)
