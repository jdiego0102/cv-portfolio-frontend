import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { IPortfolio, IProfile } from '@models/cv.interface';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'cv-portfolio',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent {

  baseurl = environment.baseurlimg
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
  arrPortfolio = input<IPortfolio[]>([])

  getproject = output<IPortfolio>()

  onGetProject(item: IPortfolio) {
    this.getproject.emit(item)
  }
}
