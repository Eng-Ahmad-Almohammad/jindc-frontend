/**
 * Returns a localized label for a system audit log action chip.
 * Uses an exact match on `actionChips` when the whole string is a known action; otherwise
 * replaces known action tokens inside the string (longest keys first so e.g. `roles_assigned_to_user`
 * wins over `assigned`, and `submitted_to_workflow` over `submitted`). Tie-break: lexicographic key order.
 */
export function getLocalizedAuditLogActionChip(
  action: string,
  actionChips: Record<string, string>,
): string {
  const exact = actionChips[action];
  if (exact !== undefined) return exact;

  const keys = Object.keys(actionChips).sort(
    (a, b) => b.length - a.length || a.localeCompare(b),
  );
  let result = action;
  for (const key of keys) {
    const label = actionChips[key];
    if (!label || !result.includes(key)) continue;
    result = result.split(key).join(label);
  }
  return result;
}
