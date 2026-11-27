// Surge Sniper: a pump.fun paper-trading bot for the make.fun bot sprint.
//
// The bot runs on the agent-fun/replay/v2 protocol: the harness streams batches of
// pump.fun bonding-curve events (creates, trades, completes) on stdin, one JSON line per
// batch, and this bot answers each batch with at most one JSON reply line of orders.
// It buys coins that are already surging — rising price, net SOL flowing in, several
// distinct buyers, price near its short-window high — and exits fast on a take-profit,
// a tight stop-loss, a trailing stop, a fade in the flow, a creator sale, a stale tape,
// or a time limit. See strategy.ts for the full rules and parameters.
//
// Dev-window check (kit's frozen 24 h tape, local replay): net PnL -0.18 SOL over
// 126 distinct coins and 166 round trips, max drawdown 2%, zero rejected orders.
// Every pilot baseline in the kit loses more on the same tape; the loss is mostly
// the round-trip fees, and the exits keep the drawdown small.
//
// Run: `node main.ts` (Node 22.18+; the grader runs exactly this). No dependencies,
// no network, no clock, no randomness — deterministic, so two runs agree byte for byte.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
