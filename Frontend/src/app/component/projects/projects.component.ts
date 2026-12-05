import {ChangeDetectionStrategy, Component, inject, LOCALE_ID, signal, Signal} from '@angular/core';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MAT_DATE_LOCALE, MatNativeDateModule, MatOptionModule} from '@angular/material/core';
import { MatFormFieldModule} from '@angular/material/form-field';
import {registerLocaleData, TitleCasePipe} from '@angular/common';
import {
  MatDatepickerModule,
} from '@angular/material/datepicker';
import { MatInputModule} from '@angular/material/input';
import localeFr from '@angular/common/locales/fr';
import {ChipsComponent} from '../../ui/components/chips/chips.component';
import {
  MatCard,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatIcon} from '@angular/material/icon';
import {STATUS_COLOR_MAP, StatusKey} from '../../core/models/status.model';
import {toSignal} from '@angular/core/rxjs-interop';
import {IProject} from '../../core/models/project.model';
import {ProjectService} from '../../core/services/project.service';
import {ReferentialService} from '../../core/services/referential.service';
import {RouterLink} from '@angular/router';
import {ButtonComponent} from '../../ui/components/button/button.component';
import {IButton} from '../../ui/components/button/button.interface';
import {ProjectDialogService} from '../../core/services/project-dialog.service';

import {MatSelect} from '@angular/material/select';
import {form, FormField, FormRoot, submit} from '@angular/forms/signals';
import {IProjectType} from '../../core/models/projectType.model';
import {TypeService} from '../../core/services/type.service';
import {SearchParametersForm} from '../../core/models/searchParametersForm';
import {firstValueFrom} from 'rxjs';

registerLocaleData(localeFr);

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatOptionModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule, // Required for mat-form-field and mat-hint
    MatInputModule,
    ChipsComponent,
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
    MatIcon,
    RouterLink,
    ButtonComponent,
    MatSelect,
    FormField,
    FormRoot,
    TitleCasePipe,
  ],
    providers: [
        { provide: LOCALE_ID, useValue: 'fr-FR' },
        { provide: MAT_DATE_LOCALE, useValue: 'fr-FR' }
    ],
    selector: 'app-projects',
    styleUrl: './projects.component.scss',
    templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  private readonly referentialService: ReferentialService = inject(ReferentialService);
  private projectDialogService = inject(ProjectDialogService);
  private readonly projectService: ProjectService = inject(ProjectService);
  private readonly projectTypeService: TypeService = inject(TypeService);



  protected readonly statusColors = STATUS_COLOR_MAP;

  readonly projectList: Signal<IProject[]> = this.projectService.projects;

  // bonne pratique : ninja warrior
 // protected projectType: Signal<IProjectType[]> = toSignal(inject(TypeService).getAllTypes$());


  protected readonly status: Signal<StatusKey[]> = toSignal(this.referentialService.getStatus$(), { initialValue: [] });
  protected projectType: Signal<IProjectType[]> = toSignal(this.projectTypeService.getAllTypes$(), { initialValue: [] });

  public stepListProjectCount(p: IProject) {
    return{
      total: p.stepList?.length,
      actives: p.stepList?.filter(s => s.status === 'InProgress').length
    }
  }

  getAllProjects = signal<IButton>(
    {
      label: '',
      icon: 'refresh',
      action: () => this.projectService.getAllProjects$().subscribe(),
      isDisabled: false
    }
  )

  addProject= signal<IButton>(
    {
      label: 'Add project',
      icon: 'add',
      action: () => this.projectDialogService.openCreate().subscribe(),
      isDisabled: false
    }
  )

  private searchFormValue(): SearchParametersForm {
    return {
      label: '',
      startDate: null,
      endDate: null,
      status: 'All',
      projectTypeId: null,
      pageSize: null,
      pageNumber: null
    };
  }

  protected readonly searchFormModel = signal<SearchParametersForm>(this.searchFormValue())


  protected readonly selectProjectTypeFormField = form(this.searchFormModel,
    {
      submission: {
        action: async (field) => {
          console.log('searchFormValue', field().value());
          await this.projectService.getAllProjects$(field().value()).subscribe();
        },
        onInvalid: (field) => {
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        }
      }
    });



  constructor() {
    // Déclenche le chargement initial; le signal se met à jour via le service
    this.projectService.getAllProjects$().subscribe();

  }


}
