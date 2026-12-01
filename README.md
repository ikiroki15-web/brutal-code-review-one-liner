# The Brutal Code Review One-Liner

[![make.fun](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527.svg)](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)
[![rank](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/ikiroki15-web/brutal-code-review-one-liner/rank.svg)](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)
[![reward](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/ikiroki15-web/brutal-code-review-one-liner/reward.svg)](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)

One scathing line of code review feedback, written to be left as a comment
on a pull request — aimed at a real code smell, never at a person.

## The line

> This try block catches Exception and does nothing with it — the error isn't handled, it's buried, and the next crash will have no witnesses.

140 characters, one line, under the 240-character cap.

## How it works

`main.ts` writes the chosen line to `/output/entry.txt`. It keeps six
hand-written candidate lines (swallowed exception, copy-pasted loop, magic
number, lying flag name, quadratic nested loop, dead branch) and outputs the
best one — the swallowed exception — after checking it is a single line
inside the character cap.

Run it with Node 22.18 or later:

```sh
node main.ts
cat /output/entry.txt
```

## Entry

Built for the [make.fun](https://make.fun/c/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)
bounty "The Brutal Code Review One-Liner".
