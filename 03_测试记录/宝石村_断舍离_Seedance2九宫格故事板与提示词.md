# 宝石村《断舍离》Seedance2.0 九宫格故事板与提示词

更新时间：2026-07-02

## 1. 黑白故事板制作原则

这套九宫格不是最终美术图，而是给 Seedance2.0 的“动作、镜头、表演、节奏约束”。彩色风格、材质、角色设定以场景锚定图和人物设定图为准。

行业参考要点：
- 故事板是按时间顺序组织的视觉路线图，需要配合文字说明表达镜头意图。
- 动画故事板比实拍故事板更需要标明角色位置、运动路径、表情变化和时间节奏，因为后续没有真实摄影机去自然捕捉现场。
- 镜头设计要明确 shot size、camera angle、framing、movement，不能只画“谁在画面里”。
- 表演型故事板要给出起始姿势和结束姿势，必要时用中间关键姿势保证动作可读。
- 黑白缩略板优先服务清晰度：剪影、站位、视线、道具方向、运动箭头，比细节装饰更重要。

本项目落地规则：
- 每段控制在 12-15 秒内。
- 每段一个 3x3 九宫格，平均每格约 1.3-1.7 秒。
- 九宫格控制“发生什么、从哪拍、怎么动”；彩色锚定图控制“长什么样、质感和光影”。
- 每段提示词必须重申精灵世界观：悬浮约 0.5 米，腿部自然微弯，身体边缘有轻微轮廓光。
- 道具方向必须写清：手机屏幕朝角色本人，奶茶吸管朝饮用者，胸针/手串/琉璃珠面向互动对象。

## 2. 总拆分

| 段落 | 时长 | 内容 | 九宫格 |
|---|---:|---|---|
| 01 | 15s | 萤石摆摊五元卖宝贝，强颜欢笑 | `output/seedance-storyboards/01_declutter_sale_9panel.png` |
| 02 | 12-15s | 摊位空了，萤石看金币后悔，冲出去追回 | `output/seedance-storyboards/02_empty_stall_regret_9panel.png` |
| 03 | 15s | 村口小桥追回黑曜石手里的琉璃珠 | `output/seedance-storyboards/03_bridge_glass_bead_9panel.png` |
| 04 | 15s | 茶饮店门口追回冬眠胸前的荧光石胸针 | `output/seedance-storyboards/04_milk_tea_brooch_9panel.png` |
| 05 | 15s | 花店门口追回贝壳手串，并看上贝壳皇冠 | `output/seedance-storyboards/05_flower_shop_shell_bracelet_9panel.png` |
| 06 | 15s | 摊位升级成珍宝展览馆，萤石又盯上珍珠耳环 | `output/seedance-storyboards/06_treasure_museum_final_9panel.png` |

## 3. 统一 Seedance2.0 总约束

每段都加：

```text
Use the color style anchor image as the main visual style reference: premium 3D animated film render, cinematic lighting, soft depth of field, rich material separation, gemstone village fantasy world.
Use the black-and-white 9-panel storyboard only as timing, blocking, camera, and performance guidance. Do not copy its rough drawing style into the final video.
All fairy characters hover about 0.5 meters above the ground, knees naturally bent, relaxed feet, with subtle soft body rim glow. They do not walk like humans and do not stand on the ground unless explicitly stated.
Keep character identities faithful to official design sheets. Preserve Fluorite Fairy's turquoise hair, cyan-blue eyes, large diamond head crystal, forehead gem, white-blue outfit, purple chest crystal, long rectangular purple crystal arm rings, translucent crystal skirt, white-purple boots, and subtle cyan-purple outline glow.
Maintain physical logic: no character standing on tables, counters, flowers, water, bridge railings, or props. Props must face the correct actor. Keep spatial continuity and screen direction within each segment.
No subtitles, no random on-screen text, no watermark, no logo, no extra characters unless required by the storyboard.
```

## 4. 分段提示词

### 01 断舍离五元小摊

锚定图建议：
- 使用宝石村广场 / 萤石珍宝摊锚定图作为风格参考。
- 如果使用早期小摊图，必须额外强调买家站在摊位外侧，萤石在摊位内侧，不要全部站在摊位后面。

九宫格：
`output/seedance-storyboards/01_declutter_sale_9panel.png`

Seedance2.0 提示词：

```text
Create a 15-second cinematic 3D animated video segment for Gem Village.
Scene: Fluorite Fairy's declutter sale stall in the Gem Village plaza, daytime exterior. The stall is full of sparkling small treasures: glass bead, glowing fluorite brooch, crystal ball, shell bracelet, diamond hair tie, colorful jewelry. A handwritten wooden sign says "declutter sale, all five coins" if text is possible; if text becomes unstable, omit readable text and keep the sign shape.

Follow the black-and-white 9-panel storyboard for timing:
1 establishing wide shot of the stall and treasures,
2 buyers gather on the customer side of the stall,
3 Fluorite announces her declutter plan with forced confidence,
4 insert shots of treasures sparkling,
5 payment montage with repeated phone payment sounds implied,
6 Fluorite gives away items while smiling stiffly,
7 Obsidian takes the glass bead and Hibernation wears the brooch,
8 Shell Fairy receives the shell bracelet while Fluorite hesitates,
9 final close-up of Fluorite's fake business smile with tears in her eyes.

Blocking: Fluorite is the seller inside/behind the stall; Obsidian, Shell Fairy, and Hibernation Fairy are customers outside/in front of the stall. The table is the clear spatial boundary. Nobody stands on the stall or table.
Camera style: varied shot sizes, foreground treasures, midground characters, Gem Village architecture in the background. Avoid centered lineup.
Emotion: comic sadness under a cheerful sales performance.
```

### 02 空摊后悔

九宫格：
`output/seedance-storyboards/02_empty_stall_regret_9panel.png`

Seedance2.0 提示词：

```text
Create a 12-15 second cinematic 3D animated video segment.
Scene: the same Gem Village stall after the sale. The stall is empty and quiet. Only a faint round mark remains on the tabletop where the crystal ball used to sit.

Follow the black-and-white 9-panel storyboard:
1 slightly high medium shot of the empty table and round mark,
2 Fluorite floats beside the table looking at her phone; the phone screen faces Fluorite, the phone back or side faces the camera,
3 insert of virtual money/coins on the phone feeling emotionally cold,
4 a dry leaf rolls past the empty stall,
5 Fluorite notices the round mark and gently touches it,
6 close-up: she remembers the crystal ball as her private moon at night,
7 sudden realization, she lifts her head,
8 a small stool flips from her quick motion,
9 Fluorite flies out of frame to chase her treasures.

Physical rules: Fluorite hovers beside the stall, not sitting on it and not pressing her body onto the table. Her hand may lightly touch the tabletop mark. The phone orientation must be correct: screen toward her eyes.
Mood: quieter, emptier, slightly cooler than the sale scene, then a sudden burst of action.
```

### 03 村口小桥追回琉璃珠

锚定图：
`05_项目资产/RunningHub生成/20260702-132903-gem-village-chase-bridge-rh-image-v2.png`

九宫格：
`output/seedance-storyboards/03_bridge_glass_bead_9panel.png`

Seedance2.0 提示词：

```text
Create a 15-second cinematic 3D animated video segment.
Scene: Gem Village entrance bridge and gemstone path, warm golden daylight. Fluorite Fairy catches up with Obsidian Fairy to retrieve the glass bead.

Follow the black-and-white 9-panel storyboard:
1 establish the village entrance bridge and colorful gemstone path,
2 Fluorite rushes in from off-screen and blocks Obsidian's path,
3 she gently holds both of Obsidian's hands, eyes teary,
4 insert: the small glass bead between their hands,
5 Fluorite tells the sentimental beach memory with earnest, exaggerated emotion,
6 Obsidian softens from confused to moved,
7 two-shot, both fairies hovering face-to-face on the path,
8 Obsidian starts returning the glass bead,
9 Fluorite hugs the bead close and flies toward the next location.

Blocking: the two characters face each other on the path, not side-by-side posing. The glass bead is in Obsidian's hand or between their hands, physically visible and not floating randomly.
Camera: use foreground crystal plants, midground emotional interaction, background bridge and crystal trees for depth.
```

### 04 茶饮店追回荧光石胸针

锚定图：
`05_项目资产/RunningHub生成/20260702-133138-gem-village-chase-milk-tea-rh-image-g-2.png`

九宫格：
`output/seedance-storyboards/04_milk_tea_brooch_9panel.png`

Seedance2.0 提示词：

```text
Create a 15-second cinematic 3D animated video segment.
Scene: Gem Village milk tea shop entrance, warm peach-gold commercial plaza atmosphere. Hibernation Fairy is happily drinking milk tea and already wearing Fluorite's glowing brooch on her chest.

Follow the black-and-white 9-panel storyboard:
1 establish the milk tea shop, Hibernation floating near the counter and drinking,
2 Fluorite arrives and locks her eyes onto the brooch,
3 close-up: Hibernation's straw points toward her mouth, she pauses mid-sip,
4 Fluorite points toward the brooch and starts telling the mine story,
5 insert: the glowing fluorite brooch pinned to Hibernation's chest, facing outward,
6 Fluorite shows a small knee scar while explaining she fell in the mine,
7 Hibernation's expression changes from cheerful to sympathetic,
8 Fluorite gets more dramatic with big gestures,
9 Hibernation looks down at the brooch, ready to return it.

Physical rules: Hibernation holds the cup upright. The straw points toward the drinker, not toward the camera. The brooch stays pinned on her chest until the final beat. No one stands on or intersects with the counter.
Tone: comic exaggeration but emotionally sincere.
```

### 05 花店追回贝壳手串

锚定图：
`05_项目资产/RunningHub生成/20260702-132852-gem-village-chase-flower-shop-rh-image-v2.png`

九宫格：
`output/seedance-storyboards/05_flower_shop_shell_bracelet_9panel.png`

Seedance2.0 提示词：

```text
Create a 15-second cinematic 3D animated video segment.
Scene: Gem Village flower shop entrance / garden path, clean corrected daylight, soft floral atmosphere. Shell Fairy has the shell bracelet.

Follow the black-and-white 9-panel storyboard:
1 establish the flower path, small bridge, pond, and flower beds,
2 Fluorite floats in from the side and stops Shell Fairy,
3 Fluorite performs a deep respectful bow in midair,
4 Shell Fairy freezes, holding the shell bracelet at chest height toward Fluorite,
5 Fluorite explains that every shell was collected with her best friend,
6 Shell Fairy bursts into empathetic tears,
7 Shell Fairy returns the bracelet with both hands,
8 Fluorite receives it, relieved, then notices Shell Fairy's crown,
9 close-up: Fluorite's eyes sparkle as she quietly asks if the crown is for sale.

Physical rules: Fluorite bows while hovering, not touching the ground or flowers. Shell Fairy holds the bracelet clearly; it must not merge into clothing or duplicate.
Tone: sentimental setup, immediate comedic reversal at the end.
```

### 06 珍宝展览馆反转收尾

锚定图：
`05_项目资产/RunningHub生成/20260702-100027-gem-village-fluorite-anchor-01.png`

九宫格：
`output/seedance-storyboards/06_treasure_museum_final_9panel.png`

Seedance2.0 提示词：

```text
Create a 15-second cinematic 3D animated video segment.
Scene: Fluorite Fairy's stall has been upgraded into "Fluorite Treasure Museum" in the Gem Village plaza. Every treasure is back on display with small handwritten story cards. Tourists are taking photos.

Follow the black-and-white 9-panel storyboard:
1 establish the upgraded treasure museum stall with a small crowd,
2 table close-up: every treasure is back, each with a story card,
3 Fluorite wears the shell crown and proudly guides tourists,
4 insert: the crystal ball story card, "guardian of sleepless nights" if readable text works; otherwise show a moon icon card,
5 Fluorite enthusiastically tells the mine adventure story,
6 tourists react warmly and take photos,
7 Fluorite suddenly stops and spots something shiny off-screen,
8 reverse insert: a visitor's pearl earring sparkles,
9 Fluorite leans in and asks, "Is that earring for sale?"

Blocking: Fluorite is guide/owner beside the display, tourists stay on the visitor side. Do not put characters on top of the table. Camera should feel like a lively museum booth, not a centered product display.
Tone: triumphant display turns into comedic collector relapse.
```

## 5. 使用方式

每段给 Seedance2.0 的输入建议：
1. 彩色场景锚定图。
2. 对应黑白九宫格故事板 PNG。
3. 该段 Seedance2.0 提示词。
4. 如模型支持多参考图，再加人物设定图；如果只允许少量参考，优先级为：场景锚定图 > 九宫格故事板 > 主角设定图 > 配角设定图。

建议先测试第 03 段或第 04 段，因为这两段动作清楚、场景完整、剧情目标单一，最容易判断“锚定图 + 九宫格 + 提示词”的组合是否有效。
