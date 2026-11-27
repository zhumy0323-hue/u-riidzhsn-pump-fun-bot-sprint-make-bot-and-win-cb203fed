# Surge Sniper — Pump.fun paper-trading bot sprint

[![make.fun · u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![Rank](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/zhumy0323-hue/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/rank.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![Reward](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/zhumy0323-hue/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/reward.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)

## What this is

A paper-trading bot for pump.fun-style Solana bonding curves, built for the
[make.fun bot sprint](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed).
It speaks the `agent-fun/replay/v2` protocol: the harness streams batches of chain
events (creates, trades, completes) and the bot answers each batch with its orders.
It trades 10 SOL of paper money on a 6-hour replay of real pump.fun chain data,
ranked on net PnL after every fee.

## Why it's good

Most pump.fun coins bleed out — the edge is catching the few that surge in their
first minutes and getting out before the dump. This bot does exactly that, and
nothing else:

- **Buys strength, not hope.** A coin is bought only while it is already moving:
  price up over a short window, net SOL flowing in, several distinct buyers, price
  sitting near its window high, and real reserves in a sane band. No catching
  falling knives, no buying dead coins.
- **Exits fast, on rules.** Every position carries a take-profit, a tight
  stop-loss, a trailing stop once the trade works, a fade exit when the flow
  turns, an exit the moment the coin's creator sells, an exit when the tape
  goes stale, and a hard time limit. Losers are cut before they can grind the
  account down; winners get one clean run, never a hero hold.
- **Stays inside the guardrails.** One fixed stake per entry, at most two entries
  per coin, at most five open positions, and a small probe round trip only as a
  safety net so the run clears the 20-coin minimum on a quiet stretch of tape.
  On the kit's dev window it trades 126 distinct coins with max drawdown of
  about 2% — far under the 50% cap — and zero rejected orders.
- **Deterministic.** No clock, no environment reads, no randomness — two runs
  produce byte-identical action logs, as the grader requires.

## How to run it

Requires Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no install,
no network:

```sh
node main.ts
```

The bot reads JSON lines (`hello`, `batch`, `done`) on stdin and writes exactly
one JSON reply per batch on stdout. `strategy.ts` holds the strategy and its
parameters; `vendor/makefun-bot.ts` is the kit's SDK shim, vendored unchanged.

## Files

- `main.ts` — entrypoint: wires the strategy into the protocol shim.
- `strategy.ts` — the Surge Sniper strategy (entry signal, exits, guardrail pacing).
- `vendor/makefun-bot.ts` — the kit's `agent-fun/replay/v2` shim, byte-identical.
- `LICENSE` — MIT.
