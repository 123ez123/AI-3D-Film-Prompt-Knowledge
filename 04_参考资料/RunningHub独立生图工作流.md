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
--image-size <1k|2k|4k>   分辨率档位，默认 1k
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
