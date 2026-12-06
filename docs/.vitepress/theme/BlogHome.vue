<script setup lang="ts">
import { withBase } from "vitepress";
</script>

<template>
    <div class="blog-home">
        <section class="blog-intro" aria-labelledby="home-title">
            <div class="intro-copy">
                <p class="intro-topic">AI 学习与开源实践</p>
                <h1 id="home-title">把学到的，<br />做成<span>用得上的工具</span></h1>
                <p class="intro-description">记录自己做过的项目和验证过的方法。从网络分流检测开始，看清不同服务的流量出口。</p>
                <div class="intro-actions">
                    <a class="intro-button primary" :href="withBase('/projects/diversion-information')">查看分流检测软件 <span aria-hidden="true">↗</span></a>
                    <a class="intro-button secondary" :href="withBase('/notes/')">阅读笔记 <span aria-hidden="true">→</span></a>
                </div>
            </div>

            <figure class="route-panel" aria-labelledby="route-caption">
                <figcaption id="route-caption">网络分流如何走</figcaption>
                <div class="route-origin">本机请求</div>
                <div class="route-stem" aria-hidden="true"></div>
                <div class="route-rule">分流规则</div>
                <div class="route-branch" aria-hidden="true"></div>
                <div class="route-destinations">
                    <div class="route-end local"><i aria-hidden="true"></i><div><strong>国内服务</strong><small>直连出口</small></div></div>
                    <div class="route-end remote"><i aria-hidden="true"></i><div><strong>国外服务</strong><small>代理出口</small></div></div>
                </div>
                <p>示意图 · 实际路径由你的规则决定</p>
            </figure>
        </section>

        <section class="blog-sections" aria-labelledby="sections-title">
            <h2 id="sections-title">浏览博客</h2>
            <div class="section-grid">
                <article class="section-card">
                    <h3><a :href="withBase('/projects/')">开源项目 <span aria-hidden="true">↗</span></a></h3>
                    <p>项目介绍、安装下载和源码。</p>
                    <a class="section-entry" :href="withBase('/projects/diversion-information')">
                        <span><strong>分流检测软件</strong><small>Windows / Android</small></span>
                        <span aria-hidden="true">→</span>
                    </a>
                </article>
                <article class="section-card">
                    <h3><a :href="withBase('/notes/')">学习笔记 <span aria-hidden="true">↗</span></a></h3>
                    <p>从实际问题出发，梳理原理和验证步骤。</p>
                    <a class="section-entry" :href="withBase('/notes/network-routing')">
                        <span><strong>读懂出口 IP 与 DNS</strong><small>网络与分流</small></span>
                        <span aria-hidden="true">→</span>
                    </a>
                </article>
            </div>
        </section>
    </div>
</template>
