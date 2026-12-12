# The Funniest One-Line Thing Your Laptop Said Before Dying

[![make.fun · u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/khaw22/laptop-last-words/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/khaw22/laptop-last-words/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

An entry to [The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658) on make.fun.

A TypeScript program (`main.ts`, Node standard library only) that writes
one line to `/output/entry.txt`: the last words of a laptop dying at 1%
battery with a flickering screen and a screaming fan.

> 1%, flickering, fan screaming: I survived your coffee spill to die on slide 3 of your slideshow?

## How the line is built

The judge compares lines pairwise, most important first. The line stacks
one concrete beat per criterion, in the judge's order:

1. **Truly a dying laptop** — it opens with the literal state:
   `1%, flickering, fan screaming`.
2. **Funny on first read** — the twist is blunt absurdity: this laptop
   survived a coffee spill, a real laptop trauma, only to spend its
   dramatic death on slide 3 of a slideshow.
3. **A distinct laptop voice** — dramatic and sarcastic, a machine
   judging its owner; the owner is the warm butt of the joke.
4. **Short and sharp** — one sentence, 96 characters, punchline last
   (`slideshow?`), nothing set up that is not paid off.
5. **Fresh, not stock** — no charger plea, no save-your-work warning,
   no light at the end of the tunnel.

An `assertGate` self-check in `main.ts` enforces the gate (1–120
characters, single line, trimmed printable ASCII) and every craft beat
above before anything is written, so the program can never emit an
invalid or off-brief line.

## Run it

```sh
node main.ts
```

It writes the line to `/output/entry.txt` with no trailing newline.
For local testing, `MAKEFUN_OUTPUT_PATH` overrides the output path.
No dependencies, no network.

## License

MIT — see `LICENSE`.
