/**
 * Simple double-progression helper.
 * Call with the target rep range, current load and reps completed per set.
 * The function only suggests an increase after every set reaches the upper end.
 */
export function suggestNextLoad({ currentLoad, repsCompleted, repMin = 8, repMax = 12, increment = 2.5 }) {
  const reps = repsCompleted.map(Number);
  if (!reps.length || reps.some((value) => !Number.isFinite(value) || value < 0)) {
    return { action: 'check-input', nextLoad: Number(currentLoad), message: 'Enter valid repetitions for each working set.' };
  }
  if (reps.some((value) => value < repMin)) {
    return { action: 'keep-load', nextLoad: Number(currentLoad), message: 'Keep the same load and build repetitions with consistent technique.' };
  }
  if (reps.every((value) => value >= repMax)) {
    return { action: 'increase-load', nextLoad: Number(currentLoad) + Number(increment), message: 'All sets reached the top of the range. Increase by the smallest practical amount.' };
  }
  return { action: 'keep-load', nextLoad: Number(currentLoad), message: 'Keep the same load and aim to add one or more total repetitions next time.' };
}
