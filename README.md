# Chemistry Data Analysis

A small open-source toolkit for plotting and exploring experimental chemistry spectra, particularly UV-Vis and powder X-ray diffraction (PXRD) data exported from instruments. The project is in early development.

## Browser app

Open `index.html` in a modern web browser, or use the GitHub Pages site after it is enabled for this repository. No Python installation or external JavaScript dependencies are needed for the browser version.

![Browser app showing synthetic UV-Vis spectra](chemistry-analyzer-preview.png)

1. Choose UV-Vis or PXRD.
2. Load the synthetic example or select up to eight two-column CSV, TXT, TSV or XY files from the same measurement type.
3. Set the peak-prominence threshold and optionally normalize each spectrum to 0–1. Click **Analyze spectra** after changing settings.
4. Compare spectra, inspect peak positions and export a PNG (2400 × 1440 pixels), vector SVG or peak CSV.

Files are processed locally in the browser; the app itself does not upload files or send analytics. Each input must have 3–100,000 unique x values, two numeric columns, an optional simple header, and decimal points rather than decimal commas. Comma, tab, semicolon and whitespace separators are supported. Maximum file size is 8 MB. Instrument metadata blocks and proprietary binary formats must be removed or converted first.

The reported maximum position is the first maximum of the first loaded spectrum, not necessarily a fitted peak. Peak prominence is calculated relative to the higher of the two surrounding minima, bounded by higher peaks or the spectrum endpoints. Flat-topped local maxima use the middle sample (rounded down). Endpoints are not treated as peaks. The threshold uses raw or normalized signal units according to the setting. All example data and screenshots are synthetic, not experimental results.

## Tests

Run `node test_analysis.cjs` with Node.js 18 or later to check parsing, peak detection, plateau handling, normalization, malformed inputs and synthetic examples. No npm dependencies are needed. Browser smoke checks were performed in Chromium for the two demo modes, file import, normalization, invalid data and all three export formats.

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

- Test against diverse instrument exports and real, shareable measurements.
- Extend file-format support and add NMR/TGA tools.
- Improve accessibility and add additional regression tests.
- Collect feedback from actual users; issues and pull requests are welcome.

## License

MIT, as specified in the repository's LICENSE file.
