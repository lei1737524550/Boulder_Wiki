# Boulder Wiki · 巨石 Wiki

Boulder Launcher's documentation site, available in English and Simplified Chinese. It provides usage guides, technical documentation, historical references, and project announcements.

巨石启动器文档站，支持简体中文与英文，提供使用指南、技术文档、历史资料及项目公告。

[Wiki · 文档站](https://lei1737524550.github.io/Boulder_Wiki/) · [Boulder · 巨石启动器](https://github.com/lei1737524550/Boulder) · [Download · 下载](https://github.com/lei1737524550/Boulder/releases/latest)

## Deployment · 部署

A static website suitable for GitHub Pages. Serve the repository root, retaining the relative paths of its files and assets.

本站采用静态网页架构，支持 GitHub Pages。部署时以仓库根目录为站点根目录，并保留文件与资源的相对路径。

Local preview · 本地预览：

```sh
python3 -m http.server 8080
```

Open · 访问：<http://127.0.0.1:8080/>

## Optional videos · 可选视频

Place MP4 files in [`2_movies/`](2_movies/) using the [filename mapping](2_movies/VIDEO_NAMES.txt). A player appears only when the video can be loaded. No video is required for any page.

将 MP4 文件按[文件名对照表](2_movies/VIDEO_NAMES.txt)放入 `2_movies/`，刷新页面即可。视频可正常加载时才显示播放器，无视频不影响页面。

## Maintenance · 维护

Documentation evolves with Boulder. Historical materials are retained for reference; features and behavior depend on the relevant version. Item images use numeric item IDs as filenames.

文档随巨石启动器发展而调整，历史资料仅供参考，具体功能与实现以对应版本为准。物品图片统一以数字物品 ID 命名。

## License · 许可协议

Original code and documentation are licensed under the [MIT License](LICENSE), unless otherwise specified. Third-party assets remain subject to their respective licenses.

除另有说明外，原创代码及文档采用 [MIT 许可协议](LICENSE)，第三方素材遵循各自的授权条款。

## Disclaimer · 免责声明

Boulder is an independent, unofficial project and is not affiliated with or endorsed by Re-Logic or 505 Games. Terraria and its original assets belong to their respective copyright holders.

巨石是独立的非官方项目，与 Re-Logic 或 505 Games 无官方关联，亦未获得其官方背书。泰拉瑞亚及原始游戏素材归各自权利人所有。

---

Developed by [Cain](https://github.com/lei1737524550).
