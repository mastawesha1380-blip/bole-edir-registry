export type Language = 'am' | 'en';

export interface MemberRegistration {
  id: string;
  website_name: string;
  full_name: string;
  phone_number: string;
  father_name: string;
  mother_name: string;
  spouse_name?: string;
  spouse_mother_name?: string;
  spouse_father_name?: string;
  children_count: number;
  category: string;
  registration_date: string;
  confirmed: boolean;
}

export interface AdminUser {
  id: string;
  email: string;
}

export interface TranslationStrings {
  register: string;
  adminLogin: string;
  adminDashboard: string;
  fullName: string;
  websiteName: string;
  phoneNumber: string;
  fatherName: string;
  motherName: string;
  spouseName: string;
  spouseMotherName: string;
  spouseFatherName: string;
  childrenCount: string;
  category: string;
  submit: string;
  confirmLabel: string;
  successMessage: string;
  totalMembers: string;
  edit: string;
  delete: string;
  actions: string;
  logout: string;
  login: string;
  password: string;
  email: string;
  mandatoryField: string;
  languageSwitch: string;
  registrationForm: string;
  dashboardTitle: string;
  underCategory: string;
  save: string;
  cancel: string;
}