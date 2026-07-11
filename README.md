# tradingbot

> a quantConnect equities algorithm combining technical indicators and Kelly position sizing.

[![CI](https://github.com/wranngle/tradingbot/actions/workflows/ci.yml/badge.svg)](https://github.com/wranngle/tradingbot/actions/workflows/ci.yml) [![License](https://img.shields.io/github/license/wranngle/tradingbot?color=A371F7)](./LICENSE) ![Status](https://img.shields.io/badge/status-active-brightgreen.svg)

> [!NOTE]
> Active personal project. Used in my own workflow. Issues triaged on a personal-time cadence.

## Quick start

```bash
git clone https://github.com/wranngle/tradingbot.git
cd tradingbot
pip install pytest && pytest
```

This runs the local decision-logic and price-math test suite against a
QuantConnect stub, no QuantConnect account required. Running the full
algorithm needs a QuantConnect project; see Usage below.

## What it does

A risk-first algorithmic trading lab. Strategies move through explicit
**lifecycle stages** (`local → paper → live`) and must clear a pre-flight
**risk gauntlet**: drawdown cap, leverage cap, position concentration cap,
before any backtest or deployment runs. The point of this repo is not to
maximize returns; it is to make unsafe configurations unrunnable.

## Risk gauntlet

Every algorithm load is gated by a pre-flight check that validates the
strategy config against three hardcoded caps:

- **Max drawdown**: refuse if `config.max_drawdown_pct > 0.30`.
- **Leverage**: refuse if `config.leverage > 2.0`.
- **Position concentration**: refuse if `config.max_position_pct > 0.20`.

Violations raise `RiskGauntletError(cap_name, actual, allowed)` before any
order, indicator, or universe selection is touched. The cap values are
deliberately hardcoded in the gauntlet: the gauntlet is the boundary, not a
preference.

## Lifecycle stages

Strategies are tagged with a `stage` in `strategy.yaml`:

| Stage | Notional cap | Purpose |
|---|---|---|
| `local` | configured `notional_cap` is currently 1000; no live broker connection | Develop logic, run pytest, replay black-swan fixtures. |
| `paper` | exchange paper account | Forward-test against live market data, no real money. |
| `live` | per-strategy `notional_cap` | Promoted only when paper-stage promotion criteria are met. |

Promotion is not automatic. The strategy YAML records the criteria; the
operator decides when to flip the stage. No strategy in this repo has been
promoted past `local`.

## Usage

This project expects QuantConnect's `AlgorithmImports` runtime. It is not a
standalone script.

1. Create a QuantConnect project in the dashboard or with the `lean` CLI.
2. Copy these Python files into the project root.
3. Edit `config.py` for dates, cash, universe, and strategy flags.
4. Run the backtest.

## License

See [LICENSE](./LICENSE).
