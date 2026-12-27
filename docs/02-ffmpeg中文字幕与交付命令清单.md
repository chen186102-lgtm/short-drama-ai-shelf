# ffmpeg 中文字幕与交付命令清单（macOS 实测）

本机工具链备注：arm64 静态版 ffmpeg 位于 `~/.workbuddy/binaries/ffmpeg/bin/ffmpeg`（含 libx264 / libass / loudnorm）。若换机，用 `ffmpeg` 命令替换下方路径即可。

## 一、中文字幕烧录（关键坑）
macOS 上 libass **读不到 PingFang 的 .ttc 字体**，中文字幕推荐用 **Hiragino Sans GB**，并显式指定系统字体目录：

```bash
~/.workbuddy/binaries/ffmpeg/bin/ffmpeg \
  -i 输入.mp4 \
  -vf "ass=字幕.ass:fontsdir=/System/Library/Fonts" \
  -c:v libx264 -crf 20 -preset medium -c:a copy \
  输出_带字幕.mp4
```

ASS 样式示例（字幕文件头部 `[V4+ Styles]` 中）：
```
Style: Default,Hiragino Sans GB,48,&H00FFFFFF,&H00000000,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,3,2,2,20,20,20,1
```
- 短剧/竖屏字号建议 44~52，底部边距留足安全区
- 若字幕发方块：先确认字体名与 `fontsdir` 是否生效，用 `-loglevel verbose` 看字体匹配日志

## 二、统一响度（交付前必做）
```bash
ffmpeg -i 输入.mp4 -af "loudnorm=I=-16:TP=-1.5:LRA=11" -c:v copy -c:a aac -b:a 192k 输出_响度统一.mp4
```
- 短视频平台常用目标约 -16 LUFS；不同平台要求有差异，按平台规范微调

## 三、批量转码与拼接
批量转码（保持目录结构）：
```bash
for f in *.mov; do
  ffmpeg -i "$f" -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k "${f%.mov}.mp4"
done
```

同规格片段拼接（先转成同编码同参数，再用 concat）：
```bash
printf "file '%s'\n" 01.mp4 02.mp4 03.mp4 > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy 合并.mp4
```

## 四、抽帧质检
```bash
# 每秒抽 1 帧做快速巡检
ffmpeg -i 成片.mp4 -vf "fps=1" -q:v 3 质检帧/%03d.jpg
```

## 五、常见问题
| 现象 | 排查 |
|---|---|
| 中文变方块 | 换 Hiragino Sans GB + `fontsdir=/System/Library/Fonts` |
| 拼接后音画不同步 | 片段帧率/采样率不一致，先统一转码再 concat |
| 响度忽大忽小 | 混音后统一跑 loudnorm，不要逐镜单独跑 |
| 竖屏边缘被裁 | 导出前确认平台安全区，字幕与台标留边 |
