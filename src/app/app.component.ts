import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IEducation, IExperience, IPortfolio, IProfessional, IProfile, IProject, IServices } from '@models/cv.interface'
import { CvService } from './services/cv.service';
import { ProfileComponent } from '@components/profile/profile.component';
import { PortfolioComponent } from '@components/portfolio/portfolio.component';
import { ContactComponent } from "./components/contact/contact.component";
import { ProjectComponent } from "./components/project/project.component";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ProfileComponent,
    PortfolioComponent,
    ContactComponent,
    ProjectComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'Portafolio';

  profile = signal<IProfile>({})
  arrProfessional = signal<IProfessional[]>([])
  arrEducation = signal<IEducation[]>([])
  arrExperience = signal<IExperience[]>([])
  arrServices = signal<IServices[]>([])
  arrPortfolio = signal<IPortfolio[]>([])
  project = signal<IPortfolio>({})

  showPopup = signal<boolean>(false)

  constructor(
    private cvService: CvService
  ) { }

  ngOnInit(): void {
    this.onGetProfessional();
    this.onGetEducation();
    this.onGetExperience();
    this.onGetServices();
    this.onGetProfile();
    this.onGetPortfolio();
  }

  // Obtener profesión
  onGetProfile(): void {
    this.cvService
      .loadProfile()
      .subscribe({
        next: (res: IProfile) => {
          this.profile.set(res);
        },
        error: (err) => {
          console.log(err);
        }
      })
  }

  // Obtener profesión
  onGetProfessional(): void {
    this.cvService
      .loadProfessional()
      .subscribe({
        next: (res: IProfessional[]) => {
          this.arrProfessional.set(res);
        },
        error: (err) => {
          console.log(err);
        }
      })
  }

  // Obtener educación
  onGetEducation(): void {
    this.cvService
      .loadEducation()
      .subscribe({
        next: (res: IEducation[]) => {
          this.arrEducation.set(res);
        },
        error: (err) => {
          console.log(err);
        }
      })
  }

  // Obtener Experiencia
  onGetExperience(): void {
    this.cvService
      .loadExperience()
      .subscribe({
        next: (res: IExperience[]) => {
          // Cambiar el orden natural con el id descendente
          res = res.sort((a, b) => b.id! - a.id!);
          // Normaliza saltos de línea: convierte "\n" literal y nuevas líneas reales en <br>
          res = res.map(exp => ({
            ...exp,
            description: (exp.description ?? '')
              .replace(/\\n/g, '\n')
              .replace(/\r?\n/g, '<br/>')
          }))
          this.arrExperience.set(res);
        },
        error: (err) => {
          console.log(err);
        }
      })
  }

  // Obtener Experiencia
  onGetServices(): void {
    this.cvService
      .loadServices()
      .subscribe({
        next: (res: IServices[]) => {
          this.arrServices.set(res);
        },
        error: (err) => {
          console.log(err);
        }
      })
  }

  // Obtener Experiencia
  onGetPortfolio(): void {
    this.cvService
      .loadPortfolio()
      .subscribe({
        next: (res: IPortfolio[]) => {
          // Cambiar el orden natural con el id descendente
          res = res.sort((a, b) => b.id! - a.id!);
          this.arrPortfolio.set(res);
        },
        error: (err) => {
          console.log(err);
        }
      })
  }

  // Mostrar proyecto seleccionado sin nueva petición
  onGetProject(project: IPortfolio): void {
    this.project.set(project);
    this.showPopup.set(true);
  }

  closePopup() {
    this.showPopup.set(false)
  }
}
