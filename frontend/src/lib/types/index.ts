export interface FormFieldData {
  id?: string;
  fieldName: string;
  fieldLabel: string;
  fieldType: string;
  isRequired: boolean;
  placeholder?: string;
  options?: string;
}

export interface Sport {
  id: string;
  name: string;
  description?: string;
  season?: string;
}

export interface Department {
  id: string;
  name: string;
  facultyId: string;
}

export interface Faculty {
  id: string;
  name: string;
  departments: Department[];
}

export interface AthleteProfile {
  id: string;
  firstName: string;
  lastName: string;
  matricNumber: string;
  profilePhoto?: string;
  faculty?: string;
  department?: string;
  verificationStatus?: string;
}

export interface CoachProfile {
  id: string;
  firstName: string;
  lastName: string;
  staffId: string;
  sport?: Sport;
  coachSports?: { sport: Sport; isActive: boolean }[];
  verificationStatus?: string;
}
