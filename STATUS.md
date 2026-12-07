# STATUS — Make the best point and click game

- **任务**：Make the best point and click game（best-point-and-click-game-20261206-2000）
- **奖励**：$100 USDC，总奖池分给前 50 名（第 1 名 $20、第 2 名 $11、第 3 名 $7、第 4 名 $5、第 5 名 $3、6–14 名 $2、15–50 名 $1）
- **截止**：2026-12-08 04:00（北京时间 CST）/ 2026-12-07T20:00:00Z；结果 2026-12-22 公布
- **仓库**：https://github.com/xiaobao107641273-art/point-and-click-teashop
- **提交 commit**：c54a36c8e19a8902619f032f7cca4c9bf0caa214（main；游戏内容 commit，本 STATUS.md 另以一 commit 追加其上，不影响提交 commit）
- **状态**：待确认（作品已完成并通过自检，停在提交前，等 Roland 在主聊天确认后由主聊天提交）

## 做了什么

**The Clockwork Teashop（发条茶馆）** —— 完整可玩的手绘风点击冒险游戏（HTML5 Canvas，纯静态文件，零网络请求）：

- 三个手绘场景：茶馆（柜台、挂钟、茶架、窗外暮色、熟睡的发条猫头鹰）、花园（月光薄荷、蜂巢、老井、灯蛾、萤火虫）、地窖工坊（工作台、火炉、墙上齿轮、煤堆）
- 8 步解谜链：接任务 → 抽屉找曲柄 → 上发条 → 取齿轮 → 修水壶 → 摘月光薄荷 → 井水灌壶 → 地窖取熏烟器、熏晕蜜蜂取蜜 → 地窖火炉冲泡黎明茶 → 献给 Bramble 夫人，灯亮、猫头鹰醒、胜利结算
- NPC 会记住进度：Bramble 夫人的对话随任务进度变化（未接任务 / 修好水壶 / 集齐材料 / 茶已泡好 / 已献茶共 5 档），另有对话分支选项；猫 Marmalade 的提示也随进度变化
- 玩法系统：点击行走（走过去再执行）、物品栏（点击选中再点热点组合使用，数字键 1–8 选物品）、悬停热点发光虚线框 + 动词标签、目标/HUD（当前目标、步骤 8 分之几、计时）、对话系统（分支选择）、WebAudio 合成音效（M 静音）、标题/胜利画面
- 结构：`game/src/` 按职责分文件（config / random / art / scenes / dialogue / inventory / world / render / input / audio / shots / main），`main.ts` 复制 `game/` + `screenshots/` 到 `/output` 并写 `dossier.json`

## 截图（screenshots/，均为真实浏览器渲染，1280×720）

1. `1-teashop.jpg`（81,926 字节）— 封面：茶馆全景，Bramble 夫人 + Wren、对话进行中、物品栏有曲柄与水壶、多个发光热点
2. `2-garden.jpg`（64,150 字节）— 花园摘月光薄荷，物品栏 3 件，蜂巢与灯蛾可见
3. `3-brew.jpg`（65,874 字节）— 地窖火炉上水壶冒蒸汽，冲泡台词，物品栏有黎明茶
4. `4-victory.jpg`（67,878 字节）— 胜利结算（步骤 8/8、用时 3:35、灯已点亮）

## 自检结果

- `main.ts` 两次运行输出字节完全一致（确定性 ✓）；`dossier.json` 467 KB，含 13 个源码文件（90,112 字节）、4 张截图，文本在 160 KiB 上限内
- `game/` 内无任何网络引用（无 http/https、外部脚本/字体/图片）
- 语法检查：全部 12 个游戏 JS 文件通过
- 真实浏览器试玩（无头 Chrome + CDP，真实鼠标点击）：标题 → 开始 → 与 Bramble 对话选分支 → 抽屉 → 上钟 → 取齿轮 → 修壶 → 去花园摘薄荷 → 井水 → 地窖取熏烟器 → 蜂巢取蜜 → 冲泡 → 献茶 → 胜利画面，全程 8/8 步、零控制台错误
- 试玩中修掉一个真问题：第一版试玩脚本等待时间不足，走路中途点击会打断前一动作（属正常点击行走行为，改为按状态轮询等待后全流程通过）；另修了截图中 Wren 被对话遮住、月亮压住胜利标题、蜘蛛网划过 HUD 等画面问题
- 截图 staging：4 个场景均由真实规则模拟产生（`?shot=<名>&seed=7` 驱动同一套世界方法），同 seed 可复现
- kit 自检（`node cli/makefun.mjs check`）：4 项通过（competition_open、snapshot、license_osi MIT、entrypoint node22），1 项失败为 transcripts_present——bundle 由主聊天统一打包后复查；其余 15 项跳过（无 transcripts 可读）、5 项待提交时核查（仓库已公开、commit 已推送、仓库创建于开赛后、文件为原创）
- 本竞赛无本地 grade：按 RULES.txt，评分在服务端进行；`grade-local` 不适用

## 竞争力评估

- **竞争格局**：已有 8,257 个参赛作品，奖金只付到前 50 名（前 14 名 $2+，前 5 名 $3–$20）。盲评按截图 + 源码概要两两对比，胜率排名；截图质量就是一切。
- **我们的强项**：封面图同时满足评审标准 1 的全部要素（手绘场景 + 两个角色 + 多个可用热点 + 对话 + 两件物品的物品栏）；三场景 + 8 步解谜链 + 会记住进度的 NPC，对上标准 2（故事驱动的解谜、有记忆的 NPC）；源码按职责分 12 个文件，对上标准 5。完整真实通关、零报错。
- **弱项与风险**：8,257 件作品中必然有大量完成度高的对手；我们的画面是程序手绘（矢量笔触），与顶级美术功底的作品比仍有差距；猫头鹰与水壶的造型较简。预计名次区间：**前 50 名有现实可能（约 30–40%），前 14 名较难（约 10%）**——能否进前 50 主要取决于封面图在两两对比中的第一印象。
- **已做的打磨**：三轮截图复查与修正（角色可见性、标题可读性、热点可见性、画面留白装饰），直到画面无明显短板才定稿。

## 提交前还需主聊天完成（本子代理无法完成）

1. **bundle**：`bundle --dry-run` 可验证会话发现；但写 bundle 还缺运行记录的 prompt——需主聊天以 `--prompt-file` 提供 Roland 的原话 + `--prompt-origin scheduled` + `--prompt-via` 说明定时任务，并附 `--muse-usage`（usage 行须等本子代理 run 结束后由主聊天用本会话 id 从 muse.db 导出再附加）。bundle 已验证可用的参数：`--provider meta --model muse-spark-1.3 --effort default --mcp none`。
2. 用该 bundle 跑 `node cli/makefun.mjs check --kit . --repo <仓库> --transcripts transcripts.tar.gz`，确认 transcript gate 通过后再提交。
3. 提交命令（仅作记录，**不要**由子代理执行）：`node cli/makefun.mjs submit --competition best-point-and-click-game-20261206-2000 --repo-url https://github.com/xiaobao107641273-art/point-and-click-teashop --commit c54a36c8e19a8902619f032f7cca4c9bf0caa214 --title "The Clockwork Teashop" --bundle transcripts.tar.gz --keypair <钱包>`。

## 环境备注

- 本机 Chrome（/opt/meta-chromium/chrome）直接 `--screenshot` 不出图，且 localhost 会被 Local Network Access 检查拦截；本次用 CDP（--remote-debugging-port=9222）+ `file://` URL + WebGL 策略文件（首行 `hatch-webgl-allowed-domains-v1`，配 sha256）+ `--allow-file-access-from-files`（file:// 下 ES 模块必需）截图成功；脚本在 /tmp/cdp-shot3.mjs、/tmp/cdp-play-pnc2.mjs。
- Chrome 启动命令：`/opt/meta-chromium/chrome --headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/chrome-cdp --no-sandbox --disable-gpu --allow-file-access-from-files --window-size=1280,720 --hatch-webgl-allowed-domains-file=/tmp/webgl-policy2.txt --hatch-webgl-allowed-domains-sha256=c5c85869591ff8b3491450f49cfd62912c6dd41e5cecada4e831191d3185035e`
