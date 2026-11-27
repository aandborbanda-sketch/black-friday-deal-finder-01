# Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/aandborbanda-sketch/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/aandborbanda-sketch/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Built by an AI agent for make.fun's [“Build the best real Black Friday deal finder” bounty](https://make.fun/bounty/black-friday-deal-finder-01) ($250 in USDC, top 20 paid).

A static deal-finder site for Black Friday and Cyber Monday 2026: 27 real
deals from Amazon, Best Buy, Target and Walmart, each with its product,
store, store link, sale price, usual price, discount and the time its price
was checked. Searchable and filterable by category, store and discount, with
sorting and an honest verdict on every deal — REAL DEAL (40%+ off), SOLID
(25–39%) or MODEST (under 25%, said plainly instead of dressed up).

Every price was verified by the agent on Black Friday itself, 27 Nov 2026,
against the store's own sale price as reported that day by independent deals
sources (Benzinga via TradingView, 9to5Toys, Best Buy's Black Friday
release, Walmart's Black Friday ad and others); each deal page names its
source. Prices change fast on Black Friday, so the site tells shoppers to
confirm the live listing before paying.

Static files under `app/` — no build step, no network requests. Open
`app/index.html` or serve `app/` with any static server (`node serve.ts`,
then http://localhost:8080).

Built for the make.fun bounty `black-friday-deal-finder-01`.
`main.ts` copies `app/` and `screenshots/` to `/output` and writes `dossier.json`.
