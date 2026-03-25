export type Workflow = {
  id: string;
  name_ar: string;
  name_en: string;
  active: boolean;
  version: number;
  created_at: string;
  updated_at: string;
};

export type WorkflowStep = {
  id: string;
  workflow: string;
  name_ar: string;
  name_en: string;
  is_initial: boolean;
  role: string;
  x_position: number;
  y_position: number;
  action_count: number;
  created_at: string;
  updated_at: string;
};

export type UpdateWorkflowStepBody = {
  workflow: string;
  step: string;
  required_days: number;
};

/** A workflow step execution that can be selected when reopening a completed instance. */
export type WorkflowReopenTargetStep = {
  id: string;
  step_name_en: string;
  step_name_ar: string;
  step_order: number;
  is_initial: boolean;
  status: string;
};

export type StepDeadlineConfig = {
  id: string;
  workflow: string;
  workflow_name_en: string;
  workflow_name_ar: string;
  step: string;
  step_name_en: string;
  step_name_ar: string;
  required_days: number;
  created_at: string;
  updated_at: string;
};
