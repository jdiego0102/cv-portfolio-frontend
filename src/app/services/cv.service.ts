import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEducation, IExperience, IPortfolio, IProfessional, IProfile, IServices } from '@models/cv.interface';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CvService {

  constructor(private http: HttpClient) { }

  // Cargar Perfil
  loadProfile(): Observable<IProfile | any> {
    return this.http.get<IProfile>('https://jdcastro-cv-default-rtdb.firebaseio.com/profile.json', {})
      .pipe(
        map((res: IProfile) => {
          return res;
        }),
        // Capturar error
        catchError((err) => this.handlerError(err))
      );
  }

  // Cargar profesión
  loadProfessional(): Observable<IProfessional[] | any> {
    return this.http.get<IProfessional[]>('https://jdcastro-cv-default-rtdb.firebaseio.com/professional.json', {})
      .pipe(
        map((res: IProfessional[]) => {
          return res;
        }),
        // Capturar error
        catchError((err) => this.handlerError(err))
      );
  }

  // Cargar Educación
  loadEducation(): Observable<IEducation[] | any> {
    return this.http.get<IEducation[]>('https://jdcastro-cv-default-rtdb.firebaseio.com/education.json', {})
      .pipe(
        map((res: IEducation[]) => {
          return res;
        }),
        // Capturar error
        catchError((err) => this.handlerError(err))
      );
  }

  // Cargar Experiencia
  loadExperience(): Observable<IExperience[] | any> {
    return this.http.get<IExperience[]>('https://jdcastro-cv-default-rtdb.firebaseio.com/experience.json', {})
      .pipe(
        map((res: IExperience[]) => {
          return res;
        }),
        // Capturar error
        catchError((err) => this.handlerError(err))
      );
  }

  // Cargar Servicios
  loadServices(): Observable<IServices[] | any> {
    return this.http.get<IServices[]>('https://jdcastro-cv-default-rtdb.firebaseio.com/services.json', {})
      .pipe(
        map((res: IServices[]) => {
          return res;
        }),
        // Capturar error
        catchError((err) => this.handlerError(err))
      );
  }

  // Cargar proyectos
  loadPortfolio(): Observable<IPortfolio[] | any> {
    return this.http.get<IServices[]>('https://jdcastro-cv-default-rtdb.firebaseio.com/portfolio.json', {})
      .pipe(
        map((res: IPortfolio[]) => {
          return res;
        }),
        // Capturar error
        catchError((err) => this.handlerError(err))
      );
  }

  // Cargar proyecto
  loadProject(index: number): Observable<IPortfolio | any> {
    return this.http.get<IPortfolio>(`https://jdcastro-cv-default-rtdb.firebaseio.com/portfolio/${index}.json`, {})
      .pipe(
        map((res: IPortfolio) => {
          return res;
        }),
        // Capturar error
        catchError((err) => this.handlerError(err))
      );
  }

  // Controlar errores  de inicio de sesión
  handlerError(err: any): Observable<never> {
    let errorValue = false;
    if (err) {
      errorValue = true;
    }
    return throwError(errorValue);
  }
}
