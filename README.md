# 方言入门 · Dialect Basics (上海话 / 成都话)

A mobile-first multi-dialect web app for Mandarin speakers learning Chinese dialects: **上海话** (Shanghainese) and **成都话** (Chengdu Sichuanese). The interface is in Simplified Chinese.

Switch between dialects from the top switcher on the home, phrases, or 我的 screens. Progress is stored independently per dialect in `localStorage` (legacy single-dialect Shanghainese progress is migrated automatically).

## Dialects

- **上海话**: six pronunciation lessons (Wugniu romanization 吴语学堂拼音 with citation tones 1 阴平, 5 阴去, 6 阳去, 7 阴入, 8 阳入, 0 轻声; final `q` = glottal stop), 60 daily phrases in six themes, listening + text drills, theme quizzes, and five-box Leitner spaced repetition.
- **成都话**: six pronunciation lessons comparing Chengdu's four tones (1 阴平 55, 2 阳平 21, 3 上声 53, 4 去声 213; Middle Chinese 入声 merged into 阳平) with Mandarin, plus flat/retroflex merger, n/l merger, in/ing & en/eng mergers, f/h shifts, and tone sandhi; 60 everyday Chengdu phrases in six themes transcribed in Wiktionary Sichuanese Pinyin (四川话拼音), listening + text drills, theme quizzes, and five-box Leitner spaced repetition.

## Audio

Normal-speed pronunciation clips are bundled as static MP3 files (playable in iPhone Safari). **播放发音** plays at 1×; **慢速播放** plays the same file at 0.7× with pitch preserved (`preservesPitch`). All clips are labeled **AI 合成语音** (synthesized speech, not native recordings).

- **上海话** (`audio/phrases/p01.mp3`–`p60.mp3`, `audio/lessons/`): generated with the public [CjangCjengh Shanghainese TTS](https://huggingface.co/spaces/CjangCjengh/Shanghainese-TTS) VITS demo. The author prohibits commercial use of the models and their derivatives ([license note](https://github.com/CjangCjengh/TTSModels)). Used here only as a free, non-commercial learning aid.
- **成都话** (`audio/cd/phrases/p01.mp3`–`p60.mp3`, `audio/cd/lessons/`, `audio/cd/dialogues/`): generated locally with [FunAudioLLM/Fun-CosyVoice3-0.5B-2512](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512), licensed under [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0). Most clips use zero-shot voice cloning from the native Chengdu recording [成都话 - 北风和太阳](https://commons.wikimedia.org/wiki/File:%E6%88%90%E9%83%BD%E8%AF%9D_-_%E5%8C%97%E9%A3%8E%E5%92%8C%E5%A4%AA%E9%98%B3.ogg) on Wikimedia Commons (speaker: a woman from Chengdu; author: Terfili; licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). The lesson clip 是 and any clip that failed a check use the model's 四川话 instruct voice instead. In the two-speaker dialogues, the second speaker (老板, 司机, 我) uses the 四川话 instruct voice with the model's default prompt voice, so the two speakers sound different.

Credits and license notes are also shown on the **我的** screen. The app makes no runtime network or speech-service calls.

## Development & Tests

Static site with no build step: open `index.html` or serve the folder.

Live: https://i2yc.github.io/shanghainese-learn/

By Judy Builds Apps.

- Unit tests: `node test/unit.test.js`
- Headless browser test: `node test/e2e.js [url]`

## 日常练习

支持四种练习模式：听音选意思、看普通话选方言、本机跟读录音对比（不上传）以及 每种方言 5 组双人情景对话（每组 3～4 句）。

## 长沙话课程

- 6 节发音入门（6 个声调含入声、n/l 不分与无翘舌、古浊声母清化与 f/h、鼻化韵母）、30 句日常短句（6 个主题）与 5 组双人情景对话。
- 长沙话音频由 [inclusionAI/LLaDA3.0-Live](https://huggingface.co/inclusionAI/LLaDA3.0-Live) Talker（Apache-2.0）生成，属于实验性 AI 合成语音。

## 西安话课程

- 6 节发音入门（关中话四声 21/24/53/44、第一人称“额”与 ng-/v- 声母、老派 pf/pfh 唇齿音、入声派入与连读变调）、30 句日常短句（6 个主题）与 5 组双人情景对话。
- 西安话音频由 [Fun-CosyVoice3](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512)（Apache-2.0）本地合成，属于实验性 AI 合成语音。参考音色来自 Wikimedia Commons 的[大荔西城话录音](https://commons.wikimedia.org/wiki/File:Zh,_cmn,_zgyu,_Dàlì_Dialect_(Xicheng),_维基百科,_自由的百科全书.ogg)（CC0）。
