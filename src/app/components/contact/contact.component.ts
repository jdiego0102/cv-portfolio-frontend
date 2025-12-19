import { Component, input } from '@angular/core';
import { IProfile } from '@models/cv.interface';

@Component({
  selector: 'cv-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {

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
