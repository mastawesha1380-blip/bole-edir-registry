export type Language = 'en' | 'am';

export interface Child {
  id: string;
  name: string;
}

export interface Member {
  id: string;
  edirName: string;
  fullName: string;
  phoneNumber: string;
  fatherName: string;
  motherName: string;
  spouseName: string;
  spouseFatherName: string;
  spouseMotherName: string;
  wereda: string;
  children: Child[];
  registrationDate: string;
}

export interface SiteConfig {
  logoUrl: string;
  councilName: string;
}