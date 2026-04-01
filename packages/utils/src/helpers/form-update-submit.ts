/**
 * Returns true when the primary submit control should be disabled for a create/update flow.
 * For edit (PATCH) flows, pass `hasUnsavedChanges` from react-hook-form `isDirty` after
 * `reset(initialValues)`, or an equivalent comparison so reverting fields disables submit again.
 */
export function isUpdateSubmitDisabled({
  isEditMode,
  hasUnsavedChanges,
  isValid,
  isPending,
}: {
  isEditMode: boolean;
  hasUnsavedChanges: boolean;
  isValid: boolean;
  isPending: boolean;
}): boolean {
  return (
    isPending || !isValid || (isEditMode && !hasUnsavedChanges)
  );
}

/**
 * Compares two id lists as sets (order-independent), for checkbox / multi-select updates.
 */
export function areStringIdArraysEqualAsSets(
  a: readonly string[],
  b: readonly string[],
): boolean {
  if (a.length !== b.length) {
    return false;
  }
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((value, index) => value === sortedB[index]);
}
