# RunningHub 独立生图工作流

用途：在本知识库项目内独立调用 RunningHub 生图，不依赖 `D:\codex\xkm` 项目。

## 1. 配置 API Key

复制 `.env.example` 为 `.env`，填入：

```env
RUNNINGHUB_API_KEY=你的key
RUNNINGHUB_IMAGE_MODEL=rh-image-g-2
```

`.env` 已加入 `.gitignore`，不要提交 API Key。

## 2. 推荐模型

```text
rh-image-g-2
```

原因：同一模型可支持无参考图文生图，也可支持多参考图图生图，适合“剧本锚点 + 人物设定 + 场景设定 + 道具设定”的工作流。

其他可用模型：

```text
rh-image-x
rh-image-x-official
rh-image-v2
rh-image-v2-official
rh-image-pro
rh-image-pro-official
rh-image-g-1.5-official
```

## 3. 基本命令

```powershell
npm run rh:generate -- --prompt-file "03_测试记录/prompt.txt" --ref "05_项目资产/fluorite.png" --ref "05_项目资产/gem-village.png" --name gem-village-anchor
```

也可以直接传提示词：

```powershell
npm run rh:generate -- --prompt "high-end 3D animated feature film frame..." --model rh-image-g-2 --aspect 16:9
```

输出默认保存到：

```text
05_项目资产/RunningHub生成/
```

每次生成会保存：

```text
生成图片 .png
生成记录 .json
```

## 4. 常用参数

```text
--prompt-file <path>      从文本文件读取提示词
--prompt <text>           直接输入提示词
--ref <path>              参考图，可重复传多张
--model <name>            指定 RunningHub 模型
--aspect <ratio>          比例，默认 16:9
--image-size <1k|2k|4k>   分辨率档位，默认 2k
--quality <low|medium|high|auto> 官方模型质量档位，默认 medium
--out-dir <path>          输出目录
--name <slug>             输出文件名前缀
--dry-run                 只打印请求，不提交任务
```

## 5. 与锚定图工作流配合

推荐流程：

```text
1. 用户发剧本和资产。
2. Codex 按“场景锚定图工作流生成器”分析剧本。
3. Codex 生成 3 个方向提示词。
4. 把选中的提示词保存为 txt。
5. 使用 npm run rh:generate 调 RunningHub 生成。
6. Codex 查看结果，判断整图重生还是局部修复。
7. 生成记录写入 03_测试记录，成功经验沉淀到 01_知识库。
```

## 6. 审核标准

锚定图不是漂亮概念图，必须满足：

```text
资产准确 + 电影感 + 可延展 + 可复用
```

当结果 70%-80% 对了，不建议继续整图重生，优先做局部修复提示词。

---

## 7. 双模型 2K 并发生成

从 2026-07-02 起，默认出图策略改为同一份提示词、同一批参考图，同时跑两个模型：

```text
主模型：rh-image-g-2
对照模型：rh-image-v2
分辨率：2k
```

主模型用于稳定高质感 2K 出图；对照模型使用全能图片 V2 低价图生图接口，用来提供第二个可选结果。Codex 需要对两张结果同时审核，对比构图、空间 blocking、人物五官、资产准确度、3D 质感、材质细节、精灵悬浮/外发光世界观规则和同场连续性，再推荐一张或提出重生/局部修复。

`.env` 推荐配置：

```env
RUNNINGHUB_IMAGE_MODEL=rh-image-g-2
RUNNINGHUB_COMPARE_MODEL=rh-image-v2
```

常用命令：

```powershell
npm run rh:generate -- --prompt-file "03_测试记录/prompt.md" --ref "05_项目资产/RunningHub参考/fluorite-fairy.png" --ref "05_项目资产/RunningHub参考/gem-village-square.png" --name scene-anchor
```

这个命令默认会输出两张图片，文件名末尾分别带模型名：

```text
scene-anchor-rh-image-g-2.png
scene-anchor-rh-image-v2.png
```

如果只想跑一个模型：

```powershell
npm run rh:generate -- --no-compare --model rh-image-g-2 --prompt-file "03_测试记录/prompt.md"
```

如果想临时换第二个模型：

```powershell
npm run rh:generate -- --compare-model rh-image-v2-official --prompt-file "03_测试记录/prompt.md"
```

## 8. 成本优先模型策略

从 2026-07-02 起，默认主模型必须使用低价 G-2 接口，而不是 official 接口：

```text
默认主模型：rh-image-g-2
默认对照模型：rh-image-v2
默认分辨率：2k
```

`rh-image-g-2-official` 价格明显更高，只有在用户明确要求“官方模型”“更高稳定性”“不考虑成本”时才使用。日常分镜锚定图、批量测试图、构图探索图默认不能使用 official 作为主模型。

`.env` 推荐配置：

```env
RUNNINGHUB_IMAGE_MODEL=rh-image-g-2
RUNNINGHUB_COMPARE_MODEL=rh-image-v2
```

如果临时要跑官方模型，必须显式指定：

```powershell
npm run rh:generate -- --model rh-image-g-2-official --no-compare --prompt-file "03_测试记录/prompt.md"
```
## 9. 低价 G-2 的 2K 分辨率实测规则

2026-07-02 对比 `D:\codex\xkm` 后确认：低价 `rh-image-g-2` 确实支持 `resolution: "2k"`，接口和请求字段与 xkm 一致：

```json
{
  "imageUrls": ["..."],
  "prompt": "...",
  "aspectRatio": "16:9",
  "resolution": "2k"
}
```

但同一接口在不同画幅下的实际返回像素不同，不能只看参数判断是否已经是 2K，必须读取输出图片真实宽高。

本次实测结果：

```text
rh-image-g-2 + resolution=2k + aspectRatio=21:9 -> 2560x1097
rh-image-g-2 + resolution=2k + aspectRatio=16:9 -> 1672x941
rh-image-v2   + resolution=2k + aspectRatio=16:9 -> 2752x1536
```

结论：

1. 低价 G-2 没有接错，`2k` 字段也没有写错。
2. xkm 能得到 2K，是因为对应任务使用了 `21:9`，实测返回 `2560x1097`。
3. 当前锚定图如果硬性要求 16:9 且真 2K 像素，需要优先用 `rh-image-v2` 对照图，或用 G-2 生成 21:9 大图后再裁切/重构为 16:9；不要误以为 `16:9 + 2k` 一定会返回 2048 宽以上。
4. 每次 RunningHub 输出后必须记录并审核真实像素尺寸；`scripts/runninghub-generate.mjs` 已写入 manifest 的 `request` 与 `dimensions` 字段。
