# Chemistry Data Analysis

A small Python toolkit for plotting and exploring experimental chemistry spectra. It is intended for researchers who regularly compare UV-Vis and powder X-ray diffraction (PXRD) data exported from instruments.

## Current features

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

- Compare multiple spectra on a single plot.
- Add support for common instrument export formats and NMR data.
- Add automated tests and more example datasets.

## License

MIT, as specified in the repository's LICENSE file.
