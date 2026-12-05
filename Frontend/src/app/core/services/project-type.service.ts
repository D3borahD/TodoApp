import {inject, Service, Signal, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {APP_CONFIG} from '../../app.config';
import {IProjectType} from '../models/projectType.model';
import {Observable, tap} from 'rxjs';

@Service()
export class ProjectTypeService {

  private readonly http: HttpClient = inject(HttpClient);
  private url = inject(APP_CONFIG)
  private readonly baseUrl = `${this.url.apiBaseUrl}/ProjectTypes`

  private readonly projectTypesSignal= signal<IProjectType[]>([]);
  private readonly projectTypeSignal= signal<IProjectType | null>(null);

  // source de vérité
  public readonly projectTypes : Signal<IProjectType[]> = this.projectTypesSignal.asReadonly()
  public readonly projectType : Signal<IProjectType | null> = this.projectTypeSignal.asReadonly()

  public getAllProjectsTypes$(): Observable<IProjectType[]> {
    return this.http.get<IProjectType[]>(this.baseUrl).pipe(
      tap(projectTypes => this.projectTypesSignal.set(projectTypes)));
  }

  public getProjectTypeById$(id: number): Observable<IProjectType> {
    return this.http.get<IProjectType>(`${this.baseUrl}/${id}`).pipe(
      tap(projectType => this.projectTypeSignal.set(projectType)));
  }

}
