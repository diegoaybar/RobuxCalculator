# Robux Tax Calculator

See how many Robux you get after Roblox's 30% fee, or what to charge to receive an exact amount.

**[Open the calculator](https://diegoaybar.github.io/RobuxCalculator/)**

![Screenshot](assets/images/example.png)

## Features
- **Two-way:** type a sale price to see your payout, or type the payout you want to see what to charge
- **Exact:** uses whole-number math with Roblox's round-down rule, so results are never off by one
- **Breakdown** of price, fee and payout, with thousands separators as you type
- Works on phones (number keypad), with keyboards and with screen readers
- No frameworks, no build step, no external requests

## Development
Open `index.html` in a browser. To run the tests (Node 18+):

```bash
node --test tests/calculator.test.js
```

When you change `css/style.css` or `javascript/calculator.js`, bump the `?v=` number in `index.html`. Otherwise browsers can mix a cached old file with the new page.

## Related Open-Source Library
- [`robux-tax-and-devex-math`](https://www.npmjs.com/package/robux-tax-and-devex-math) (MIT, [PyPI](https://pypi.org/project/robux-tax-and-devex-math/)) — zero-dependency Node/TypeScript & Python CLI for exact 30% Marketplace fee integer math, +25% web Gift Card bonus tiers, and 2027 DevEx rates (`$0.0038` / `$0.0054`). Interactive reference: [BloxPayout 3-in-1 Robux Calculator](https://bloxpayout.com/tools/robux-calculator).

Built by [Diego Aybar](https://github.com/diegoaybar). Not affiliated with Roblox.
