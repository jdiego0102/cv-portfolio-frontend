import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { IPortfolio, IProfile } from '@models/cv.interface';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'cv-project',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})
export class ProjectComponent {

  baseurl = environment.baseurlimg
  project = input<IPortfolio>({})
  profile = input<IProfile>({
    name: "",
    lastname: "",
    age: 0,
    address: "",
    email: "",
    phone_number: "",
    whatsapp: "",
    interest: "",
    description: "",
    occupation: ""
  })
}
