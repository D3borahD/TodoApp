import {StatusKey} from './status.model';

export interface SearchParametersForm {
  label: string ;
  startDate: Date | null;
  endDate: Date | null;
  status: StatusKey | string | null;
  projectTypeId: number | null;

  pageSize: number | null;
  pageNumber: number | null;
}
