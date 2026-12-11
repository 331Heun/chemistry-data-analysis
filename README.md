# Chemistry Data Analysis

A small open-source browser and Python toolkit for experimental chemistry. Version 0.3.0 adds processed 1D NMR visualization, DTG, and calculators for DOSY radius, MOF reagent planning, molar absorptivity and d-spacing.

**[Open the browser app](https://331heun.github.io/chemistry-data-analysis/)**, or open `index.html` locally in a modern browser. No external JavaScript dependencies, accounts or data uploads are required. The app processes files in memory on the user's device.

## UV-Vis, PXRD and NMR

- Import up to eight two-column CSV, TXT, TSV or XY files of one measurement type.
- Compare spectra, normalize to 0–1, adjust peak prominence, and mark peaks.
- For PXRD or NMR, set a nonnegative vertical offset per trace; zero gives an overlay. The offset is applied only to drawing coordinates, including markers, not to the peak analysis or exported numeric peak data.
- Export a 2400 × 1440 PNG, vector SVG or peak CSV.

![Synthetic PXRD example with vertical offsets](preview-pxrd.png)

Use **Load synthetic example** to explore the controls. Switching the measurement type clears previously loaded spectra to prevent accidental relabeling. A peak is a local maximum excluding endpoints; prominence is measured relative to the higher of the surrounding minima bounded by higher peaks or endpoints. The reported maximum is the first maximum of the first trace, not a fitted peak.

## Processed 1D NMR

Select **NMR** in the spectrum tab. Import chemical shift (ppm) and intensity (arbitrary units) as two columns, or load the synthetic example. Up to eight traces can be overlaid or offset vertically. The x axis decreases from left to right, as is conventional for NMR; peak CSV retains numeric chemical shifts. Peak finding detects positive local maxima, not multiplets or assignments. This is for processed, phased spectra only; no FID processing, Fourier transform, integration, baseline correction, referencing or DOSY fitting is provided.

![Synthetic NMR example](preview-nmr.png)

## TGA

Select the TGA tab and import temperature (°C) versus remaining mass, or load the built-in synthetic example. A standalone sample is provided as `example_tga.csv` (synthetic, in mass percent). Select the correct mass unit before interpreting results.

- **Mass (%)**: use supplied percent values unchanged.
- **Mass (mg)**: convert each point to 100 × mass / first recorded mass.
- Report initial and final recorded remaining mass, total loss and interval loss in percentage points (pp). For example, 100% to 70% gives a loss of 30 pp. If the first supplied percentage is not 100%, losses are differences of supplied percentages, not percentages relative to that initial value.
- T5 and T10 are the first downward crossings 5 and 10 percentage points below the first recorded mass, respectively. Crossings and interval endpoints use linear interpolation between measured samples. No extrapolation; missing crossings and out-of-range intervals display N/A and export as blank cells.
- Compare up to eight traces; export PNG, SVG and summary CSV.

![Synthetic TGA example](preview-tga.png)

Use a single heating segment with unique temperatures. Data are sorted by temperature. Do not combine heating/cooling cycles or time-series with duplicate temperatures. The final recorded value is not necessarily the fully decomposed residue; T5/T10 are operational thresholds, not fitted decomposition onset temperatures. The app does not perform buoyancy correction or kinetic modeling.

## DTG

TGA analysis also draws the negative mass derivative, −dm/dT, in percentage points per °C. Positive values indicate loss. Interior points use a three-point derivative accounting for unequal temperature spacing; endpoints use one-sided first differences. DTG is unsmoothed and can amplify noise. No kinetic parameters or decomposition assignments are inferred. Export SVG or a CSV of every derivative point.

![Synthetic TGA and DTG example](preview-dtg.png)

## Chemistry calculators

| Calculator | Inputs and result |
|---|---|
| Prepare a solution | concentration (mM), final volume (mL), molar mass (g/mol), purity (%); required mass (mg) |
| Calculate concentration | mass (mg), final volume (mL), molar mass, purity; concentration (mM) |
| Dilute a stock solution | stock and target (mM), final volume (mL); aliquot (µL) and nominal solvent volume |
| Reagent equivalents | reference amount (µmol), equivalents, molar mass, purity; amount (µmol) and mass (mg) |
| Stock aliquot | required amount (µmol), stock concentration (mM); volume (µL) |
| Isolated reaction yield | product mass, molar mass, limiting reagent (µmol), product/reagent molar ratio and purity; yield (%) |
| DOSY radius | D (m²/s), T (K), dynamic viscosity (mPa·s); radius and diameter (nm) from Stokes–Einstein |
| Molar absorptivity | absorbance, path length (cm), concentration (mM); ε (L mol⁻¹ cm⁻¹) |
| PXRD d-spacing | measured 2θ (degrees) and radiation wavelength (Å); first-order d-spacing (Å) |
| MOF reagent planning | ligand amount (µmol), precursor and modulator equivalents, molar masses and purities; required amounts and masses |

![Calculator interface with illustrative values](preview-calculators.png)

Purity means mass fraction of the intended compound. Use the actual formula weight including hydration, solvation and counterions as appropriate. For dilution, make up to the final volume; nominal solvent volume is the arithmetic difference and assumes additive volumes. A yield above 100% is flagged for review rather than silently clipped. The calculations do not model equilibrium, activity or volume contraction.

DOSY uses r = kBT/(6πηD), with kB = 1.380649 × 10⁻²³ J/K. Enter solvent viscosity at the measurement temperature, not kinematic viscosity. The result is an equivalent hydrodynamic radius under the dilute spherical-particle approximation, not a direct cage size. Beer–Lambert uses ε = A/(lc), with concentration converted from mM to M. Bragg spacing uses d = λ/(2 sin θ) with θ equal to half the entered 2θ. MOF reagent planning calculates masses relative to ligand molecules; it does not predict framework composition or prescribe reaction conditions.

## Browser inputs and limitations

Use exactly two numeric columns, optional simple header, decimal points (not decimal commas), 3–100,000 unique x values and at most 8 MB per file. Comma, tab, semicolon and whitespace separators are accepted. Convert proprietary formats and remove instrument metadata blocks first. All included data and screenshots are synthetic or illustrative, not experimental results. Peak detection does not correct baselines, fit peaks, identify crystal phases or assign NMR signals. Check output against instrument data and independent calculations before scientific use.

## Tests

Run `node test_analysis.cjs` with Node.js 18 or later. The suite contains 65 checks (40 previous and 25 new) covering parsing, peak detection, normalization, calculations, dilution errors, purity, offset validation and TGA interpolation and mass loss. For v0.3.0, Chromium smoke checks loaded the HTML into a test page and covered NMR example peaks and reversed ppm axis, NMR CSV export, DTG rendering and CSV export, calculator outputs and invalid input. Direct file navigation was blocked by the test environment; live deployment has not been tested for this version. Real instrument datasets have not yet been validated. The Python CLI remains unchanged in this release.

## Python command-line tool

The original Python implementation remains available for scripted workflows.

### Current CLI features

- Read a two-column CSV file and sort the data by wavelength or diffraction angle.
- Plot UV-Vis absorbance or PXRD intensity and export a 300 dpi PNG.
- Detect local maxima with an adjustable peak-prominence threshold.
- Optionally normalize the signal to a 0–1 range.
- Export peak positions, signal values and prominences to CSV.

## Getting started

Python 3.10 or later is recommended. Install dependencies from the repository directory:

```bash
python -m pip install -r requirements.txt
```

Run the included synthetic UV-Vis example:

```bash
python spectrum_analysis.py example_uvvis.csv --kind uvvis --prominence 0.05 --output results
```

For PXRD, export your own two-column CSV with a header such as `two_theta_deg,intensity`. For example, to use a normalized prominence of 0.05:

```bash
python spectrum_analysis.py my_pxrd.csv --kind pxrd --normalize --prominence 0.05 --output pxrd_results
```

The output directory contains `spectrum.png` and `peaks.csv`. Each run overwrites files with those names in the selected directory. The example data are synthetic and do not represent an experimental sample.

## Input and limitations

Use comma-separated files with exactly two numeric columns and a header row. UV-Vis inputs should contain wavelength in nm and absorbance; PXRD inputs should contain 2-theta in degrees and intensity. Convert instrument-specific formats before running the script. Choose the peak-prominence threshold in the units of the plotted signal (raw units or normalized 0–1 units). Peak detection is exploratory: it does not perform baseline correction, peak fitting, phase identification or structural refinement. Inspect results and validate them against the original data before drawing scientific conclusions.

## Development plans

- Validate against shareable experimental measurements and independent software.
- Consider raw NMR data processing and additional instrument-format support.
- Consider smoothing options and additional accessibility improvements.
- Collect genuine feedback and bug reports through GitHub Issues.

## Contributing and validation

See [CONTRIBUTING.md](CONTRIBUTING.md) for a reproducible bug report and [VALIDATION.md](VALIDATION.md) for reference calculations and a practical validation checklist. Report issues via [GitHub Issues](https://github.com/331Heun/chemistry-data-analysis/issues). Do not share unpublished research data without permission. Run `node test_analysis.cjs` before submitting changes.

## License

MIT, as specified in the repository's LICENSE file.
