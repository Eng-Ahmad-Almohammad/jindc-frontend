export type SupersetGuestToken = {
  token: string; // JWT token for Superset embedding
  expires_at: string; // ISO datetime (e.g., "2025-10-05T14:42:50.682781+03:00")
  dashboard_id: string; // Dashboard UUID (e.g., "2604c0b1-17c2-43b5-945a-016d02769c6e")
};
