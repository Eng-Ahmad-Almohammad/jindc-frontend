export type NotificationChannel = "in_app" | "email" | "sms" | "push";

export type NotificationType =
  | "workflow_submitted"
  | "workflow_ready_for_review"
  | "workflow_assigned"
  | "workflow_approved"
  | "workflow_rejected"
  | "workflow_cancelled"
  | "workflow_returned"
  | "workflow_status_change"
  | "feedback_received";

export interface NotificationItem {
  id: string;
  notification_type: NotificationType;
  title_en: string;
  title_ar: string;
  message_en: string;
  message_ar: string;
  channels: NotificationChannel[];
  sent_channels: NotificationChannel[];
  failed_channels: NotificationChannel[];
  is_read: boolean;
  read_at: string | null;
  sent_at: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface NotificationsListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NotificationItem[];
}

export interface MarkNotificationsReadRequest {
  notification_ids?: string[];
  mark_all?: boolean;
}

export interface MarkNotificationsReadResponse {
  updated: number;
}

export interface UnreadNotificationsCountResponse {
  count: number;
}


