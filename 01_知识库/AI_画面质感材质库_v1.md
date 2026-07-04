# AI 画面质感材质库 v1

最后更新：2026-07-04

用途：给 AI 3D 动画电影的近景、特写、道具镜头补“摸得到的质感”。重点解决 AI 画面常见的油亮、蜡感、塑料感、过度磨皮、道具太新、材质像贴图的问题。

一句话结论：

```text
不要只写“超高细节”，要写清楚材质类型、表面状态、微细节、使用痕迹和光线如何揭示质感。
```

## 0. 默认风格硬规则

除非用户明确说“写实/实拍/摄影感/照片级真实”，本项目所有材质提示词默认走：

```text
高端 3D 动画电影渲染风格。
```

材质要有细节，但形体必须动画化：

```text
clean readable shapes
appealing simplified forms
premium 3D animation shader look
stylized animated material detail
not photorealistic
not live-action photography
not botanical macro photography
```

中文大白话：

```text
材质要能摸到，但不能像实拍照片。
叶子、水、皮肤、毛发、木头、布料都要有细节，但形体要干净、概括、好看，像高端动画电影里的资产，不像自然纪录片或微距摄影。
```

默认可复制段：

```text
整体保持高端 3D 动画电影渲染风格，材质细节清楚但形体动画化：造型干净、轮廓可读、细节经过设计和概括，不走实拍摄影、自然纪录片或照片级微距质感。
```

English prompt:

```text
Keep a high-end stylized 3D animated feature-film render. Materials are tactile and readable, but the forms stay animated and designed: clean readable shapes, appealing simplified forms, premium 3D animation shader look, not photorealistic, not live-action photography, not macro nature photography.
```

## 1. 什么时候必须调用本库

遇到这些镜头，必须加材质质感段：

```text
1. 近景、特写、极近景。
2. 手摸道具、角色拿东西、交换物品。
3. 布料、木头、皮革、毛发、金属、玻璃、晶体成为画面重点。
4. 植被、水体、湿石头、苔藓、泥土成为画面重点。
5. 道具需要看起来“被用过”，不是刚从模型库拖出来。
6. 画面出现油亮、蜡感、塑料玩具感、过度磨皮。
7. 需要做高端 3D 动画电影质感，而不是页游、玩具广告、实拍摄影或廉价贴图。
```

远景和大场面不需要堆太多材质词，只保留主材质和光影统一。

## 2. 最有效提示词结构

固定结构：

```text
材质类型 + 表面状态 + 微细节 + 使用痕迹 + 光线揭示方式 + 禁止油塑感
```

示例：

```text
aged oak table surface, visible wood grain, slightly raised grain lines, small scratches along the edges, worn varnish, dust caught in the grooves, soft side light revealing roughness and micro-relief, matte finish, no plastic gloss
```

中文写法：

```text
老橡木桌面，能看到自然木纹、微微凸起的纹理线、边缘细小划痕、磨旧清漆和凹槽里的灰尘。侧面柔光扫过表面，揭示粗糙度和细微凹凸。整体为哑光质感，避免塑料光泽。
```

## 3. 通用防油塑段

后面只要画面发油、发蜡、像塑料，就加这一段。

中文：

```text
整体为哑光到半哑光质感，表面有自然粗糙度变化。侧面柔光轻轻扫过材质，揭示凹凸、纤维、划痕和微细节。高光要受控，只出现在合理受光边缘，避免油亮、蜡感、塑料光泽、过度磨皮和过度平滑的 AI 感。
```

English prompt:

```text
Matte to semi-matte material quality with natural roughness variation. Soft side light skims across the surfaces, revealing micro-relief, fibers, scratches and fine surface details. Controlled specular highlights only on plausible lit edges, no oily shine, no waxy surface, no plastic gloss, no over-smoothed AI look.
```

使用提醒：

```text
这段适合近景和特写。远景不要整段塞进去，否则提示词会变重。
```

## 4. 材质卡 01：布料

适合：

```text
衣服近景、袖口、披风、包袱、桌布、窗帘、旧布袋、角色手抓衣角。
```

中文质感段：

```text
布料质感必须可读，能看到细小织纹、轻微起毛、缝线、褶皱和不均匀的布料张力。边缘有轻微毛边或磨损，布面不是一整块平滑贴图。柔和侧光揭示纤维凹凸，整体为哑光纺织物质感。
```

English prompt:

```text
Readable fabric texture with visible woven fibers, tiny lint, stitched seams, subtle wrinkles and uneven fabric tension. Slightly frayed or worn edges, not a flat smooth texture map. Soft side light reveals the fiber relief, matte textile surface.
```

翻车提醒：

```text
不要写成 shiny fabric，除非真的是丝绸或湿布。普通棉麻布应该是哑光、有纤维、有细小不平整。
```

## 5. 材质卡 02：粗麻布 / 棉麻

适合：

```text
乡村、手作、旧包袱、便宜布袋、摊位桌布、朴素角色服装。
```

中文质感段：

```text
粗麻布表面有明显交织纤维，线粗细略不均匀，局部有小线头、起毛和自然褶皱。布料边缘轻微磨散，颜色有轻微深浅变化，像被长期使用过但仍干净。
```

English prompt:

```text
Coarse linen texture with clearly interwoven fibers, slightly uneven thread thickness, tiny loose threads, lint and natural wrinkles. Mildly frayed edges, subtle color variation, used but clean.
```

翻车提醒：

```text
不要让粗麻布变成塑料桌布。粗麻布的关键是粗纤维、哑光、边缘毛散。
```

## 6. 材质卡 03：丝绸 / 缎面

适合：

```text
贵族服装、礼服、反派披风、精灵绸带、华丽内衬。
```

中文质感段：

```text
丝绸表面细腻光滑，但不是油亮塑料。高光沿着布料褶皱形成柔和长条反光，暗部仍能看到轻微织纹和布料厚度。布面随着弯折出现自然明暗过渡。
```

English prompt:

```text
Silk surface that feels smooth and refined but not oily or plastic. Soft elongated highlights follow the fabric folds, while the shadow areas still retain subtle weave texture and fabric thickness. Natural light falloff across folded satin.
```

翻车提醒：

```text
丝绸可以有反光，但不能写 no specular highlights。正确写法是 controlled soft highlights。
```

## 7. 材质卡 04：木头

适合：

```text
桌子、门、地板、箱子、玩具、手杖、货架、旧小摊。
```

中文质感段：

```text
木头必须能看到自然木纹、年轮方向、微微凸起的纹理线、边缘细小划痕和磨损。清漆有轻微磨旧，不是全新反光板。凹槽和接缝处有少量灰尘或颜色加深，侧光揭示木头粗糙度。
```

English prompt:

```text
Readable natural wood grain with visible growth lines, slightly raised grain ridges, small edge scratches and worn corners. The varnish is subtly aged, not a brand-new glossy panel. A little dust or darker dirt sits in grooves and seams, side light reveals the roughness of the wood.
```

翻车提醒：

```text
不要只写 wooden。要写 wood grain、worn edges、raised grain lines，否则 AI 容易给一块平滑棕色塑料。
```

## 8. 材质卡 05：旧木头 / 做旧木器

适合：

```text
老门、旧箱子、古董道具、乡村小屋、反派据点、宝藏盒。
```

中文质感段：

```text
旧木头表面有不均匀色差、边角磕碰、局部掉漆、细小裂纹和长期摩擦后的发暗区域。木纹里有灰尘，手常碰的位置稍微更光滑，但整体仍是哑光旧木质感。
```

English prompt:

```text
Aged wood with uneven color variation, dented edges, chipped paint, tiny cracks and darker rubbed areas from long use. Dust sits inside the wood grain, frequently touched areas are slightly smoother, but the overall surface remains matte and old.
```

翻车提醒：

```text
做旧不是弄脏一大片。重点是边缘磨损、接缝积灰、触摸区域变光滑。
```

## 9. 材质卡 06：毛发 / 皮毛

适合：

```text
动物角色、毛绒角色、角色头发边缘、手背细毛、怪物皮毛。
```

中文质感段：

```text
毛发要能看到独立发丝，发丝粗细略有变化，边缘有少量飞散细毛。毛束自然分组，不是一整块光滑贴片。柔和逆光或侧逆光勾出毛发边缘，暗部仍保留层次。
```

English prompt:

```text
Visible individual hair strands with varied strand thickness and subtle flyaway hairs along the edges. Natural clumping of hair or fur, not a single smooth texture shell. Soft rim light or side-back light catches the hair edges while the shadows keep layered detail.
```

翻车提醒：

```text
不要让毛发变成橡胶头盔。一定要写 individual hair strands、flyaway hairs、natural clumping。
```

## 10. 材质卡 07：皮肤 / 角色表面

适合：

```text
人类角色近景、手部特写、脸部特写、儿童角色、老人角色。
```

中文质感段：

```text
皮肤要保持动画电影的柔和风格，但不能过度磨平。近景能看到轻微毛孔、细小肤色变化、眼角和手指关节的自然细纹。高光柔和受控，皮肤不是油亮蜡像，也不是塑料玩具。
```

English prompt:

```text
Stylized animated skin with soft feature-film appeal, but not over-smoothed. In close-up, subtle pores, tiny color variation, natural fine lines near the eyes and finger joints remain visible. Soft controlled highlights, no oily wax figure look, no plastic toy skin.
```

翻车提醒：

```text
3D 动画皮肤不能写得过度真实恐怖。关键词是 subtle pores，不是 hyper-realistic pores everywhere。
```

## 11. 材质卡 08：皮革

适合：

```text
旧包、腰带、靴子、剑鞘、手套、书封、钱袋。
```

中文质感段：

```text
皮革表面有细小褶皱、压痕、边缘磨损、轻微划痕和使用后的柔软塌陷感。缝线处有拉扯痕迹，转角位置颜色略深。整体是半哑光旧皮革，不是油亮塑料。
```

English prompt:

```text
Leather surface with fine creases, pressure marks, scuffed edges, small scratches and a softened used shape. Stitching areas show subtle tension marks, corners are slightly darker. Semi-matte worn leather, not shiny plastic.
```

翻车提醒：

```text
皮革可以有一点高光，但不要满屏油亮。重点是 creases、scuffed edges、semi-matte。
```

## 12. 材质卡 09：金属

适合：

```text
武器、徽章、铠甲、工具、门把手、旧机械、首饰。
```

中文质感段：

```text
金属表面有受控反光、边缘磨损、细小划痕和不同粗糙度区域。经常被触碰的位置略亮，凹陷处更暗，有轻微氧化或污渍。反光要跟环境方向一致，不能像镜子乱反。
```

English prompt:

```text
Metal surface with controlled reflections, worn edges, fine scratches and varied roughness. Frequently touched areas are slightly brighter, recessed areas are darker with subtle oxidation or grime. Reflections follow the environment direction, not chaotic mirror-like glare.
```

翻车提醒：

```text
金属不是越亮越好。旧金属要写 varied roughness、edge wear、oxidation。
```

## 13. 材质卡 10：玻璃 / 水晶

适合：

```text
玻璃瓶、窗户、水晶、宝石、魔法道具、精灵饰品。
```

中文质感段：

```text
玻璃或水晶要有清晰厚度、边缘折射、内部轻微杂质和受控高光。透明部分不能糊成一团，边缘要能看出体积。表面可有少量指纹、灰尘或细小划痕，增强真实触感。
```

English prompt:

```text
Glass or crystal with clear thickness, edge refraction, subtle internal imperfections and controlled highlights. Transparent areas stay readable, edges show real volume. A few fingerprints, dust specks or tiny scratches on the surface add tactile realism.
```

翻车提醒：

```text
透明材质最容易脏成一团。要写 readable transparent areas、clear thickness、controlled highlights。
```

## 14. 材质卡 11：石头 / 墙面

适合：

```text
墙、地面、石台、山洞、城堡、街道路面。
```

中文质感段：

```text
石头表面有细小坑洼、裂纹、矿物颗粒、边缘磨损和不均匀色差。凹陷处积灰或变暗，凸起处被光扫亮。墙面不能像一张平滑贴图，要有轻微厚度和真实起伏。
```

English prompt:

```text
Stone surface with tiny pits, cracks, mineral grains, worn edges and uneven color variation. Dust or darker dirt gathers in recessed areas, raised areas catch the side light. The wall should not feel like a flat texture map; it needs subtle thickness and real surface relief.
```

翻车提醒：

```text
石墙不要只写 stone wall。要写 pits、cracks、mineral grains、surface relief。
```

## 15. 材质卡 12：纸张 / 旧书

适合：

```text
书、信、地图、小票、菜单、契约、手写纸条。
```

中文质感段：

```text
纸张有轻微纤维纹理、边缘卷曲、折痕、手指压痕和不均匀泛黄。旧书页边缘略毛，书脊有压痕和磨损。纸面哑光，不能像塑料卡片一样反光。
```

English prompt:

```text
Paper with subtle fiber texture, curled edges, fold lines, finger pressure marks and uneven yellowing. Old book pages have slightly rough edges, the spine shows creases and wear. Matte paper surface, not reflective like a plastic card.
```

翻车提醒：

```text
如果纸上有重要文字，文字最好后期合成。AI 生成中文文字容易错。
```

## 16. 材质卡 13：灰尘 / 生活痕迹

适合：

```text
旧房间、仓库、长期不用的道具、反派据点、童年旧物。
```

中文质感段：

```text
灰尘只在合理位置出现：凹槽、角落、物体背面、接缝和长期没人触碰的区域。常被手碰的位置相对干净，边缘有轻微擦拭痕迹。灰尘要薄而不脏，增加生活感，不要把画面弄成泥巴。
```

English prompt:

```text
Dust appears only in plausible areas: grooves, corners, backs of objects, seams and untouched surfaces. Frequently touched areas remain relatively clean with subtle wipe marks. Dust should be thin and believable, adding lived-in texture without turning the scene muddy.
```

翻车提醒：

```text
灰尘不是全图加噪点。它要有位置逻辑。
```

## 17. 材质卡 14：适度作旧

适合：

```text
道具、家具、衣服、包、鞋、摊位、常用工具。
```

中文质感段：

```text
道具有适度使用痕迹：边角磨损、细小划痕、轻微掉漆、手常碰位置更光滑，接缝和凹槽有少量灰尘。整体是被珍惜地使用过，不是脏乱破烂。
```

English prompt:

```text
Props show subtle signs of use: worn edges, small scratches, lightly chipped paint, smoother frequently touched areas, and a little dust in seams and grooves. The object feels used and cared for, not dirty or broken.
```

翻车提醒：

```text
作旧要有分寸。儿童片或温暖场景里，旧物应该是“有记忆”，不是“很脏”。
```

## 18. 材质卡 15：湿润材质

适合：

```text
雨夜、潮湿石板、刚洗过的水果、湿头发、河边道具。
```

中文质感段：

```text
湿润表面有局部水膜、小水珠和受控反光。水只停留在合理凹陷或上表面，边缘有轻微流痕。湿润不等于全画面油亮，干湿区域要有区别。
```

English prompt:

```text
Wet surfaces show localized water film, tiny droplets and controlled reflections. Water sits in plausible recesses or upper surfaces, with subtle streaks near edges. Wet does not mean oily everywhere; dry and wet areas should remain distinct.
```

翻车提醒：

```text
雨夜最容易变油。一定要写 localized water film、controlled reflections、distinct dry and wet areas。
```

## 19. 材质卡 16：食物

适合：

```text
面包、水果、点心、汤、糖果、角色吃东西的近景。
```

中文质感段：

```text
食物要有可食用的表面层次：面包有粗糙外壳和柔软内部，水果有轻微蜡粉、果皮纹理和自然色差，点心有细小碎屑和边缘不规则。高光要自然，不能像塑料模型。
```

English prompt:

```text
Food should have edible surface detail: bread has a rough crust and soft interior, fruit has subtle bloom, peel texture and natural color variation, pastries have tiny crumbs and irregular edges. Highlights feel natural, not like a plastic model.
```

翻车提醒：

```text
食物不能只靠高饱和颜色。要写 crust、crumbs、peel texture、natural color variation。
```

## 20. 材质卡 17：植被

适合：

```text
森林、草地、藤蔓、树叶、花丛、雨后植物、前景叶片遮挡。
```

中文质感段：

```text
植被保持高端 3D 动画渲染风格，叶片形状干净概括、轮廓可读，不做实拍植物摄影。叶片有经过设计的叶脉、轻微厚度、边缘小缺口和自然色彩变化；水珠只停留在叶片上表面的合理位置。整体为哑光到缎面哑光，不要全叶面油亮。苔藓要成组、有软纤维方向和不均匀厚度，但保持动画化的清爽形体。
```

English prompt:

```text
Stylized animated vegetation with clean readable leaf shapes, appealing simplified forms, not photorealistic plant photography. Leaves have designed veins, slight thickness at the edges, small imperfect nicks and natural color variation; water droplets sit only on plausible upper surfaces. Matte to satin-matte leaves, not glossy all over. Moss forms soft stylized clumps with visible fiber direction and uneven height, while keeping clean animation-friendly shapes.
```

翻车提醒：

```text
植被最容易跑成实拍自然纪录片或油亮塑料叶。必须写 stylized animated vegetation、clean readable leaf shapes、not photorealistic plant photography。
```

## 21. 材质卡 18：水体

适合：

```text
小溪、河流、水坑、雨后地面、浅水、喷泉、角色脚边水面、道具半浸水。
```

中文质感段：

```text
水体保持高端 3D 动画电影渲染风格，透明但经过艺术化简化。浅水能看到水下石子、泥沙或叶片轮廓，有轻微折射、清楚波纹和受控高光；高光只出现在波纹边缘和合理受光处。干湿区域必须有区别，湿的地方有局部水膜，干的地方保持哑光。水不能变成镜面假水、牛奶糊水或整张图湿亮。
```

English prompt:

```text
Stylized transparent animated water, clear but artistically simplified for a high-end 3D animated feature film. Shallow water reveals pebbles, sand or leaf shapes underneath, with gentle refraction, readable ripples and controlled highlights only along ripple edges and plausible lit areas. Dry and wet areas remain distinct: wet surfaces have localized water film, dry surfaces stay matte. Avoid mirror-like fake water, milky blurry water and full-frame wet gloss.
```

翻车提醒：

```text
不要只写 realistic water。3D 动画水要写 stylized transparent animated water、readable ripples、controlled highlights、dry and wet areas remain distinct。
```

## 22. 近景材质万能段

当你不知道该选哪张卡时，直接用这一段。

中文：

```text
近景材质必须可读，并保持高端 3D 动画电影渲染风格：布料能看到细小织纹、轻微起毛和缝线；木头能看到自然木纹、磨损边缘和细小划痕；皮革或旧道具有压痕、边角磨损、灰尘堆积和适度使用痕迹；植被要有干净概括的叶片形体和可读叶脉；水体要透明但动画化，波纹和高光受控。整体为哑光到半哑光质感，侧面柔光扫过表面，揭示粗糙度、凹凸和微细节。避免油亮、蜡感、塑料光泽、过度磨皮、实拍摄影感和廉价 AI 感。
```

English prompt:

```text
Close-up material detail must be readable while keeping a high-end stylized 3D animated feature-film render: fabric shows visible woven fibers, tiny lint and stitched seams; wood shows natural grain, worn edges and small scratches; leather or old props show pressure marks, scuffed corners, dust buildup and subtle signs of use; vegetation has clean simplified leaf shapes and readable veins; water is transparent but stylized, with controlled ripples and highlights. Matte to semi-matte surface quality, soft side light revealing roughness, micro-relief and fine details. Controlled specular highlights, no oily shine, no waxy surface, no plastic gloss, no photorealistic live-action look, no over-smoothed cheap AI look.
```

## 23. 按镜头距离的用法

### 远景

只写主材质，不写微细节。

```text
weathered wooden houses, matte stone streets, soft fabric banners
```

### 中景

写主要材质和状态。

```text
aged wooden table with visible grain, rough linen clothes with subtle wrinkles
```

测试结论：

```text
中景材质要“适度可读”，不能抢人物表演和剧情。
可以写木纹、布料褶皱、旧道具磨损，但不要写太多微观纤维、灰尘颗粒和极细划痕。
中景的材质目标是让画面不假，不是把画面变成材质展示广告。
```

中景推荐句式：

```text
Material detail should be appropriate for a medium shot: the main wood, fabric and props have readable texture and subtle signs of use, rich but restrained detail, without stealing attention from the character performance.
```

中文可复制：

```text
材质细节按中景控制：主要木头、布料和道具有可读纹理与轻微使用痕迹，细节丰富但克制，不抢人物表演和剧情重点。
```

### 近景

写材质、表面状态、使用痕迹和光线。

```text
visible woven fibers, tiny lint, frayed edges, soft side light revealing textile relief
```

### 极近景

写微细节，但只写主体，不要全场都超细。

```text
individual fibers, dust caught in grooves, raised grain lines, tiny scratches, controlled highlights
```

测试结论：

```text
极近景可以集中强化主体材质，布料织线、木头纹理、灰尘凹槽、细小划痕、手指接触压力都可以写得更明确。
但只能强化镜头焦点上的主体，不能让全画面每个东西都超细。
同时必须加“保持 3D 动画电影风格”，否则容易变成实拍微距照片。
```

极近景推荐句式：

```text
Extreme close-up material detail focused only on the subject: individual fibers, raised grain lines, dust caught in grooves, tiny scratches and contact pressure are crisp at the focal point, while the image still keeps a stylized high-end 3D animated feature-film look, not a photorealistic macro photo.
```

中文可复制：

```text
极近景材质只集中强化焦点主体：能看到独立纤维、凸起木纹、凹槽灰尘、细小划痕和接触压力；但整体仍保持高端 3D 动画电影风格，不要变成实拍微距照片。
```

## 24. 和其他库一起用的顺序

本库在多库协同里排在后段。

```text
1. 先定主情绪。
2. 再定场面调度。
3. 再定镜头语言。
4. 再定角色表演。
5. 再定光影色调。
6. 最后用本库补近景材质。
```

原因：

```text
材质是加真实感的，不是改剧情的。
如果材质词影响表演、站位或主情绪，要删材质词。
```

## 25. 常见错误和修法

| 问题 | 常见原因 | 修法 |
| --- | --- | --- |
| 画面油亮 | glossy、shiny、wet 用太多 | 改成 matte、controlled highlights、roughness variation。 |
| 角色像蜡像 | 皮肤过度平滑 | 加 subtle pores、tiny color variation、no waxy surface。 |
| 道具像新模型 | 没写使用痕迹 | 加 worn edges、small scratches、dust in grooves。 |
| 木头像棕色塑料 | 只写 wooden | 加 visible wood grain、raised grain lines、worn varnish。 |
| 布料像平贴图 | 没写纤维和缝线 | 加 visible woven fibers、tiny lint、stitched seams。 |
| 毛发像头盔 | 没写独立发丝 | 加 individual hair strands、flyaway hairs、natural clumping。 |
| 作旧太脏 | 只写 dirty | 改成 used but cared-for、subtle signs of use。 |
| 背景抢主体 | 全场都 ultra detailed | 只给主体高细节，背景降一级。 |
| 植被太写实 | 写成 realistic botanical detail | 改成 stylized animated vegetation、clean readable leaf shapes。 |
| 叶子油亮 | droplets、wet、glossy 写太多 | 改成 matte to satin-matte leaves、water droplets only on upper surfaces。 |
| 水体像实拍或假镜面 | realistic water 或 mirror reflection 太重 | 改成 stylized transparent animated water、readable ripples、controlled highlights。 |

## 26. 可复制组合：孤独道具特写

中文：

```text
孤独道具特写，一只旧木头小玩具放在空桌面上，旁边有一块粗麻布。旧木头能看到自然木纹、边缘磨损、细小划痕和凹槽里的灰尘，粗麻布能看到交织纤维、轻微起毛和毛边。冷色侧窗光轻轻扫过表面，揭示粗糙度和微细节。整体低饱和、哑光质感，背景安静虚化，避免油亮、蜡感、塑料光泽和过度平滑的 AI 感。
```

English prompt:

```text
Lonely prop close-up, an old wooden toy rests on an empty table beside a piece of coarse linen. The aged wood shows natural grain, worn edges, tiny scratches and dust caught in grooves; the linen shows interwoven fibers, tiny lint and frayed edges. Cold side window light gently skims across the surfaces, revealing roughness and fine material details. Low saturation, matte surface quality, quiet defocused background, no oily shine, no waxy surface, no plastic gloss, no over-smoothed AI look.
```

## 27. 可复制组合：角色手部近景

中文：

```text
角色手部近景，角色的手轻轻抓住衣角。皮肤保持 3D 动画电影的柔和风格，但能看到细微肤色变化和手指关节自然细纹；布料能看到细小织纹、缝线、轻微起毛和被手指拉出的布料张力。柔和侧光揭示手部轮廓和布料纤维，高光受控，避免油亮、蜡感、塑料皮肤和过度磨皮。
```

English prompt:

```text
Close-up of a character's hand gently gripping the edge of their clothes. The skin keeps a soft 3D animated feature-film appeal, while subtle color variation and natural fine lines on the finger joints remain visible. The fabric shows visible woven fibers, stitched seams, tiny lint and tension pulled by the fingers. Soft side light reveals the hand silhouette and fabric fibers, controlled highlights, no oily shine, no waxy skin, no plastic surface, no over-smoothed texture.
```

## 28. 可复制组合：旧摊位近景

中文：

```text
旧摊位近景，木桌、布料、手写纸牌和小道具都要有被使用过的质感。木桌有自然木纹、磨旧清漆、边角划痕和接缝积灰；桌布有织纹、褶皱和轻微毛边；纸牌有纸纤维、卷边和手指压痕；小道具有适度掉漆和边缘磨损。暖色柔光从侧面照来，材质层次清楚，整体哑光，避免油亮塑料感。
```

English prompt:

```text
Close-up of an old market stall, the wooden table, fabric, handwritten paper sign and small props all feel used and tactile. The wood shows natural grain, worn varnish, scratched edges and dust in seams; the tablecloth shows woven fibers, wrinkles and slightly frayed edges; the paper sign shows fiber texture, curled edges and finger pressure marks; small props have subtle chipped paint and worn edges. Warm soft side light reveals the material layers, overall matte finish, no oily plastic look.
```

## 29. 可复制组合：反派道具特写

中文：

```text
反派道具特写，一枚旧金属徽章放在深色皮革手套上。金属有受控冷高光、边缘磨损、细小划痕、轻微氧化和凹陷暗部；皮革有压痕、褶皱、缝线拉扯痕迹和半哑光旧皮革质感。低调侧光只照亮徽章边缘和手套纹理，气氛压迫但材质清楚，避免镜面乱反、油亮和塑料感。
```

English prompt:

```text
Villain prop close-up, an old metal badge lies on a dark leather glove. The metal has controlled cold highlights, worn edges, fine scratches, subtle oxidation and darker recessed areas; the leather has pressure marks, creases, stitching tension and a semi-matte worn surface. Low-key side light only catches the badge edges and glove texture, oppressive mood but readable materials, no chaotic mirror glare, no oily shine, no plastic look.
```
