export type WorkflowFilterStatus =
  | "published"
  | "draft"
  | "submitted"
  | "under_review"
  | "rejected";

export type WorkflowStatus =
  | "draft" //when Topic has no workflow instance or was returned to submitter
  | "submitted" // when waiting for claim
  | "active" // "paused" during review
  | "completed" // when published
  | "cancelled"; // when rejected
