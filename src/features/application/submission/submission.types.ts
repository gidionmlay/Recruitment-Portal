import type {
  ApplicationFlowState,
  DataEntryStepIndex,
  NormalizedApplicationPayload,
} from '../application.types';

export interface Declarations {
  voluntary: boolean;
  accurate: boolean;
  privacy: boolean;
}
export interface SubmissionRequest {
  application: NormalizedApplicationPayload;
  declarations: {
    voluntary: true;
    accurate: true;
    privacy: true;
    noticeVersion: string;
  };
}
export interface AcceptedReceipt {
  source: 'mock' | 'production';
  reference: string;
  receivedAt: string;
  primaryRoleSlug: NormalizedApplicationPayload['opportunity']['primaryRoleSlug'];
  status: 'received';
}
export interface SubmissionIssue {
  field: string;
  message: string;
  step: DataEntryStepIndex | 6;
}
export type SubmissionResult =
  | { status: 'accepted'; receipt: AcceptedReceipt }
  | { status: 'validation-error'; issues: SubmissionIssue[] }
  | {
      status: 'rejected';
      reason: 'network-not-sent' | 'declined' | 'unavailable';
    }
  | { status: 'uncertain' }
  | { status: 'recruitment-closed' };
export type SubmissionState =
  { status: 'idle' | 'validating' | 'submitting' } | SubmissionResult;
export interface SubmissionService {
  source: 'mock' | 'production';
  submit(
    request: SubmissionRequest,
    idempotencyKey: string,
  ): Promise<SubmissionResult>;
}
export type MockScenario =
  | 'accepted'
  | 'delayed'
  | 'validation-error'
  | 'network-error'
  | 'uncertain'
  | 'recruitment-closed'
  | 'rejected'
  | 'unexpected';
export type SubmissionValidation =
  | { success: true; request: SubmissionRequest }
  | { success: false; issues: SubmissionIssue[] };
export type Draft = ApplicationFlowState;
