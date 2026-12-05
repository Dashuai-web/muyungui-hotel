# 暮云归酒店 · 盘点工作台（外部调查）

这是《暮云归酒店 · 盘点》的**外部调查**站点：清算事务所的盘点工作台、OTA 评价、微博、小册、招聘、工商、旧页存档、地图，以及盘点表与四个结局。

- 正式地址：`https://dashuai-web.github.io/muyungui-hotel`
- 酒店官网 / 员工后台：`https://muyunguihotel.top`

## 页面

```
index.html                 三封委托邮件 + 盘点人姓名 / 口令
hub.html                   盘点工作台（A 建筑 / B 线上 / C 遗留物）
act2/ota.html              OTA 评价（7 条 + 折叠评价）
act2/weibo.html            摄影师微博
act2/xhs.html              废弃酒店探访笔记
act2/jobs.html             夜班前台招聘
act2/registry.html         企业信用
act2/snapshot.html         2018 旧页存档（八人名单）
act2/map.html              地图 POI / 街景
report.html                盘点表（19 / 7 / 8）
ending/close.html          结案
ending/archive.html        留档
ending/inherit.html        接手
ending/return.html         归还（隐藏）
```

## 本地预览

需要同时启动两个站点：

```bash
# 终端 1：酒店官网 8091
cd muyungui-official
python -m http.server 8091

# 终端 2：本工作台 8092
cd muyungui-external
python -m http.server 8092
```

打开 `http://localhost:8092/`。

工作台的 A（建筑与设备）与 C（遗留物）在酒店域名完成，B（线上资产）在本站完成。两边通过 `js/bridge.js` 的 URL `#s=` 状态桥同步。

## 部署

- 本仓库**不要放 `CNAME`**，让它作为项目站点运行在 `dashuai-web.github.io/muyungui-hotel`。
- GitHub Pages：Source `main` / 根目录。
- 酒店官网是另一个仓库，带 `CNAME`，绑定 `muyunguihotel.top`。

## 与前作

只共用静态站点技术栈。人物、组织、事件、术语、结局结构、视觉系统均与《江安医药》无关。
