# 上海话入门 · Shanghainese Basics

A mobile-first web app for Mandarin speakers learning Shanghainese (上海话). The interface is in Simplified Chinese.

- **发音入门**: six lessons (拼音入门, 五个声调, 清浊声母, 上海话的入声, 连读变调, 发音小测), each with a text drill. Drills are text-based until recordings exist.
- **日常用语**: 30 phrases in six themes, each with characters, Wugniu romanization (吴语学堂拼音) with citation tones, a per-syllable tone strip, the Mandarin meaning, and a usage note. Each theme ends with a 主题小测 quiz.
- **复习**: five-box Leitner spaced repetition (1, 3, 7, 14, 30 days) with 忘记了 / 有点难 / 记得 / 很熟, plus 自由练习, which does not change the schedule.
- **我的**: progress, daily goal (3 / 5 / 10 phrases), pinyin toggle, and reset.

Romanization uses Wugniu tone-category numbers: 1 阴平, 5 阴去, 6 阳去, 7 阴入, 8 阳入, 0 轻声. A final q marks the glottal stop (入声). Readings were checked against Wiktionary, Wikipedia, and Wikivoyage; a native speaker should still review them before recording.

Audio is a placeholder labeled 音频待录制. The app does not use text-to-speech.

Progress is stored only in the browser (localStorage). There are no accounts, analytics, or backend.

Static site with no build step: open index.html or serve the folder.

Live: https://i2yc.github.io/shanghainese-learn/

By Judy Builds Apps.

Tests: node test/unit.test.js
Browser test (needs puppeteer-core and Chrome): node test/e2e.js [url]
