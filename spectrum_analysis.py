"""Plot and locate peaks in exported UV-Vis and PXRD spectra (CSV)."""
import argparse
import csv
from pathlib import Path

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
from scipy.signal import find_peaks


def read_spectrum(path):
    """Read a header row followed by two numeric columns, x and signal."""
    with open(path, encoding='utf-8-sig', newline='') as file:
        reader = csv.reader(file)
        header = next(reader, None)
        if not header or len(header) != 2:
            raise ValueError('Expected a header with two CSV columns.')
        rows = []
        for line, row in enumerate(reader, 2):
            if not row or all(not cell.strip() for cell in row):
                continue
            if len(row) != 2:
                raise ValueError(f'Line {line}: expected two columns.')
            try:
                rows.append([float(cell) for cell in row])
            except ValueError as exc:
                raise ValueError(f'Line {line}: non-numeric data.') from exc
    data = np.asarray(rows, dtype=float)
    if len(rows) < 3 or not np.isfinite(data).all():
        raise ValueError('Expected at least three finite data points.')
    data = data[np.argsort(data[:, 0])]
    if np.any(np.diff(data[:, 0]) <= 0):
        raise ValueError('x values must be unique.')
    return data[:, 0], data[:, 1]


def analyze(x, y, prominence, normalize=False):
    """Find local maxima using prominence in plotted signal units."""
    if normalize:
        low, high = float(y.min()), float(y.max())
        if high == low:
            raise ValueError('Cannot normalize a constant signal.')
        y = (y - low) / (high - low)
    peaks, properties = find_peaks(y, prominence=prominence)
    return y, peaks, properties['prominences']


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv_file', type=Path)
    parser.add_argument('--kind', choices=['uvvis', 'pxrd'], required=True)
    parser.add_argument('--prominence', type=float, required=True,
                        help='Minimum peak prominence in plotted signal units')
    parser.add_argument('--normalize', action='store_true', help='Scale signal to 0–1')
    parser.add_argument('--output', type=Path, default=Path('results'))
    args = parser.parse_args()
    try:
        if not np.isfinite(args.prominence) or args.prominence <= 0:
            raise ValueError('Prominence must be finite and positive.')
        x, raw_y = read_spectrum(args.csv_file)
        y, peaks, prominence = analyze(x, raw_y, args.prominence, args.normalize)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    args.output.mkdir(parents=True, exist_ok=True)
    xlabel = 'Wavelength (nm)' if args.kind == 'uvvis' else r'2$\theta$ (deg)'
    ylabel = 'Absorbance' if args.kind == 'uvvis' else 'Intensity (input units)'
    if args.normalize:
        ylabel = 'Normalized signal (0–1)'
    fig, ax = plt.subplots(figsize=(7, 4.5), layout='constrained')
    ax.plot(x, y, linewidth=1.3)
    ax.scatter(x[peaks], y[peaks], marker='x', label='Detected peaks')
    ax.set(xlabel=xlabel, ylabel=ylabel)
    if len(peaks):
        ax.legend(frameon=False)
    fig.savefig(args.output / 'spectrum.png', dpi=300)
    plt.close(fig)
    with (args.output / 'peaks.csv').open('w', newline='', encoding='utf-8') as file:
        writer = csv.writer(file)
        writer.writerow(['wavelength_nm' if args.kind == 'uvvis' else 'two_theta_deg',
                         'raw_signal', 'plotted_signal', 'prominence'])
        writer.writerows(zip(x[peaks], raw_y[peaks], y[peaks], prominence))
    print(f'{len(peaks)} peaks detected. Results written to {args.output}')


if __name__ == '__main__':
    main()
