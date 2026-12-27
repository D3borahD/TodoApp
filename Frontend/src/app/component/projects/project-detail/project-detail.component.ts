import {Component, inject, Signal} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {DatePipe, TitleCasePipe} from '@angular/common';
import {ProjectService} from '../../../core/services/project.service';
import {IProject} from '../../../core/models/project.model';
import {MatDialog} from '@angular/material/dialog';
import {StepService} from '../../../core/services/step.service';
import {ChipsComponent} from '../../../ui/components/chips/chips.component';
import {STATUS_COLOR_MAP, StatusKey} from '../../../core/models/status.model';
import {IStep} from '../../../core/models/step.model';
import {ProjectDialogService} from '../../../core/services/project-dialog.service';
import {StepFormComponent} from './step-form/step-form.component';
import {ButtonComponent} from '../../../ui/components/button/button.component';
import {MatCell, MatColumnDef, MatHeaderCell, MatRow, MatTable, MatTableModule} from '@angular/material/table';

@Component({
  selector: 'app-project-detail',
  imports: [
    TitleCasePipe,
    DatePipe,
    ChipsComponent,
    ButtonComponent,
    MatTable,
    MatColumnDef,
    MatCell,
    MatRow,
    MatHeaderCell,
    MatTableModule
  ],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {

  private readonly projectDialogService : ProjectDialogService = inject(ProjectDialogService);
  private readonly projectService: ProjectService = inject(ProjectService);
  private readonly stepService: StepService = inject(StepService);
  private readonly route: ActivatedRoute = inject(ActivatedRoute);
  private readonly dialog: MatDialog = inject(MatDialog);
  private readonly id :string = this.route.snapshot.params["id"];

  protected readonly statusColors = STATUS_COLOR_MAP;
  protected readonly project : Signal<IProject | null> = this.projectService.project;
  protected readonly steps = this.stepService.steps;
  displayedColumns: string[] = [ 'label', 'status', 'action'];

  constructor() {
    this.loadProject();
  }

  protected addStep():void {
    this.dialog.open(StepFormComponent,
      {
        height: 'auto',
        width: '500px',
        data: {
          projectId: this.project()?.id
        }
      })
  }

  protected getStatusColor(status: StatusKey): string {
     return this.statusColors[status];
  }

  protected updateStep$(projectId: number, step: IStep) {
    this.dialog.open(StepFormComponent,
      {
        height: 'auto',
        width: '500px',
        data: {
          projectId: projectId,
          step: step
        }
      })
  }

  protected deleteStep$(projectId: number, stepId: string): void {
    this.stepService.deleteStep$(projectId, stepId).subscribe()
  }

  protected updateProject$(project: IProject) {
    this.projectDialogService.openEdit(project).subscribe();
  }

  private loadProject(): void {
    this.projectService.getProjectById$(this.id).subscribe();
    this.stepService.getStepsByProjectId(this.id).subscribe();
  }
}
