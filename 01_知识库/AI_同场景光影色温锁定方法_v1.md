# AI 同场景光影色温锁定方法 v1

用途：同一场景里换角色、换镜头、换构图时，尽量锁住画面明暗、色温、光源方向和整体调色。

这份不是纯理论，是基于 2026-07-04 的室内冒险六宫格测试整理出来的。测试目标图是旧书房夜景：深暖棕木屋、局部琥珀桌灯、少量冷蓝窗光。

## 结论先说

最稳的生产方法不是只靠一句 `same lighting`，也不是只靠色卡。

正确结构是：

```text
真实参考图输入 + 独立色卡 + 光照卡 + 数值指纹 + 反向补偿提示词 + 生成后取样复查
```

如果当前模型或工具不能真正上传参考图，只能把色卡和光照卡转写成文字，那么它只能算弱验证，不能当成最终生产结论。

## 外部调研结论

1. Midjourney 官方 Style Reference 说明：风格参考用于抓取现有图片的整体视觉气质，包括 colors、medium、textures 和 lighting。
   - https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference
2. Midjourney 官方 Getting Started Guide 说明：Image Prompts 可以影响 content、composition、style 和 colors；Style References 用于匹配另一张图的 look and feel。
   - https://docs.midjourney.com/hc/en-us/articles/33329261836941-Getting-Started-Guide
3. Adobe Firefly 官方 Style Reference 说明：可以上传参考图来引导生成图的 style、theme 或 mood，并让生成结果贴近目标视觉身份。
   - https://helpx.adobe.com/firefly/web/work-with-images/generate-images/reference-images-for-styling.html
4. Adobe Firefly 官方 Composition Reference 说明：构图参考主要匹配 outline 和 depth，也就是结构和景深，不等于完整风格。
   - https://helpx.adobe.com/firefly/web/work-with-images/generate-images/match-image-composition-to-reference-image.html
5. Runway Gen-4 Image References 说明：参考图可用于生成一致环境或 b-roll，通过不同角度、焦点和物体建立统一场景气氛。
   - https://help.runwayml.com/hc/en-us/articles/40042718905875-Creating-with-Gen-4-Image-References

可执行解释：

```text
文字提示词是弱约束。
真实参考图是强约束。
色卡锁颜色。
光照卡锁主光方向、光区面积、暗部比例、冷暖关系。
结构/构图参考锁画面布局。
这些东西不能互相替代。
```

## 本轮测试数据

目标六宫格取样：

```text
平均 RGB：55, 36, 19
平均明度 avg_v：0.2192
暗部比例：91.9%
暖光比例：10.0%
冷蓝比例：2.1%
```

测试结果：

| 方法 | RGB 距离 | 覆盖比例距离 | 明度距离 | 结论 |
| --- | ---: | ---: | ---: | --- |
| Kelvin + 冷暖比例 + 白平衡锁定 | 1.7321 | 0.0386 | 0.0017 | 本轮文字测试里最接近目标全局颜色和明度 |
| 只用文字色卡 | 16.3095 | 0.0414 | 0.0415 | 能锁颜色家族，但偏暗，暖光和冷蓝面积不足 |
| 色卡 + 光照卡文字转写 v2 | 19.1050 | 0.0442 | 0.0502 | 说明更清楚，但当前工具没真实上传参考图，仍然偏暗 |
| 目标数值指纹直接照抄 | 21.9317 | 0.0766 | 0.0614 | 模型过度执行“暗部”，导致更黑 |
| 补偿法：要求略亮、暖光略多 | 11.5758 | 0.0240 | 0.0216 | 覆盖比例更接近，但全局 RGB 仍不如 Kelvin 法 |

重复测试：

| 方法 | 样本数 | 平均 RGB 距离 | 覆盖比例距离 | 明度距离 | 亮度分布距离 | 分区明度距离 | 暗部均值 | 暖光均值 | 冷蓝均值 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Kelvin + 冷暖比例 + 白平衡锁定 | 3 | 12.1960 | 0.0248 | 0.0281 | 0.0605 | 0.1176 | 93.7% | 8.78% | 2.01% |
| same lighting 文字弱约束 | 3 | 16.2539 | 0.0438 | 0.0404 | 0.0920 | 0.1297 | 95.08% | 7.02% | 2.00% |
| hybrid 长提示词锁定 | 3 | 19.9100 | 0.0481 | 0.0529 | 0.1034 | 0.1541 | 95.32% | 6.66% | 1.73% |

重复测试结论：

```text
Kelvin + 冷暖比例 + 白平衡锁定并不能“锁死”，但比 same lighting 文字弱约束更稳。
它的优势主要在：暗部不容易过度增加，暖光面积更接近目标，冷蓝比例没有明显丢失。
hybrid 长提示词把“暗部、局部光池、可读区域、比例”等要求写得太多，模型反而更容易压暗；不是越详细越稳。
```

重要发现：

```text
1. 只写 same lighting 没有证明力。
2. 只写 Kelvin 数值不够，但 Kelvin + 冷暖比例 + 白平衡，本轮单张测试和 3 次重复测试都优于 same lighting 弱约束，也优于 hybrid 长提示词。
3. 色卡能锁颜色家族，不能锁曝光、光区面积和主光方向。
4. 光照卡如果不能作为真实参考图上传，只转写成文字，容易被模型过度理解成“更暗”。
5. 目标数值不能机械照抄；如果模型总是压暗，要用反向补偿。
```

## 推荐生产流程

### 第一步：从目标图取样

先选一张已经满意的主视觉或六宫格作为目标图。用脚本取样：

```bash
python3 scripts/evaluate-lighting-consistency.py \
  --target 目标图.png \
  --images 新图1.png 新图2.png \
  --output 03_测试记录/光影色温一致性评估.csv
```

重点看：

```text
平均 RGB
平均明度 avg_v
暗部比例 dark_pct
暖光比例 warm_pct
冷蓝比例 cool_pct
```

### 第二步：生成独立色卡

色卡只负责颜色关系，不负责光源。

色卡必须包含：

```text
深阴影色
最深木色 / 场景主材质色
中间调材质色
主光色
纸张/皮肤/布料受光色
冷色环境光
金属或魔法强调色
```

提示词里要写：

```text
Use the palette only for color family and color relationships.
Do not use the palette for composition, character identity, light direction, or material layout.
```

### 第三步：生成光照卡

光照卡不是色卡。它要锁：

```text
主光从哪来
主光照亮哪些区域
暖光覆盖面积
冷光出现位置
暗部覆盖比例
阴影软硬
哪些东西必须可读
禁止漂移方向
```

室内冒险旧书房测试里，有效写法是：

```text
Amber lamp key is a local pool only, lighting desk, hands, map, lower faces, and nearby shelf edges.
Cool moon rim is visible only at the rear window and subtle background shadow edges.
White balance is dim tungsten interior with brown shadows.
Avoid daylight, avoid full-room orange glow, avoid purple, avoid green.
Faces, hands, map, compass, desk, and nearby shelf edges must remain readable.
```

### 第四步：写数值指纹，但不要机械照抄

数值指纹用于约束方向：

```text
average RGB close to [目标值]
average brightness value close to [目标值]
dark area coverage around [目标区间]
warm amber lit area around [目标区间]
cool blue accent area around [目标区间]
```

如果模型总是生成太暗，要反向补偿：

```text
目标暗部 92%，提示词可以写 86-89%。
目标暖光 10%，提示词可以写 13-16%。
目标冷蓝 2%，提示词可以写 3-4%。
```

这不是改风格，是抵消模型执行偏差。

### 第五步：正式分镜生成时的参考图结构

```text
Image 1：新角色 A 身份母卡，只管角色长相和服装。
Image 2：新角色 B 身份母卡，只管角色长相和服装。
Image 3：目标场景主视觉 / 六宫格，只参考场景光影、色温、空间气氛。
Image 4：独立色卡，只参考颜色关系。
Image 5：光照卡，只参考主光方向、暗部比例、暖光面积、冷光位置、白平衡。
Image 6：材质板，只参考布料、毛发、木头、皮革、黄铜、纸张等材质受光方式。
Image 7：当前镜头构图草图，只参考构图和动作。
```

必须明确：

```text
Do not copy old characters from Image 3.
Only copy the lighting system, exposure, color temperature, warm/cool balance, shadow softness, material response, and indoor adventure atmosphere.
```

## 当前最优提示词骨架

```text
Match the approved reference lighting system with explicit color temperature, white balance, and measured visual fingerprint.

Use [角色图] only for character identities.
Use [目标主视觉/六宫格] only for indoor adventure lighting, exposure, color temperature, and mood.
Use [独立色卡] only for color family and color relationships.
Use [光照卡] only for light direction, warm/cool coverage, dark-area coverage, and shadow behavior.
Use [材质板] only for material response.

Lighting lock:
warm amber desk lamp key light from lower front-left,
soft cool blue moonlight rim from rear window,
white balance locked to dim warm tungsten interior with brown shadows,
not daylight, not full-room orange glow, not purple, not green.

Coverage lock:
small local amber pools on desk, map, hands, lower faces, and nearby shelf edges;
cool blue appears only at rear window and subtle shadow edges;
deep warm brown room remains dominant;
faces, hands, map, compass, desk, and nearby shelf edges remain readable.

Measured target:
average RGB close to [目标 RGB],
average brightness close to [目标 avg_v],
dark / warm / cool coverage close to [目标比例].

If previous outputs are too dark:
compensate by asking for slightly lower dark coverage and slightly higher readable amber pool.
```

## 当前最优文字方案

在不能真实上传参考图、只能靠文字控制的条件下，当前最稳的是“短而硬”的 Kelvin 方案，不是越来越长的提示词：

```text
warm amber desk lamp key light at 2700K from lower front-left,
soft cool blue moonlight rim light at 6500K from the rear window,
warm-cool ratio 70 percent amber practical light and 30 percent cool moonlight,
overall white balance locked to warm indoor tungsten,
not daylight, not purple, not green.
```

再补一行颜色职责即可：

```text
Color palette locked: warm amber highlights, cool blue-gray shadows, old wood brown, aged paper cream, brass gold, soft cream skin lighting.
```

避免把提示词写成很长的“暗部比例说明书”。本轮测试里，过长的 hybrid 锁定提示词让模型更暗，暖光面积更少，冷蓝也更少。

## 审核标准

生成后不要只凭眼睛说像不像。至少跑一次取样：

```text
RGB 距离越小，整体色彩越接近。
明度距离越小，曝光越接近。
覆盖比例距离越小，暗部/暖光/冷光面积越接近。
```

但也不能只看数字：

```text
如果全局 RGB 很接近，但主光位置错了，也不能通过。
如果暗部比例很接近，但人物脸、手、地图不可读，也不能通过。
如果色卡接近，但整屋发黄或冷蓝消失，也不能通过。
```

最终判断必须同时满足：

```text
数值接近 + 主光位置接近 + 暖光面积接近 + 冷光位置接近 + 关键表演/道具可读。
```

## 本轮限制

当前 Codex 生图工具没有真正把本地色卡图、光照卡图作为多图参考输入，只能把它们转写进文字提示词。

所以本轮已经证明：

```text
文字色卡不能单独锁死色温。
文字光照卡不能单独锁死曝光。
Kelvin + 冷暖比例 + 白平衡锁定，在本轮文字测试里数值最接近。
补偿法可以改善暗部/暖光/冷光覆盖比例。
```

但还没有最终证明：

```text
真实上传独立色卡 + 真实上传光照卡 + 真实上传目标主视觉时，哪种组合最稳。
```

## RunningHub 真实多图参考第一轮

2026-07-04 使用 RunningHub `rh-image-g-2` 做了真实多图参考 A/B/C/D 测试：

| 组别 | 参考图 | RGB 距离 | 覆盖比例距离 | 明度距离 | 亮度分布距离 | 结论 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| A | 目标六宫格 | 14.7309 | 0.0356 | 0.0370 | 0.0892 | 只用目标图偏暗，暖光不足 |
| B | 目标六宫格 + 独立色卡 | 9.3808 | 0.0291 | 0.0143 | 0.0303 | 色彩和明度改善，冷蓝偏少 |
| C | 目标六宫格 + 光照卡 | 8.3666 | 0.0403 | 0.0168 | 0.0176 | 分区明度最好，冷蓝偏多 |
| D | 目标六宫格 + 独立色卡 + 光照卡 | 7.0711 | 0.0216 | 0.0069 | 0.0157 | 第一轮整体最好 |

第一轮真实多图结论：

```text
如果模型支持多图输入，目标主视觉/六宫格 + 独立色卡 + 光照卡，比单独目标图、目标+色卡、目标+光照卡更稳。
```

但注意：这只是每组 1 张的第一轮真实测试。要把它升级成最终结论，还需要 A/B/C/D 每组至少 3 张重复测试，比较均值和波动。

## 网上 13 色职责色卡单镜头验证

2026-07-04 按单张电影镜头重新测试网上截图里的“13 色 + 颜色职责”色卡。

测试方式：

```text
目标图：沙漠日光单镜头。
测试 A：换内容，只靠文字复述同一套沙漠日光。
测试 B：换同样内容，额外上传 13 色色卡。
```

结果：

| 组别 | RGB 距离 | 覆盖比例距离 | 明度距离 | 亮度分布距离 | 分区明度距离 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 无色卡，只靠文字 | 33.8378 | 0.1502 | 0.0521 | 0.2060 | 0.2769 |
| 上传 13 色色卡 | 42.3084 | 0.1207 | 0.0698 | 0.2899 | 0.2015 |

结论：

```text
这种色卡有用，但它主要锁“颜色倾向”和“用色覆盖”，不能单独锁住完整光影。
```

通俗说：

```text
色卡像服装和美术的配色说明书。
它能让模型知道该用沙色、赭色、暗红、青色这些颜色。
但它不是灯光师。
它不能自动决定主光从哪里来、阴影多硬、曝光多亮、天空占多少亮度。
```

所以生产时不要只上传色卡。更稳的组合是：

```text
目标主视觉/单镜头锚定图 + 独立色卡 + 光照卡
```

如果只想测试色温光影，优先用单张镜头测试，不要用多宫格。多宫格会把多个小画面、白边、分栏和不同局部亮度平均在一起，数值容易被污染。

## 色卡 + 光照卡不上传主视觉的限制

2026-07-04 使用“冰麒麟的纠结”做了两张新分镜测试，只上传独立色卡和光照卡，不上传原始主视觉。

结果：

| 组别 | RGB 距离 | 覆盖比例距离 | 明度距离 | 观察 |
| --- | ---: | ---: | ---: | --- |
| Shot A 冰湖/玉桥 | 51.0882 | 0.5442 | 0.0156 | 明度接近，但冷蓝过多，暖红和暗部不足 |
| Shot B 宫廊/冰灯 | 56.7627 | 0.2605 | 0.1430 | 暗部和冷感保住，但整体太暗 |

这说明：

```text
色卡 + 光照卡可以约束方向，但如果没有原始主视觉/单镜头锚定图，暖冷面积和整体成片观感仍容易漂移。
```

生产规则更新：

```text
只上传色卡 + 光照卡：适合做方向测试，不适合做最终同场景锁定。
上传主视觉 + 色卡 + 光照卡：更适合正式分镜连续生产。
```

## 主视觉 + 色卡 + 光照卡验证

同一轮冰麒麟测试继续验证：加入原始主视觉后，再生成两张不同内容的 3D 动画电影分镜。

结果：

| 组别 | 参考图 | RGB 距离 | 覆盖比例距离 | 明度距离 | 观察 |
| --- | --- | ---: | ---: | ---: | --- |
| Shot A | 色卡 + 光照卡 | 51.0882 | 0.5442 | 0.0156 | 明度接近，但冷蓝过多 |
| Shot B | 色卡 + 光照卡 | 56.7627 | 0.2605 | 0.1430 | 暗部保住，但整体太暗 |
| Shot C | 主视觉 + 色卡 + 光照卡 | 16.5529 | 0.0776 | 0.0467 | 整体最接近，红墙和暖冷比例明显改善 |
| Shot D | 主视觉 + 色卡 + 光照卡 | 23.7908 | 0.1367 | 0.0617 | 比 A/B 稳，但稍暗，冷光偏多 |

结论：

```text
主视觉 + 色卡 + 光照卡 是当前最适合正式连续分镜的组合。
```

通俗分工：

```text
主视觉：锁成片观感、角色质感、整体世界气质。
色卡：锁颜色系统。
光照卡：锁打灯逻辑。
```

## 色卡必须拆同材质亮暗饱和度

冰麒麟测试里发现：如果把红墙只抽成一个平均红，后续画面容易变灰、饱和度不准。

正确做法：

```text
不要只抽“红墙色”。
要拆成“红墙阳光面 / 红墙本色 / 红墙阴影面”。
```

原因：

```text
同一面城墙在光照里、半阴里、阴影里，明度和饱和度都不一样。
模型需要知道这些颜色都是同一个材质在不同光照下的结果。
```

同理：

```text
冰蓝衣裙要拆成受光冰蓝和阴影冰蓝。
雪地要拆成高光雪白和冷阴影雪色。
木头/屋檐也要拆成受光面和深暗面。
```

但注意：

```text
色卡负责列出这些亮暗颜色。
光照卡负责告诉模型这些亮暗颜色应该出现在画面哪里、面积多大、由哪个光源造成。
```

## 精准色卡反推规则

以后从一张图反推色卡时，不能只做“漂亮颜色条”，必须做颜色审计。

合格色卡必须满足：

```text
1. 保留最亮高光色。
2. 保留最暗接触阴影色。
3. 保留原图真实饱和度，不为了高级感压灰。
4. 同一重要材质要按亮面 / 中间调 / 阴影面拆开。
5. 小面积强发光色要标注为“小面积强调”，避免后续生成时放大成全画面色偏。
6. 每个色块标签必须写颜色职责，不只写颜色名或物体名。
```

错误色卡：

```text
红墙、蓝裙、雪地、木头、阴影、青光
```

更准确的色卡：

```text
红墙阳光面、红墙本色、红墙阴影面；
冰蓝裙受光面、冰蓝裙阴影面；
雪地高光、雪地冷阴影；
小面积青蓝发光强调；
最深接触阴影。
```

通俗理解：

```text
色卡不是列“物体是什么颜色”。
色卡是列“镜头里最终看见的颜色”。
```

所以同一个物体在不同光线下出现不同颜色时，必须拆开。

## 固有色和环境色必须分层

色卡还要区分两类颜色：

```text
固有色：物体自己的身份颜色，跨镜头不能随便变。
环境色：光照、反光、空气、阴影、魔法光造成的颜色变化，可以随镜头变化。
```

例子：

```text
固有色 / 红墙本色：红墙作为建筑材质本身的颜色。
环境色 / 红墙阳光面：暖阳照到红墙后的颜色。
环境色 / 红墙阴影面：红墙进入阴影后的颜色。

固有色 / 冰蓝衣裙本色：角色服装身份色。
环境色 / 冰蓝衣裙冷阴影：雪光或阴影影响后的衣裙颜色。
环境色 / 小面积青蓝发光强调：魔法/屏幕/道具光，只能小面积变化。
```

生产规则：

```text
固有色由主视觉、角色设定和色卡共同锁定，不能每张图乱变。
环境色由光照卡、颜色面积卡和当前镜头剧情控制，可以变化，但必须有比例限制。
```

通俗说：

```text
固有色是“这个东西本来是谁”。
环境色是“这个东西现在被什么光照着”。
```

## 固有色 / 环境色测试结论

冰麒麟单张测试验证了：只把色卡拆亮暗还不够，还要在提示词里明确固有色和环境色。

测试结果：

| 图 | 暖色覆盖 | 冷色覆盖 | 平均饱和度 | 判断 |
| --- | ---: | ---: | ---: | --- |
| 原图 | 0.3083 | 0.2405 | 0.3483 | 目标 |
| v4 色卡普通测 | 0.1446 | 0.4155 | 0.2273 | 冷蓝过多 |
| 固有色 / 环境色测 | 0.3926 | 0.2284 | 0.4738 | 红墙拉回来了，但稍微用力过猛 |

有效写法：

```text
The red palace wall intrinsic color must remain clearly red, not brown, not gray, not pink.
Red palace wall must show three lighting states in the same frame: sunlit red wall, local red wall midtone, and dark red wall shadow.
Tiny cyan frost sparkle is an environment accent only, under 3% of the frame, and must not turn the whole scene blue.
```

比例修正：

```text
如果红墙被冷蓝吞掉，增加红墙面积和固有色硬约束。
如果红墙过多或过饱和，把红墙占比从 30-40% 降到 22-30%，并写 not neon, not over-dominant。
```

当前最优生产公式：

```text
主视觉 + 固有色/环境色拆分色卡 + 光照卡 + 颜色面积硬约束 + 小面积强色光限制
```
