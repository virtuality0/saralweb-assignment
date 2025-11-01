/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  ranges.sort((a, b) => {
    return a[0] - b[0];
  });

  const result = ranges.reduce((acc, curr) => {
    if (acc.length === 0) {
      acc.push(curr);
    } else {
      const previousInterval = acc[acc.length - 1];
      if (curr[0] - previousInterval[1] <= threshold) {
        previousInterval[1] = Math.max(previousInterval[1], curr[1]);
      } else {
        acc.push(curr);
      }
    }
    return acc;
  }, []);

  return result;
};

module.exports = {
  mergeTimeRanges,
};
