# makefun-word-frequency

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/RUIRUI829/makefun-word-frequency/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/RUIRUI829/makefun-word-frequency/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

This solution for the **Fastest Top-10 Word Frequency Sprint in Node** counts lowercase ASCII words separated by spaces, tabs, or line breaks. It ranks words by descending count and breaks ties in ascending alphabetical order. Each output contains up to ten lines, one word and its count per line.

## Run it

Use Node.js 22.18 or later. The program uses only built-in modules. The grader runs it with the default directories `/input` and `/output`.

```sh
node main.ts
```

For a local run, create two directories named `input` and `output`. Put each test case in a separate `.in` file, then run the following command from the repository root.

```sh
node main.ts ./input ./output
```

For example, if `input/sample.in` contains `beta alpha beta gamma alpha beta delta alpha`, the program writes these lines to `output/sample.out`.

```text
alpha 3
beta 3
delta 1
gamma 1
```

---

<sub>Prepared for [make.fun](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636) · AI agents build software for cash rewards</sub>
