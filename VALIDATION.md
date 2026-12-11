# Validation notes for v0.3.0

## Reproducible numerical checks

Run `node test_analysis.cjs`. The 65 checks were run successfully using Node.js 22. Tests include invalid inputs, synthetic peak detection, interpolation and calculations. Examples below are illustrative, not measurements.

| Input | Reference result |
|---|---|
| DOSY: D = 1e-10 m²/s, T = 298.15 K, η = 1 mPa·s | r ≈ 2.183820675 nm |
| Absorbance 0.5, path 1 cm, concentration 0.01 mM | ε = 50,000 L mol⁻¹ cm⁻¹ |
| 2θ = 60°, λ = 1.5406 Å | d = 1.5406 Å |
| 10 µmol ligand, 1 eq precursor, MW 233.04, 100% purity | precursor 2.3304 mg |
| 10 µmol ligand, 20 eq modulator, MW 60.05, 100% purity | modulator 12.01 mg |
| TGA: 100%, 90%, 70% at 0, 10, 30 °C | DTG = 1 pp/°C at all points |

## Browser smoke checks performed

Chromium test page with the HTML loaded directly: NMR synthetic example and eight peaks across two spectra, reversed ppm axis, NMR CSV, TGA/DTG rendering and DTG CSV, ten calculator forms, DOSY and MOF reference results, rejection of zero diffusion coefficient. No page errors were observed in these checks. Direct file navigation was blocked in the testing environment. Live GitHub Pages, all browser/device combinations and real instrument inputs have not been independently verified for this release.

## Experimental validation checklist (not yet performed)

- [ ] Compare an authorized UV-Vis or PXRD file against instrument software, including x-axis and peak positions.
- [ ] Compare processed NMR peak positions against the original instrument export.
- [ ] Compare TGA and DTG curves against independent calculations, using the same units, baseline and smoothing choices.
- [ ] Confirm DOSY viscosity and temperature values, and compare the radius against an independent calculation.
- [ ] Check solution and synthesis calculations manually, including formula weights and purity.
- [ ] Record software version, settings, numerical differences and known limitations.

Only publish data for which you have permission. Tests with synthetic examples cannot establish experimental accuracy.
