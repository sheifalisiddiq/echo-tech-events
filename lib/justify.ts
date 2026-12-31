export type Justified = { share: number; perRow: number };

/**
 * Splits items (width / height ratios) into `rowCount` full-width rows, keeping their order and making
 * the rows as even in height as possible.
 */
export function justify(ratios: number[], rowCount: number): Justified[] {
  const n = ratios.length;
  if (!n) return [];
  const sums = [0];
  for (const r of ratios) sums.push(sums[sums.length - 1] + r);
  const total = sums[n];
  const rows = Math.min(n, Math.max(1, Math.floor(rowCount)));
  const ideal = total / rows;

  // best[k][i]: least squared deviation when the first i items fill k rows; from[k][i]: where row k starts.
  const best = Array.from({ length: rows + 1 }, () => new Array<number>(n + 1).fill(Infinity));
  const from = Array.from({ length: rows + 1 }, () => new Array<number>(n + 1).fill(0));
  best[0][0] = 0;
  for (let k = 1; k <= rows; k++) {
    for (let i = k; i <= n; i++) {
      for (let j = k - 1; j < i; j++) {
        const cost = best[k - 1][j] + (sums[i] - sums[j] - ideal) ** 2;
        if (cost < best[k][i]) {
          best[k][i] = cost;
          from[k][i] = j;
        }
      }
    }
  }

  const out = new Array<Justified>(n);
  for (let k = rows, end = n; k > 0; k--) {
    const start = from[k][end];
    for (let i = start; i < end; i++) out[i] = { share: ratios[i] / (sums[end] - sums[start]), perRow: end - start };
    end = start;
  }
  return out;
}
