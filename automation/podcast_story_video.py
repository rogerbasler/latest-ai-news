#!/usr/bin/env python3
"""Podcast teaser video as an Instagram Story (1080 x 1920, H.264/AAC) in the thinkRoger look.

Usage:
  python3 -I automation/podcast_story_video.py <stories.json> <sampleData.ts> <episode.mp3> <font_dir> <out_dir>

Takes the opening paragraph of the episode (greeting plus the thesis of the week): the clip ends at the
first paragraph pause (silence >= 0.9 s) after 15 s, otherwise at the last pause before 58 s.
Background in the style of automation/instagram_stories.py, audiogram (waveform of the clip, played part in cobalt) and progress bar,
free zone for the link sticker between progress bar and footer (y 1374 to 1540).
Output: <out_dir>/podcast_story.mp4 and podcast_story_bg.png (poster frame). Prints the clip length.
Font dir as for instagram_stories.py (Anton-Regular.ttf, PermanentMarker-Regular.ttf, Montserrat-VF.ttf).
"""
import json, os, re, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from instagram_stories import (W, H, M, PAPER, INK, Image, ImageDraw, font, paper_texture,
                               header, footer, kicker, fit_headline, draw_headline, wrap)

WAVE_Y, WAVE_H = 1170, 150
BAR_Y = WAVE_Y + WAVE_H + 24
STICKER_TOP, STICKER_BOTTOM = BAR_Y + 30, H - 380


def clip_end(mp3):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-t", "60", "-i", mp3, "-af",
                          "silencedetect=n=-35dB:d=0.35", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    durs = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", out)]
    pauses = list(zip(starts, durs))
    for s, d in pauses:
        if s >= 15 and d >= 0.9:
            return round(s + 0.25, 2)
    late = [s for s, d in pauses if 20 <= s <= 58]
    return round(late[-1] + 0.2, 2) if late else 45.0


def background(spec, episode, minutes, fd, path):
    img = paper_texture(Image.new("RGB", (W, H), PAPER), 4)
    d = ImageDraw.Draw(img)
    header(d, fd, spec["date_label"], 0, 1)
    y = kicker(d, fd, f"New episode {episode}" if episode else "New episode", 430)
    f, lines, lh = fit_headline(d, spec["stories"][0]["headline"], fd, W - 2 * M, 430, start=170)
    y = draw_headline(d, f, lines, lh, M, y + 10)
    sf = font(fd, "Montserrat-VF.ttf", 38, 600)
    y += 60
    for l in wrap(d, f"AI News Weekly. 15 stories{minutes}. Presented by Roger Basler de Roca.", sf, W - 2 * M):
        d.text((M, y), l, font=sf, fill=INK)
        y += 54
    if y > WAVE_Y - 30:
        raise SystemExit(f"headline too long: text ends at y={y}, waveform starts at {WAVE_Y}")
    footer(d, fd, "Full episode: link above")
    img.save(path)


def main():
    spec_p, data_p, mp3, fd, out = sys.argv[1:6]
    spec = json.load(open(spec_p, encoding="utf-8"))
    m = re.search(r'id:\s*"ep-0*(\d+)"', open(data_p, encoding="utf-8").read())
    episode = m.group(1) if m else ""
    dm = re.search(r'duration:\s*"(\d+):\d+"', open(data_p, encoding="utf-8").read())
    minutes = f", {int(dm.group(1))} minutes" if dm else ""
    os.makedirs(out, exist_ok=True)
    bg = os.path.join(out, "podcast_story_bg.png")
    background(spec, episode, minutes, fd, bg)
    end = clip_end(mp3)
    fade = 0.8
    mp4 = os.path.join(out, "podcast_story.mp4")
    bw = W - 2 * M
    # audiogram: waveform of the whole clip, played part in cobalt, rest in grey, plus a progress bar
    wp = f"dynaudnorm=f=150:g=7,showwavespic=s={bw}x{WAVE_H}:scale=sqrt:draw=full"
    fc = (f"[1:a]atrim=0:{end},asetpts=N/SR/TB,afade=t=in:d=0.2,afade=t=out:st={end - fade}:d={fade},asplit=3[aout][ag][ab];"
          f"[ag]{wp}:colors=0xc8c2b7,format=rgba,loop=loop=-1:size=1,fps=30,setpts=N/30/TB[grey];"
          f"[ab]{wp}:colors=0x165dff,format=rgba,loop=loop=-1:size=1,fps=30,setpts=N/30/TB[blue];"
          f"[blue]geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lt(X,{bw}*T/{end}),alpha(X,Y),0)'[played];"
          f"[grey][played]overlay=0:0[wave];"
          f"color=c=0xc8c2b7:s={bw}x8:r=30[track];color=c=0x165dff:s={bw}x8:r=30[fill];"
          f"[track][fill]overlay=x='-{bw}+{bw}*t/{end}':y=0:eval=frame[bar];"
          f"[0:v]fps=30,format=rgba[bg];[bg][wave]overlay={M}:{WAVE_Y}:eval=init[v1];"
          f"[v1][bar]overlay={M}:{BAR_Y}:shortest=1,format=yuv420p[v]")
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-loop", "1", "-i", bg, "-i", mp3,
                    "-filter_complex", fc, "-map", "[v]", "-map", "[aout]", "-t", str(end),
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-profile:v", "high",
                    "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-movflags", "+faststart", mp4], check=True)
    print(mp4)
    print(f"clip_seconds={end}")


if __name__ == "__main__":
    main()
