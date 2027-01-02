# 幽焰烧瓶（合并版）

化学反应卡牌对战，单人 + 联机合一。线上只用 **hx.slpd.club**（hx2 已停用/过渡期作联机服务器别名）。

- `index.html` 入口：单人模式 / 联机对战二选一
- `single.html` 单人：剧情、自由对战、噩梦、反应图鉴
- `online.html` 联机：账号登录、段位赛、好友（服务器为 Cloudflare Worker + Durable Object，`online/worker.js`，玩家数据在 DO 里，部署不重置）
- 两边共用 `assets/`、`vendor/` 与 `js/` 下的化学引擎；单人/联机专属脚本分开在 `js/single/`、`js/online/`，样式 `css/single.css` / `css/online.css`
- 联机地址：同源优先；过渡期 hx 还是 GitHub Pages 时自动探测 `/health`，失败连 hx2 服务器。hx 切到 Worker 后同源，hx2 可停。
- 后台监控：`/admin`（令牌为 Worker 的 `ADMIN_TOKEN` secret，不写进仓库）
- Bilibili Toy 版单独打包（账号接 Toy 接口），不在本仓库根目录。

BGM 为 Kevin MacLeod (incompetech.com) 作品，CC BY 4.0；音效 CC0。
