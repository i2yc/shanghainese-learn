# 上海话入门 · Shanghainese Basics

A mobile-first web app for Mandarin speakers learning Shanghainese (上海话). The interface is in Simplified Chinese.

- **发音入门**: six lessons (拼音入门, 五个声调, 清浊声母, 上海话的入声, 连读变调, 发音小测), each with a drill that mixes text questions and listening questions.
- **日常用语**: 30 phrases in six themes, each with characters, Wugniu romanization (吴语学堂拼音) with citation tones, a per-syllable tone strip, the Mandarin meaning, and a usage note. Each theme ends with a 主题小测 quiz.
- **复习**: five-box Leitner spaced repetition (1, 3, 7, 14, 30 days) with 忘记了 / 有点难 / 记得 / 很熟, plus 自由练习, which does not change the schedule.
- **我的**: progress, daily goal (3 / 5 / 10 phrases), pinyin toggle, and reset.

Romanization uses Wugniu tone-category numbers: 1 阴平, 5 阴去, 6 阳去, 7 阴入, 8 阳入, 0 轻声. A final q marks the glottal stop (入声). Readings were checked against Wiktionary, Wikipedia, and Wikivoyage; a native speaker should still review them before recording.

## Audio

Normal-speed pronunciation clips are bundled as MP3 files, which play in iPhone Safari:

- `audio/phrases/p01.mp3` … `p30.mp3`: all 30 daily phrases.
- `audio/lessons/`: the example words used in the pronunciation lessons (低, 底, 地, 跌, 碟, 百, 拔, 我, 谢谢, 再会, 侬好), plus 客气 and 饭.

**播放发音** plays the clip at normal speed. **慢速播放** plays the same file at 0.7× with pitch preserved (`preservesPitch`), so there is no separate slow file.

The clips are **AI 合成语音** (synthesized speech), not native recordings. They were generated with the public [CjangCjengh Shanghainese TTS](https://huggingface.co/spaces/CjangCjengh/Shanghainese-TTS) demo, a Shanghainese VITS model. The author states that [all models on that page and their derivatives are prohibited from commercial use](https://github.com/CjangCjengh/TTSModels)（本页面提供的所有模型及其衍生物严禁商用）. This app uses the clips only as a free, non-commercial learning aid. Credit and the non-commercial note are also on the 我的 screen.

The model reads Shanghainese characters such as 侬, 覅, 呒没, 勿, and 伐 as Shanghainese. A few synthesized readings differ from the course citation tones (for example 要, 阿拉, and 请问). Treat the audio as a learning aid, not a native-speaker reference.

The app does not call a speech service at runtime. Audio files are static.

Progress is stored only in the browser (localStorage). There are no accounts, analytics, or backend.

Static site with no build step: open index.html or serve the folder.

Live: https://i2yc.github.io/shanghainese-learn/

By Judy Builds Apps.

Tests: node test/unit.test.js
Browser test (needs puppeteer-core and Chrome): node test/e2e.js [url]
