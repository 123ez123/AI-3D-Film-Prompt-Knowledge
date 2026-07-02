---
name: seedance-script-segmenter
description: Split Chinese scripts into Seedance 2.0-ready video prompt segments. Use when the user gives a screenplay, animation script, scene text, dialogue scene, or story paragraph and asks to break it into 15-second-or-shorter Seedance prompts, keep scene changes separated, preserve dialogue and plot, polish wording without changing content, reference uploaded style anchor images, character/scene/prop assets, storyboard or blocking images, character voice references, camera design, and audio rules such as no BGM while preserving sound effects and dialogue.
---

# Seedance Script Segmenter

## Overview

Turn a full script into multiple Seedance 2.0 paste-ready prompts. Preserve story content and dialogue, segment by scene and performance beat, keep each generated unit within about 15 seconds, and write prompts that use the original script paragraph as the main input with light director constraints.

## Core Rules

1. Do not change plot events, character relationships, scene order, or dialogue meaning.
2. Dialogue is sacred: do not delete, merge, paraphrase, simplify, reorder, or rewrite any spoken line. Keep every dialogue line exactly as written unless the user explicitly asks for dialogue editing.
3. Split whenever the scene/location/time changes. Never combine two locations into one Seedance prompt.
4. Keep each segment within one playable 15-second video beat. If a scene is long, split by action goal, emotional turn, or dialogue exchange.
5. Prefer performance intention over micro-action lists. Write why the character reacts, then the visible action. Keep only 1-2 essential micro-actions.
6. Reference the user's uploaded style anchor images, character assets, scene assets, prop assets, storyboard/blocking images, and character voice references when provided.
7. Preserve sound effects and dialogue. Default audio rule: `NO BGM. Preserve natural sound effects and spoken dialogue. Use the provided character voice references for voice timbre and delivery.`
8. Keep prompts concise. The script paragraph carries the story; the prompt adds asset roles, voice roles, style, continuity, camera design, and audio boundary.

## Segmenting Method

For each script:

1. Identify scene headers: interior/exterior, location, day/night, and character list.
2. Split at every scene change or time jump.
3. Within each scene, split into 15-second beats:
   - setup or establishing action
   - action attempt
   - reaction or emotional turn
   - reveal, interruption, or button ending
4. Estimate timing by emotional rhythm and edit rhythm, never by word count:
   - silent emotional acting can take 5-12 seconds even with few words
   - hesitation, indecision, shy avoidance, waiting for a reply, or emotional processing often needs 12-15 seconds as its own segment
   - comedy business may need 4-8 fast cuts inside 8-15 seconds even with little text
   - hesitation, realization, embarrassment, fear, or a held reaction needs screen time
   - a reveal needs setup, reveal, and reaction; do not compress it into one instant
   - one dialogue line plus listening reaction can be longer than the line itself
   - action and reaction usually need separate time if both are dramatically important
5. If a paragraph has no dialogue but contains a performance beat, still give it enough time. Do not merge it just because the text is short.
6. If a comedy beat contains repeated attempts, failures, reversals, or fast reaction shots, treat it as a quick-cut montage beat and describe the cut rhythm.
7. If a paragraph cannot fit 15 seconds naturally, split it even if there is no scene change.
8. If a dialogue exchange is tightly connected and short, keep it together. If both characters have distinct reactions, split into separate prompts.

## Timing Decision Guide

Use this guide to decide segment duration:

1. Emotional silence / inner reaction: 6-12 seconds.
2. Hesitation / indecision / shy reaction / waiting anxiety: 12-15 seconds, or split into multiple 15-second segments if the emotion changes in stages.
3. Comedy quick-cut business: 8-15 seconds with several fast cuts.
4. Short dialogue exchange with reaction: 8-15 seconds.
5. One simple physical action: 3-6 seconds.
6. Reveal / interruption / phone message / magical response: 6-12 seconds.
7. Complex action plus emotional reaction: split into two segments unless it can clearly play within 15 seconds.

Do not compress emotional performance just to reduce segment count. If the story depends on hesitation, embarrassment, anticipation, realization, disappointment, or relief, give that beat its own time. A scene with only a few written lines may still become 60-90 seconds if the acting rhythm requires it.

For every segment, include a short `时长依据` line outside the prompt block. Explain whether the length comes from dialogue, silent acting, comedy rhythm, reveal timing, or action complexity.

## Polishing Rules

Polish the script paragraph for video-model readability without changing content:

1. Keep the original action order.
2. Make unclear pronouns or actions explicit.
3. Convert overly literary description into playable screen action.
4. Keep emotional cause before visible performance.
5. Remove redundant micro-action lists when they make acting mechanical.
6. Do not add new jokes, new objects, new reactions, or new dialogue.

Use this pattern:

```text
角色因为 [心理原因/剧情压力]，情绪从 [A] 变成 [B]。
她/他做出 [关键外在动作]，并保留 [必要台词/音效]。
```

## Visual And Voice Reference Blocks

At the start of every prompt, include only assets used in that segment. Use `@image` references if the user provides them, and renumber clearly.

Default format:

```text
参考资产：
@image1 = 项目风格锚定图，只参考整体 3D 动画质感、光影语言、色彩系统、材质响应和总风格。
@image2 = [角色A] 角色身份母卡，严格锁定脸、发型、服装、配饰和体型。
@image3 = [角色B] 角色身份母卡，严格锁定脸、发型、服装、配饰和体型。
@image4 = [场景] 场景锚定图，锁定空间布局、光源方向、色温和场景材质。
@image5 = [关键道具/服装细节] 细节参考图，严格锁定道具或服装局部。
@image6 = optional storyboard / blocking / previous approved shot reference, only for camera, staging, and motion rhythm.
```

If voice references are provided, include them as a separate audio identity block. Use the platform's actual reference syntax when known; otherwise use clear labels:

```text
声音参考：
@voice1 = [角色A] 声音参考，只参考声线、语速、情绪表达和年龄气质。
@voice2 = [角色B] 声音参考，只参考声线、语速、情绪表达和年龄气质。
```

If the user did not provide assets, include an asset checklist before prompts:

```text
Missing optional assets: [风格锚定图], [角色身份母卡], [场景锚定图], [道具/服装细节图], [角色声音参考].
I can still output text-only Seedance prompts, but identity, scene continuity, visual style, and voice continuity will be less stable.
```

## Prompt Format

For each segment, output:

````text
### S[scene]-[beat]｜[短标题]｜约 [秒数] 秒

用途：
[这一段解决什么剧情节拍]

时长依据：
[说明这一段为什么约为这个时长：情绪表演 / 喜剧快切 / 对白反应 / 揭示停顿 / 动作复杂度]

Seedance 2.0 prompt:
```text
FORMAT: 15 seconds / 3D动画电影 / 只保留对白和自然音效 / NO BGM

本段内容一句话总结：
[用一句话概括这一段的剧情目标和情绪转折，帮助模型先抓住重点]

参考资产：
@image1 = 项目风格锚定图，只参考整体 3D 动画质感、光影语言、色彩系统、材质响应和总风格。
@image2 = [角色A] 角色身份母卡，严格锁定脸、发型、服装、配饰和体型。
@image3 = [角色B] 角色身份母卡，严格锁定脸、发型、服装、配饰和体型。
@image4 = [场景] 场景锚定图，锁定空间布局、光源方向、色温和场景材质。
@image5 = [关键道具/服装细节] 细节参考图，严格锁定道具或服装局部。

声音参考：
@voice1 = [角色A] 声音参考，只参考声线、语速和情绪表达。
@voice2 = [角色B] 声音参考，只参考声线、语速和情绪表达。

风格：
高端 3D 动画电影质感，匹配 @image1 的整体风格；角色表演细腻，柔和全局光照，材质响应干净，角色身份一致，场景光源和色温一致。

剧本内容：
[润色后的当前段落，保留原台词和剧情内容，不超过一个 15 秒节拍。台词必须逐字保留，不得删除、改写、合并、换序或概括。]

表演设计：
[先写心理原因和情绪变化，再写关键外在动作。只保留 1-2 个必要微动作。]

摄影设计：
[根据情绪选择景别和机位：远景 / 中景 / 特写 / 过肩 / 插入特写 / 揭示镜头。不要平视中景流水账。]

声音设计：
NO BGM。完整保留所有对白，台词不得删除、改写、合并、换序或概括。使用角色声音参考保持声线和情绪表达。保留剧本中的自然音效，例如脚步声、通讯器震动、衣料摩擦、呼吸声、道具拿取声和环境底噪。

连续性要求：
保持剧情、所有台词、台词顺序、台词含义、人物关系、声线身份、服装、发型、道具、地点、光源方向和色彩系统完全一致。不要字幕，不要水印。
```
````

Keep commentary outside the prompt code block.

## Output Structure

When processing a whole script, answer in Chinese with:

1. `【拆分总览】`
   - total segment count
   - scene count
   - any segments that may exceed 15 seconds and were split
2. `【资产编号建议】`
   - list suggested @image and @voice mapping for the whole script
3. `【Seedance 2.0 分段提示词】`
   - one prompt block per segment
4. `【检查】`
   - confirm scene changes are separated
   - confirm dialogue and plot are preserved
   - confirm no BGM and sound/dialogue preservation are included

## Quality Checks

Before finalizing, check:

1. No segment crosses a location or time change.
2. No segment has too many actions for 15 seconds.
3. Dialogue is not silently removed.
4. Dialogue is not paraphrased, merged, reordered, or rewritten.
5. Each prompt includes `本段内容一句话总结` before the asset block.
6. Micro-actions are not stacked mechanically.
7. Each prompt uses natural Chinese section names: `本段内容一句话总结`, `参考资产`, `声音参考`, `风格`, `剧本内容`, `表演设计`, `摄影设计`, `声音设计`, and `连续性要求`.
6. The camera design serves emotion and story, not decorative lens variety.
