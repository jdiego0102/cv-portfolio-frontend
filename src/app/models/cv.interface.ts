export interface IProfile {
  name?: string;
  lastname?: string;
  age?: number;
  // birthday: string;
  address?: string;
  email?: string;
  phone_number?: string;
  whatsapp?: string;
  interest?: string;
  description?: string;
  occupation?: string;
  linkedin?: string;
  github?: string;
}

export interface IProfessional {
  name?: string;
  value?: number;
}

export interface IEducation {
  title: string;
  institution: string;
  date: string;
}

export interface IExperience {
  id?: number;
  company: string;
  position: string;
  date: string;
  description: string;
}

export interface IServices {
  name: string;
  icon: string;
  description: string;
}

export interface IPortfolio {
  id?: number;
  name?: string;
  description?: string;
  cover?: string;
  images?: IProject[];
}

export interface IProject {
  name?: string;
}

