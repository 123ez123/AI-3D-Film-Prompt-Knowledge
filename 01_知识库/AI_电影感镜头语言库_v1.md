# AI 电影感镜头语言库 v1

更新时间：2026-07-03

用途：这不是传统摄影术语大全，而是一套给 AI 视频模型使用的电影感镜头卡库。重点服务 Seedance、可灵、Runway、Pika 等视频模型，用来改善分镜、图生视频、视频提示词里的镜头设计。

参考资料：Runway Camera Terms、Kling Camera Control Guide、Kling Prompt Guide、Vidu AI Camera Angles Test、ImagineArt Camera Movement Prompts、Creative Bloq AI film workflow。  
可信度说明：官方资料用于确认模型能识别的常见镜头词；创作者测试用于判断哪些镜头更容易出电影感；复杂镜头仍需要实际抽卡验证。

---

## 0. 使用规则

AI 镜头提示词最怕“又想低机位、又想过肩、又想大特写、又想环绕、又想长镜头”。模型会不知道先听谁的。

更稳的写法：

```text
镜头/角度放最前 + 主体 + 动作 + 环境 + 镜头运动 + 情绪目的
```

例子：

```text
Low-angle slow push-in on the young warrior standing in the rain, the camera looks up from near the ground, his silhouette grows larger, tense heroic awakening.
```

中文理解：

```text
低机位缓慢推近，拍雨中的年轻战士。镜头从接近地面的高度仰拍，角色轮廓越来越大，表达紧张的英雄觉醒。
```

稳定等级：

- A 稳：多数 AI 视频模型容易理解，可优先使用。
- B 可用：能出效果，但建议配合参考图或多抽几次。
- C 高级：电影感强，但 AI 容易误解，需要短段测试。

模型建议：

- Seedance：适合写成 15 秒内的镜头时间线，动作和情绪变化要清楚。
- 可灵：适合角色一致性、元素参考、镜头运动明确的提示词。
- Runway：适合精确写 camera movement、shot type、composition。
- Pika：适合简单直接的视觉动作，不要堆太多专业术语。

---

## 0.1 按情绪快速选镜头

创作时不要先想术语，先想这一段要观众感觉到什么。

```text
强透视：01 / 10 / 14 / 41 / 43
速度感：03 / 33 / 36 / 38 / 41 / 42A / 42B / 46 / 52 / 55 / 57 / 59 / 60 / 61
孤独感：09 / 20 / 25 / 27 / 40 / 44 / 53
压抑感：02 / 03 / 05 / 06 / 07 / 18 / 24 / 47 / 58 / 64
少年感：52 / 53 / 54 / 55
喜剧感：51 / 56 / 57 / 59 / 61
角色登场：09 / 10 / 12 / 14 / 15 / 16
对话张力：17 / 18 / 19 / 20 / 21 / 22 / 24
悬疑揭示：25 / 26 / 27 / 28 / 29 / 30 / 31 / 32 / 58 / 60 / 64
动作爆发：33 / 34 / 35 / 36 / 37 / 38 / 41 / 42A / 42B / 50 / 57 / 59 / 61 / 66
高级转场：57 / 60 / 61 / 66
特殊心理运镜：58 / 62 / 65
```

简单判断：

```text
想要角色强：用低机位、强透视、推近。
想要角色弱：用俯拍、远景、负空间。
想要速度快：加近处前景掠过，不要只写“快速移动”。
想要少年感：让世界比少年大，动作有冲动，表情有倔强。
想要喜剧感：让道具、空间、旁观者制造笑点，不只靠夸张表情。
```

---

# 1. 情绪压迫类

## 01. 低角度压迫推近

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：摄像机放低，从下往上拍角色，同时慢慢靠近。角色会显得更高、更强、更有压迫感。

适合剧情/情绪：反派登场、主角觉醒、审判、威胁、权力反转。

中文提示词：

```text
低机位缓慢推近，镜头从接近地面的高度仰拍角色，角色站在画面中央，身体轮廓越来越大，形成强烈压迫感和威胁感。
```

English prompt:

```text
Low-angle slow push-in on the character, the camera looks up from near the ground, the figure grows larger in frame, creating a powerful and intimidating presence.
```

翻车提醒：不要同时加“俯拍”或“鸟瞰”，这会和低机位冲突。

## 02. 天花板压迫俯拍

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：从高处往下拍，角色被压在画面下方或狭小空间里，像被环境困住。

适合剧情/情绪：无助、被审问、被困、心理压力、命运压顶。

中文提示词：

```text
高机位俯拍角色，镜头从上方压下来，角色显得很小，周围空间像墙一样挤压他，画面表达无助和心理压迫。
```

English prompt:

```text
High-angle overhead shot looking down on the character, the surrounding space presses in around them, making the figure look small, trapped, and emotionally overwhelmed.
```

翻车提醒：如果想保留角色表情，不要拍得太高；太高会变成纯空间图。

## 03. 狭窄空间贴身跟拍

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头离人物很近，跟着他在狭窄通道里走，观众会感觉喘不过气。

适合剧情/情绪：逃跑、追踪、焦虑、秘密行动、人物被逼到角落。

中文提示词：

```text
贴身手持跟拍角色穿过狭窄空间，镜头距离角色很近，墙面从两侧快速擦过，画面有紧张、拥挤、无法逃脱的感觉。
```

English prompt:

```text
Tight handheld tracking shot following the character through a narrow space, walls sliding past on both sides, the camera stays close to the body, creating claustrophobic tension.
```

翻车提醒：不要让镜头运动太快，否则 AI 容易糊成普通奔跑镜头。

## 04. Dutch Angle 失衡镜头

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：画面故意倾斜，观众会觉得世界不稳，角色心理也不稳。

适合剧情/情绪：恐惧、眩晕、世界观崩塌、角色发现真相、反派精神压迫。

中文提示词：

```text
倾斜构图的 Dutch angle 镜头，角色站在不稳定的画面中，地平线明显歪斜，表达心理混乱和危险临近。
```

English prompt:

```text
Dutch angle shot with a tilted horizon, the character stands inside an unstable frame, creating psychological unease and a sense that danger is closing in.
```

翻车提醒：只写轻微倾斜即可；倾斜过度会像画面坏掉。

## 05. 前景黑影压迫

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：画面前面放一大片黑影或模糊物，角色被挤在后面，像被暗处的东西盯着。

适合剧情/情绪：监视、被跟踪、恐惧、秘密观察、危险潜伏。

中文提示词：

```text
用模糊的黑色前景遮挡画面一侧，角色在远处被压在狭小画面里，像被暗处的人监视，气氛紧张。
```

English prompt:

```text
Foreground shadow occlusion covers one side of the frame, the character appears small in the background, as if watched from the darkness, creating quiet suspense.
```

翻车提醒：前景遮挡不要挡住主体脸部，除非你故意要神秘感。

## 06. 长焦压缩压迫

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：用长焦感把背景压近，角色好像被后面的巨大环境追上。

适合剧情/情绪：命运逼近、城市压迫、人群威胁、怪物/建筑压迫。

中文提示词：

```text
长焦压缩感镜头，角色站在前景，远处巨大的建筑或人群被压得很近，背景像要吞没角色，表达压迫和无处可逃。
```

English prompt:

```text
Telephoto compression shot, the character stands in the foreground while massive background structures feel unnaturally close, making the world seem to press toward them.
```

翻车提醒：有些模型不理解 telephoto compression，可补一句“background feels closer and larger than normal”。

## 07. 正面静止凝视

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：角色正面对镜头不动，镜头也不动，靠沉默和眼神制造压力。

适合剧情/情绪：审判、对峙、冷静威胁、角色压住情绪。

中文提示词：

```text
正面静止特写，角色直视镜头，脸部几乎不动，只靠眼神和呼吸表达压迫感，背景安静，气氛凝固。
```

English prompt:

```text
Static frontal close-up, the character stares directly into camera, almost motionless, only subtle breathing and eye tension reveal the pressure of the moment.
```

翻车提醒：如果角色不是要看观众，而是看对手，就改成“直视画外对手”。

## 08. 影子先到镜头

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：人还没出现，影子先盖到画面里，制造“危险来了”的感觉。

适合剧情/情绪：反派出现、怪物靠近、转折前一秒、角色被笼罩。

中文提示词：

```text
角色本人还未入画，巨大的影子先从画面边缘覆盖地面和墙面，随后角色慢慢走入画面，形成压迫感。
```

English prompt:

```text
The character's large shadow enters the frame before the body appears, spreading across the floor and wall, then the figure slowly steps into view with ominous presence.
```

翻车提醒：需要明确“影子先出现，角色随后出现”，否则模型可能直接让角色站在画面里。

# 2. 角色登场类

## 09. 背影剪影入场

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：先拍角色背影或剪影，不立刻露脸，让观众先感受气场。

适合剧情/情绪：主角登场、神秘人物出现、孤独英雄、命运感开场。

中文提示词：

```text
远景背影剪影入场，角色背对镜头站在强光前，身体只露出清晰轮廓，环境比角色更大，营造神秘和电影感。
```

English prompt:

```text
Wide silhouette entrance shot from behind, the character stands against a strong backlight, only the outline is visible, the environment feels larger than the figure.
```

翻车提醒：如果要保留角色身份，不要全程只剪影，后面要安排揭脸镜头。

## 10. 从脚到脸 Tilt-up 揭示

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头先拍脚或武器，再慢慢向上摇到脸，像正式介绍一个角色。

适合剧情/情绪：英雄登场、反派登场、角色换装、身份揭示。

中文提示词：

```text
从角色脚部开始的慢速 tilt-up 镜头，镜头沿着服装和身体向上移动，最后停在脸部特写，正式揭示角色身份。
```

English prompt:

```text
Slow tilt-up reveal starting on the character's feet, the camera travels upward along the costume and body, ending on a close-up of the face.
```

翻车提醒：不要同时写“固定镜头”，因为 tilt-up 本身就是镜头运动。

## 11. 前景遮挡揭示

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：先被门、柱子、布帘、树枝挡住，镜头移动后角色慢慢露出来。

适合剧情/情绪：神秘登场、偷看、发现目标、进入新世界。

中文提示词：

```text
前景物体遮挡角色，镜头缓慢横移，角色从遮挡后逐渐显露出来，像观众刚刚发现这个人。
```

English prompt:

```text
Foreground reveal shot, an object blocks the character at first, then the camera slowly slides sideways and the character is gradually revealed from behind the obstruction.
```

翻车提醒：前景物要简单，比如门框、柱子、树枝；复杂前景容易抢主体。

## 12. 逆光轮廓英雄揭示

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：角色背后有强光，身体边缘发亮，像从光里走出来。

适合剧情/情绪：主角出现、救场、觉醒、神圣感、梦幻感。

中文提示词：

```text
强逆光角色揭示镜头，角色从光源前走出，身体边缘有明亮轮廓光，面部逐渐被看清，气氛庄重而有力量。
```

English prompt:

```text
Backlit hero reveal, the character steps out in front of a strong light source, bright rim light outlines the body, the face slowly becomes visible with solemn power.
```

翻车提醒：逆光太强会让脸完全黑掉；如果要看脸，写“face gradually becomes visible”。

## 13. 门框入画

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：角色从门口进入，门框天然形成画框，登场会更有仪式感。

适合剧情/情绪：进入危险空间、回家、审判室、角色带来转折。

中文提示词：

```text
门框构图的角色入场镜头，角色从门外走进画面，门框像画中画一样包住角色，强调他进入这个故事空间。
```

English prompt:

```text
Doorframe entrance shot, the character steps into frame through a doorway, the doorframe creates a frame-within-frame composition around the figure.
```

翻车提醒：适合室内或建筑场景；空旷自然场景可以换成洞口、树枝、桥洞。

## 14. 低机位脚步入场

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：先拍脚步踩进画面，再暗示角色身份和气势。

适合剧情/情绪：反派逼近、英雄回归、追踪者出现、战争/决斗前。

中文提示词：

```text
低机位脚步特写，角色的脚从画面外踏入，地面微微震动，随后镜头保持低角度跟随脚步向前，制造登场气势。
```

English prompt:

```text
Low-angle footstep entrance, the character's feet step into frame from off-screen, the ground feels heavy under each step, the camera tracks forward close to the floor.
```

翻车提醒：如果角色是轻盈型，不要写 ground shakes，可改为“soft precise steps”。

## 15. 人群分开式登场

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：人群向两边让开，主角从中间出现，很有舞台感。

适合剧情/情绪：重要人物登场、王者归来、集体注视、权力中心。

中文提示词：

```text
人群从画面中央向两侧分开，主角从人群后方走出，镜头缓慢推近，所有人的视线都指向主角，形成强烈登场仪式感。
```

English prompt:

```text
The crowd parts to both sides as the main character walks forward through the center, the camera slowly pushes in, every gaze turns toward the character.
```

翻车提醒：群像容易乱，建议短镜头使用，角色参考图要清楚。

## 16. 镜中第一次露脸

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：不是直接拍脸，而是先在镜子、水面、玻璃反射里看到角色。

适合剧情/情绪：身份秘密、自我怀疑、变身后第一次看自己、心理分裂。

中文提示词：

```text
角色第一次露脸出现在镜面反射中，真实身体在画面边缘模糊，镜中脸部清晰，表达身份秘密和自我凝视。
```

English prompt:

```text
First face reveal through a mirror reflection, the real body is soft at the edge of frame while the reflected face is sharp and emotionally charged.
```

翻车提醒：反射镜头容易把脸画错；重要角色最好配合身份母卡。

# 3. 对话互动类

## 17. 过肩反打

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：从一个人的肩膀后面拍另一个人，观众能感觉两个人在同一个空间对话。

适合剧情/情绪：对话、审问、告白、谈判、冲突升级。

中文提示词：

```text
过肩反打镜头，前景保留一侧角色的肩膀和头部轮廓，焦点落在对面说话角色的脸上，两人视线准确对接。
```

English prompt:

```text
Over-the-shoulder reverse shot, one character's shoulder and head silhouette remain in the foreground, focus on the opposite speaker's face, eyelines match clearly.
```

翻车提醒：AI 容易把两个人融合，前景角色要写成 silhouette 或 blurred foreground。

## 18. 肩后前景压迫

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：前景人的肩膀占很大画面，后面的人被压小，显示权力不平等。

适合剧情/情绪：审问、上级压下级、威胁、被逼迫的谈话。

中文提示词：

```text
肩后压迫构图，前景角色的肩膀和背影占据画面一侧，后景角色被挤在较小空间里，表达双方权力不平等。
```

English prompt:

```text
Dominant over-the-shoulder composition, the foreground character's shoulder and back occupy much of the frame, the other character is compressed into a smaller space.
```

翻车提醒：不要让前景完全遮住后景角色表情。

## 19. 侧面双人对峙

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：两个人侧面相对站着，中间留出距离，像决斗前的安静时刻。

适合剧情/情绪：争吵前、分手、谈判、师徒对峙、敌友边界。

中文提示词：

```text
侧面双人对峙构图，两名角色分别站在画面左右两侧，中间留出明显空隙，视线相互锁定，气氛紧张安静。
```

English prompt:

```text
Side-profile two-character standoff, the characters stand on opposite sides of the frame with clear empty space between them, their eyelines locked in quiet tension.
```

翻车提醒：角色距离和左右位置要写清楚，否则 AI 容易把人放到同一边。

## 20. 视线错位留白

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：角色看向画面外，视线方向留出空白，让观众感觉那里有重要的人或事。

适合剧情/情绪：等待回应、失落、无法说出口、对空气表演、想念。

中文提示词：

```text
视线方向留白构图，角色站在画面一侧，看向空白区域，空白处承载未出现的对象，表达等待、缺席和情绪悬停。
```

English prompt:

```text
Eyeline negative-space composition, the character stands on one side of frame looking into an empty area, the empty space feels emotionally charged by someone absent.
```

翻车提醒：如果后期要加 AI 角色，这个镜头非常有用；要明确空位在左侧还是右侧。

## 21. 听者反应特写

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：不拍说话的人，拍正在听的人。很多高级情绪都在听者脸上。

适合剧情/情绪：秘密被说出、告白、背叛、压住情绪、突然理解。

中文提示词：

```text
听者反应特写，角色没有说话，只听画外人的声音，眼神微微变化，情绪从克制转为震动。
```

English prompt:

```text
Listener reaction close-up, the character does not speak, listening to an off-screen voice, subtle changes in the eyes reveal restrained emotion turning into shock.
```

翻车提醒：如果需要声音，提示词里写 off-screen voice；如果不要声音，写 silent reaction。

## 22. 双人同框深景

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：一个人在前景，一个人在后景，两个人都在同一画面里，但心理距离很远。

适合剧情/情绪：关系裂缝、误会、冷战、秘密隔阂。

中文提示词：

```text
双人深景构图，一个角色在前景清晰，另一个角色在后景较远处，二人不看彼此，空间距离表达关系疏离。
```

English prompt:

```text
Deep-staging two-character composition, one character sharp in the foreground and the other farther in the background, they avoid eye contact, distance expresses emotional separation.
```

翻车提醒：AI 可能只聚焦一个人；要写清楚 both characters remain visible。

## 23. 插入道具打断对话

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：对话中突然切到手、信、手机、钥匙、照片等道具，改变剧情重心。

适合剧情/情绪：发现线索、撒谎露馅、情绪转折、谈话被证据打断。

中文提示词：

```text
道具插入特写，镜头切到角色手中的关键物件，手指微微收紧，道具成为对话转折的证据。
```

English prompt:

```text
Insert close-up of the key prop in the character's hand, fingers tighten slightly around it, the object becomes the evidence that shifts the conversation.
```

翻车提醒：道具要具体命名，不要只写“important object”。

## 24. 画外人压迫

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：只拍一个人的反应，但用画外声音或视线告诉观众另一个人正在压迫他。

适合剧情/情绪：审问、威胁、恐惧、秘密谈判、省预算对话。

中文提示词：

```text
单人特写，角色看向画外压迫者，画外人的存在只通过角色视线和紧张呼吸体现，画面保持安静但压迫感强。
```

English prompt:

```text
Single-character close-up, the character looks toward an off-screen threat, the unseen person's presence is conveyed only through eyeline, tense breathing, and silence.
```

翻车提醒：如果模型硬要生成另一个人，可以加“the other person remains off-screen”。

# 4. 悬疑揭示类

## 25. 慢速 Pull-back 揭示环境

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：一开始以为只是拍人，镜头慢慢后退，才发现他身处巨大或危险环境。

适合剧情/情绪：真相揭示、孤独、危险范围扩大、世界观展示。

中文提示词：

```text
从角色近景开始，镜头缓慢 pull-back 后退，逐渐揭示角色周围巨大的环境和隐藏危险，情绪从私人转向史诗感。
```

English prompt:

```text
Slow pull-back starting close on the character, the camera retreats to reveal the vast environment and hidden danger around them, shifting from intimate to epic.
```

翻车提醒：环境揭示要具体，例如“废墟大厅”“空荡车站”“巨大神殿”。

## 26. Frame within Frame 画中画

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：用门、窗、镜子、拱门再框住角色，让画面更像电影构图。

适合剧情/情绪：被困、偷看、身份隔离、进入另一个空间。

中文提示词：

```text
画中画构图，用门框或窗框再次框住角色，角色被困在内部小画面里，空间层次清晰，带有被观察的感觉。
```

English prompt:

```text
Frame-within-frame composition, a doorway or window frames the character inside a smaller inner frame, creating layered space and the feeling of being observed.
```

翻车提醒：框架物要明确；“frame”有时会被理解成相框。

## 27. 负空间等待

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：画面留大片空白，让观众等着某人或某事出现。

适合剧情/情绪：等待、孤独、不安、空位后期加角色、恐怖片预感。

中文提示词：

```text
负空间构图，角色只占画面一小部分，大片空白区域保持安静，观众感觉某个重要东西即将出现。
```

English prompt:

```text
Negative-space composition, the character occupies only a small part of the frame while a large empty area remains quiet, suggesting something important may enter.
```

翻车提醒：如果空白区域后续要插角色，写清楚 empty space on the left/right。

## 28. 微距线索特写

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：把很小的线索拍得很近，比如血迹、裂纹、按钮、戒指。

适合剧情/情绪：推理、发现线索、危险预警、道具伏笔。

中文提示词：

```text
微距线索特写，镜头贴近一个极小的关键细节，背景完全虚化，观众注意力集中在这个线索上。
```

English prompt:

```text
Macro clue close-up, the camera moves very close to a tiny important detail, the background falls out of focus, all attention is on the clue.
```

翻车提醒：线索必须具体，不要写“tiny detail”。

## 29. 焦点转移揭示

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：先对焦前景，再把焦点转到后景，突然发现后面有东西。

适合剧情/情绪：怪物出现、秘密人物、真相揭示、心理惊吓。

中文提示词：

```text
焦点转移镜头，开始对焦前景角色或物件，随后焦点缓慢转到背景，揭示后方隐藏的人或危险。
```

English prompt:

```text
Rack-focus reveal, the shot begins focused on the foreground subject, then slowly shifts focus to the background, revealing a hidden person or danger behind them.
```

翻车提醒：rack focus 对部分模型不稳，可以补写“foreground becomes soft, background becomes sharp”。

## 30. 空镜先行

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：先拍没有人的场景，让观众感受这里发生过什么或即将发生什么。

适合剧情/情绪：悬疑开场、灾后现场、等待角色入场、情绪铺垫。

中文提示词：

```text
空镜建立气氛，画面中没有人物，只拍安静的场景细节和环境光，空气中有等待和不安的感觉。
```

English prompt:

```text
Empty atmospheric establishing shot, no characters in frame, only quiet environmental details and ambient light, the space feels like it is waiting for something.
```

翻车提醒：如果模型总加人，写“no people visible in the frame”。

## 31. 背后缓慢接近

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头从角色背后慢慢靠近，观众像悄悄接近他，带一点不安。

适合剧情/情绪：秘密靠近、恐惧、心理压力、发现真相前。

中文提示词：

```text
从角色背后缓慢推近，角色不知道镜头正在接近，肩膀和后脑逐渐放大，气氛安静而危险。
```

English prompt:

```text
Slow push-in from behind the character, they do not notice the camera approaching, the shoulders and back of the head gradually fill the frame with quiet danger.
```

翻车提醒：如果不想恐怖感，可把 quiet danger 改成 quiet intimacy。

## 32. 揭幕式横移

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头像拉开帘子一样横移，慢慢露出关键场景。

适合剧情/情绪：发现秘密基地、揭示尸体/宝物、进入奇观空间。

中文提示词：

```text
镜头从遮挡物后缓慢横移出来，像拉开幕布一样逐渐揭示隐藏场景，观众跟随镜头一点点看清真相。
```

English prompt:

```text
Slow lateral reveal, the camera slides out from behind an obstruction like a curtain opening, gradually exposing the hidden scene and its secret.
```

翻车提醒：横移方向写清楚 left to right 或 right to left 会更稳。

# 5. 动作运动类

## 33. 手持追踪奔跑

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头跟着角色跑，有一点晃动，紧张感比平稳跟拍更强。

适合剧情/情绪：逃跑、追逐、慌乱、战场、突发事件。

中文提示词：

```text
手持跟拍角色奔跑，镜头紧跟在角色身旁或身后，轻微晃动和呼吸节奏增强现场感，画面紧张但主体清楚。
```

English prompt:

```text
Handheld tracking shot following the character running, the camera stays beside or behind them, slight shake and breathing rhythm create urgency while the subject remains clear.
```

翻车提醒：要写 subject remains clear，否则容易糊。

## 34. 环绕压迫 Orbit

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头围着角色转，像世界在围攻他，也可以表现人物正在做重大决定。

适合剧情/情绪：心理旋涡、被包围、觉醒、权力变化。

中文提示词：

```text
环绕镜头围绕角色缓慢旋转，角色站在原地不动，背景绕着他移动，形成心理压力和命运转动的感觉。
```

English prompt:

```text
Slow orbit shot around the character, the character remains still while the background rotates around them, creating psychological pressure and a sense of fate turning.
```

翻车提醒：环绕幅度不要太大，180 度以内通常更稳。

## 35. Arc Shot 关系转变

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头绕两个人走一个弧线，关系从对立变成并肩，或从亲近变成分裂。

适合剧情/情绪：关系变化、谈判逆转、两人立场改变。

中文提示词：

```text
弧线移动镜头围绕两名角色缓慢移动，镜头位置从侧面转到正面，表现两人关系或立场正在变化。
```

English prompt:

```text
Arc shot moving around two characters, the camera travels in a curved path from the side toward the front, showing their relationship and power balance shifting.
```

翻车提醒：如果模型做不出弧线，可改成“slow side-to-front camera move”。

## 36. Whip Pan 快速转场

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头快速甩向另一边，带动场景或视线切换，节奏很强。

适合剧情/情绪：突然发现、动作反应、喜剧节奏、战斗转向。

中文提示词：

```text
快速 whip pan 甩镜，镜头从一个角色迅速甩向另一个方向，运动中产生短暂模糊，最后停在新的目标上。
```

English prompt:

```text
Fast whip-pan, the camera snaps from one character toward another direction, brief motion blur during the move, landing on the new target.
```

翻车提醒：用在很短的动作段里；长时间 whip pan 会乱。

## 37. Crane Reveal 升降揭示

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头从低处升高，慢慢露出更大空间，像电影里的大场面揭示。

适合剧情/情绪：进入巨大场景、战争场面、城市揭示、史诗感。

中文提示词：

```text
升降揭示镜头，摄像机从角色附近缓慢升高，越过前景障碍，逐渐揭示后方宏大的场景。
```

English prompt:

```text
Crane reveal shot, the camera rises slowly from near the character, lifting over foreground obstacles to reveal the vast scene behind them.
```

翻车提醒：如果模型不懂 crane，可写“camera rises upward”。

## 38. 平行横移 Truck

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头和角色平行移动，角色走路时画面有流动感。

适合剧情/情绪：行走对话、巡逻、旅程、城市穿行、人物目标明确。

中文提示词：

```text
平行横移跟拍，摄像机与角色保持同一速度侧向移动，角色在画面中稳定前进，背景横向滑过。
```

English prompt:

```text
Parallel truck shot, the camera moves sideways at the same speed as the walking character, keeping the subject stable while the background slides past.
```

翻车提醒：写清楚 side view 或 three-quarter view，避免变成身后跟拍。

## 39. Dolly Push-in 情绪逼近

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头缓慢向角色靠近，让观众越来越进入角色情绪。

适合剧情/情绪：意识到真相、眼泪前一秒、决定、恐惧升高。

中文提示词：

```text
缓慢 dolly push-in 推近角色脸部，背景逐渐退开，观众越来越靠近角色内心，情绪逐步升高。
```

English prompt:

```text
Slow dolly push-in toward the character's face, the background falls away, drawing the viewer closer to the character's inner emotion.
```

翻车提醒：和 zoom-in 不同；如果模型不稳，可直接写“camera physically moves closer”。

## 40. Pull-back 情绪抽离

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头离角色越来越远，让角色显得孤独、无力、被世界抛下。

适合剧情/情绪：失去、失败、孤独、结尾、真相后空虚。

中文提示词：

```text
镜头从角色身边缓慢后退，角色在画面中越来越小，周围空间越来越大，表达孤独和情绪抽离。
```

English prompt:

```text
Slow pull-back away from the character, the figure becomes smaller in frame as the surrounding space grows larger, expressing loneliness and emotional withdrawal.
```

翻车提醒：如果不想揭示大环境，只写 medium pull-back，不要写 extreme wide。

## 41. 推轨低空穿行

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头贴近地面快速穿过空间，很像游戏或高成本动作片的视觉冲击。

适合剧情/情绪：飞行、追逐、奇观空间、动作开场。

中文提示词：

```text
低空快速推轨镜头，摄像机贴近地面穿过场景，前景物体从两侧快速掠过，最后冲向主要角色。
```

English prompt:

```text
Low flying dolly shot close to the ground, the camera rushes through the environment, foreground objects streak past on both sides, ending on the main character.
```

翻车提醒：复杂场景容易糊，建议短时间使用。

## 42. 突停式运动

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头正在移动，突然停住，像角色或观众被某个发现震住。

适合剧情/情绪：看见尸体、听到真相、发现背叛、惊讶停顿。

中文提示词：

```text
镜头先缓慢移动跟随角色，角色发现异常时镜头突然停止，画面短暂停住，强化震惊和不安。
```

English prompt:

```text
The camera slowly tracks with the character, then abruptly stops when they notice something wrong, holding still for a tense shocked beat.
```

翻车提醒：需要写出“为什么停”，否则只是普通卡顿。

## 42A. 前景掠过速度感

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：速度感不一定靠主体跑得很快，而是靠前景物体从镜头前快速划过。前景越近、掠过越快，观众越觉得镜头在高速移动。

适合剧情/情绪：追逐、奔跑、飞行、骑车、穿越街道、紧急赶路、少年冲动感。

中文提示词：

```text
带前景掠过的速度感镜头，摄像机贴近角色快速跟随移动，近处的栏杆、树枝、路牌或墙面从镜头前高速划过，主体保持清楚，背景形成运动模糊，速度感强烈。
```

English prompt:

```text
High-speed tracking shot with foreground objects rushing past the lens, nearby railings, branches, signs, or walls streak across the frame while the main character stays clear, creating strong motion and speed.
```

翻车提醒：前景物体要简单、重复、有方向感，比如栏杆、树枝、柱子、墙面边缘；不要用复杂人群当前景，否则主体容易被遮乱。

## 42B. 跟拍接力镜头

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway / 可灵多镜头 / Kling Multi-Shot

通俗解释：摄像机先跟拍角色 A，角色 B 自然入画并接管故事重点，摄像机不切镜，平滑放弃 A，转而跟拍 B。像接力棒从 A 交到 B，观众注意力也跟着转移。

适合剧情/情绪：群戏调度、长镜头、街道/集市穿行、厨房忙乱、追逐接力、反派被别人引出、从配角视角发现主角。

中文提示词：

```text
连续跟拍接力镜头，摄像机先从角色 A 身后半步跟随 A 前进；角色 B 从画面右侧自然入画并超过 A；摄像机不切镜，平滑放弃 A，转而跟随 B 继续移动，把观众注意力从 A 交接到 B。
```

English prompt:

```text
Continuous subject-handoff tracking shot. The camera first follows Character A from half a step behind as A moves forward. Character B naturally enters from the right side of frame and passes A. Without cutting, the camera smoothly releases A and begins following B, handing the viewer's attention from A to B.
```

AI识别写法：

```text
不要只写 camera handoff。要写清 0:00-0:05 跟 A，0:05 B 从哪边入画，0:06-0:10 摄像机转交给 B，0:10 后继续跟 B。AI 更容易理解时间顺序和主体变化。
```

翻车提醒：这是中高级镜头，两个角色都要有清楚身份和颜色/服装区分。不要同时让 A、B、C 都抢镜；第一次测试只做 A 到 B，一次只交接一次。

# 6. AI 实验电影感类

## 43. Worm's-eye View 地面仰视

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头几乎贴在地面往上看，比普通低角度更夸张。

适合剧情/情绪：巨物感、神明感、角色极端强大、孩子视角。

中文提示词：

```text
地面仰视 worm's-eye view，摄像机几乎贴在地面向上看，角色或建筑显得巨大，画面有强烈压迫和奇观感。
```

English prompt:

```text
Worm's-eye view from almost ground level, the camera looks sharply upward, making the character or structure feel enormous and monumental.
```

翻车提醒：人物脸可能变形，适合表现气势，不适合正常对话。

## 44. Bird's-eye View 命运俯视

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：从正上方往下看，角色像棋盘上的一颗棋子。

适合剧情/情绪：命运感、布局、迷宫、孤独、群体运动。

中文提示词：

```text
鸟瞰俯视镜头，从正上方看角色和场景布局，人物像棋盘上的棋子，强调命运和空间关系。
```

English prompt:

```text
Bird's-eye view from directly above, looking down at the character and environment layout, making the figure feel like a piece on a chessboard.
```

翻车提醒：不适合看表情，适合看位置关系。

## 45. Macro Surreal Close-up

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：把眼睛、皮肤、宝石、液体等拍成超近距离，带一点梦幻或异样。

适合剧情/情绪：记忆闪回、魔法觉醒、心理异变、道具能量启动。

中文提示词：

```text
超微距梦幻特写，镜头贴近角色眼睛或关键材质，细节被放大到近乎抽象，光线柔和流动，带有超现实电影感。
```

English prompt:

```text
Macro surreal close-up on the character's eye or key material, tiny details enlarged into an almost abstract image, soft moving light creates a dreamlike cinematic feeling.
```

翻车提醒：主体要具体；不要只写 surreal close-up。

## 46. 漂移式 FPV 穿越

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：像无人机或第一视角一样穿过空间，速度和路线很自由。

适合剧情/情绪：梦境、魔法飞行、穿越城市、进入角色内心。

中文提示词：

```text
FPV 漂移穿越镜头，摄像机像第一视角飞行一样穿过场景，绕过障碍物，最后平滑靠近目标角色。
```

English prompt:

```text
FPV drifting fly-through shot, the camera moves like a first-person flying viewpoint through the environment, weaving around obstacles and smoothly approaching the target character.
```

翻车提醒：容易变成混乱飞行，必须限制时长和终点。

## 47. 从静到动的情绪转折

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头一开始完全静止，角色情绪变化后，镜头才开始移动。

适合剧情/情绪：决定、觉醒、恐惧启动、沉默被打破。

中文提示词：

```text
镜头开始完全静止，角色沉默站立；当角色做出决定时，镜头才缓慢向前移动，画面从压抑静止转为情绪推进。
```

English prompt:

```text
The shot begins completely static as the character stands in silence; when the decision lands, the camera slowly starts moving forward, shifting from stillness into emotional momentum.
```

翻车提醒：时间线要清楚，适合 Seedance 这类可写 0:00-0:15 的模型。

## 48. 反重力旋转感

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：镜头或空间像失去重力一样轻微旋转，表现世界规则异常。

适合剧情/情绪：梦境、魔法、空间错乱、角色昏迷、异世界入口。

中文提示词：

```text
轻微反重力旋转镜头，角色保持在画面中心，背景缓慢旋转，空间像失去重力一样漂浮，带有梦境和异世界感。
```

English prompt:

```text
Subtle anti-gravity rotation shot, the character stays centered while the background slowly rotates, the space feels weightless and dreamlike.
```

翻车提醒：旋转不要太快，不然会像转场特效而不是电影镜头。

## 49. 主观视角伸手

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：观众像角色本人一样看出去，画面里出现自己的手伸向目标。

适合剧情/情绪：触碰、救援、醒来、恐惧、游戏感沉浸。

中文提示词：

```text
主观视角 POV 镜头，画面像角色亲眼所见，一只手从镜头下方伸向目标，增强沉浸感和现场感。
```

English prompt:

```text
POV shot from the character's perspective, one hand reaches into frame from below toward the target, creating immersive first-person immediacy.
```

翻车提醒：AI 可能多生成手指；需要重要画面时多抽卡。

## 50. 时间凝固环绕

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：角色周围的动作像暂停了，镜头慢慢绕过去，制造“关键瞬间被拉长”的电影感。

适合剧情/情绪：战斗瞬间、爆炸前一秒、情绪崩溃、命运选择。

中文提示词：

```text
时间凝固感环绕镜头，角色周围的碎片或人群仿佛暂停在空中，镜头缓慢绕过角色，拉长关键瞬间的戏剧性。
```

English prompt:

```text
Time-freeze orbit shot, fragments or surrounding figures appear suspended in the air while the camera slowly moves around the character, stretching a decisive moment.
```

翻车提醒：这是高级效果，最好短镜头使用，并明确 suspended objects。

---

# 7. 少年感与喜剧感补充镜头

## 51. 前景道具压迫喜剧镜头

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：把一个道具放在极近前景，让它看起来巨大，后面的角色被自己的错误或麻烦“压住”。笑点来自构图，不是鬼脸。

适合剧情/情绪：厨艺翻车、道具失控、误会、尴尬沉默、儿童/少年闯祸。

中文提示词：

```text
低机位广角喜剧镜头，一个道具在极近前景被拍得巨大，角色在后景被这个道具压住，表情努力保持镇定，旁边有冷静旁观者形成反差喜剧。
```

English prompt:

```text
Low-angle wide-lens comedy shot with a prop huge in the extreme foreground, the character trapped behind it while trying to stay calm, a still observer in the background creates dry visual comedy.
```

翻车提醒：道具必须具体，比如茶杯、锅、书包、奖杯；不要只写“funny object”。

## 52. 少年奔跑侧跟镜头

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头在少年侧面跟着跑，前景不断掠过，既有速度，也有青春的冲动。

适合剧情/情绪：上学迟到、追赶朋友、逃离大人、第一次冒险、少年不服输。

中文提示词：

```text
少年奔跑侧跟镜头，摄像机与少年平行快速移动，近处栏杆、树枝和墙面从前景高速掠过，少年呼吸急促但眼神倔强，速度感和少年冲动感强烈。
```

English prompt:

```text
Side-tracking shot of a teenager running, the camera moves fast alongside them, nearby railings, branches, and walls rush past in the foreground, their breathing is urgent and their eyes are stubborn.
```

翻车提醒：少年感不是慢动作耍帅，要保留一点笨拙、急促和没准备好的身体节奏。

## 53. 少年仰望巨大世界

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：少年站在很大的环境前，抬头看向未知世界。世界很大，人很小，但眼神没有退。

适合剧情/情绪：第一次进城、第一次看见巨大神殿、离家、冒险开始、梦想被点燃。

中文提示词：

```text
少年仰望巨大世界的远景，少年站在画面下方很小的位置，抬头看向高大的建筑、山体或城市，环境压过人物，但少年的眼神有好奇和不服输。
```

English prompt:

```text
Wide shot of a young character looking up at a vast world, the teenager stands small near the bottom of the frame, facing a towering city, mountain, or structure with curiosity and stubborn courage.
```

翻车提醒：如果少年太小看不清表情，可以让他在前景三分之一位置，环境仍然巨大。

## 54. 冲动前一秒眼神特写

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：少年还没行动，但眼神已经决定了。这个镜头拍的是“要冲出去前的一秒”。

适合剧情/情绪：决定反抗、救朋友、撒腿就跑、说出真话、第一次勇敢。

中文提示词：

```text
少年眼神特写，角色还没有行动，嘴唇微微抿紧，眼睛从犹豫变成坚定，镜头安静停住一秒，捕捉冲动爆发前的决定。
```

English prompt:

```text
Close-up on a teenager's eyes before action, they have not moved yet, lips pressed tight, hesitation hardens into resolve, the camera holds still for one beat before the impulsive choice.
```

翻车提醒：不要让角色立刻大喊或大哭；少年感更常在“忍不住要行动”的一秒里。

## 55. 逆光青春剪影奔跑

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：逆光拍少年奔跑，只看见轮廓、头发和衣角飞起来，特别有青春电影感。

适合剧情/情绪：放学奔跑、逃离规则、夏天、友情、第一次冒险、片尾释怀。

中文提示词：

```text
逆光青春剪影奔跑，少年从强光前奔跑穿过画面，头发和衣角被光勾出轮廓，地面有长长影子，画面轻快但带一点不舍。
```

English prompt:

```text
Backlit coming-of-age running silhouette, a teenager runs across the frame in front of strong light, hair and jacket edges rim-lit, long shadows on the ground, energetic with a bittersweet feeling.
```

翻车提醒：如果要看清身份，别全程剪影；可以写“face briefly catches the warm light”。

## 56. 笨拙动作后的静止反应

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：角色刚刚闯祸，动作突然停住，画面安静一秒。喜剧来自“全场都知道出错了，但角色假装没事”。

适合剧情/情绪：摔倒后装镇定、打翻东西、说错话、魔法失败、厨房事故。

中文提示词：

```text
笨拙动作后的静止反应镜头，角色刚刚闯祸后突然僵住，手还停在半空，眼神偷偷看向旁边，周围人安静凝视，形成尴尬喜剧停顿。
```

English prompt:

```text
Awkward freeze reaction after a clumsy mistake, the character suddenly locks in place with one hand still in the air, eyes glancing sideways, everyone around silently staring in comedic pause.
```

翻车提醒：喜剧停顿要“静”，不要让所有人同时做大动作。

---

# 8. 高级转场与特殊运镜类

## 57. 甩镜匹配转场

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：第一个画面快速甩出去，第二个画面从同方向甩进来，中间靠运动模糊骗过剪辑。它比普通甩镜更像“无缝转场”。

适合剧情/情绪：喜剧快节奏、动作切换、场景跳转、角色突然想到下一件事、短视频节奏。

中文提示词：

```text
甩镜匹配转场，镜头从角色 A 快速向右甩出，画面产生运动模糊；下一瞬间从同方向的运动模糊中甩入新场景，最后停在角色 B 身上，形成无缝快速转场。
```

English prompt:

```text
Whip-pan match cut transition. The camera whips rapidly to the right from Character A, creating motion blur; the next moment begins with matching motion blur in the same direction and lands on Character B in a new space.
```

翻车提醒：AI 单次生成里更适合写成“同一空间快速换目标”；跨场景甩镜建议分两段生成再剪辑匹配。

## 58. 眩晕变焦

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：摄像机向前推，同时画面像在拉远，背景空间被扭曲，人物心理像突然坠落。也常叫 Vertigo shot / Dolly Zoom。

适合剧情/情绪：发现真相、恐惧袭来、心理崩塌、世界观被推翻。

中文提示词：

```text
眩晕变焦镜头，摄像机缓慢推向角色脸部，同时背景像被拉远并变形，角色保持在画面中心，空间突然变得不真实，表现心理崩塌。
```

English prompt:

```text
Dolly zoom / vertigo shot toward the character's face, the camera moves closer while the background appears to stretch away, the character stays centered as space distorts with psychological shock.
```

翻车提醒：AI 不一定真正理解镜头物理原理，补写“background stretches away while the face stays the same size”会更稳。

## 59. 快速冲击变焦

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头像突然“砸”到目标脸上或道具上，速度很快，适合喜剧惊讶或动作冲击。

适合剧情/情绪：突然发现、喜剧反应、战斗击中、道具揭示、夸张重点。

中文提示词：

```text
快速冲击变焦，镜头突然快速推向角色脸部或关键道具，短暂运动模糊后停住，制造强烈惊讶和喜剧冲击。
```

English prompt:

```text
Crash zoom / whip zoom into the character's face or key prop, the camera rushes in suddenly with brief motion blur, landing sharply for a punchy reveal or comedic shock.
```

翻车提醒：不要用在克制情绪戏里；它很容易变成短视频感或喜剧感。

## 60. 掠过遮挡转场

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：让柱子、墙、路牌、车身、布料从镜头前掠过，画面被遮黑或遮满，再露出下一个画面。

适合剧情/情绪：自然转场、街道穿行、追逐、隐藏剪辑点、从一个空间进入另一个空间。

中文提示词：

```text
掠过遮挡转场，摄像机横移时一个近处柱子或墙面快速从镜头前划过，短暂遮满画面，遮挡过去后露出新的角色或新的空间。
```

English prompt:

```text
Foreground wipe transition. As the camera slides sideways, a nearby pillar or wall passes directly in front of the lens, briefly filling the frame, then reveals a new character or space.
```

翻车提醒：遮挡物要大、简单、方向明确；复杂人群当前景容易乱。

## 61. 动作点剪辑

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：在动作进行到一半时切换镜头，比如手挥下去、门推开、角色转身，下一镜头接上同一个动作。剪辑会更顺。

适合剧情/情绪：动作戏、喜剧节奏、角色转身、开门进入、道具递交。

中文提示词：

```text
动作点剪辑设计，角色开始推门或挥手，动作进行到一半时切到新的角度，新镜头继续完成同一个动作，保持动作方向和节奏连续。
```

English prompt:

```text
Cut-on-action shot design. The character begins an action such as pushing a door or swinging an arm; the cut happens mid-action, and the next angle continues the same movement seamlessly.
```

翻车提醒：这更适合分镜/视频剪辑设计。单张图里要写成“mid-action moment prepared for cut-on-action”。

## 62. 贴身固定镜

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：摄像机像固定在角色身体前方，角色的脸相对稳定，背景疯狂晃动或移动。常用于焦虑、失控、醉意、奔跑后崩溃。

适合剧情/情绪：心理失控、眩晕、奔跑后的崩溃、角色被世界推着走。

中文提示词：

```text
贴身固定镜，摄像机像固定在角色胸前或身体前方，角色脸部保持在画面中心相对稳定，背景剧烈移动和晃动，表现角色心理失控。
```

English prompt:

```text
Snorricam / body-mounted shot, the camera feels attached in front of the character's body, the face stays centered and relatively stable while the background moves and shakes around them.
```

翻车提醒：AI 可能不懂 Snorricam，要补写“camera attached to the character's chest, face stays centered”。

## 63. 纵深视差横移

AI识别稳定等级：A 稳  
适合模型：Seedance / 可灵 / Runway / Pika

通俗解释：镜头横向移动时，前景移动很快，后景移动很慢，空间会显得很有层次。

适合剧情/情绪：高级空间感、潜行、观察、街道穿行、情绪铺垫。

中文提示词：

```text
纵深视差横移，摄像机缓慢横向滑动，近处前景快速掠过，中景角色稳定清楚，远处背景移动较慢，形成强烈空间层次。
```

English prompt:

```text
Parallax slide shot, the camera slowly moves sideways, close foreground elements move quickly across frame, the midground character remains clear, distant background shifts slowly, creating strong depth.
```

翻车提醒：要明确 foreground / midground / background 三层，否则只是普通横移。

## 64. 下降式压迫

AI识别稳定等级：B 可用  
适合模型：Seedance / 可灵 / Runway

通俗解释：摄像机从较高位置慢慢下降到角色面前或上方，像压力一点点压下来。

适合剧情/情绪：审判、压迫、被命运覆盖、空间变沉、恐惧靠近。

中文提示词：

```text
下降式压迫镜头，摄像机从较高位置缓慢下降到角色面前，画面重心越来越低，周围空间像慢慢压到角色身上，气氛沉重。
```

English prompt:

```text
Descending pedestal shot, the camera slowly lowers from a higher position toward the character, the frame feels heavier as the surrounding space presses down on them.
```

翻车提醒：不要同时写 crane up；下降方向要明确。

## 65. 镜头横滚

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway

通俗解释：画面沿镜头轴线轻微旋转，不是左右倾斜一下，而是整个世界像慢慢翻转。

适合剧情/情绪：昏迷、坠落、世界颠倒、梦境、心理错乱。

中文提示词：

```text
镜头横滚，角色保持在画面中心，摄像机沿镜头轴线缓慢旋转，背景和地平线逐渐翻转，表现眩晕和世界失衡。
```

English prompt:

```text
Camera roll shot, the character stays centered while the camera slowly rotates around the lens axis, the horizon and background gradually turning to create dizziness and instability.
```

翻车提醒：旋转角度要小或慢；太大容易变成错误构图。

## 66. 一镜到底路径镜头

AI识别稳定等级：C 高级  
适合模型：Seedance / 可灵 / Runway / 可灵多镜头

通俗解释：一个连续镜头穿过空间，跟随角色经过多个区域，中间不切。重点是路径清楚，不是炫技乱飞。

适合剧情/情绪：大型空间展示、群戏调度、战场/厨房/车站/学校走廊、沉浸式进入世界。

中文提示词：

```text
一镜到底路径镜头，摄像机在不切镜的情况下跟随角色穿过空间，从入口经过前景人群和中景道具，最后进入主要场景；路径清楚，速度稳定，空间连续。
```

English prompt:

```text
One-take path shot / oner, the camera follows the character through the space without cutting, moving from the entrance past foreground people and midground props, finally arriving in the main area with clear continuous geography.
```

翻车提醒：AI 容易把长路径变乱。第一次测试只做 6-10 秒，最多经过两个空间节点。

---

# 9. 镜头组合怎么用

## 角色第一次登场

推荐组合：

```text
09 背影剪影入场
10 从脚到脸 Tilt-up 揭示
12 逆光轮廓英雄揭示
14 低机位脚步入场
```

简单用法：

```text
先用背影或脚步制造期待，再用 tilt-up 或逆光揭脸，不要一上来平视中景拍全身。
```

## 两人紧张对话

推荐组合：

```text
17 过肩反打
18 肩后前景压迫
19 侧面双人对峙
21 听者反应特写
24 画外人压迫
```

简单用法：

```text
不要一直平视中景互说台词。用过肩建立空间，用听者反应承接情绪，用肩后压迫表现权力差。
```

## 悬疑揭示 / 动作转折

推荐组合：

```text
25 慢速 Pull-back 揭示环境
28 微距线索特写
29 焦点转移揭示
36 Whip Pan 快速转场
42 突停式运动
42A 前景掠过速度感
```

简单用法：

```text
先让观众看不全，再用 pull-back、rack focus 或 whip pan 把信息突然交出来。需要速度时，不要只写“快速移动”，加近处前景高速掠过，速度感会更强。
```

## 少年奔跑 / 青春冲动

推荐组合：

```text
54 冲动前一秒眼神特写
52 少年奔跑侧跟镜头
42A 前景掠过速度感
55 逆光青春剪影奔跑
```

简单用法：

```text
先拍少年“忍不住了”的眼神，再进入侧跟奔跑，用前景掠过制造速度，最后用逆光剪影给情绪收束。
```

## 喜剧翻车 / 尴尬停顿

推荐组合：

```text
51 前景道具压迫喜剧镜头
56 笨拙动作后的静止反应
21 听者反应特写
23 插入道具打断对话
```

简单用法：

```text
喜剧不要只靠夸张表情。先让道具变成视觉麻烦，再让角色停住装没事，最后拍旁观者的冷静反应。
```

## 压抑孤独 / 世界很大人很小

推荐组合：

```text
02 天花板压迫俯拍
27 负空间等待
40 Pull-back 情绪抽离
44 Bird's-eye View 命运俯视
53 少年仰望巨大世界
```

简单用法：

```text
想要孤独感，不要一直拍脸。把人放小，把空间放大，让环境替角色说话。
```

## 高速追逐 / 动作爆发

推荐组合：

```text
33 手持追踪奔跑
42A 前景掠过速度感
36 Whip Pan 快速转场
41 推轨低空穿行
42 突停式运动
```

简单用法：

```text
速度段落需要快慢变化。先跟跑，再让前景高速掠过，中间用甩镜换方向，最后突然停住，观众才会感觉节奏有冲击。
```

## 高级转场 / 喜剧快节奏

推荐组合：

```text
59 快速冲击变焦
57 甩镜匹配转场
60 掠过遮挡转场
61 动作点剪辑
56 笨拙动作后的静止反应
```

简单用法：

```text
喜剧和快节奏不要只靠角色表情。用冲击变焦强调错误，用甩镜或遮挡换目标，用动作点剪辑保持节奏，最后用静止反应停住笑点。
```

## 心理崩塌 / 世界失衡

推荐组合：

```text
58 眩晕变焦
65 镜头横滚
62 贴身固定镜
04 Dutch Angle 失衡镜头
40 Pull-back 情绪抽离
```

简单用法：

```text
心理戏不要只写“崩溃”。先让空间变形，再让世界倾斜或旋转，最后把角色从世界里拉远。
```

---

# 10. 复制用总模板

```text
[镜头类型 / camera shot]，拍摄 [主体] 在 [环境] 中 [动作]。
镜头运动：[推近 / 后退 / 横移 / 环绕 / 固定 / 手持跟拍]。
构图重点：[前景遮挡 / 负空间 / 画中画 / 双人对峙 / 低机位压迫]。
情绪目的：[压迫 / 孤独 / 悬疑 / 登场气势 / 关系紧张 / 真相揭示]。
保持角色身份、服装、场景光源和色彩系统一致。不要字幕，不要水印。
```

English:

```text
[Camera shot / angle] on [subject] in [environment], [action].
Camera movement: [slow push-in / pull-back / truck / orbit / static / handheld tracking].
Composition focus: [foreground occlusion / negative space / frame within frame / two-character standoff / low-angle pressure].
Emotional purpose: [intimidation / loneliness / suspense / heroic entrance / relationship tension / reveal].
Keep character identity, costume, scene lighting, and color system consistent. No subtitles, no watermark.
```
