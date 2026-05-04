/**
 * Matches CSS-like hex colors: `#RGB`, `#RGBA`, `#RRGGBB`, or `#RRGGBBAA` (case-insensitive).
 */
/** Modules where the "data before" section should be completely hidden. */
export const AUDIT_HIDE_DATA_BEFORE_MODULES: ReadonlySet<string> = new Set([
  "feedback",
]);

export const AUDIT_HEX_COLOR_REGEX =
  /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

/**
 * True when `s` is only a hex color string (after trim), e.g. `#f44336`.
 */
export function isAuditLogHexColorString(s: string): boolean {
  return AUDIT_HEX_COLOR_REGEX.test(s.trim());
}

/**
 * Stringifies a cell value for key/value audit tables; objects are JSON-encoded.
 */
export function formatAuditKeyValueCell(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "object") {
    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

/** Remove these keys from the object at `parentKey` (when that value is a plain object). */
export type AuditLogNestedKeyRemoval = {
  parentKey: string;
  keys: readonly string[];
};

/**
 * How to trim an audit payload object for a given `module` before rendering key/value tables.
 * Register entries in {@link auditLogDataDisplayFiltersByModule}.
 */
export type AuditLogDataDisplayFilterRule = {
  excludeTopLevelKeys: readonly string[];
  nestedKeyRemovals?: readonly AuditLogNestedKeyRemoval[];
};

/**
 * Per-module rules for hiding keys in audit log detail (e.g. `data_after`).
 * Keys must match `SystemAuditLog.module`. Reuse the same rule for `data_before` by calling
 * {@link filterAuditLogDataObjectForDisplay} with the same `module`.
 */
export const auditLogDataDisplayFiltersByModule: Record<
  string,
  AuditLogDataDisplayFilterRule
> = {
  governorate_kpi: {
    excludeTopLevelKeys: [
      "created_by_id",
      "created_id",
      "id",
      "is_archived",
      "previous_version_id",
      "description_ar",
      "description_en",
    ],
    nestedKeyRemovals: [{ parentKey: "description", keys: ["ar", "en"] }],
  },
  kpi: {
    excludeTopLevelKeys: ["description_ar", "description_en"],
    nestedKeyRemovals: [{ parentKey: "description", keys: ["ar", "en"] }],
  },
  section: {
    excludeTopLevelKeys: ["parent_id"],
  },
  topic: {
    excludeTopLevelKeys: ["parent_id"],
  },
  folder: {
    excludeTopLevelKeys: ["parent_id"],
  },
  dashboard: {
    excludeTopLevelKeys: [
      "object_id",
      "superset_dashboard_id_ar",
      "superset_dashboard_id_en",
    ],
  },
  calendar_events: {
    excludeTopLevelKeys: ["section_id", "topic_id"],
  },
  kpi_with_trends: {
    excludeTopLevelKeys: [
      "created_by_id",
      "description_ar",
      "description_en",
      "id",
      "is_archived",
      "last_cached_at",
      "max_cached_trend_points",
      "cache_refresh_interval_hours",
      "previous_version_id",
      "version_number",
    ],
    nestedKeyRemovals: [{ parentKey: "description", keys: ["ar", "en"] }],
  },
};

function applyAuditLogDataDisplayFilter(
  obj: Record<string, unknown>,
  rule: AuditLogDataDisplayFilterRule,
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...obj };
  for (const key of rule.excludeTopLevelKeys) {
    delete out[key];
  }
  if (rule.nestedKeyRemovals?.length) {
    for (const { parentKey, keys } of rule.nestedKeyRemovals) {
      const parent = out[parentKey];
      if (parent && typeof parent === "object" && !Array.isArray(parent)) {
        const child = { ...(parent as Record<string, unknown>) };
        for (const k of keys) {
          delete child[k];
        }
        if (Object.keys(child).length === 0) {
          delete out[parentKey];
        } else {
          out[parentKey] = child;
        }
      }
    }
  }
  return out;
}

/**
 * Applies {@link auditLogDataDisplayFiltersByModule} for `module` when a rule exists;
 * otherwise returns `obj` unchanged.
 */
export function filterAuditLogDataObjectForDisplay(
  obj: Record<string, unknown> | null | undefined,
  module: string | undefined,
): Record<string, unknown> | undefined {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return undefined;
  const rule = module ? auditLogDataDisplayFiltersByModule[module] : undefined;
  if (!rule) return obj;
  return applyAuditLogDataDisplayFilter(obj, rule);
}

/**
 * Builds sorted rows of key / display-value for a plain object.
 */
export function getSortedObjectKeyValueRows({
  obj,
  formatValue,
}: {
  obj: Record<string, unknown> | null | undefined;
  formatValue: (value: unknown) => string;
}): { key: string; value: string }[] {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return [];
  return Object.keys(obj)
    .sort()
    .map((key) => ({ key, value: formatValue(obj[key]) }));
}
