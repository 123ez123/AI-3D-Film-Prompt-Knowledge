# AI 分镜场景美术设计库 v1

最后更新：2026-07-04

用途：解决 AI 分镜里“只有人物和空场景”的问题。根据剧本、时代、地点、情绪和镜头景别，判断是否加入服务故事的道具、陈设、群演和背景动作，让画面像真正经过 production design / set dressing / mise-en-scene 设计，而不是空背景合影。

一句话结论：

```text
场景美术不是乱加东西，而是让每个道具、陈设、群演和背景动作都说明故事、时代、阶层、情绪或角色处境。
```

调研依据：

```text
Production design 负责画面中几乎所有可见视觉元素。
Set dressing 用家具、陈设、墙面、标识、生活痕迹建立场景功能和氛围。
Props 不只是装饰，也能透露角色信息和推动剧情。
Mise-en-scene 强调画面内所有元素的安排都在参与叙事。
动画里没有东西是“自然存在”的，每个元素都要被设计出来。
```

参考资料：

```text
Central Casting: Production design, props and background actors
Production Designers Collective: Production design for animation
Filmmakers Academy: Mise-en-scene
Oklahoma State Open Textbook: mise-en-scene and visual cues
No Film School: production design and storytelling
Art Departmental: set dressing definition
```

## 1. 默认硬规则

除非镜头本身需要表达“空旷、孤独、废弃、极简”，否则分镜场景不能只有主角和一个空背景。

但也不能乱加。

必须满足：

```text
1. 新增道具必须服务故事、角色、时代、地点或情绪。
2. 新增群演必须服务场景功能，不能抢主角戏。
3. 所有物件、服装、标识、建筑和交通工具必须风格年代统一。
4. 近景少加，远景和大场面可以多加。
5. 加进去的东西不能改变剧情事实。
6. 加进去的东西不能挡住主角表演和关键动作。
7. 默认保持高端 3D 动画电影渲染风格，不走实拍摄影感。
```

## 2. 最有效提示词结构

固定结构：

```text
场景类型 + 时代/风格 + 主要功能区 + 服务故事的道具 + 群演/背景动作 + 生活痕迹 + 禁止乱加
```

示例：

```text
一条温暖的手作小镇街道，统一为高端 3D 动画电影风格。街边有木质摊位、手写价格牌、布棚、旧木箱和小工具，几个背景村民在远处挑选物品或推着小车经过，动作很轻，不抢主角。所有道具都符合朴素手作小镇年代感，没有现代汽车、霓虹灯、塑料招牌和不相关科技物品。
```

English prompt:

```text
A warm handcrafted town street in a high-end stylized 3D animated feature-film style. The street includes wooden stalls, handwritten price signs, cloth awnings, old crates and small tools. A few background villagers quietly browse items or push a small cart in the distance, supporting the scene without stealing focus from the main character. All props match the same rustic handmade time period and visual style. No modern cars, neon signs, plastic billboards or unrelated technology.
```

## 3. 场景美术五层法

每个分镜先按五层想，不要一上来乱堆道具。

```text
1. 场景身份：这是哪里？街道、房间、摊位、学校、工坊、宫殿、废墟？
2. 时代风格：古代、现代、未来、童话村、蒸汽、魔法、乡村、都市？
3. 功能痕迹：这里平时用来做什么？谁会来？东西怎么摆？
4. 剧情服务：这一镜要表达什么？紧张、热闹、孤独、贫穷、权力、危险？
5. 控制焦点：哪些东西放前景/中景/后景？哪些必须弱化？
```

## 4. 道具分级

道具不是越多越好，要分主次。

| 级别 | 作用 | 能否抢眼 | 示例 |
| --- | --- | --- | --- |
| A 级剧情道具 | 直接参与剧情动作 | 可以清楚 | 手机、信、钥匙、宝石、合同、武器 |
| B 级角色道具 | 透露角色性格或职业 | 适度清楚 | 旧书包、工具箱、画笔、药瓶、零钱袋 |
| C 级场景陈设 | 建立地点和时代 | 不抢戏 | 摊位、招牌、椅子、货架、墙画、灯笼 |
| D 级生活痕迹 | 增加真实感 | 很弱 | 灰尘、磨损、脚印、水渍、杂物边角 |
| E 级背景噪声 | 远处氛围 | 只做剪影或虚化 | 路人、远处小摊、车辆、飞鸟、蒸汽 |

提示词里最多重点写：

```text
1 个 A 级道具
2-3 个 B/C 级道具
少量 D/E 级氛围
```

## 5. 群演分级

群演要像场景的一部分，不是突然冒出来抢镜。

| 级别 | 适合镜头 | 写法 |
| --- | --- | --- |
| 无群演 | 孤独、压抑、秘密、空房间 | empty street, no extras, silence |
| 远景群演 | 街道、市集、学校、车站 | small distant background figures |
| 功能群演 | 摊主、顾客、学生、守卫、工人 | background villagers browsing, guards standing at the gate |
| 情绪群演 | 围观、躲避、窃窃私语、庆祝 | a few villagers whispering in the background |
| 动作群演 | 追逐、混乱、节日、灾难 | people moving aside, distant crowd flow |

群演提示词推荐：

```text
背景群演数量少，动作轻，服装和时代风格统一，只增强场景功能，不抢主角。
```

English prompt:

```text
A small number of background extras with subtle actions, matching the same time period and visual style, supporting the scene function without stealing focus from the main character.
```

## 6. 景别调用规则

### 远景 / 大远景

可以加入更多场景信息：

```text
街道结构、建筑风格、远处人群、交通方式、招牌、摊位、天气痕迹。
```

注意：

```text
远景道具不写微细节，只写轮廓和功能。
```

### 中景

最适合场景美术：

```text
主角 + 2-4 个服务故事的道具 + 少量背景动作。
```

推荐句式：

```text
The scene has enough set dressing to feel lived-in, but all background props stay secondary to the character performance.
```

### 近景

少加环境，只保留和角色动作有关的东西：

```text
桌面、门框、手边道具、墙面一角、前景遮挡。
```

### 特写 / 极近景

只保留一个关键道具或材质：

```text
不要加群演，不要加大场景说明。
```

## 7. 风格年代统一检查

每次加道具和群演前，检查这些是否统一：

```text
建筑材料：木、石、金属、玻璃、霓虹、塑料是否属于同一世界？
交通工具：马车、小推车、自行车、汽车、飞行器是否属于同一年代？
标识文字：手写牌、印刷海报、电子屏是否符合时代？
服装：群演衣服是否和主角世界观一致？
照明：蜡烛、油灯、电灯、霓虹、魔法光源是否混乱？
商品：街边卖的东西是否符合地域、阶层和剧情？
生活痕迹：磨损、灰尘、污渍是否符合场景使用方式？
```

禁止：

```text
古代街道里无理由出现现代汽车、电线杆、塑料广告牌。
童话村里无理由出现真实世界品牌、现代二维码、霓虹商业街。
贫穷小屋里无理由出现豪华水晶吊灯和崭新大理石地面。
反派据点里无理由出现可爱节日装饰，除非剧情故意反差。
```

## 8. 文字类陈设和纸面朝向规则

调研和测试结论：

```text
AI 生成可读文字、中文、镜像方向仍然不稳定。
有效做法不是强求模型写对所有字，而是先判断哪些文字必须读、哪些只是氛围，并明确纸张/招牌/书本/计划表是给画面中的谁看的。
如果文字内容不需要被观众读懂，用抽象线条、图形符号、色块、不可读占位痕迹更稳。
准确中文、公告内容、菜单价格、成绩目标、书名和标语建议后期合成。
```

硬规则：

```text
1. 先判断文字类道具的功能：给角色读、给观众读、只做背景氛围、后期合成，还是微型标签。
2. 给角色看的书本、纸张、计划表、画稿、菜单、海报，必须朝向角色，不是朝向摄影机。
3. 给观众看的关键文字可以朝向摄影机，例如店名、门牌、章节标题、公告标题、分镜关键信息，但必须少字、清楚、构图有位置。
4. 摄影机看到角色阅读用纸面时，可以是斜角、侧面、背面、局部遮挡或透视变形。
5. 不需要剧情可读的文字，改成抽象线条、图形符号、色块和不可读占位痕迹。
6. 微型标签，例如行李标签、价签、药瓶标签、瓶身小字、货架标签，默认用图标、色块、短横线或空白旧纸标签，不生成小号伪文字。
7. 不要把所有书本、计划表、海报都旋转成正对镜头。
8. 不要生成反字、镜像字、假中文、大段伪文字或密密麻麻的小号伪文字。
```

中文可复制：

```text
先判断每个文字类道具的功能：给角色读、给观众读、只做背景氛围、后期合成，还是微型标签。给角色读的书本、纸张、计划表、画稿、菜单和墙上海报必须朝向画面中的使用者，摄影机只看到斜角、侧边、背面、局部遮挡或真实透视角度。给观众读的关键文字可以正对摄影机，但只保留少量清楚大字，并给它留出构图位置。不需要读的文字用抽象线条、图形符号、色块和不可读占位痕迹表现。行李标签、价签、药瓶标签、瓶身小字、货架标签这类微型文字，用图标、色块、短横线或空白旧纸标签。避免反字、镜像字、假中文、大段伪文字和密密麻麻的小号伪文字。
```

English prompt:

```text
First decide the function of each text prop: character-readable, viewer-readable, background atmosphere, post-production text, or tiny label. Character-readable books, papers, study schedules, drawings, menus and wall posters must face the character using them; from the camera angle, they can appear angled, sideways, partially occluded, seen from the back or in realistic perspective. Viewer-readable key text may face the camera, but it should be short, clear, and intentionally composed. For background atmosphere, use abstract placeholder lines, graphic marks, icons, color blocks or unreadable scribble marks. Tiny labels such as luggage tags, price tags, medicine labels, bottle labels and shelf labels should use icons, color blocks, short dash marks or blank worn paper labels instead of tiny fake text. Avoid reversed letters, mirrored text, fake Chinese characters, long fake text blocks and dense tiny fake writing.
```

## 9. 场景美术卡 01：普通街道不空

适合：

```text
角色走在街上、追逐前准备、日常生活、初到新地点。
```

中文提示词：

```text
街道不能空。根据故事风格加入统一年代的街边陈设：远处小摊、木箱、布棚、手写招牌、路边灯、墙面旧海报和少量背景路人。群演动作要轻，有人在远处经过、整理摊位或低声交谈，只增强街道生活感，不抢主角。所有道具、服装、建筑和交通方式保持同一时代风格。
```

English prompt:

```text
The street should not feel empty. Add time-period-consistent set dressing: distant stalls, crates, cloth awnings, handwritten signs, street lamps, old wall posters and a few subtle background pedestrians. Extras move lightly in the distance, passing by, arranging a stall or talking quietly, adding life without stealing focus from the main character. All props, costumes, architecture and transportation match the same time period and visual style.
```

避免：

```text
不要把街道做成空舞台。也不要加无关现代汽车、霓虹招牌和随机商店。
```

## 10. 场景美术卡 02：市集 / 摊位

适合：

```text
买卖、讨价还价、角色展示物品、热闹但可控的场景。
```

中文提示词：

```text
市集场景要有功能分区：摊主一侧、顾客一侧、货物陈列区和通行动线。加入统一风格的布棚、木桌、价格牌、小篮子、包装纸、零钱盒、货架和少量背景顾客。每个摊位卖的东西要符合世界观和剧情，不要随机堆满无关商品。价格牌如果是给观众看的关键价格或摊名，少字清楚并留出位置；普通小价签用图标、色块、短横线或空白旧纸标签，不生成密集小字。群演只在背景挑选、付款、经过，不抢主角交易动作。
```

English prompt:

```text
The market scene has clear functional zones: vendor side, customer side, display area and walking path. Add matching cloth awnings, wooden tables, price tags, small baskets, wrapping paper, coin boxes, shelves and a few background customers. Goods on each stall match the story world and scene purpose, not random unrelated products. Background extras browse, pay or pass by quietly without stealing focus from the main transaction.
```

避免：

```text
买家卖家不能无理由站同一侧。货物不能多到盖住角色动作。
```

## 11. 场景美术卡 03：房间不空

适合：

```text
卧室、客厅、宿舍、办公室、角色独处。
```

中文提示词：

```text
房间要反映角色是谁。根据角色身份加入少量生活痕迹：桌上的书、本子、工具、杯子、旧照片、床边小物、墙上贴纸或挂件。物品摆放要有使用逻辑，常用物在手边，不常用物在角落。整体保持整洁或凌乱的程度要符合角色性格和剧情状态。
如果房间里有书本、计划表、画稿、墙上海报或便签，先判断文字功能。给角色看的纸面朝向角色，摄影机只看到斜角、侧边或局部遮挡；给观众看的关键标题可以正对镜头但必须少字清楚；背景文字用抽象线条、图形符号和色块，避免反字或假中文。
```

English prompt:

```text
The room should reveal who the character is. Add a small number of lived-in details matching the character: books, notebooks, tools, a cup, old photos, bedside objects, wall stickers or hanging items. Placement has practical logic: frequently used items near the character, less-used items in corners. The level of tidiness or mess matches the character personality and current story state.
```

避免：

```text
不要把房间做成样板间。也不要让杂物抢走主角表演。
```

## 12. 场景美术卡 04：学校 / 训练场

适合：

```text
少年感、群体关系、竞争、考试、训练、成长。
```

中文提示词：

```text
学校或训练场要有学习和秩序痕迹：黑板、公告栏、课桌、训练标记、器材架、水壶、书包、磨损地面和少量同龄背景角色。背景学生可以低声讨论、练习、偷看主角或停下动作，但不能抢主角。所有制服、器材和建筑风格保持同一年代和世界观。
```

English prompt:

```text
The school or training ground shows signs of learning and order: blackboard, notice board, desks, training marks, equipment racks, water bottles, school bags, worn floor and a few same-age background characters. Background students quietly talk, practice, glance at the main character or pause their action, without stealing focus. Uniforms, equipment and architecture match the same time period and story world.
```

避免：

```text
不要随机加现代校园物品，除非世界观就是现代。
```

## 13. 场景美术卡 05：工坊 / 手作空间

适合：

```text
制作、修理、发明、角色职业展示、温暖手作感。
```

中文提示词：

```text
工坊要有真实工作流程痕迹：工具墙、木屑、草图、半成品、材料盒、夹具、油灯或工作台灯。所有工具要符合角色职业和时代。桌面可以有轻微凌乱，但主角正在操作的区域必须清楚。背景道具只说明工作环境，不抢手部动作。
```

English prompt:

```text
The workshop shows a real working process: tool wall, wood shavings, sketches, unfinished pieces, material boxes, clamps, an oil lamp or workbench light. All tools match the character's craft and time period. The table can feel slightly messy, but the area where the main character works remains clear. Background props explain the work environment without stealing focus from the hand action.
```

避免：

```text
不要随机堆满不属于这个职业的工具。
```

## 14. 场景美术卡 06：贫穷 / 拮据

适合：

```text
角色困难、生活压力、寒酸但不脏乱、少年成长。
```

中文提示词：

```text
拮据感通过克制的场景美术表达：修补过的家具、重复使用的瓶罐、磨旧布料、简单餐具、墙面旧痕和少量整齐收纳。物件可以旧，但要有被珍惜使用的感觉。不要把贫穷简单做成脏乱垃圾堆。
```

English prompt:

```text
Financial hardship is shown through restrained production design: repaired furniture, reused jars, worn fabric, simple dishes, old wall marks and a few carefully organized belongings. Objects can be old, but they feel cared for. Do not reduce poverty to random dirt or piles of trash.
```

避免：

```text
贫穷不等于脏。重点是修补、重复使用、克制和珍惜。
```

## 15. 场景美术卡 07：富裕 / 权力

适合：

```text
反派、贵族、权力空间、压迫性办公室、宫殿。
```

中文提示词：

```text
富裕和权力通过空间尺度、材质和秩序表达：高门、高背椅、对称陈设、厚重桌面、精致地毯、雕刻柱子、守卫或侍从站在边缘。道具数量不一定多，但每个都昂贵、沉稳、位置讲究。群演保持距离，强化权力关系。
```

English prompt:

```text
Wealth and power are expressed through scale, material and order: tall doors, high-backed chairs, symmetrical set dressing, a heavy desk, refined carpets, carved pillars, guards or attendants standing near the edges. Props do not need to be many, but each feels expensive, controlled and deliberately placed. Background figures keep distance, reinforcing the power relationship.
```

避免：

```text
不要用随机金色装饰堆满画面。权力感来自秩序、距离和尺度。
```

## 16. 场景美术卡 08：反派据点

适合：

```text
反派出场、审问、阴谋、危险空间。
```

中文提示词：

```text
反派据点要有控制感和危险感：高处平台、窄光源、整齐但冷硬的陈设、地图、封存箱、武器架、警戒标记、守卫剪影或远处监视者。道具要暗示计划和权力，不要变成普通杂物间。背景人物少而安静，站位有秩序。
```

English prompt:

```text
The villain's lair has control and danger: raised platforms, narrow light sources, orderly but cold set dressing, maps, sealed boxes, weapon racks, warning marks, guard silhouettes or distant watchers. Props suggest planning and power, not a random storage room. Background figures are few, quiet and arranged with discipline.
```

避免：

```text
不要加可爱、温馨、节日化装饰，除非剧情需要反差。
```

## 17. 场景美术卡 09：悬疑发现秘密

适合：

```text
角色发现线索、偷看、打开盒子、进入禁区。
```

中文提示词：

```text
悬疑场景的美术要指向线索：半开的抽屉、被移动过的灰尘、缺失的物件轮廓、墙上旧地图、倒扣的相框、脚印、水渍或一束异常光。背景道具数量要少，留出负空间，让观众知道该看哪里。
```

English prompt:

```text
Suspenseful production design points toward the clue: a half-open drawer, disturbed dust, the outline of a missing object, an old map on the wall, a face-down photo frame, footprints, water stains or one unusual beam of light. Background props stay sparse with enough negative space so the audience knows where to look.
```

避免：

```text
不要把线索埋在一堆漂亮杂物里。
```

## 18. 场景美术卡 10：喜剧翻车空间

适合：

```text
误会、摔倒、道具连锁反应、尴尬停顿。
```

中文提示词：

```text
喜剧场景需要可读的道具关系：容易碰倒的桶、悬挂的布、滑动的小车、堆叠的盒子、刚好挡脸的招牌。道具数量适中，摆放要让观众一眼看懂笑点来源。背景群演可以停下动作看向主角，但表情和站位不能抢主角反应。
```

English prompt:

```text
Comedy set dressing needs readable prop relationships: a bucket that can tip over, hanging cloth, a rolling cart, stacked boxes, a sign that can accidentally cover a face. The number of props stays moderate, arranged so the audience immediately understands where the gag comes from. Background extras may pause and look toward the main character, but their expressions and placement do not steal the reaction.
```

避免：

```text
喜剧不是乱。道具关系越清楚，笑点越清楚。
```

## 19. 场景美术卡 11：节日 / 热闹

适合：

```text
庆典、集市、游行、开幕、角色在人群中孤独。
```

中文提示词：

```text
节日场景可以加入旗帜、灯笼、花环、临时摊位、手写公告、食物摊和远处人群流动。所有装饰要符合当地文化和时代，不要混入现代商业广告。若主角情绪孤独，热闹元素放在远处或边缘，让主角和人群形成反差。
```

English prompt:

```text
The festival scene can include flags, lanterns, garlands, temporary stalls, handwritten notices, food stands and distant crowd flow. All decorations match the local culture and time period, with no modern commercial advertising unless appropriate. If the main character feels lonely, the festive elements stay distant or near the edges, creating contrast between the character and the crowd.
```

避免：

```text
不要把节日元素堆到看不见主角。
```

## 20. 场景美术卡 12：雨后街道

适合：

```text
失落、追逐后、夜晚、悬疑、转折。
```

中文提示词：

```text
雨后街道要有干湿区别：屋檐滴水、小水坑、湿石板、墙角水痕、收起一半的摊位、躲雨的人或远处撑伞路人。高光只在水坑和湿边缘出现，干墙和木箱保持哑光。道具和群演都要符合时代风格。
```

English prompt:

```text
The post-rain street has clear dry and wet areas: dripping eaves, small puddles, wet stone pavement, water stains near walls, half-closed stalls, people taking shelter or distant pedestrians with umbrellas. Highlights appear only on puddles and wet edges, while dry walls and wooden crates stay matte. Props and extras match the time period and visual style.
```

避免：

```text
不要整条街都油亮。湿润要有位置逻辑。
```

## 21. 场景美术卡 13：空旷但不空

适合：

```text
孤独、失落、等待、离别。
```

中文提示词：

```text
孤独场景可以空，但不能像没设计。只保留少量有意义的物件：远处一盏灯、空椅子、被风吹动的布、地上一张掉落纸片、墙边旧痕或主角身边一个小道具。大量负空间服务孤独感，道具少而准。
```

English prompt:

```text
A lonely scene can be sparse, but it should still feel designed. Keep only a few meaningful elements: one distant lamp, an empty chair, cloth moving in the wind, a fallen paper on the ground, old marks on the wall or one small prop near the character. Large negative space supports loneliness; props are few but purposeful.
```

避免：

```text
孤独不是忘记做场景。空也要有叙事物件。
```

## 22. 场景美术卡 14：追逐 / 动作街区

适合：

```text
奔跑、逃跑、追逐、速度感。
```

中文提示词：

```text
追逐场景要有动线和前景速度物：窄巷、转角、摊车、晾衣绳、门框、路边箱子、低矮台阶和快速掠过的前景物。背景路人可以闪避或回头，但不要挡住主角动线。道具要帮助速度感和空间转向。
```

English prompt:

```text
The chase environment has clear movement paths and speed-enhancing foreground objects: narrow alleys, corners, carts, clotheslines, doorframes, roadside crates, low steps and foreground objects passing quickly. Background pedestrians may step aside or look back, but they do not block the main character's path. Props support speed and spatial turns.
```

避免：

```text
不要在追逐动线上堆满无关杂物，AI 会让角色撞墙或走不通。
```

## 23. 场景美术卡 15：医馆 / 修理站

适合：

```text
治疗、修复、照顾、临时避难、角色受伤。
```

中文提示词：

```text
医馆或修理站要有清楚功能：药瓶、绷带、工具盘、干净布、记录本、灯、架子和一张工作台或治疗床。物件要比普通房间更有秩序，常用工具放在手边。背景助手或等待者可以少量出现，但动作安静。
```

English prompt:

```text
The clinic or repair station has clear function: medicine bottles, bandages, tool trays, clean cloth, notebooks, lamps, shelves and a workbench or treatment bed. Objects are more orderly than an ordinary room, with frequently used tools within reach. A few background assistants or waiting figures may appear, but their actions are quiet.
```

避免：

```text
医馆不要随机混成厨房、实验室和杂货铺。
```

## 24. 场景美术卡 16：入口 / 门口

适合：

```text
角色登场、拜访、被拒绝、偷听、离开。
```

中文提示词：

```text
入口要说明这个地方是谁的：门牌、门框磨损、门边植物、守卫、门铃、告示、鞋印、门槛高度、挂件或封条。角色站在门内还是门外要清楚，门框可以形成空间分界和权力关系。
```

English prompt:

```text
The entrance reveals whose place this is: nameplate, worn doorframe, plants near the door, guards, doorbell, notice, footprints, threshold height, hanging ornaments or seals. It must be clear whether the character stands inside or outside. The doorframe can create spatial separation and power relationship.
```

避免：

```text
不要把门口做成普通背景板。门口本身就是关系线。
```

## 25. 场景美术卡 17：餐馆 / 食堂

适合：

```text
群体生活、尴尬对话、喜剧、秘密偷听。
```

中文提示词：

```text
餐馆或食堂要有桌椅动线、餐具、菜单、托盘、账本、厨房入口和少量背景食客。菜单如果是给角色点餐，朝向角色；如果是给观众看的招牌菜单，只保留少量清楚大字，准确文字后期合成优先；桌面小标签和账本小字用抽象线条、图标或色块。背景食客可以吃饭、聊天或短暂看向主角，但声音和动作感要轻。桌面道具要符合正在吃的内容，不能随机摆满无关食物。
```

English prompt:

```text
The restaurant or cafeteria has clear table layout, walking paths, dishes, menus, trays, ledger, kitchen entrance and a few background diners. Background diners may eat, talk or briefly look toward the main character, but their presence remains subtle. Table props match what is being eaten, not random unrelated food.
```

避免：

```text
不要让每张桌子都堆满食物，除非剧情是宴会。
```

## 26. 场景美术卡 18：废墟 / 被遗忘的地方

适合：

```text
秘密、历史、失败、反派过往、旧世界。
```

中文提示词：

```text
废墟要有历史层次：倒塌结构、断裂柱子、褪色标记、灰尘、植物侵入、残留工具或被遗忘的个人物件。破败程度要符合年代，不要所有东西都平均损坏。保留一两个完整物件作为故事线索。
```

English prompt:

```text
The ruin has layers of history: collapsed structures, broken pillars, faded marks, dust, vegetation growing in, leftover tools or forgotten personal objects. Damage level matches the age; not everything is equally broken. Keep one or two intact objects as story clues.
```

避免：

```text
废墟不是灰色石头乱堆。要有曾经用途和现在破败的对比。
```

## 27. 场景美术卡 19：交通节点

适合：

```text
车站、码头、传送门、飞船港、出发、分别、寻找。
```

中文提示词：

```text
交通节点要有方向信息和人流：指示牌、候车区、行李、票据、排队线、工作人员、远处交通工具或入口。站牌、入口名、方向牌如果是给观众建立地点，可以少字清楚、正对镜头或处于可读角度；角色手里的票据朝向角色；行李标签默认用图标、色块、短横线或空白旧纸标签，不生成小号伪文字。群演可以排队、搬运行李、张望或告别。所有交通方式和标识系统要符合时代和世界观。
```

English prompt:

```text
The transit hub has direction and flow: signs, waiting area, luggage, tickets, queue lines, staff, distant vehicles or gates. Background extras may line up, carry luggage, look around or say goodbye. All transportation and sign systems match the time period and world.
```

避免：

```text
不要在古代世界无理由加现代机场标识。
```

## 28. 场景美术卡 20：魔法 / 奇幻村落

适合：

```text
精灵村、宝石村、魔法市场、童话小镇。
```

中文提示词：

```text
奇幻村落要把奇幻设定落到日常生活里：发光矿石当路灯、手作木牌、晶体装饰、悬浮小物、魔法工具、自然材料建筑和符合世界观的小摊。群演服装、道具和生活方式都要属于同一个幻想文明，不要混入现代品牌和真实世界广告。
```

English prompt:

```text
The fantasy village grounds its magic in daily life: glowing minerals used as street lamps, handmade wooden signs, crystal decorations, small floating objects, magical tools, natural-material buildings and world-consistent stalls. Background extras, costumes, props and daily habits belong to the same fantasy civilization, with no modern brands or real-world advertising.
```

避免：

```text
奇幻不是随便发光。魔法物件要有生活功能。
```

## 29. 分镜场景美术生成模板

中文模板：

```text
【场景身份】
这是[地点类型]，属于[时代/风格/世界观]。

【剧情功能】
这一镜要表达[情绪/冲突/角色处境]。

【主要功能区】
画面里有[主角位置]、[行动区域]、[背景空间]，动线清楚。

【服务故事的道具】
加入[1个关键剧情道具]、[2-3个场景陈设]、[少量生活痕迹]。

【文字类道具朝向】
先判断文字功能：[给角色读 / 给观众读 / 背景氛围 / 后期合成 / 微型标签]。给角色读的书本、纸张、计划表、画稿、菜单、海报朝向[画面中的使用者]；给观众读的关键文字可以朝向摄影机但要少字清楚；背景文字使用抽象线条、符号和色块；微型标签使用图标、色块、短横线或空白旧纸标签。

【群演/背景动作】
加入[无/少量/远处]群演，他们在[符合场景功能的动作]，不抢主角。

【风格年代统一】
所有建筑、道具、服装、标识、交通方式统一为[风格年代]。

【禁止项】
不要加入不属于这个时代/世界观的物件；不要让背景道具挡住主角；不要让群演抢戏。
```

English template:

```text
Scene identity:
Story function:
Functional zones:
Story-serving props:
Extras and background action:
Consistent time period and visual style:
Avoid:
```

## 30. 场景美术自检表

生成前检查：

```text
1. 这个场景看得出是哪里吗？
2. 看得出是什么时代、阶层或世界观吗？
3. 道具有没有服务剧情，而不是随机好看？
4. 群演有没有服务场景功能，而不是抢主角？
5. 服装、建筑、标识、交通工具是否统一？
6. 关键剧情道具是否比背景陈设更清楚？
7. 前景、中景、后景是否有层次？
8. 场景是否太空？如果空，是不是为了表达孤独或压抑？
9. 场景是否太满？有没有挡住表演和动作？
10. 有没有混入现代品牌、错误年代物、无关科技物？
11. 文字类道具的功能是否明确：给角色读、给观众读、背景氛围、后期合成，还是微型标签？
12. 给角色读的文字是否朝向角色？给观众读的关键文字是否少字清楚？背景文字是否已改成抽象线条/符号/色块？微型标签是否避免小号伪文字？
```

如果 3 个以上回答“不确定”，先不要生成，重新整理场景美术。

## 31. 快速修复公式

### 问题：街道太空

```text
加：远处小摊、手写招牌、木箱、布棚、少量路人、墙面旧痕。
禁：现代汽车、霓虹广告、随机品牌。
```

### 问题：房间像样板间

```text
加：角色职业相关物、常用物在手边、旧照片、修补痕迹、生活磨损。
禁：无意义豪华家具、全新空房。
```

### 问题：市集像空柜台

```text
加：摊主侧/顾客侧、价格牌、货物陈列、零钱盒、包装纸、远处顾客。
禁：买卖双方站同侧、随机商品堆满画面。
```

### 问题：群演抢戏

```text
改：small distant background figures, subtle actions, softly defocused, not stealing focus.
```

### 问题：风格年代乱

```text
加：all props, costumes, signs, architecture and transportation match the same time period and visual style.
```

### 问题：文字反了、假中文、纸面朝镜头

```text
改：first decide the function of each text prop: character-readable, viewer-readable, background atmosphere, post-production text, or tiny label. Character-readable papers face the character; viewer-readable key text is short and intentionally composed; background text uses abstract placeholder lines, graphic marks, icons and color blocks; tiny labels use icons, color blocks, short dash marks or blank worn paper labels.
禁：all text facing the camera by default, reversed letters, mirrored text, fake Chinese characters, long fake text blocks, dense tiny fake writing.
```

## 32. 和其他库一起用的顺序

本库应该排在场面调度之前、镜头语言之前。

推荐顺序：

```text
1. 剧本情绪：这一镜要让观众感到什么。
2. 场景美术：这个地方应该有哪些服务故事的东西。
3. 场面调度：人物站哪、看谁、和道具什么关系。
4. 镜头语言：摄影机从哪里拍。
5. 角色表演：脸、眼睛、手、呼吸和停顿。
6. 光影色调：情绪气氛。
7. 材质质感：近景和关键道具的质感。
8. 分镜审核：检查是否太空、太满、乱年代、抢主角。
```

原因：

```text
先知道场景里该有什么，才能决定人物站在哪里、镜头从哪里拍。
```
