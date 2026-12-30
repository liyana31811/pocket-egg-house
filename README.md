# 口袋蛋小屋 · Pocket Egg House

[打开小屋](https://liyana31811.github.io/pocket-egg-house/)　·　[下载 Aru 云端卡](https://liyana31811.github.io/pocket-egg-house/pocket-egg-house-cloud.zip?v=47)　·　[复制外壳源码](https://liyana31811.github.io/pocket-egg-house/shell/copy.html?v=47)

小屋里的住户会自己过日子。你可以只看一会儿，也可以点一下公交站接朋友来玩，拎起一只小家伙放到玩具旁，或者等有空时再捞一出戏。

每次开门随机遇见一只幼崽，加载期间不会换人。想慢慢看，可以单独打开[小水滴](https://liyana31811.github.io/pocket-egg-house/shell/peek.html?pet=drop&v=374)或[小糯米](https://liyana31811.github.io/pocket-egg-house/shell/peek.html?pet=mochi&v=374)的入场动画。

## 第一次来玩

- **看生活。** 放大房间看看谁在忙，点原处回到全景。三餐错过了也能回看。
- **搭把手。** 晴天点一下晾着的被子，看看谁想接着晒。洗衣、做饭和接送朋友都有自己的时间。
- **留个愿望。** 想看特别的故事，就往许愿池投一张纸条。写好的戏会等你捞起来才开演。电视里的小时候和往年生日是另外两类回忆。

## 装进 Aru

已经装过云端卡但「应用动作」里没有工具时，请保留原卡，先在小屋里备份，再[复制新版外壳](https://liyana31811.github.io/pocket-egg-house/shell/copy.html?v=47)，替换原卡代码并保存，重新打开「应用动作」查看。只刷新游戏页面不会更新本地外壳的工具声明。

| 版本 | 适合谁 |
| --- | --- |
| [云端外壳 ZIP](https://liyana31811.github.io/pocket-egg-house/pocket-egg-house-cloud.zip?v=47) | 每次打开联网加载这里发布的最新版，安装包只含加载页和工具声明。请只安装自己信任的来源。 |
| [完整卡 ZIP · b46.47](https://liyana31811.github.io/pocket-egg-house/pocket-egg-house-b46.47.zip) | 把游戏一起装进卡里，手动更新。城市天气和协作者仍需联网。 |

1. 下载其中一个 ZIP，直接用 Aru 的「应用导入」打开。先进入一次小屋，等住户搬进来。
2. 在「应用设置」→「能力」→「模型与协作者聊天」选择「协作者对话」，为应用新建对话或连接到当前聊天。
3. 想让搭档从聊天里操作小屋，再到「应用动作」开启「允许协作者使用这个应用的工具」。每位玩家自己授权。

**在小屋里**，打电话听听搭档对近况的看法。普通愿望要捞出后单独委托，打电话不会顺手把它们处理掉。也可以请搭档编排愿望或帮忙做家庭录像。快进时回到现在再呼叫。

**在聊天里**，可以试着说「看看谁在家，最近忙什么？」「在冰箱上贴一句，给小太阳留一块蛋糕」「看看我投的愿望，给纸飞机那条编个小剧场」。送东西前先问「现在能给他们送什么？」

| 工具 | 行为 |
| --- | --- |
| `house_look` | 读最近一次保存的住户、天气、活动、动态、可送物品和操作回执。 |
| `house_wishes` | 只查玩家投的剧场愿望及状态。 |
| `house_note` | 贴一张不超过 30 字的便签，已有的便签会保留。 |
| `house_gift` | 从当前可送清单选择一件小物或玩具。 |
| `house_stage` | 给指定的待编愿望交剧本，校验通过后留在池里。 |

写入先排队。回到小屋，关掉弹窗，等剧情结束后再用 `house_look` 按编号核对回执。回执确认前无需重发。

## 更新和存档

云端卡会自动加载游戏更新。工具有变更时，在原应用内[复制并替换完整外壳](https://liyana31811.github.io/pocket-egg-house/shell/copy.html?v=47)，可以保留原来的聊天连接。换卡或换设备前，先在小屋设置中备份存档。

网页用预设搭档和浏览器本地存档。Aru 使用各自的应用存档。两者各存各的，仓库不接收玩家存档。呼叫时会将相关小屋近况、称呼或愿望发给连接的协作者。启用城市天气时会用城市坐标查询 [Open-Meteo](https://open-meteo.com/)。请勿在昵称、纸条里填写敏感信息。

## 发布维护

本仓库提供 b46.47 单文件游戏、Aru 接入代码和安装包。使用支持 WebGL 2 的浏览器。两个包共用 `scripts/tools.mjs` 生成的动作声明。外壳通过同一页面载入本体，保留 PolarisRoom。存档写入 `eggHouseV1`，工具写入 `eggHouseInbox`。请避免同时在两个窗口操作同一份存档。

修改游戏或 [外壳模板](shell/template.html) 后，在仓库根目录运行以下命令。自行部署时请先把模板中的 `gameURL` 改成自己的 HTTPS 入口，并更新下载链接。

```sh
python3 scripts/build.py
python3 scripts/build.py --check
node tests/aru-test.mjs
node tests/shell-test.mjs
node tests/peek-test.mjs
```

[完整外壳源码](shell/index.html) · [校验值](SHA256SUMS) · [第三方说明](THIRD-PARTY-NOTICES.md)
