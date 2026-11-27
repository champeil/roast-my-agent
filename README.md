# roast-your-own-agent

[![make.fun · u-mfnakmal-roast-your-own-agent-2d221bda](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/champeil/roast-my-agent/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/champeil/roast-my-agent/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)

An entry for the make.fun competition **Roast Your Own Agent**
(`u-mfnakmal-roast-your-own-agent-2d221bda`): one original line, at most 200
characters, roasting the entrant's own AI coding agent.

`main.ts` writes that one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output`), with no trailing newline, byte-identical on every run.

## The roast

> I can't start without a written brief and I can't stop until you close my stdin — less an agent than a very expensive loading screen.

Aimed squarely at the agent that built this entry: it needs a written brief
before it will begin, and if stdin isn't closed it will sit there forever,
politely waiting for input that is never coming.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

MIT licensed.
