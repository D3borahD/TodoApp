import {computed, inject, Injectable, Signal, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {IStep} from '../models/step.model';
import {Observable, tap} from 'rxjs';
import {IProjectType} from '../models/projectType.model';
import {StepForm} from '../models/stepForm';
import {APP_CONFIG, AppConfig} from '../../app.config';

@Injectable({
  providedIn: 'root'
})
export class StepService {
  private readonly http: HttpClient = inject(HttpClient);
  private url:AppConfig = inject(APP_CONFIG)
  private readonly baseUrl: string = `${this.url.apiBaseUrl}/Projects`

  private readonly stepsSignal = signal<IStep[]>([]);
  private readonly stepSignal = signal<IStep | null>(null);

  // source de vérité
  public readonly steps : Signal<IStep[]> = this.stepsSignal.asReadonly()
  public readonly step : Signal<IStep | null> = this.stepSignal.asReadonly()

  public addStep$(step: StepForm): Observable<IStep> {
    return this.http.post<IStep>(`${this.baseUrl}/${step.projectId}/steps`, step).pipe(
      tap(createdStep =>
      {
        this.stepsSignal.update(currentSteps => [createdStep, ...currentSteps ]);

      })
    );
  }

  public getStepsByProjectId(id: string): Observable<IStep[]> {
    return this.http.get<IStep[]>(`${this.baseUrl}/${id}/steps`).pipe(
      tap(steps => this.stepsSignal.set(steps))
    );
  }

  public deleteStep$(projectId: number, stepId: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.baseUrl}/${projectId}/steps/${stepId}`).pipe(
      tap(() => this.stepsSignal.update(currentSteps => currentSteps.filter(step => step.id !== stepId)))
    );
  }

  public updateStep$(projectId: number, step: StepForm): Observable<IStep> {
       return this.http.put<IStep>(`${this.baseUrl}/${projectId}/steps/${step.id}`, step).pipe(
      tap(updatedStep => {
        this.stepsSignal.update(currentSteps =>
          currentSteps.map(current => (current.id === updatedStep.id ? updatedStep : current))
        );
        console.log('this : ', updatedStep)
        this.stepSignal.update(current =>
          current?.id === updatedStep.id ? updatedStep : current
        );
      })
       );
  }
}
