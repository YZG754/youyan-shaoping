# 幽焰烧瓶（拆分版）
化学反应卡牌对战。线上：https://hx.slpd.club ；也可解压后双击 index.html 离线玩（file:// 已实测）。

## 结构
- index.html 入口（1.5KB）
- css/style.css 样式
- js/scene.js 3D实验台 / js/data.js 卡牌与反应数据 / js/audio.js 音频 / js/game.js 流程UI粒子
- vendor/three.min.js Three.js r128 本地化（原CDN引用，免网络往返、离线可用）
- assets/sfx/*.mp3 真实采样音效 / assets/music/yuwen.mp3 BGM《余温》

## 加载优化
1. 首屏只加载 HTML+CSS+JS（全部 defer 不阻塞解析、按序执行），零音频请求。
2. 首次点击后才并行预载小音效（16个合计约250KB，单声道96kbps、响度统一、裁尾）。
3. 音乐 preload=none 流式播放，128kbps，不预载全曲；循环、音量0.32不盖音效。
4. 无外链图片/字体/CDN；拆分文件可被浏览器分别缓存，改一处不用重下全部。

## 音效映射（全部CC0真实采样，Kenney/Freesound，经裁剪/叠加/响度处理）
pick 纸张摩擦+木敲 / throw 衣料挥动 / boom 爆炸 / fire 熔岩冒泡+衣料高通 / water 洞窟滴水
bubble 熔岩升调 / flash 激光+酒杯 / gas 冬日风声高通 / crystal 酒杯单音 / hurt 打击
heal 竖琴滑奏 / shield 金属格挡+盘 / win 管弦解锁音 / lose 错误提示 / thunder 低频轰隆+爆炸低通
ambience 实验室环境底噪 / heartbeat 落地采样低通降调
BGM《余温》为作者原创曲 Lamp_Shop（94秒版，裁静音尾至91秒）。
静音开关同时控制音效、音乐与环境音。
