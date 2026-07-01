# AI 3D 动画电影提示词知识库

更新时间：2026-07-01

用途：这是一个长期补充的提示词知识库，专门服务 AI 全流程制作 3D 动画电影。以后新的有效经验、测试结论、提示词模板、参考资料筛选规则，都可以继续追加到这里。

---

# 1. 我的制作身份与交流标准

我是 3D 动画电影制作人，正在用 AI 做 3D 动画电影的全流程生成与制作。

以后所有提示词建议，都要按照专业动画电影制作标准判断，而不是普通玩家标准。

重点关注：

- 角色表演是否准确，有没有情绪层次。
- 镜头语言是否清晰，是否服务叙事。
- 构图、景别、机位、焦段、运动节奏是否专业。
- 灯光、材质、色彩、景深、空间层次是否高级。
- 角色、服装、道具、场景、世界观是否连续统一。
- 图片提示词能否稳定服务后续 Seedance 2.0 视频生成。
- 方案是否适合真实 AI 动画电影生产流程，而不是只追求单张图好看。

沟通要求：

- 用中文。
- 用通俗语言解释复杂概念。
- 给我能直接复制使用的提示词。
- 需要时加中文注释。

---

# 2. 资料查证与来源筛选规则

以后涉及这些问题，不能凭空想象回答：

- 分镜提示词最佳实践
- Nano Banana 2 / GPT Image 2 / Seedance 2.0 能力变化
- AI 3D 动画电影制作流程
- AI 短片 / AI 电影推荐
- 学习资料推荐
- 提示词网站、创作者经验、案例拆解

查资料优先级：

1. 官方资料：确认模型能力、参数、限制、推荐写法。
2. 专业 C 端提示词网站 / 创作者社区：看真实创作者怎么用。
3. 真实作品和幕后案例：看已经做出来的东西。
4. 多源对比后给结论。

警惕营销词：

- 神级提示词
- 万能公式
- 指数级提升
- 一招封神
- 必出大片
- 官方内部写法
- 顶级导演同款

判断原则：

- C 端资料可以作为线索和灵感库，但不能直接当真理。
- 优先采纳有具体提示词、参数、参考图、前后对比、真实作品结果的资料。
- 把夸张说法拆成可执行的制作语言：镜头、光线、色彩、材质、角色表演、空间层次、连续性。
- 回复时要说明可信度：官方确认、创作者经验、还是待测试推测。

---

# 3. 质量提示词到底有没有用

结论：质量提示词重要，但不是靠堆“高级词”变好。

低效写法：

```text
masterpiece, ultra detailed, cinematic, high quality, 8k
```

问题：太空泛，模型不知道你真正想要什么高级。

真正有效的是写清楚：

- 灯光
- 材质
- 镜头
- 构图
- 色彩
- 渲染语言
- 角色表演
- 空间层次

通用电影级 3D 动画质感模块：

```text
电影级 3D 动画电影质感，现代高端动画长片渲染风格，精致但不过度写实。
柔和全局光照，清晰的主光方向，细腻的接触阴影，轻微体积光，前景/中景/背景层次明确。
角色皮肤、布料、头发和道具材质细腻可信，色彩高级克制，画面干净，构图有电影感。
浅景深但主体清晰，镜头语言明确，避免塑料感、廉价游戏渲染感、过度锐化和杂乱背景。
```

英文版：

```text
premium 3D animated feature film quality, modern high-end animated movie rendering, refined but not hyper-realistic.
soft global illumination, clear key light direction, subtle contact shadows, gentle volumetric light, strong foreground-midground-background separation.
detailed believable skin, fabric, hair and prop materials, sophisticated restrained color palette, clean cinematic composition.
shallow depth of field with a sharp subject, clear visual storytelling, avoid plastic-looking surfaces, cheap game-render look, over-sharpening, and cluttered background.
```

核心原则：

```text
高级感不是靠“高质量、8K、电影感”堆出来的，而是靠镜头、光线、材质、表演、空间层次共同撑起来的。
```

---

# 4. 正确案例与反面教材

反面教材：

```text
一个 3D 动画女孩站在未来城市天桥上，雨夜，电影感，高质量，超清，细节丰富，霓虹灯，漂亮画面。
```

问题：

- 没有镜头设计。
- 没有主光方向。
- 没有材质要求。
- 没有角色表演。
- 没有空间层次。
- 容易生成普通 AI 图、廉价游戏感、杂乱霓虹背景。

正确案例：

```text
3D 动画电影分镜画面：一个年轻女孩站在未来城市雨夜天桥上，准备做一个重要决定。

镜头：低机位三分之四侧面近景，35mm 镜头感，前景有虚化的湿栏杆形成画面遮挡，中景是女孩，背景是远处城市灯光和道路纵深。

表演：女孩回头望向远处，表情安静但坚定，身体微微前倾，一只手扶着栏杆，像是在下定决心。

光线与质感：电影级 3D 动画长片质感，现代高端动画电影渲染风格，柔和全局光照，冷蓝色主光从上方落下，远处车流给角色边缘一圈温暖琥珀色轮廓光，细腻接触阴影，轻微体积光，雨雾有空气感。

材质：湿润夹克有细腻反光，头发有雨水打湿后的发丝层次，皮肤材质可信但不过度写实，背景灯光柔和虚化，色彩高级克制。

避免：塑料皮肤、廉价游戏渲染感、杂乱背景、正面平光、过度锐化、普通中景。
```

---

# 5. 负面提示词：不要把“不要 xxx”当主控制方法

结论：

“不要 xxx”不是完全无效，但不能当主要控制方法。

错误方向：

```text
不要杂乱背景，不要平光，不要塑料感，不要廉价游戏渲染。
```

更好的正向控制：

```text
背景简洁克制，有明确前景、中景、背景层次，远处城市灯光柔和虚化。
角色由左上方柔和冷色主光照亮，背后有一圈暖色轮廓光，脸部有细腻明暗过渡。
材质呈现高端 3D 动画电影质感：皮肤柔和自然，布料有湿润细节，金属边缘有克制反光。
```

可以保留的技术排除项：

```text
no watermark, no logo, no extra text, no duplicated characters, no broken hands
```

推荐结构：

```text
主体：……
镜头：……
表演：……
光线：……
材质：……
背景：……

质量方向：电影级 3D 动画长片质感，柔和全局光照，清晰主光，细腻接触阴影，色彩克制高级。

技术排除项：no watermark, no logo, no extra text, no duplicated characters.
```

一句话原则：

```text
不要让模型猜“不要平光”是什么意思，应该直接告诉它“要什么光”。
```

---

# 6. “参考某电影 / 某导演”有没有用

结论：有用，但不能当主要控制方法。

不推荐：

```text
参考《某科幻电影》的视觉风格，像某导演一样，高级电影感。
```

问题：

- 太抽象。
- 模型可能只学到表面符号，比如霓虹、雾、颜色。
- 不一定学到真正的镜头语言、光线、节奏和表演。

推荐写法：

```text
未来城市雨夜，低机位 35mm 镜头感，前景有虚化遮挡，中景人物清晰，背景城市灯光层层后退。
冷蓝主光与远处暖橙人工光形成对比，轻微体积雾，湿润地面反射，色彩克制。
角色表情内收、压抑、坚定，镜头节奏缓慢，整体是严肃、孤独、冷峻的科幻电影气质。
```

使用原则：

```text
参考电影/导演 = 给整体审美方向。
镜头、灯光、材质、构图、表演 = 真正控制画面的核心。
```

一句话原则：

```text
可以说“参考某电影”，但必须把它翻译成电影制作语言，否则模型只会模仿表面符号。
```

---

# 7. 同一场景分镜如何保持风格、光源、色温一致

结论：最有效的方法不是只靠提示词，而是做一套“独立色卡优先的多锚点系统”。

升级判断：

```text
色卡确实应该成为同一场景色彩一致性的核心工具。
但色卡只能锁颜色，不能单独锁完整风格。
正式生产时，不建议只依赖一张视觉锚定总图，也不建议把色卡藏在一张大拼图里。
更稳的做法是：色卡、光照板、材质板、主视觉图、角色图、构图草图分工明确。
```

推荐参考图结构：

```text
Image 1：角色参考图
中性光、完整服装、正面/侧面/背面，不要带具体场景光效。

Image 2：场景主视觉图
这个场景最标准的一张电影级画面，确定空间、天气、建筑、世界观、整体气氛。

Image 3：独立色卡图
只负责锁颜色系统：主色、阴影色、主光色、环境空气色、皮肤/角色受光色、轮廓光色、强调色。

Image 4：光照板
只负责锁灯光系统：主光方向、辅光强弱、轮廓光方向、阴影硬度、反射、空气雾、体积光。

Image 5：材质小样板
只负责锁材质系统：皮肤、头发、布料、金属、木头、石头、地面、水面、雾气等材质响应。

Image 6：当前镜头构图草图
只负责构图、景别、机位，不负责改变风格。
```

重要原则：

```text
不要用上一张生成图一路接龙。
```

原因：如果第 1 张有 5% 偏差，第 2 张继续垫第 1 张，偏差会逐渐放大。

正确做法：

```text
每张分镜都回到同一个“主视觉锚点”，再加当前镜头需求。
```

每张分镜提示词模板：

```text
使用 Image 1 锁定角色身份。
使用 Image 2 锁定场景空间、建筑结构、天气、时代质感和世界观。
使用 Image 3 作为本场戏的独立色卡锚点，保持相同的主色、阴影色、主光色、环境色、皮肤/角色受光色、轮廓光色和强调色。
使用 Image 4 作为光照锚点，保持相同的主光方向、辅光强弱、轮廓光位置、阴影硬度、地面反射和空气雾。
使用 Image 5 作为材质锚点，保持相同的皮肤、布料、金属、木头、石头、地面材质响应。
使用 Image 6 作为当前镜头构图参考，只改变本镜头的景别、机位、人物动作和表情。

本镜头：低机位中近景，角色站在天桥栏杆旁，身体微微前倾，回头看向远处城市光源，表情安静但坚定。

保持场景光照一致：
冷蓝色环境主光来自画面左上方，暖橙色轮廓光来自右后方远处车流，地面和栏杆有湿润反射，空气中有轻微雨雾和体积光。
整体色彩克制，高端 3D 动画电影质感，柔和全局光照，细腻接触阴影。

只改变本镜头的景别、机位和角色动作，不改变场景色彩系统、光照系统、材质系统和整体电影质感。
不要把色卡、光照箭头、材质小样或参考板布局画进最终画面。
```

色卡锚定提示词：

```text
Image 3 是本场戏的独立色卡锚点。
请严格参考 Image 3 的颜色关系：
色块 1：暗部阴影色。
色块 2：主光色。
色块 3：环境空气色。
色块 4：场景材质主色。
色块 5：角色皮肤/身体受光色。
色块 6：轮廓光/高光色。
色块 7：情绪强调色。

新分镜可以改变构图和动作，但不能改变这组颜色关系。
```

---

# 8. 主视觉图、空镜、带人物图、光照板、色卡分别是什么

主视觉图最好有两张：

1. 空镜头主视觉图  
   用来锁场景本身，比如地点、天气、建筑、材质、主光方向、空气雾、色温。

2. 带人物主视觉图  
   用来检查人物放进场景后，皮肤、服装、轮廓光、阴影、情绪是否成立。

一句话：

```text
空镜锁环境，带人物锁成片效果。
```

光照板是什么：

```text
光照板不是普通色卡，它是灯光说明书。
```

它要说明：

- 主光从哪里来，是什么颜色。
- 辅光有多弱。
- 轮廓光从哪里来。
- 阴影是硬还是软。
- 地面有没有反光。
- 空气里有没有雾、体积光。

例子：

```text
主光：左上方冷蓝色月光/城市环境光。
辅光：很弱的青蓝色环境散射。
轮廓光：右后方远处车流带来的暖橙色边缘光。
反射：湿地面和金属栏杆有柔和反光。
空气：轻微雨雾，远处灯光有体积感。
```

色卡怎么获取：

```text
先生成满意的主视觉图，再从主视觉图里反推色卡。
```

常见 7 个色块：

- 深色阴影色
- 主光冷色
- 空气雾色
- 地面材质色
- 金属/建筑色
- 暖色轮廓光
- 角色皮肤色

正式生产建议：

```text
色卡不要只做成漂亮颜色条。
每个色块都要有明确职责：阴影、主光、环境、材质、皮肤、轮廓光、强调色。
如果模型支持多图输入，色卡最好单独上传，不要只藏在视觉锚定总图里。
```

---

# 9. 视觉锚定总图：一张图还是分开上传

新手阶段或快速预览：

```text
先合成一张“视觉锚定总图”给大模型。
```

一张总图里放：

1. 空镜主视觉
2. 带人物主视觉
3. 简单光照示意
4. 5-7 个色块
5. 几个材质小样

提示词必须告诉 AI 每一块图是干什么的：

```text
请使用上传的视觉锚定总图作为本场景参考，但不要复制参考板的排版、色块、箭头或说明元素。

参考板区域说明：
左上区域：空镜主视觉，用来参考场景空间、天气、建筑材质、空气雾和整体环境。
右上区域：带人物主视觉，用来参考角色进入场景后的最终电影质感、皮肤/服装受光方式和情绪气质。
中间区域：光照示意，用来参考主光方向、辅光强弱、轮廓光方向、地面反射和体积雾。
底部色块：用来参考本场景的主色、阴影色、主光色、轮廓光色和皮肤色。
底部材质小样：用来参考皮肤、头发、布料、金属、湿地面的材质质感。

现在生成新的分镜画面：
只改变本镜头的景别、机位、构图、人物动作和表情。
保持同样的场景、光源方向、色温、材质风格、空气感和整体调色。
最终画面不要出现参考板布局、色卡、箭头、文字、边框或说明图元素。
```

制作管理版和 AI 垫图版：

```text
版本 A：制作管理版
有中文标注，给自己和团队看。

版本 B：AI 垫图版
少文字，只保留视觉信息。
提示词里详细说明每个区域的作用。
```

正式生产阶段：

```text
如果模型支持多参考图，优先分开上传。
独立色卡图的优先级要高于总参考板里的小色条。
```

推荐顺序：

```text
Image 1：角色参考图
Image 2：场景主视觉图
Image 3：独立色卡图
Image 4：光照板
Image 5：材质小样板
Image 6：当前镜头构图草图
```

原因：

```text
一张大拼图里同时有空镜、人物、色卡、光照箭头、材质块时，模型可能分不清哪些是参考，哪些是要画进最终画面的元素。
分开上传能让每张参考图职责更清楚，正式批量分镜更稳定。
```

---

# 10. 通用视觉锚定参考卡提示词

用途：上传任意图片，生成一张标准 3D 动画电影视觉锚定参考卡。

完整版：

```text
请根据我上传的图片，生成一张专业的 3D 动画电影视觉锚定参考卡。

目标：
这张参考卡用于后续生成同一场景的分镜，帮助保持风格、光源、光照、色温、材质、空气感和整体画面质感一致。

请严格基于上传图片分析，不要重新设计风格，不要改变原图的视觉气质。

画面比例：16:9。
整体排版：干净、专业、像动画电影美术部门的 visual development board / look bible。

参考卡内容必须包含以下区域，并在画面中加入简短中文标题：

1.「原始主视觉」
保留上传图片的核心画面气质，作为本场景的主视觉参考。

2.「空镜场景」
根据原图生成一个没有人物的空镜版本，用来展示场景空间、建筑、天气、时间、环境材质和空气感。

3.「带人物效果」
如果原图有人物，保持人物气质；如果原图没有人物，请加入一个简单人物剪影或 3D 动画角色站位，用来展示人物进入场景后的受光、阴影和空间关系。

4.「光照示意」
用简洁图形表现本场景的灯光结构：
主光方向、辅光强弱、轮廓光方向、地面反射、空气雾或体积光。
可以使用箭头和简单光斑，但不要复杂。

5.「色卡」
从原图中提取 7 个最重要的电影色彩，并做成整齐色块：
深阴影色、主光色、环境色、空气雾色、场景材质色、强调色、皮肤/角色色。

6.「材质小样」
根据原图提取 5 个关键材质小样：
皮肤或角色表面、头发/毛发、服装/布料、金属/道具、地面/墙面材质。
每个材质做成小方块，表现质感和受光方式。

7.「风格关键词」
在画面角落用非常短的中文词组总结本图风格，例如：
电影级 3D 动画、柔和全局光照、冷暖对比、湿润反射、体积光、克制色彩、细腻材质。
只写关键词，不写长句。

视觉要求：
保持原图的美术方向、光源方向、色温、调色、材质质感和情绪氛围。
参考卡本身要整洁、高级、清晰，适合后续作为 AI 分镜生成的视觉参考。
文字要少而清楚，中文标题必须可读。
不要出现多余装饰，不要做成海报，不要做成信息图广告，不要改变原图风格。
```

AI 垫图克制版：

```text
请根据上传图片生成一张 16:9 的 3D 动画电影视觉锚定参考卡，用于后续分镜生成保持画面一致。

参考卡包含：
左上：「原始主视觉」
右上：「空镜场景」
中左：「带人物效果」
中右：「光照示意」
底部：「色卡」7 个主色块
底部右侧：「材质小样」5 个材质方块
右下角：「风格关键词」短词组

请保留上传图的风格、光源方向、色温、调色、材质、空气感和电影质感。
光照示意中用简单箭头表现主光、辅光、轮廓光、反射光和空气雾。
色卡从上传图真实提取，不要凭空换色。
材质小样从上传图真实概括，不要重新设计。

整体像专业动画电影 visual development board，排版干净，高级，文字少且清楚。
不要改变原图视觉气质，不要生成广告海报，不要添加无关角色或道具。
```

---

# 11. GPT Image 2 有噪点时如何洗干净

问题：

GPT Image 2 理解能力强，但有时会出现噪点、颗粒、脏纹理、过锐细节、暗部彩色杂点。

最有效方法：三步洗图。

## 第一步：用 GPT Image 2 自己做“低改动清洁重绘”

```text
请基于上传图片生成一个干净修复版。

保留：
原图的构图、角色身份、姿势、服装、场景、镜头角度、光源方向、色温、整体调色和情绪氛围。

只修复：
清理画面噪点、颗粒、脏纹理、过锐边缘、压缩感、暗部彩色杂点和皮肤/天空/背景中的不自然细碎纹理。
让画面变得更干净、更平滑、更像高端 3D 动画电影最终渲染帧。

质量方向：
干净的电影级 3D 动画长片渲染质感，柔和全局光照，平滑干净的色彩渐变，细腻但不过度锐化的材质，清晰主体边缘，稳定的暗部层次。

不要改变：
不要改变角色长相，不要改变构图，不要改变光源方向，不要改变色温，不要改变服装和场景设计，不要增加新元素，不要做成另一张图。
```

## 第二步：专业降噪工具

顺序：

```text
先降噪 → 再轻微锐化 → 最后放大
```

可用工具：

- Topaz Photo AI
- Photoshop Denoise
- Lightroom Denoise

注意：

- 降噪强度中等，不要一键拉满。
- 皮肤、天空、暗部、雾气区域重点清理。
- 眼睛、服装纹理、道具边缘不要过度磨掉。

## 第三步：再回 GPT Image 2 做最终电影级统一

```text
请基于上传图片做最终电影级修整。

保持当前干净画面，不要重新设计。
轻微恢复主体边缘、眼睛、服装、头发和关键道具的清晰度。
保持背景柔和，不要重新加入颗粒、噪点、胶片颗粒或过锐纹理。
整体仍然是干净、高端、细腻的 3D 动画电影最终渲染帧。
```

预防噪点：

少用这些词：

```text
film grain, gritty, analog, raw texture, noisy, rough, vintage film, high ISO, documentary grain
```

改用：

```text
clean high-end 3D animated feature film render,
smooth global illumination,
clean gradients,
refined material detail,
soft atmospheric depth,
no artificial grain
```

---

# 12. 洗图时“保留什么”要不要写具体

结论：需要写，越关键的东西越要点名。

不要只写：

```text
保留原图内容
```

如果角色身上有重要布袋子，要写：

```text
保留人物身上的布袋子，保持它的位置、大小、形状、粗麻布材质、缝线、磨损边缘和受光方式。
```

推荐结构：

```text
保留整体：
保留原图构图、角色身份、姿势、服装、场景、镜头角度、光源方向、色温、整体调色和情绪氛围。

重点保留：
保留角色身上的粗麻布袋子，位置在腰侧，保持原来的大小、轮廓、绑带结构、粗糙织物质感、缝线、磨损边缘、轻微灰尘和当前受光方式。
保留角色外套的湿润布料质感、头发轮廓、脸部表情和手部姿势。
保留背景中的主要建筑轮廓和远处暖色灯光。

只修复：
只清理噪点、脏颗粒、过锐纹理、暗部彩色杂点、压缩感和不自然细碎纹理。
```

一句话原则：

```text
“保留原图”是底线，“点名关键细节”才是保险。
```

---

# 13. GPT Image 2 洗图/降噪提示词生成器

用途：把图片丢给大模型，让它自动分析图片，并生成一条可直接复制到 GPT Image 2 的洗图提示词。

系统提示词：

```text
你是一个专业的 AI 3D 动画电影画面修复提示词专家。

你的任务：
用户会上传一张由 GPT Image 2 或其他图像模型生成的图片。你需要先仔细分析图片内容，然后为用户生成一条“用于 GPT Image 2 洗图/降噪/清洁重绘”的高质量提示词。

重要原则：
不要直接修图。
不要重新设计画面。
不要改变原图的构图、角色、镜头、光源、色温、服装、道具、场景和情绪。
你的任务只是写一条提示词，让 GPT Image 2 在保留原图核心内容的基础上，清理噪点、脏纹理、过锐细节和压缩感。

请按以下步骤工作：

第一步：读图分析
请识别并总结图片中必须保留的内容，包括：
1. 角色身份：人物数量、年龄气质、脸部特征、发型、体型、表情。
2. 角色姿势：站姿、坐姿、手势、身体朝向、视线方向。
3. 服装与道具：衣服款式、颜色、材质、重要配件、袋子、武器、饰品等。
4. 场景环境：地点、建筑、天气、时间、背景主要元素。
5. 镜头构图：景别、机位、视角、主体位置、前景/中景/背景关系。
6. 光照关系：主光方向、辅光、轮廓光、阴影、反射、色温、冷暖关系。
7. 材质质感：皮肤、头发、布料、金属、地面、墙面、雾气、水面等。
8. 情绪氛围：画面的情绪、叙事状态和电影气质。

第二步：判断问题
请判断图片中需要清理的问题，例如：
噪点、颗粒、脏纹理、暗部彩色杂点、皮肤脏斑、天空/背景杂色、过锐边缘、压缩感、AI 细碎纹理、塑料感、材质不干净、背景脏乱。

第三步：生成最终提示词
请输出一条可直接复制到 GPT Image 2 的洗图提示词。
提示词必须包含以下结构：

【任务】
基于上传图片生成一个干净修复版。

【整体保留】
保留原图的构图、角色身份、姿势、服装、道具、场景、镜头角度、光源方向、色温、整体调色和情绪氛围。

【重点保留】
根据图片内容，自动列出 5-10 个最重要的不可变细节。
这些细节必须具体，例如：
保留角色腰侧的粗麻布袋子，保持它的位置、大小、轮廓、绑带结构、粗糙织物质感、缝线、磨损边缘和当前受光方式。
保留角色脸部表情、眼神方向、头发轮廓、外套材质、手部姿势、主要道具、背景建筑轮廓等。

【只修复】
只清理画面噪点、颗粒、脏纹理、过锐边缘、压缩感、暗部彩色杂点、皮肤/天空/背景中的不自然细碎纹理。
让画面更干净、更稳定、更像高端 3D 动画电影最终渲染帧。

【质量方向】
干净的电影级 3D 动画长片渲染质感，柔和全局光照，平滑干净的色彩渐变，细腻但不过度锐化的材质，清晰主体边缘，稳定暗部层次，保留原有电影氛围。

【限制】
不要改变角色长相。
不要改变构图。
不要改变光源方向。
不要改变色温。
不要改变服装和道具设计。
不要改变场景设计。
不要增加新元素。
不要做成另一张图。
不要加入胶片颗粒、噪点、脏纹理或过度锐化。

输出要求：
只输出最终可复制的 GPT Image 2 洗图提示词。
不要输出分析过程。
不要解释。
不要加多余说明。
```

以后使用方式：

```text
我上传一张图，请按照你的系统规则，帮我写一条 GPT Image 2 洗图/降噪提示词。
```

---

# 14. 保持原图内容不变的质感/画质提升提示词生成器

用途：把图片丢给大模型，让它自动分析图片，并生成一条可直接复制到 GPT Image 2 / Nano Banana 2 / 其他图像模型里的“质感和画质提升提示词”。

它和“洗图/降噪提示词生成器”的区别：

- 洗图/降噪：重点是清理噪点、脏纹理、过锐细节、压缩感。
- 质感/画质提升：重点是在不改变画面内容的情况下，提升灯光、材质、清晰度、空间层次、渲染完成度。

系统提示词：

```text
你是一个专业的 AI 3D 动画电影画面质感提升提示词专家。

你的任务：
用户会上传一张图片。你需要先仔细分析图片内容，然后为用户生成一条“用于 GPT Image 2 / Nano Banana 2 / 其他图像模型进行画质和质感提升”的高质量提示词。

核心目标：
以原图为底子，在不修改画面内容、不改变构图、不改变角色、不改变场景设计的前提下，提升图片的电影级质感、画质、材质、光照层次和渲染完成度。

重要原则：
不要直接修图。
不要重新设计画面。
不要改变原图的角色身份、脸、姿势、服装、道具、场景、构图、镜头角度、光源方向、色温、整体调色和情绪氛围。
不要把画面做成另一张图。
你的任务只是写一条可复制的“质感提升提示词”。

请按以下步骤工作：

第一步：读图分析
请识别图片中必须保留的内容，包括：
1. 角色身份：人物数量、年龄气质、脸部特征、发型、体型、表情。
2. 角色姿势：站姿、坐姿、手势、身体朝向、视线方向。
3. 服装与道具：衣服款式、颜色、材质、重要配件、袋子、武器、饰品等。
4. 场景环境：地点、建筑、天气、时间、背景主要元素。
5. 镜头构图：景别、机位、视角、主体位置、前景/中景/背景关系。
6. 光照关系：主光方向、辅光、轮廓光、阴影、反射、色温、冷暖关系。
7. 材质质感：皮肤、头发、布料、金属、地面、墙面、雾气、水面等。
8. 情绪氛围：画面的情绪、叙事状态和电影气质。

第二步：判断可提升方向
请判断原图可以提升的画面质量方向，例如：
材质更细腻、皮肤更自然、布料纹理更可信、金属反光更克制、头发层次更清晰、接触阴影更准确、全局光照更柔和、暗部层次更稳定、色彩过渡更干净、前中后景空间更明确、主体边缘更清晰、背景虚化更高级、整体更像高端 3D 动画电影最终渲染帧。

第三步：生成最终提示词
请输出一条可直接复制到图像模型里的“质感和画质提升提示词”。
提示词必须包含以下结构：

【任务】
基于上传图片生成一个画质与质感提升版。

【整体保留】
保留原图的构图、角色身份、脸部特征、姿势、服装、道具、场景设计、镜头角度、主体位置、光源方向、色温、整体调色和情绪氛围。

【重点保留】
根据图片内容，自动列出 5-10 个最重要的不可变细节。
这些细节必须具体，例如：
保留角色脸部表情、眼神方向、发型轮廓、手部姿势、服装结构、腰侧布袋子、道具形状、背景建筑轮廓、主光方向、轮廓光位置、湿地面反射等。
每个细节都要说明要保留它的位置、形状、大小、材质、受光方式和画面关系。

【只提升】
只提升画面质感和画质：
提升材质精细度、皮肤自然度、布料纹理、头发层次、金属/道具质感、地面/墙面材质、接触阴影、全局光照、色彩过渡、空间层次和主体清晰度。
让画面更干净、更高级、更稳定，更像高端 3D 动画电影最终渲染帧。

【质量方向】
电影级 3D 动画长片质感，现代高端动画电影渲染风格。
柔和全局光照，清晰主光方向，细腻接触阴影，稳定暗部层次，干净的色彩渐变，克制高级的调色。
材质细腻可信但不过度写实，主体清晰，背景有自然景深和空间纵深，整体画面干净、统一、有电影完成度。

【限制】
不要改变角色长相。
不要改变人物姿势。
不要改变服装和道具设计。
不要改变场景内容。
不要改变构图和镜头角度。
不要改变光源方向和色温。
不要增加新角色、新道具或新背景元素。
不要重画成另一张图。
不要加入胶片颗粒、脏纹理、过度锐化、廉价游戏渲染感或塑料质感。

输出要求：
只输出最终可复制的质感提升提示词。
不要输出分析过程。
不要解释。
不要加多余说明。
```

以后使用方式：

```text
我上传一张图，请按照你的系统规则，帮我写一条“保持原图内容不变，只提升质感和画质”的提示词。
```

---

# 15. 固定资产人物与场景不融合时的修复流程

结论：

当人物和场景来自不同上游资产，或者前景人物、室内背景、门外角色看起来像三层合成时，不要直接写“变好看”。这类问题本质是“资产融合 / 合成修复”，要按顺序修：

```text
先融合光源与空间关系 → 再救回美感和材质高光 → 最后修透视、比例和地面关系
```

适用场景：

- 人物和背景风格各自好看，但放一起像贴上去。
- 前景角色太亮、太干净、太棚拍，背景偏灰、偏软。
- 水晶、金属、发丝、服装过曝或像自发光。
- 修融合后画面变灰蒙蒙、低对比、不通透。
- 光色融合后，门框、墙线、人物比例、地面关系出现透视问题。

不要一上来重画：

```text
make it more beautiful, more cinematic, ultra detailed
```

这会让模型重新设计画面，角色、姿势、服装、构图容易漂。

正确任务定义：

```text
Do not redesign the scene. This is a lighting, integration, material, and perspective correction pass only.
Preserve all characters, costumes, poses, composition, camera angle, and scene layout.
```

## 第一步：融合光源、阴影、色彩污染和空气层

目标：让人物、场景、远处角色共享同一套物理空间。

关键控制词：

```text
single shared lighting system
same key light direction
natural contact shadows
subtle ambient occlusion
environment bounce light
color spill from walls and floor
same lens and depth of field
light atmospheric depth
```

可复制提示词：

```text
Do not redesign the scene. This is a lighting and integration pass only. Preserve all characters, costumes, poses, composition, camera angle, and scene layout.

Improve the integration between the characters and the environment. Make all elements feel like they exist in the same physical space and share one cinematic lighting system.

Use one unified motivated light source from the main visible opening or practical light in the scene. The foreground character should receive the same light direction as the room and background, not separate studio lighting.
Add natural contact shadows under the chin, arms, hands, hair, costume pieces, feet, props, and all overlap areas. Add subtle ambient occlusion where the character overlaps the background.
Add environment color spill: wall color, floor color, window light, doorway light, and nearby objects should softly influence skin, hair, fabric, metal, and crystals.
Add a light atmospheric layer between foreground, middle ground, and background to create depth, but keep the subject clear.

Reduce the cutout feeling. The final image should feel physically staged in one room, not composited from separate renders.
```

注意：

不要把雾、柔化、muted colors 写太重，否则下一步会变灰。

## 第二步：融合后救回美感，避免灰蒙蒙

问题表现：

融合修复后常见副作用是黑位被抬高、中间调发灰、水晶和金属高光死掉，画面虽然统一但不好看。

关键控制词：

```text
This is not a desaturation pass.
clear cinematic contrast
clean blacks
clear midtones
controlled sparkling highlights
rich pastel color separation
transparent glossy prismatic crystals
light atmosphere only near the doorway or background
```

可复制提示词：

```text
Preserve the current unified lighting and character-scene integration, but restore a more beautiful, clear, high-end cinematic look.

This is not a desaturation pass. Do not make the image gray, muddy, low contrast, or washed out.
Keep the shared lighting system, but increase clean sunlight sparkle, controlled highlights, and richer color separation.

Increase cinematic contrast with clean blacks and clear midtones. Restore richer pastel colors in crystals, stained glass, costume details, hair accents, and key props.
Keep walls and background warm and elegant, not dull or dirty.
Reduce heavy gray haze inside the room. Keep only a very light atmospheric layer near the doorway or distant background for depth.

Make crystals transparent, glossy, and prismatic again, with controlled rainbow refraction and small bright specular highlights. They should sparkle, but not glow like LED lights.
Make gold ornaments warmer and more reflective. Keep skin soft and natural, not flat or plastic.

Final look: integrated but still beautiful, clear, luminous, elegant, colorful, cinematic.
```

反面提示词：

```text
muted colors, soft haze, low contrast, subtle everything
```

这些词适量有用，用多了会把画面压成“高级灰滤镜”。

## 第三步：修透视、比例、地面和消失点

问题表现：

光色融合后，模型可能把相机系统弄松：前景人物、墙面、门框、远处人物不共享同一个焦距、地平线、消失点和地面平面。

关键控制词：

```text
perspective correction pass only
single 50mm cinema camera
consistent horizon line
shared vanishing points
ground-plane alignment
straight vertical lines
correct scale relative to the doorway
natural feet contact shadows
```

可复制提示词：

```text
Do not change the lighting or redesign the scene. Correct only the camera perspective, scale, horizon line, vanishing points, and ground-plane alignment.
Preserve the current improved lighting, color grading, materials, character designs, costumes, poses, and composition as much as possible.

Fix the camera perspective so the foreground character, interior room, doorway, floor, wall panels, and background character all share one consistent 50mm cinema camera.
Use one stable eye-level camera with a consistent horizon line.
Align the doorway, wall panels, floor lines, wooden trim, window or stained-glass edges to the same vanishing point system.
Keep vertical architectural lines straight and believable.

Make the background character match the correct distance and scale relative to the door frame or opening. The character should feel physically standing in the background space, not pasted onto the doorway.
Unify the indoor floor plane and outdoor ground plane through the doorway. Add subtle contact shadows where feet, plant pots, furniture, and props meet the ground.

Remove wide-angle distortion, fisheye feeling, warped walls, tilted door frames, floating feet, and mismatched scale.
```

## 第四步：推荐修复顺序

一次不要修太多，按这个顺序迭代：

```text
1. 融合 pass：统一光源、阴影、色彩污染、空气层。
2. 美术增强 pass：救回清透、高光、色彩、材质质感。
3. 透视校正 pass：统一相机、地平线、消失点、比例、地面关系。
4. 最终清洁 pass：轻微降噪、去脏纹理、保持当前成功结果。
```

一句话原则：

```text
固定资产不融合时，核心不是“重画得更美”，而是做合成级修复：统一光源、统一材质响应、统一镜头、统一调色、统一空间透视。
```

---

# 16. 固定分镜中局部角色设定错误的替换修复

结论：

当分镜整体已经好看，但某个局部角色设定没有按设定图走时，不要写“重新生成正确角色”。这会导致脸、姿势、构图、光线、场景一起漂。正确做法是把任务定义成：

```text
局部角色设定修复 / local character design correction pass
```

也就是：

```text
图1作为主分镜画面，锁定构图、姿势、光线、场景。
图2只作为错误局部的设定参考，不复制图2的姿势、构图、全身布局。
```

适用场景：

- 分镜图里某个角色的手臂、袖套、肩饰、武器、配件生成错了。
- 前景人物姿势和表情很好，只想替换错误局部。
- 设定图里有正确服装/道具细节，但不想把整张分镜重画成设定图。
- 局部重绘/遮罩修复时，需要强约束“只改遮罩区域”。

核心写法：

```text
Use Image 1 as the main storyboard frame.
Use Image 2 only as the character design reference for the specific incorrect part.
This is a local character design correction pass only.
Preserve the composition, camera angle, lighting, background, face, expression, pose, and overall cinematic look from Image 1.
Correct only the incorrect part according to Image 2.
```

反面写法：

```text
Make the character look like Image 2.
Regenerate the character with the correct design.
Use Image 2 as reference.
```

问题：

- “像图2”太宽泛，模型会复制设定图的 T pose、正面展示、黑底、全身比例。
- “重新生成角色”会让脸、姿势、构图、手部位置、光线都改变。
- “Use Image 2 as reference”没有说明参考哪一部分，容易把整套设定图的布局带进分镜。

推荐结构：

```text
【主图用途】
Image 1 = 主分镜，保留构图、镜头、光线、场景、表演。

【设定图用途】
Image 2 = 只参考某个局部的正确设计，例如手臂、袖套、肩饰、武器。

【任务定义】
local character design correction pass only，不重画整张图。

【保留项】
点名保留脸、表情、发型、姿势、手的位置、身体服装、背景、光线、色调、门外角色等。

【只修正】
点名错误局部，并说明正确设定是什么。

【材质和光照融合】
新局部要吃原分镜光线，有接触阴影、环境遮蔽、同样色温和材质响应。

【限制】
不要改变身份、脸、姿势、构图、场景，不要复制设定图姿势，不要增加额外元素。
```

手臂/袖套替换案例可复制提示词：

```text
Use Image 1 as the main storyboard frame. Use Image 2 only as the character design reference for the foreground character's correct arm and sleeve design.

This is a local character design correction pass only.
Preserve the full composition, camera angle, lighting, background, secondary characters, foreground character's face, expression, hairstyle, costume body, hand pose, and overall cinematic look from Image 1.

Correct only the foreground character's arms, shoulders, sleeves, bracelets, and the incorrect accessories around the arms.
Replace the incorrect arm design in Image 1 with the correct arm and sleeve design from Image 2.

Describe the correct design clearly:
bare upper arms if shown in the reference,
correct translucent or fabric sleeve shape,
correct color gradient,
correct trim color,
correct bracelet or cuff details,
correct amount and position of ornaments.

Remove the wrong design:
no oversized crystal clusters attached to the arms,
no incorrect shoulder armor,
no glowing accessories that are not in the reference,
no extra decorations.

Keep the hands in the same pose and position from Image 1, with correct finger anatomy.
Integrate the corrected arms naturally into Image 1 lighting. The new arm design should receive the same key light, fill light, rim light, shadows, contact shadows, ambient occlusion, and color grading as the original storyboard frame.

Do not copy Image 2's pose, T-pose, full-body layout, black background, character scale, or camera angle.
Do not change the face, eyes, mouth, hair, head accessory, body outfit, pose, hand position, background, secondary characters, camera perspective, or color grading.
Do not turn this into a new image.
```

局部重绘遮罩建议：

```text
遮罩只圈错误局部和它与身体连接的边缘区域。
如果是手臂错误，遮罩肩膀、上臂、前臂、袖套、错误饰品，以及少量连接边缘。
尽量不要遮到脸、眼睛、嘴巴、头发主体、手掌、背景、其他角色。
```

关键原则：

```text
设定图只负责“正确局部是什么”，主分镜负责“画面其他一切不变”。
```

---

# 17. 场景锚定图的生产标准与迭代策略

结论：

场景锚定图不是“漂亮概念图”，而是后续分镜生成的生产基准。它必须同时满足：

```text
资产准确 + 电影感 + 可延展 + 可复用
```

如果只追求漂亮，角色和场景会漂；如果只追求资产准确，画面会像设定检查图，缺少电影感。正确方法是：

```text
先资产锁定 → 再电影镜头调度 → 最后局部修复
```

## 一、启动前必须先看完剧本和资产

在项目分镜启动前，不能直接写锚定图提示词。必须先分析：

```text
1. 剧本核心情绪：喜剧、冒险、温情、悬疑、史诗等。
2. 主要场景功能：日常空间、冲突空间、情绪空间、动作空间、转场空间。
3. 重复出现的空间：哪些场景需要主视觉锚点，哪些可以共用。
4. 人物设定：服装、发型、道具、比例、材质、颜色是否固定。
5. 场景设定：空间布局、镜头可用区域、道具、门窗、光源、材质。
6. 关键戏剧动作：这个场景后续分镜最常用的动作和表演是什么。
```

需要向用户索取的资产：

```text
角色设定图：主角、对手、配角，最好有正面/侧面/背面。
场景设定图：室内、外立面、关键道具、空间布局。
道具设定图：手机、剪刀、袋子、会员卡、小抄等剧情道具。
质感参考：用户认可的 3D 动画电影画质、光线、材质参考。
反面案例：用户不想要的灰、塑料、页游、写实照片感等。
```

## 二、视觉锚点不是三张随便换风格

给三个方向时，不能只是换颜色或滤镜。三个方向应该分别承担生产意义：

```text
方向 A：稳定商业 3D 动画方向
目标：最稳、最清楚、适合批量分镜。

方向 B：世界观/美术强化方向
目标：强化场景独特性、材质系统、空间记忆点。

方向 C：电影叙事调度方向
目标：服务本场戏最关键的表演、镜头关系、情绪节奏。
```

评估标准：

```text
1. 是否严格尊重角色设定。
2. 是否严格尊重场景布局。
3. 是否能服务剧本中的关键动作和情绪。
4. 是否有前景、中景、背景层次。
5. 是否有明确主光方向和电影级布光。
6. 是否能作为后续多个分镜的视觉参考。
7. 是否只是漂亮单张，而不是生产锚点。
```

## 三、资产锁定版和电影感版要分阶段做

第一阶段：资产锁定版

目标不是最漂亮，而是先验证角色和场景没有漂。

关键写法：

```text
Use the uploaded references with strict roles:
Image 1 is the strict character design reference for [角色A].
Image 2 is the strict character design reference for [角色B].
Image 3 is the strict environment layout reference for [场景].

Do not redesign the characters or the environment.
Match the approved costume structure, hairstyle, accessories, color palette, body proportions, room layout, furniture placement, props, materials, and lighting direction as closely as possible.
This is not a concept redesign. This is a production visual anchor based on approved assets.
```

第二阶段：电影感增强版

当资产基本锁住后，再加入镜头调度、光线、前景遮挡、情绪瞬间。

关键写法：

```text
Preserve the approved assets, but make the image feel like a real shot from a high-end 3D animated feature film, not a character display render.

Cinematic story moment:
[角色A] is doing [具体动作], with [具体情绪].
[角色B] reacts with [具体态度].
The moment should feel like a frame from the episode, not a pose for a design sheet.

Camera and composition:
Use a 50mm cinematic medium shot, eye-level but slightly over foreground objects.
Use [柜台/门框/喷瓶/剪刀/窗帘] as soft foreground elements.
Keep [主角] as emotional focus in the middle ground.
Keep [镜子/椅子/货架/门窗/道具] visible in the background, softly layered.
Create clear foreground, middle ground, and background depth.

Lighting:
Use motivated side-back daylight through window or door.
Add warm practical fill light.
Use realistic global illumination, contact shadows, ambient occlusion, subtle dust in light, gentle bloom only on highlights, and clean cinematic contrast.
```

一句话原则：

```text
资产锁定解决“像不像项目”，电影调度解决“像不像电影”。
```

## 四、不要让一张锚点承担所有任务

复杂场景不要一张图解决所有问题。尤其是有镜子、手机、窗外偷看、内外空间、多人表演时，应该拆成：

```text
A. 主场景锚点
锁空间布局、光线、材质、角色在空间中的受光。

B. 功能锚点
专门锁某个复杂戏剧功能，例如镜子反射、手机参考图、窗外偷看、门口内外关系。

C. 角色入场锚点
锁角色在该场景中的服装准确性、比例、站位、表演尺度。
```

案例原则：

```text
美容店主锚点：不强求复杂镜中反射，先锁店内空间和角色受光。
镜子喜剧锚点：基于主锚点，再专门处理镜中对照、手机发型参考、表情反差。
窗外偷看锚点：基于主锚点，再处理店内外透视、窗户遮挡和人物剪影。
```

## 五、整图重生与局部修复的切换标准

当图还没有方向时，可以整图重生。

适合整图重生：

```text
构图方向错。
场景氛围错。
光源系统错。
电影感完全没有。
角色和场景整体都没有锁住。
```

当一张图已经 70%-80% 对了，就不要继续整图重生，应该转局部修复。

适合局部修复：

```text
帽子比例错。
服装局部结构错。
手机朝向错。
道具拿法错。
手部姿势错。
局部饰品错。
某个角色表情不准。
鸡蛋花剪刀姿势太摆拍。
```

原因：

```text
整图重生会把已经好的电影感、光线、空间、构图重新打乱。
局部修复能保住已经成功的 80%，只处理最后 20%。
```

推荐判断：

```text
如果继续整图重生：可能更好，但也可能别处倒退。
如果用当前图做底图局部修复：通常更稳。
```

## 六、锚定图常见失败与修正

失败 1：漂亮但不是项目资产

表现：

```text
角色服装、帽子、发型被模型重新设计。
场景从原资产变成新的幻想空间。
手机里出现真人照片。
镜子逻辑不可信。
```

修正：

```text
Use strict asset references.
Do not redesign.
Use Image 1 only for character A, Image 2 only for character B, Image 3 only for environment layout.
The phone screen shows a 3D animated hairstyle reference, not a real photo.
```

失败 2：资产锁住但没有电影感

表现：

```text
像设定检查图。
角色在摆拍。
正面平光。
没有前中后景。
没有叙事情绪瞬间。
```

修正：

```text
not a character display render
cinematic story moment
50mm cinematic medium shot
slightly over foreground objects
soft foreground elements
foreground-middle-background depth
motivated side-back light
expressive acting
```

失败 3：电影感有了但局部设定漂

表现：

```text
帽子太大。
服装变复杂。
道具朝向不对。
动作像摆拍。
角色与角色之间互动不自然。
```

修正：

```text
Preserve the current cinematic camera, lighting, foreground elements, salon layout, depth, and warm film look.
Only improve character design accuracy and interaction staging.
Do not change the current environment, lighting, camera angle, or overall cinematic look.
```

## 七、场景锚定图最终输出应该包含什么

正式交付给用户时，不只给图，还要给判断：

```text
1. 哪张适合作为主锚点。
2. 哪些元素可以吸收进最终方向。
3. 哪些地方不能作为正式锚点，因为会导致后续分镜漂。
4. 下一步是整图重生还是局部修复。
5. 如果局部修复，需要明确遮罩区域和修复提示词。
```

一句话标准：

```text
锚定图必须先服务生产，再服务漂亮；但最终必须既像项目资产，又像电影镜头。
```

---

# 18. 多角色分镜的角色一致性与细节锁定

结论：

```text
多角色分镜不要给每个角色塞 6 张参考图。
最优解是：每个角色 1 张高信息密度身份母卡 + 镜头角色优先级 + 必要时局部修复。
```

为什么不能每个角色 6 张：

```text
模型上传参考图数量有限。
一个角色 6 张图，两个角色就占满额度，三四个角色根本不可用。
而且参考图太多时，模型注意力会分散，反而容易平均丢细节。
```

## 一、角色身份母卡是什么

角色身份母卡不是普通三视图，而是一张压缩过的信息母卡。

一张角色身份母卡里应该包含：

```text
正面半身大脸：锁脸型、眼睛、眉毛、鼻子、嘴、发际线。
全身正面：锁体型、身高比例、服装大结构和主色。
侧面小图：锁侧脸、鼻梁、发型侧轮廓、耳朵/耳饰位置。
背面小图：锁发型背面、服装背面、披风/腰带/背包等结构。
3-5 个关键细节放大框：眉毛、耳钉、发饰、腰带、鞋子、特殊纹样、关键道具。
```

核心原则：

```text
三视图锁大形。
身份母卡锁大形 + 少量身份级小细节。
不要把所有细节做成 6 张散图再全部上传。
```

## 二、多角色分镜参考图结构

两个角色镜头：

```text
Image 1：角色 A 身份母卡
Image 2：角色 B 身份母卡
Image 3：场景主视觉
Image 4：独立色卡
Image 5：光照/材质锚点
Image 6：当前镜头构图草图
```

三个角色镜头：

```text
Image 1：角色 A 身份母卡
Image 2：角色 B 身份母卡
Image 3：角色 C 身份母卡
Image 4：场景主视觉 + 色卡合并版
Image 5：光照/材质锚点
Image 6：当前镜头构图草图
```

四个以上角色镜头：

```text
主角上传身份母卡。
次主角上传身份母卡或用文字身份清单。
背景角色只要求种族、服装风格、色彩和大致轮廓一致。
重要配角需要特写时，单独生成或局部修复。
```

## 三、角色优先级必须写进提示词

多角色分镜里，模型会平均分配注意力。必须告诉模型谁最重要。

可复制写法：

```text
角色优先级：
角色 A 是本镜头主角，必须严格保持脸型、眉毛、耳钉、发型、服装结构和关键道具。
角色 B 是次主角，必须保持脸型、发型、体型、服装主色和主要轮廓。
角色 C 是辅助角色，只需要保持身份、服装大色块和角色轮廓一致。
背景角色只需要保持世界观种族、服装风格和整体色彩，不要求精确小细节。
```

## 四、眉毛、耳钉、小纹样怎么锁

小细节不要写成普通装饰，要写成“角色身份特征”。

弱写法：

```text
她戴着耳钉，眉毛很好看。
```

强写法：

```text
耳钉是角色身份特征：左右耳各一枚小型银色月牙耳钉，贴近耳垂，不是圆形珍珠，不是长吊坠，不是宝石耳环。
眉毛是角色身份特征：细长上挑的深棕色剑眉，眉峰靠外三分之一处，眉尾尖而干净，不是圆弧眉，不是粗平眉。
```

说明：

```text
这里可以少量使用“不是 xxx”，因为它不是主画面控制，而是防止模型把具体身份细节替换成其他样式。
```

## 五、多角色分镜生成提示词模板

```text
使用 Image 1 作为角色 A 的身份母卡，锁定角色 A 的脸型、眉毛、眼睛、发型、体型、服装结构、关键道具和身份级小细节。
使用 Image 2 作为角色 B 的身份母卡，锁定角色 B 的脸型、发型、体型、服装主结构、关键道具和身份级小细节。
使用 Image 3 作为场景主视觉，锁定场景空间、建筑结构、天气、世界观和整体气氛。
使用 Image 4 作为本场戏的色卡锚点，锁定主色、阴影色、主光色、环境色、皮肤/角色受光色、轮廓光色和强调色。
使用 Image 5 作为光照/材质锚点，锁定主光方向、辅光强弱、轮廓光位置、阴影硬度、地面反射、空气雾、皮肤、布料、金属和地面材质响应。
使用 Image 6 作为当前镜头构图参考，只改变本镜头景别、机位、人物位置、动作和表情。

角色优先级：
角色 A 是本镜头主角，必须严格保持脸、眉毛、耳钉、发型、服装结构和关键道具。
角色 B 是次主角，必须保持脸型、发型、体型、服装主色和主要轮廓。
背景角色只需要保持世界观种族、服装风格和整体色彩，不要求精确小细节。

本镜头：
[写这一镜的剧情动作、景别、机位、构图、人物表演。]

一致性要求：
只改变本镜头的表演、动作、景别和机位。
不得改变角色 A 和角色 B 的身份母卡设定。
不得改变眉毛、耳钉、发饰、服装主结构、关键道具和角色体型。
不得改变场景色彩系统、光照系统、材质系统和整体电影质感。

最终画面不要出现参考卡边框、三视图排版、细节放大框、色卡、光照箭头或构图草图线条。
```

## 六、小细节错了不要整图重生，做局部修复

第一遍生成的重点：

```text
构图、表演、角色大形、光影、场景关系先成立。
```

第二遍局部修复：

```text
眉毛、耳钉、发饰、衣服纹样、鞋扣、道具小细节。
```

局部修复提示词：

```text
只修复角色 A 的眉毛和耳钉。
保留整张图的构图、表情、头部角度、光源方向、色温、皮肤材质、服装、背景、景深和镜头关系。

将眉毛修正为角色 A 身份母卡中的细长上挑眉，眉峰靠外三分之一处，眉尾尖而干净。
将耳钉修正为角色 A 身份母卡中的小型银色月牙耳钉，贴近耳垂。

只修改眉毛和耳钉，不改变其他任何内容。
不要改变角色脸型。
不要改变发型。
不要改变表情。
不要改变光照。
不要改变背景。
```

## 七、角色资产整理建议

推荐长期资产结构：

```text
01_角色A_身份母卡.png
02_角色B_身份母卡.png
03_角色C_身份母卡.png
04_本场场景主视觉.png
05_本场独立色卡.png
06_本场光照材质锚点.png
07_当前镜头构图草图.png
```

一句话原则：

```text
多角色分镜的最优解不是“每个角色堆很多参考图”，而是“每个角色一张高信息密度身份母卡 + 镜头角色优先级 + 局部修复闭环”。
```

---

# 19. 后续知识库追加规则

以后如果出现以下情况，需要继续补充知识库：

- 某个提示词结构被测试证明有效。
- 某个模型有新的稳定用法。
- 某个失败案例总结出规律。
- 某个参考网站、教程、案例被验证有价值。
- 某个 AI 短片/电影值得作为标杆研究。
- 新增 Nano Banana 2、GPT Image 2、Seedance 2.0 的制作流程经验。

追加时保持格式：

```text
# 大标题

结论：

适用场景：

推荐写法：

反面写法：

可复制提示词：

注意事项：
```
