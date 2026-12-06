import {StatusKey} from './status.model';
import {IStep} from './step.model';

export interface StepForm {
  id?: string;
  label: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: StatusKey;
  typeId: number | null;
  projectId: number;
}

export type StepDialogData =
  | { mode: 'create' }
  | { mode: 'edit'; step: IStep };
