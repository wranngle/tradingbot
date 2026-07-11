# gauntlet.tape — real RiskGauntlet reject-then-accept (no mocks)
# House conventions per auto_demo/demo/render-hero.sh + cassette.tape.

Output gauntlet-raw.gif

Set FontSize 18
Set Width 1200
Set Height 720
Set Padding 20
Set Theme "Catppuccin Frappe"
Set WaitTimeout 60s

Type "python3 demo_gauntlet.py unsafe"
Sleep 800ms
Enter
Wait+Screen /REJECTED/
Sleep 2.5s

Type "python3 demo_gauntlet.py safe"
Sleep 800ms
Enter
Wait+Screen /ACCEPTED/
Sleep 3.5s
