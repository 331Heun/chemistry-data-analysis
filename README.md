# Chemistry Data Analysis

A small open-source browser and Python toolkit for experimental chemistry. Version 0.2.0 adds thermogravimetric analysis, solution and reaction calculations, and stacked PXRD traces.

**[Open the browser app](https://331heun.github.io/chemistry-data-analysis/)**, or open `index.html` locally in a modern browser. No external JavaScript dependencies, accounts or data uploads are required. The app processes files in memory on the user's device.

## UV-Vis and PXRD

- Import up to eight two-column CSV, TXT, TSV or XY files of one measurement type.
- Compare spectra, normalize to 0–1, adjust peak prominence, and mark peaks.
- For PXRD, set a nonnegative vertical offset per trace; zero gives an overlay. The offset is applied only to drawing coordinates, including markers, not to the peak analysis or exported numeric peak data.
- Export a 2400 × 1440 PNG, vector SVG or peak CSV.

![Synthetic PXRD example with vertical offsets](preview-pxrd.png)

Use **Load synthetic example** to explore the controls. Switching the measurement type clears previously loaded spectra to prevent accidental relabeling. A peak is a local maximum excluding endpoints; prominence is measured relative to the higher of the surrounding minima bounded by higher peaks or endpoints. The reported maximum is the first maximum of the first trace, not a fitted peak.

## TGA

Select the TGA tab and import temperature (°C) versus remaining mass, or load the built-in synthetic example. A standalone sample is provided as `example_tga.csv` (synthetic, in mass percent). Select the correct mass unit before interpreting results.

- **Mass (%)**: use supplied percent values unchanged.
- **Mass (mg)**: convert each point to 100 × mass / first recorded mass.
- Report initial and final recorded remaining mass, total loss and interval loss in percentage points (pp). For example, 100% to 70% gives a loss of 30 pp. If the first supplied percentage is not 100%, losses are differences of supplied percentages, not percentages relative to that initial value.
- T5 and T10 are the first downward crossings 5 and 10 percentage points below the first recorded mass, respectively. Crossings and interval endpoints use linear interpolation between measured samples. No extrapolation; missing crossings and out-of-range intervals display N/A and export as blank cells.
- Compare up to eight traces; export PNG, SVG and summary CSV.

![Synthetic TGA example](preview-tga.png)

Use a single heating segment with unique temperatures. Data are sorted by temperature. Do not combine heating/cooling cycles or time-series with duplicate temperatures. The final recorded value is not necessarily the fully decomposed residue; T5/T10 are operational thresholds, not fitted decomposition onset temperatures. The app does not perform DTG, buoyancy correction or kinetic modeling.

## Chemistry calculators

| Calculator | Inputs and result |
|---|---|
| Prepare a solution | concentration (mM), final volume (mL), molar mass (g/mol), purity (%); required mass (mg) |
| Calculate concentration | mass (mg), final volume (mL), molar mass, purity; concentration (mM) |
| Dilute a stock solution | stock and target (mM), final volume (mL); aliquot (µL) and nominal solvent volume |
| Reagent equivalents | reference amount (µmol), equivalents, molar mass, purity; amount (µmol) and mass (mg) |
| Stock aliquot | required amount (µmol), stock concentration (mM); volume (µL) |
| Isolated reaction yield | product mass, molar mass, limiting reagent (µmol), product/reagent molar ratio and purity; yield (%) |

![Calculator interface with illustrative values](preview-calculators.png)

Purity means mass fraction of the intended compound. Use the actual formula weight including hydration, solvation and counterions as appropriate. For dilution, make up to the final volume; nominal solvent volume is the arithmetic difference and assumes additive volumes. A yield above 100% is flagged for review rather than silently clipped. The calculations do not model equilibrium, activity or volume contraction.

## Browser inputs and limitations

Use exactly two numeric columns, optional simple header, decimal points (not decimal commas), 3–100,000 unique x values and at most 8 MB per file. Comma, tab, semicolon and whitespace separators are accepted. Convert proprietary formats and remove instrument metadata blocks first. All included data and screenshots are synthetic or illustrative, not experimental results. Peak detection does not correct baselines, fit peaks, identify crystal phases or assign NMR signals. Check output against instrument data and independent calculations before scientific use.

## Tests

Run `node test_analysis.cjs` with Node.js 18 or later. The suite contains 40 checks (14 existing and 26 new) covering parsing, peak detection, normalization, calculations, dilution errors, purity, offset validation and TGA interpolation and mass loss. Chromium smoke checks used the HTML loaded into a test page, covering demo modes, PXRD offset invariance of the peak table, file import, all six graph/table export buttons, calculator validation and mobile layout. Real instrument datasets have not yet been validated. The Python CLI remains unchanged in this release.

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
- Add NMR analysis and further instrument-format support.
- Consider DTG and additional accessibility improvements.
- Collect genuine feedback and bug reports through GitHub Issues.

## License

MIT, as specified in the repository's LICENSE file.
