# laptop-last-words

The funniest one-line thing a laptop said before dying — an entry for the
[make.fun bounty "The Funniest One-Line Thing Your Laptop Said Before Dying"](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658).

[![make.fun · u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/fynix39/laptop-last-words/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/fynix39/laptop-last-words/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

## The line

> I lived, I loved, I overheated.

## How it works

`main.ts` (Node 22+, standard library only, no network, fully deterministic)
writes exactly that one line to `/output/entry.txt`, validates the 1–120
character gate, and verifies the file by reading it back.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
