"""Drive the real RiskGauntlet: reject an unsafe config, accept the default.

Uses tests/conftest.py's committed AlgorithmImports stub (the same one the
126-test suite relies on) so config.py imports outside a QuantConnect project.
No mocks of the system under test: real Config, real RiskGauntlet.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent / "tests"))
import conftest  # noqa: F401  installs the AlgorithmImports stub

import config as c
from risk_gauntlet import RiskGauntlet, RiskGauntletError

mode = sys.argv[1] if len(sys.argv) > 1 else "safe"

if mode == "unsafe":
    cfg = c.Config(leverage=3.0)
    print(f"config: leverage={cfg.leverage} (cap is 2.0)")
    try:
        RiskGauntlet().validate(cfg)
    except RiskGauntletError as e:
        print(f"REJECTED -> {e}")
        sys.exit(1)
else:
    cfg = c.Config()
    print(
        f"config: max_drawdown_pct={cfg.max_drawdown_pct} "
        f"leverage={cfg.leverage} max_position_pct={cfg.max_position_pct}"
    )
    RiskGauntlet().validate(cfg)
    print("ACCEPTED -> all three caps satisfied, strategy may load")
