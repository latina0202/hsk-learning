# HSK 1 to 3 study app

**Live app: [claude.ai/artifact/272fNoi4oQzPZfwi2tEfjc](https://claude.ai/artifact/272fNoi4oQzPZfwi2tEfjc)** (private: sign in to Claude with an account it is shared with)

Plain HTML, CSS and JavaScript. Four tabs: Summary, HSK 1, HSK 2, HSK 3. Each level has Vocab, Grammar, Use cases and Homework.

- `content.js`: grammar, situations, readings and exercises
- `hsk1.js`, `hsk2.js`: the 13 HSK 1 and 9 HSK 2 word groups. Each has words, measure words, grammar and a paragraph to write that reuses the earlier groups
- `memory.js`: radical, memory tip and Hán Việt reading of each HSK 1 character, and an example for each word
- `voice.js`, `audio/v/`: clear Mandarin clips and the text each one reads
- `mock.js`, `mock2.js`: five HSK 1 and five HSK 2 mock tests, `mockpics.js`: their pictures, `mockui.js`: exam screen, results and progress, `audio/m/`: their recordings
- `drill.js`: exam practice inside each HSK 2 word group, in the same line format as `mock2.js`. Every word of the group appears, and pinyin shows only after an answer. Clips: `audio/m/b1.js` to `b9.js`
- `stroke.js`, `strokes/`: the stroke order animation on the HSK 2 and 3 word cards, made by `strokes.py`
- `words.json`: `[hanzi, pinyin, English, Vietnamese, HSK 3.0 level, unit]`
- `art.js`: every drawing, the tone curves and the word pictures
- `app.js`, `app.css`, `index.html`: the app
- `python3 build.py`: writes `hsk3-standalone.html`, one file to share

Progress stays in the browser. Use the backup links on the Summary page to move it.

Word data: [Complete HSK Vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary), copyright (c) Yanis Zafirópulos, MIT. English meanings adapted from CC-CEDICT (CC BY-SA). Vietnamese meanings were written for this app.

Stroke data in `strokes/`: [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) 2.0.1, derived from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) and Arphic fonts, under the [Arphic Public License](strokes/ARPHICPL.TXT). Changed here: only the characters of this app, in a shorter file format.

The clips in `audio/v/` (one file per word group, `b0` to `b9` for HSK 2) were made with [Kokoro 82M v1.1](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) (Apache 2.0). A text without a clip uses the voice of the device.

The mock tests follow the official Level 1 and Level 2 sample papers (HSK（一级）样卷, HSK（二级）样卷) and syllabus on [chinesetest.cn](https://www.chinesetest.cn/syllabus): parts, instructions, pinyin style, two listens, time (35 and 55 minutes; HSK 2 has its own clock for each skill, listening 20, reading 25, writing 10, and a skill locks when it is over) and pass marks (120 of 200, 180 of 300). The papers do not give points for each question, so the app counts 100 for each section. Every question was written for this app and uses the word lists of its level. Their pictures use [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), copyright (c) Microsoft Corporation, MIT.

Grammar topics were checked against the HSK 3.0 topic lists on [Laowai](https://laowaiapp.com/grammar/hsk/3.0/level-1/). Explanations, examples and questions were written for this app.

## Updating the app

This repo is the source. The app people use is a private claude.ai page titled "HSK 1 to 3".

1. Edit the files here and commit them. Never commit exam papers, names or email addresses: this repo is public.
2. Read the live page and save its HTML outside this repo as `current.html`.
3. Run `python3 build.py current.html out.html`. This carries the private material over to the new version.
4. Test `out.html`, including a backup saved by the previous version.
5. Publish `out.html` to the same page as a new version, so the link stays the same. Keep its `db`, `user`, `downloads`, `tts`, `speech` and `sample` capabilities.

The live page also has private recordings beside it (`audio/*.mp3`), named by a question's `aud` field (exam recording) and `clear` field (the same script in a clear voice). `audio/v/`, `audio/m/` and `strokes/` must be beside the page too. Publishing only `index.html` keeps them. Without them, the browser voice reads the script.

Learners' progress is stored apart from the page. Keep it loading: do not rename the `hsk3-solo` storage key, the saved parts (`set`, `log`, `done`, `cards`, `mock`, `pack-*`), exercise ids or grammar titles. Saved mock attempts hold only the answers, so do not reorder the questions in `mock.js` or `mock2.js`.
