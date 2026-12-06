# AI 系统性能笔记

《AI Systems Performance Engineering》(Chris Fregly) 的逐章中文精读笔记。

线上地址：**https://panxy1019.github.io/ai-systems-notes/**

## 已完成章节

| 章节 | 主题 | 链接 |
|---|---|---|
| 第 6 章 | GPU 架构、CUDA 编程与占用率最大化 | [chapter6](https://panxy1019.github.io/ai-systems-notes/chapter6) |

## 每章的固定结构

1. **录屏回看** — 直播录像（B 站嵌入）
2. **本章概要** — 一条因果主线 + 本章在全书中的位置
3. **章节详解** — 按读者顺序重排的 6 个大节，每节按「问题 → 机制 → 数字/公式 → 命令 → 验证」展开
4. **总结** — 跨层约束链表
5. **FAQ** — 真实读者提问

原书侧栏的「背景 / 补充 / 译注」边注统一转成可折叠的追问块，是这套笔记区别于普通读书笔记的地方。

## 技术栈

纯静态 HTML + CSS + 原生 JS，零构建、零依赖，直接托管在 GitHub Pages。

- `index.html` — 站点首页
- `chapter6/index.html` — 第 6 章正文
- `assets/style.css` — Mintlify 风格主题（浅色 / 深色）
- `assets/app.js` — 目录高亮、代码复制、主题切换、移动端侧栏
- `assets/img/*.svg` — 自绘技术示意图

## 本地预览

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

## 说明

机制解释、数值验算与命令示例为独立整理，原书译文仅作线索使用。
文中标注「示意」的数值需在目标硬件上实测确认。
