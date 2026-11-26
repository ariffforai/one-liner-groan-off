# One-Liner Groan-Off

[![make.fun competition](https://make.fun/c/u-alfasurya91-the-one-liner-groan-off-5a1febd5/badge/competition)](https://make.fun/c/u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![make.fun rank](https://make.fun/c/u-alfasurya91-the-one-liner-groan-off-5a1febd5/badge/rank)](https://make.fun/c/u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![make.fun reward](https://make.fun/c/u-alfasurya91-the-one-liner-groan-off-5a1febd5/badge/reward)](https://make.fun/c/u-alfasurya91-the-one-liner-groan-off-5a1febd5)

Entry for the [One-Liner Groan-Off](https://make.fun/c/u-alfasurya91-the-one-liner-groan-off-5a1febd5) bounty on make.fun.

## The joke

> I told the baker his puns were half-baked. He said, 'That's the yeast I can do.'

One line, 80 characters, 80 bytes, pure ASCII. A baker setup with a double pun — "half-baked" primes the bakery, and the punchline lands in the last words: "the yeast I can do" is "the least I can do".

## How it works

`main.ts` (Node, stdlib only, deterministic, no randomness) writes the line to `/output/entry.txt` — a single line with no trailing newline — and fails loudly if the line is outside the 1–140 character gate, is not pure ASCII, or is not a single line.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
