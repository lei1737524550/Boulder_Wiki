# Wiki 维护说明

## 文件职责

- `index.html`：双语目录、独立文章、历史模组、配方、评级说明。保留原有文章 ID，旧链接仍可跳转。
- `assets/css/wiki.css`：原始 Wiki 样式与本次增量规则。
- `assets/js/wiki.js`：旧版语言切换、路由、滚动恢复、交互图表、文章替换和 HTML 导出。
- `assets/js/announcements.js`：原双语公告加载器，空索引时显示暂无公告。
- `remote_multiplayer/index.html`：当前多人教程与本地模拟；`assets/js/topology-wiki.js` 移植新版启动器的 3D Canvas 渲染核心，命令 add / rm / reset 仅修改模拟数据。
- `remote_multiplayer/legacy.html`：保留旧版交互技术页，明确标注旧一对一协议；`NETWORK_SPEC*.md` 为旧版文档。

## 文章管理

首页按钮导出完整 Wiki；文章页可导出单篇 HTML，修改后通过「替换本页」导入。保持条目 section ID 不变。替换完成后回首页导出完整 Wiki 保存，原安全过滤仍生效。导出主 Wiki 不会自动打包媒体、独立远程联机子页或 CSS/JS 源码目录；请保留原目录。编辑正式部署源码时，优先直接修改 index.html。

## 发布新公告

例如发布 3.9：在 `announcements/` 新建 `v3.9.zh-CN.txt` 和 `v3.9.en.txt`，UTF-8，第一行标题，以下正文。在 `announcements/index.json` 中维护 `{"schemaVersion":1,"releases":[{"version":"3.9"}]}`，最新项放最前。只收录新公告，不复制历史文件。

## 检查素材

执行 `python3 check_assets.py` 列出本 Wiki 引用的缺失物品图片，不访问网络。另需自行保留旧 Wiki 的原媒体及字体目录。字体不在本 ZIP 中。

## 验收边界

静态结构、路由、图片路径、配方数量、空公告索引、JS 语法均检查。浏览器环境限制 HTTP 导航，隔离渲染已确认首页与空公告显示，完整移动端、导出替换和多人拓扑交互回归尚未完成。请在本地 HTTP 环境进一步验收。
