import {inject, Service} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {Observable} from 'rxjs';
import {IStep} from '../models/step.model';
import {StepFormComponent} from '../../component/projects/project-detail/step-form/step-form.component';
import {StepDialogData} from '../models/stepForm';

@Service()
export class StepDialogService {
  private readonly dialog = inject(MatDialog);

  openCreate(): Observable<IStep | undefined> {
    return this.open({ mode: 'create' });
  }

  openEdit(step: IStep): Observable<IStep | undefined> {
    return this.open({ mode: 'edit', step });
  }

  private open(data: StepDialogData): Observable<IStep | undefined> {
    return this.dialog
      .open<StepFormComponent, StepDialogData, IStep>(StepFormComponent,
        { data,
          height: 'auto',
          width: '500px'
        })
      .afterClosed();
  }
}
