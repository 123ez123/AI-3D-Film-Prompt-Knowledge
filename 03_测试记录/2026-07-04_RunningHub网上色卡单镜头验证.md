# RunningHub 网上 13 色色卡单镜头验证

日期：2026-07-04

模型：RunningHub `rh-image-g-2`

## 测试目的

验证网上截图里的这种“13 色 + 颜色职责”色卡，是否真的能帮助 AI 生成图匹配色温和光影。

本次按用户要求不再使用多宫格，而是改成单张电影镜头：

```text
目标图：沙漠日光单镜头。
测试图 A：换成不同内容，只靠文字复述同一套光影。
测试图 B：换成同样不同内容，但额外上传 13 色色卡作为参考。
```

## 输入色卡

清理后的色卡路径：

```text
/Users/ez/codex/提示词练习/_光影色温测试/online_desert_daylight_palette_card.png
```

原始截图中的 13 色：

```text
#F4E6C8 hot sunlight cast
#D4B896 sand highlight
#A89472 sand midtone
#6B5A47 hard shadow
#E8E0D2 bleached sky
#EAE2D0 dust-filled white
#2A2620 heat-bleached black
#7A2F2C faded burgundy
#D8C9A8 cream linen
#4A332A cracked leather
#A82A2A cinnabar accent
#6F1F1F dark blood
#4FC3D9 LED cyan dormant
```

## 生成结果

对照图：

```text
03_测试记录/2026-07-04_runninghub网上色卡单镜头验证对照.jpg
```

原图：

```text
05_项目资产/RunningHub生成/online-palette-single-20260704/20260704-100026-online-palette-single-target-rh-image-g-2.png
05_项目资产/RunningHub生成/online-palette-single-20260704/20260704-100134-online-palette-single-no-card-rh-image-g-2.png
05_项目资产/RunningHub生成/online-palette-single-20260704/20260704-100315-online-palette-single-with-card-rh-image-g-2.png
```

评估表：

```text
03_测试记录/2026-07-04_runninghub网上色卡单镜头验证评估.csv
```

## 数值结果

目标图作为 0 距离，数值越小代表越接近目标图。

| 组别 | RGB 距离 | 覆盖比例距离 | 明度距离 | 亮度分布距离 | 分区明度距离 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 无色卡，只靠文字 | 33.8378 | 0.1502 | 0.0521 | 0.2060 | 0.2769 |
| 上传 13 色色卡 | 42.3084 | 0.1207 | 0.0698 | 0.2899 | 0.2015 |

## 结论

这类色卡“有用”，但不是万能锁光影工具。

本轮结果说明：

```text
1. 色卡对色相和用色覆盖有帮助：
   上传 13 色色卡后，覆盖比例距离从 0.1502 变成 0.1207，更接近目标。

2. 色卡没有自动锁住曝光和完整光影：
   上传色卡后，RGB 距离、明度距离、亮度分布距离反而变差。

3. 色卡更像“颜色职责说明书”，不是“摄影灯光图”：
   它能告诉模型哪里应该偏沙色、赭色、暗红、青色，
   但不能单独告诉模型主光方向、阴影硬度、天空亮度、反差范围。
```

## 生产建议

可以用这种色卡格式，但要按下面方式使用：

```text
色卡负责：
- 主色系
- 暖冷关系
- 点缀色
- 阴影颜色倾向
- 材质颜色倾向

光照卡/文字锁定负责：
- 主光方向
- 光源软硬
- 曝光高低
- 暗部面积
- 高光面积
- 天空/窗光/实用灯位置
```

不要只上传色卡就期待光影完全一致。色卡最好和光照卡一起用。

## 是否写入知识库

是。需要写入 `01_知识库/AI_同场景光影色温锁定方法_v1.md`：

```text
13 色职责色卡有效，但只能锁颜色倾向，不能单独锁曝光和光照结构。
单镜头验证比多宫格更适合测试色温光影。
```
