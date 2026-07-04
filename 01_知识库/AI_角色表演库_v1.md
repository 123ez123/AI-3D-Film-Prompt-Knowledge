# AI 角色表演库 v1

更新时间：2026-07-03

用途：把“开心、难过、愤怒”这类空情绪，翻译成 AI 能看见的表演：眼神、呼吸、肩膀、手、停顿、身体方向和动作节奏。服务 3D 动画电影分镜、图像提示词、Seedance / 可灵视频提示词。

核心原则：

```text
先写内心原因，再写可见表演。
少堆微动作，多写一个清楚的表演转折。
表演不是表情包，真正高级的情绪常常发生在停顿、呼吸和眼神里。
```

每张表演卡格式：

```text
内心原因：角色为什么这样。
可见表演：脸、眼睛、肩膀、手、呼吸、停顿。
适合镜头：推荐用什么镜头拍。
中文提示词：可直接复制。
English prompt：可直接复制。
避免事项：AI 容易翻车的地方。
```

---

# 1. 压住情绪

## 01. 强颜欢笑

内心原因：角色不想让别人看出难过，努力维持体面。  
可见表演：嘴角上扬但眼睛没有笑，肩膀微紧，笑容停得太久。  
适合镜头：中近景 / 听者反应特写 / 过肩反打。

中文提示词：

```text
角色因为不想让别人担心，努力挤出笑容。嘴角微微上扬，但眼睛没有真正笑，肩膀紧绷，笑容停留得有点太久，像在硬撑。
```

English prompt:

```text
The character forces a smile to hide sadness; the mouth lifts slightly but the eyes do not smile, shoulders held tight, the smile lingers a little too long like they are barely holding together.
```

避免事项：不要写“灿烂大笑”，那会变成真开心。

## 02. 忍住眼泪

内心原因：角色已经快崩溃，但不允许自己哭出来。  
可见表演：眼睛发湿，眨眼变慢，下巴收紧，呼吸卡住。  
适合镜头：眼神特写 / 静止特写 / 缓慢推近。

中文提示词：

```text
角色强忍眼泪，眼眶湿润但不流泪，眨眼变慢，下巴微微绷紧，呼吸在喉咙里停住一瞬。
```

English prompt:

```text
The character holds back tears, eyes wet but not crying, blinks slowing down, jaw subtly tense, one breath caught in the throat.
```

避免事项：不要直接写“哭得很惨”，会失去克制表演。

## 03. 假装镇定

内心原因：角色很慌，但必须表现得像没事。  
可见表演：身体站得过直，手指小幅收紧，眼神短暂飘开又回来。  
适合镜头：中近景 / 单人静止镜头 / 侧面双人对峙。

中文提示词：

```text
角色假装镇定，身体站得过于笔直，手指在袖口处轻轻收紧，眼神短暂飘开又回到对方脸上，努力不暴露慌乱。
```

English prompt:

```text
The character pretends to be calm, standing a little too straight, fingers tightening subtly at the sleeve, eyes flick away for a moment then return to the other person's face.
```

避免事项：不要堆“发抖、流汗、后退”，否则镇定感没了。

## 04. 嘴硬心软

内心原因：角色嘴上拒绝，其实已经被打动。  
可见表演：眼神软一瞬，马上移开视线，嘴角压住。  
适合镜头：听者反应特写 / 过肩反打。

中文提示词：

```text
角色嘴上仍然强硬，但眼神突然软了一瞬，马上移开视线，嘴角轻轻压住，把真实心软藏回去。
```

English prompt:

```text
The character still acts stubborn, but the eyes soften for a split second, then look away, the mouth tightening as they hide that they have been moved.
```

避免事项：不要让角色直接拥抱或哭出来，这张卡拍的是“还在嘴硬”。

## 05. 被戳穿后的停顿

内心原因：秘密被说中，角色一瞬间失去反应。  
可见表演：动作停住，眼睛不动，呼吸空一拍，再恢复伪装。  
适合镜头：静止反应特写 / 突停式运动。

中文提示词：

```text
角色被戳穿后突然停住，原本的动作僵在半空，眼睛短暂停止移动，呼吸空了一拍，然后才重新装作没事。
```

English prompt:

```text
The character freezes when exposed, the previous gesture stuck mid-air, eyes stop moving for one beat, breath missing for a moment before they recover the mask.
```

避免事项：停顿要短而准，不要写成长时间发呆。

## 06. 失望但不责怪

内心原因：角色受伤，但仍然不忍心责怪对方。  
可见表演：视线垂下，嘴角放松，肩膀轻轻塌一点。  
适合镜头：近景 / 侧面双人构图 / 负空间。

中文提示词：

```text
角色很失望，但没有责怪对方。视线慢慢垂下，嘴角松开，肩膀轻轻塌了一点，像把难过自己咽回去。
```

English prompt:

```text
The character is disappointed but does not blame the other person; the gaze lowers, the mouth loosens, shoulders drop slightly as they swallow the hurt.
```

避免事项：不要让角色指责或大声质问。

# 2. 少年与成长

## 07. 少年不服输

内心原因：少年害怕，但不想承认自己怕。  
可见表演：下巴微抬，眼睛直视，手握紧但身体没有完全站稳。  
适合镜头：低机位中近景 / 冲动前一秒眼神特写。

中文提示词：

```text
少年明明害怕却不肯退，下巴微微抬起，眼睛直视对方，手握紧，身体还没完全站稳，带着倔强和稚气。
```

English prompt:

```text
The teenager is scared but refuses to step back, chin slightly lifted, eyes locked forward, fist tight, body not fully steady, stubborn and still young.
```

避免事项：不要写成成熟英雄，保留一点不稳和冲动。

## 08. 冲出去前一秒

内心原因：角色做出冲动决定，身体还没动，心已经先动。  
可见表演：眼神突然定住，重心前移，手指松开再握紧。  
适合镜头：眼神特写 / 静止到运动转折。

中文提示词：

```text
少年在冲出去前一秒突然定住眼神，身体重心轻轻前移，手指先松开又握紧，像决定已经追不上理智。
```

English prompt:

```text
One beat before rushing forward, the teenager's eyes lock, body weight shifts forward, fingers loosen then clench again, the decision outrunning reason.
```

避免事项：动作不要太多，重点是“前一秒”。

## 09. 第一次勇敢

内心原因：角色仍害怕，但这次选择站出来。  
可见表演：呼吸很浅，背慢慢挺直，眼睛从地面抬到对方脸上。  
适合镜头：缓慢推近 / 低角度轻推。

中文提示词：

```text
角色第一次真正勇敢，呼吸很浅，背慢慢挺直，眼睛从地面抬到对方脸上，害怕还在，但已经不退。
```

English prompt:

```text
The character becomes brave for the first time, breathing shallow, back slowly straightening, eyes lifting from the ground to the other person's face, still afraid but no longer retreating.
```

避免事项：不要直接变成无畏，要保留害怕。

## 10. 被大世界震住

内心原因：少年第一次看到远超自己理解的世界。  
可见表演：嘴微张，眼睛放大，身体很小，脚步停住。  
适合镜头：少年仰望巨大世界 / 远景。

中文提示词：

```text
少年第一次被巨大世界震住，脚步停在原地，嘴微微张开，眼睛放大，身体显得很小，但视线一直向上看。
```

English prompt:

```text
The young character is overwhelmed by the vast world for the first time, feet stopping in place, mouth slightly open, eyes wide, body small but gaze lifted upward.
```

避免事项：不要让角色做夸张惊吓动作，重点是敬畏。

## 11. 委屈但嘴硬

内心原因：少年受委屈，但自尊不允许他示弱。  
可见表演：眼睛红但不哭，脸转开，声音/嘴型像在顶嘴。  
适合镜头：侧面近景 / 负空间。

中文提示词：

```text
少年很委屈但嘴硬，眼睛发红却不哭，脸转向一边，嘴唇抿紧，像随时要顶嘴又怕一开口就露馅。
```

English prompt:

```text
The teenager is hurt but stubborn, eyes reddened without crying, face turned aside, lips pressed tight as if ready to talk back but afraid the pain will show.
```

避免事项：不要让他嚎哭，少年感在“忍着”。

## 12. 偷偷高兴

内心原因：角色被夸奖或成功了，但不好意思表现出来。  
可见表演：眼睛亮一下，嘴角偷偷上扬，又赶紧压回去。  
适合镜头：近景 / 反应特写。

中文提示词：

```text
角色偷偷高兴，眼睛突然亮了一下，嘴角忍不住上扬，又马上压回去，假装这件事没那么重要。
```

English prompt:

```text
The character is secretly pleased, eyes brightening for a moment, a smile trying to appear before they quickly suppress it and pretend it does not matter.
```

避免事项：不要变成大笑，喜悦要藏着。

# 3. 对话与关系

## 13. 想道歉但说不出口

内心原因：角色知道错了，但还没准备好低头。  
可见表演：看向对方又移开，嘴唇动了一下，话没出来。  
适合镜头：过肩反打 / 双人深景。

中文提示词：

```text
角色想道歉但说不出口，先看向对方，又马上移开视线，嘴唇轻轻动了一下，最后什么都没说。
```

English prompt:

```text
The character wants to apologize but cannot say it, looks toward the other person then away, lips move slightly, but no words come out.
```

避免事项：不要让角色直接鞠躬或说“对不起”。

## 14. 听到真相

内心原因：角色听见改变关系的信息。  
可见表演：眼睛慢慢定住，身体不动，情绪延迟到脸上。  
适合镜头：听者反应特写 / 慢推。

中文提示词：

```text
角色听到真相后没有立刻反应，眼睛慢慢定住，身体保持不动，情绪像延迟一样一点点浮到脸上。
```

English prompt:

```text
After hearing the truth, the character does not react immediately; the eyes slowly lock still, the body remains quiet, emotion arriving late across the face.
```

避免事项：不要马上夸张震惊，真实反应常常会慢半拍。

## 15. 心虚撒谎

内心原因：角色正在编谎，但怕被看出来。  
可见表演：眼神短暂避开，手摸无关道具，笑容太快。  
适合镜头：中近景 / 道具插入。

中文提示词：

```text
角色心虚撒谎，眼神短暂避开对方，手去摸旁边无关的道具，笑容出现得太快，像在填补沉默。
```

English prompt:

```text
The character lies nervously, eyes flick away, one hand touches an unrelated prop, the smile arrives too quickly as if trying to fill the silence.
```

避免事项：不要写成坏人奸笑，心虚要小。

## 16. 被安慰后松掉

内心原因：角色终于不用继续硬撑。  
可见表演：肩膀放松，眼神垂下，呼吸长长吐出。  
适合镜头：双人近景 / 稳定中景。

中文提示词：

```text
角色被安慰后终于松掉，肩膀轻轻放下来，眼神垂下，长长吐出一口气，像终于不用继续硬撑。
```

English prompt:

```text
After being comforted, the character finally softens, shoulders lowering, gaze dropping, a long breath released as if they no longer have to hold themselves together.
```

避免事项：不要马上拥抱，先给“松掉”的瞬间。

## 17. 关系破裂前的安静

内心原因：两个人都知道要变了，但没人先说。  
可见表演：不看对方，身体朝向分开，中间空间变大。  
适合镜头：侧面双人对峙 / 负空间 / 深景。

中文提示词：

```text
两个人在关系破裂前安静站着，谁也不看谁，身体朝向微微分开，中间的空白像一道看不见的裂缝。
```

English prompt:

```text
Two characters stand quietly before the relationship breaks, neither looking at the other, bodies angled slightly away, the empty space between them feeling like an invisible crack.
```

避免事项：不要让他们激烈争吵，这张卡拍的是争吵前。

## 18. 终于相信对方

内心原因：角色从防备转向信任。  
可见表演：眼神软化，身体向对方靠近一点，手放下防御姿态。  
适合镜头：中近景 / 轻微推近。

中文提示词：

```text
角色终于开始相信对方，眼神从警惕变软，身体向对方靠近一点，原本防御的手慢慢放下。
```

English prompt:

```text
The character finally begins to trust, guarded eyes softening, body leaning a little closer, the defensive hand slowly lowering.
```

避免事项：信任变化要渐进，不要突然完全亲密。

# 4. 反派与权力

## 19. 反派不怒自威

内心原因：反派不需要大动作就能控制局面。  
可见表演：动作极少，眼神稳定，姿态垂直，呼吸平。  
适合镜头：低角度压迫推近 / 正面静止凝视。

中文提示词：

```text
反派不怒自威，几乎没有动作，眼神稳定地压住对方，身体垂直站立，呼吸平稳，像整个空间都在等他说话。
```

English prompt:

```text
The villain commands without anger, almost motionless, steady eyes pressing on the other person, posture vertical, breath calm, the whole room waiting for him to speak.
```

避免事项：不要写大吼或夸张邪笑。

## 20. 温柔威胁

内心原因：反派用礼貌掩盖危险。  
可见表演：微笑很浅，眼睛冷，动作慢而精确。  
适合镜头：近景 / 过肩压迫。

中文提示词：

```text
反派温柔地威胁对方，微笑很浅，眼睛却很冷，动作慢而精确，每个停顿都像在给对方压力。
```

English prompt:

```text
The villain threatens gently, a shallow smile with cold eyes, movements slow and precise, every pause placing pressure on the other person.
```

避免事项：笑容不能太大，否则变成漫画反派。

## 21. 胜券在握

内心原因：反派已经知道自己赢了。  
可见表演：视线不追人，手指轻放道具，身体完全放松。  
适合镜头：中近景 / 道具插入。

中文提示词：

```text
反派胜券在握，不急着看对方，手指轻轻放在道具上，身体完全放松，像结果早就写好了。
```

English prompt:

```text
The villain knows he has already won, not rushing to look at the other person, fingers resting lightly on a prop, body completely relaxed as if the ending is already written.
```

避免事项：不要写成得意忘形，要冷静。

## 22. 被低估的怒意

内心原因：角色生气，但把怒意压到很小。  
可见表演：声音/嘴型更轻，眼神变硬，手停住。  
适合镜头：极近特写 / 静止镜头。

中文提示词：

```text
角色的怒意被压得很低，嘴唇几乎不动，眼神却变硬，手上的动作突然停住，安静比爆发更危险。
```

English prompt:

```text
The anger is held very low, lips barely moving, eyes hardening, the hand suddenly stopping mid-action, silence more dangerous than shouting.
```

避免事项：不要加吼叫或摔东西。

## 23. 冷静审判

内心原因：角色不是在争论，而是在下结论。  
可见表演：目光从上到下扫过对方，最后停在眼睛。  
适合镜头：正面静止凝视 / 低角度。

中文提示词：

```text
角色像在冷静审判对方，目光从对方身上慢慢扫过，最后停在眼睛上，表情几乎没有变化。
```

English prompt:

```text
The character judges the other person calmly, gaze traveling slowly over them before landing on the eyes, expression barely changing.
```

避免事项：不要做夸张皱眉，审判感来自慢和稳。

## 24. 权力反转

内心原因：原本弱势的人突然掌握主动。  
可见表演：身体站稳，视线抬高，对方开始退缩。  
适合镜头：低角度推近 / 双人对峙。

中文提示词：

```text
权力关系发生反转，原本弱势的角色站稳身体，视线慢慢抬高，对方第一次出现退缩，空间压力转向另一边。
```

English prompt:

```text
The power balance reverses, the weaker character plants their body firmly, gaze lifting, while the other person retreats for the first time, pressure shifting across the space.
```

避免事项：需要调度配合，让谁前进、谁后退写清楚。

# 5. 喜剧与尴尬

## 25. 装作没翻车

内心原因：角色刚犯错，试图假装一切正常。  
可见表演：动作卡住，眼神偷瞄旁边，嘴角硬撑。  
适合镜头：笨拙动作后的静止反应 / 前景道具喜剧。

中文提示词：

```text
角色刚刚翻车却假装没事，动作僵在半空，眼神偷偷瞄向旁边，嘴角努力维持礼貌，周围空气突然安静。
```

English prompt:

```text
The character has just messed up but pretends nothing happened, frozen mid-action, eyes sneaking sideways, mouth trying to stay polite, the air suddenly quiet.
```

避免事项：喜剧停顿要安静，不要全员乱动。

## 26. 迟钝反应

内心原因：角色慢半拍才意识到问题。  
可见表演：先正常，眼睛慢慢转回，表情一点点变僵。  
适合镜头：中近景 / 慢推。

中文提示词：

```text
角色慢半拍才意识到问题，先保持正常表情，眼睛慢慢转回，嘴角一点点僵住，反应比别人晚了一拍。
```

English prompt:

```text
The character realizes the problem one beat late, starting normal, eyes slowly turning back, smile gradually freezing, reaction arriving after everyone else.
```

避免事项：不要立刻大惊小怪，笑点在慢。

## 27. 被众人注视的尴尬

内心原因：角色突然成为全场焦点。  
可见表演：身体缩小，手不知道放哪，笑容很薄。  
适合镜头：高机位 / 群像前景压迫。

中文提示词：

```text
角色突然被所有人注视，身体下意识缩小，手不知道放在哪里，脸上挂着很薄的尴尬笑容。
```

English prompt:

```text
The character suddenly becomes the center of everyone's attention, body shrinking instinctively, hands unsure where to go, a thin awkward smile on the face.
```

避免事项：不要让周围人表情太夸张，冷静凝视更好笑。

## 28. 一本正经胡说

内心原因：角色知道自己在瞎说，但必须说下去。  
可见表演：表情过度认真，眼神不敢乱飘，手势太正式。  
适合镜头：正面中近景 / 旁观者反应。

中文提示词：

```text
角色一本正经地胡说，表情认真得过头，眼神不敢乱飘，手势像在做正式说明，旁观者安静地看着他。
```

English prompt:

```text
The character explains nonsense with total seriousness, expression too earnest, eyes afraid to wander, gestures overly formal while an observer watches in silence.
```

避免事项：不要让角色自己笑场，旁观者反应更重要。

## 29. 小胜利偷偷炫耀

内心原因：角色赢了一点点，想藏又藏不住。  
可见表演：下巴微抬，眼睛偷看别人有没有注意，嘴角压不住。  
适合镜头：近景 / 反应特写。

中文提示词：

```text
角色获得一个小胜利，想藏住得意却藏不住，下巴微微抬起，眼睛偷看别人有没有注意，嘴角压不住。
```

English prompt:

```text
The character wins a tiny victory and tries to hide the pride, chin lifting slightly, eyes checking if anyone noticed, the smile impossible to suppress.
```

避免事项：不要变成大胜利庆祝。

## 30. 反差冷静旁观

内心原因：主角很慌，旁观者完全不慌。  
可见表演：旁观者一动不动，眼神平静，和主角形成强烈反差。  
适合镜头：双人深景 / 前景道具喜剧。

中文提示词：

```text
主角慌乱地处理事故，旁观者完全不动，平静地看着他，反差让场面变成冷幽默。
```

English prompt:

```text
The main character panics through a mistake while the observer stays perfectly still, calmly watching, the contrast turning the moment into dry comedy.
```

避免事项：旁观者越冷静越好，不要一起夸张。

# 6. 动作与疲惫

## 31. 跑到快撑不住

内心原因：角色还在坚持，但身体已经跟不上。  
可见表演：呼吸乱，脚步变重，肩膀上下起伏，眼神仍盯前方。  
适合镜头：手持追踪 / 前景掠过速度感。

中文提示词：

```text
角色跑到快撑不住，呼吸乱了，脚步变重，肩膀上下起伏，但眼神仍死死盯着前方目标。
```

English prompt:

```text
The character runs near exhaustion, breath uneven, steps heavy, shoulders rising and falling, but the eyes stay locked on the target ahead.
```

避免事项：不要让角色完全倒下，这张卡拍“快撑不住但还在跑”。

## 32. 动作前蓄力

内心原因：角色准备爆发动作。  
可见表演：身体先压低，重心收住，眼神锁定，短暂停顿。  
适合镜头：低机位 / 静止到运动。

中文提示词：

```text
角色动作前蓄力，身体先压低，重心收住，眼神锁定目标，短暂停顿后准备爆发。
```

English prompt:

```text
The character gathers force before action, body lowering, weight contained, eyes locked on target, a brief pause before the burst.
```

避免事项：这是 anticipation，不要省掉停顿。

## 33. 停下后的余震

内心原因：动作已经停了，但身体惯性还没停。  
可见表演：衣角/头发继续动，呼吸还急，眼神慢慢回神。  
适合镜头：突停式运动 / 中近景。

中文提示词：

```text
角色突然停下后，身体已经停住，但头发和衣角还在微微摆动，呼吸仍急，眼神慢慢从动作中回神。
```

English prompt:

```text
After the character stops suddenly, the body is still but hair and clothing continue to move slightly, breath still fast, eyes slowly returning from the action.
```

避免事项：保留 follow-through，不要一停就完全静止。

## 34. 疲惫后的空白

内心原因：角色完成动作后情绪和身体都空了。  
可见表演：手垂下，肩膀塌，眼神失焦一秒。  
适合镜头：Pull-back 情绪抽离 / 负空间。

中文提示词：

```text
角色完成动作后突然空掉，手慢慢垂下，肩膀塌下来，眼神失焦一秒，像力气和情绪都被抽走。
```

English prompt:

```text
After finishing the action, the character empties out, hand lowering, shoulders collapsing, eyes unfocused for one beat as if strength and emotion have drained away.
```

避免事项：不要马上切走，要给空白一秒。

# 7. 神秘与恐惧

## 35. 感觉身后有人

内心原因：角色意识到危险在背后。  
可见表演：身体先不动，眼睛微微侧看，呼吸变浅。  
适合镜头：背后缓慢接近 / 画外人压迫。

中文提示词：

```text
角色感觉身后有人，身体先不动，眼睛微微向侧后方看，呼吸变浅，不敢立刻回头。
```

English prompt:

```text
The character senses someone behind them, body staying still, eyes shifting slightly backward, breath becoming shallow, afraid to turn around immediately.
```

避免事项：不要立刻回头尖叫，恐惧来自延迟。

## 36. 看见不可理解之物

内心原因：角色看到超出理解的东西。  
可见表演：脸部先空白，眼睛慢慢放大，身体忘记动作。  
适合镜头：近景 / 慢速 pull-back / 反应特写。

中文提示词：

```text
角色看见不可理解之物，脸上先出现短暂空白，眼睛慢慢放大，身体忘记继续动作，像大脑还没追上眼前画面。
```

English prompt:

```text
The character sees something beyond understanding, face going briefly blank, eyes slowly widening, body forgetting to continue moving as the mind fails to catch up.
```

避免事项：不要写成普通惊吓；重点是理解失败。

---

# 8. 场景验证：少年强忍委屈后冲出去

表演组合：

```text
11 委屈但嘴硬
08 冲出去前一秒
07 少年不服输
31 跑到快撑不住
34 疲惫后的空白
```

九宫格情绪节奏：

```text
1. 少年被误解，站在画面边缘。
2. 他想解释，但嘴唇动了一下又停住。
3. 眼睛红了，但脸转开，强忍不哭。
4. 对方继续说话，少年突然安静。
5. 眼神从委屈变成倔强。
6. 手指松开又握紧，身体重心前移。
7. 他突然冲出画面，前景快速掠过。
8. 跑到快撑不住，仍然盯着前方。
9. 最后停在远处，肩膀塌下来，留下空白。
```

可复制提示词：

```text
少年强忍委屈后冲出去。前半段表演重点不是大哭，而是眼睛发红、脸转开、嘴唇动了一下又忍住；中段眼神从委屈变成倔强，手指松开又握紧，身体重心前移；后半段突然奔跑，前景物体快速掠过制造速度感，最后停在远处，肩膀塌下，情绪空掉。
```

English prompt:

```text
A teenager holds back hurt, then suddenly runs away. In the first beats, do not show loud crying: reddened eyes, face turned aside, lips moving then stopping. The eyes shift from hurt to stubborn resolve, fingers loosen then clench, body weight moves forward. Then the teenager bursts into a run, foreground objects rush past for speed, and finally stops in the distance, shoulders collapsing into emotional emptiness.
```
