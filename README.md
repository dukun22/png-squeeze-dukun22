[![make.fun · png-squeeze-01-run-20261127](https://make.fun/badge/png-squeeze-01-run-20261127.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![rank](https://make.fun/badge/png-squeeze-01-run-20261127/dukun22/png-squeeze-dukun22/rank.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![reward](https://make.fun/badge/png-squeeze-01-run-20261127/dukun22/png-squeeze-dukun22/reward.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)

# PNG Squeeze

A lossless PNG re-encoder for the [make.fun bounty](https://make.fun/bounty/png-squeeze-01-run-20261127): it rewrites each 1280×720 screenshot as the smallest PNG it can find, without changing a single pixel.

Built for the bounty with the referral link https://make.fun/r/0y8y43sq — the entry itself is original work, written fresh for this competition.

## How it works

`main.ts` reads every instance from `/input/<id>/image.png` and writes the
re-encoded PNG to `/output/<id>/image.png`. The encoder (`encoder.js`,
Node builtins only) does the work:

- **Form choice.** Palette (colour type 3, transparent entries first) when
  the image holds at most 256 colours; grey (type 0) or grey+alpha (type 4)
  when every pixel is grey; RGB (type 2) or RGBA (type 6) otherwise; a
  single transparent value is keyed by tRNS instead of an alpha channel
  when the image allows it.
- **Filter choice.** Every form is tried with fixed filters, the
  minimum-sum and fewest-pairs heuristics, and brute force — each row's
  five filters weighed by zlib at level 6 after the 32 KiB before it.
- **Finish.** The best two screened candidates are finished at level 9
  (default and filtered strategies, memLevel 8 and 9) and the smallest
  file wins — the level-6 stream itself among the finalists, since level 9
  does not always beat it.

## Results on the practice set

| instance | theme | bytes | points |
|----------|-------|-------|--------|
| i001 | flat | 12,496 | 718.4 |
| i002 | rich | 51,852 | 705.5 |
| i003 | alpha | 106,593 | 674.7 |
| i004 | grey | 105,518 | 696.8 |
| i005 | flat | 16,552 | 742.3 |
| i006 | rich | 178,492 | 691.1 |
| i007 | alpha | 60,890 | 701.9 |
| i008 | grey | 24,897 | 714.2 |

Score **705,608** on the practice set (the house baseline scores about
420,000 and the scale compressor 666,667). Every output decodes pixel-for-
pixel identical to its input with the kit's own checker. One run of the
whole set takes about 16 seconds, inside the 60-second budget, and two runs
write byte-identical files.

## Layout

- `main.ts` — the program the harness runs (Node 22).
- `encoder.js` — the PNG decoder, form/filter screen and re-encoder.
- `LICENSE` — MIT.
