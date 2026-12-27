import {StatusKey} from './status.model';
import {IProjectType} from './projectType.model';

export interface IProject {
  id: number;
  label: string
  description: string;
  startDate: Date;
  endDate?: Date;
  status: StatusKey;
  projectType: IProjectType;
  stepCount: number;
  activeStepsCount: number;
}
