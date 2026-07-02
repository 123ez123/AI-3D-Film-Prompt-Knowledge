# Codex 技能同步区

用途：这里保存可以跟随 GitHub 同步到其他电脑的 Codex 技能。

## 当前技能

1. `seedance-script-segmenter`
   - 把中文动画剧本拆成每段不超过 15 秒的 Seedance 2.0 视频提示词。
   - 换场景必须断开。
   - 保留台词、剧情、音效和对白。
   - 默认写入 `NO BGM`。

## 换电脑安装方式

在新电脑把本项目从 GitHub 拉下来后，把技能目录复制到 Codex 技能目录。

macOS:

```bash
mkdir -p "$HOME/.codex/skills"
cp -R "07_Codex技能/seedance-script-segmenter" "$HOME/.codex/skills/"
```

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.codex\skills"
Copy-Item -Recurse -Force "07_Codex技能\seedance-script-segmenter" "$env:USERPROFILE\.codex\skills\"
```

安装后建议重启 Codex，或新开一个线程，让技能列表刷新。
