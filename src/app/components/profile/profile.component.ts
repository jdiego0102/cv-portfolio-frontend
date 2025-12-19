import { Component, input } from '@angular/core';
import { IEducation, IExperience, IProfessional, IProfile, IServices } from '../../models/cv.interface';

@Component({
  selector: 'cv-profile',
  imports: [

  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {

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
  arrProfessional = input<IProfessional[]>([])
  arrEducation = input<IEducation[]>([])
  arrExperience = input<IExperience[]>([])
  arrServices = input<IServices[]>([])

}
