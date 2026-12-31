# Learn to recite

A Qur'an recitation course for someone who knows the letters: makharij, tajweed rules, quizzes, and a recite page that checks a recording inside the browser. Plain static files, no server. Open `index.html` through any web host.

- **Accounts:** `accounts.js` holds a salt and a one-way check of each starting password. Progress is encrypted with the password and stays in the visitor's browser. Passwords are changed on the Account page.
- **Audio:** the fourteen lesson surahs are in `audio/`. Other surahs load from [QuranHub/quran-audio-hafs-husary](https://github.com/QuranHub/quran-audio-hafs-husary), pinned to one commit.
- **Data:** `tools/build-data.mjs` and `tools/split.mjs` write `quran.json`, `surahs.json` and `quran/`. `tools/worker-src.js` is the source of `engine/worker.js`.

## Credits

Qur'an text: King Fahd Complex (Hafs), via [@quran.ws/text](https://www.npmjs.com/package/@quran.ws/text), CC BY 4.0. Rule marking: @quran.ws/tajweed (MIT) with rules from tajweed.quranpedia.net, CC BY 4.0. Word timings: [cpfair/quran-align](https://github.com/cpfair/quran-align), Collin Fair, CC BY 4.0. Recitation: Sheikh Mahmoud Khalil Al-Husary. Listening: [HisnLabs Tajweed v2](https://huggingface.co/Hisnlabs/tajweed-v2), Apache-2.0, and [Tilawa](https://github.com/yazinsai/tilawa), MIT, with [Tanzil](https://tanzil.net) text, CC BY 3.0. ONNX Runtime, MIT. Lettering: Amiri Quran, SIL Open Font License.
