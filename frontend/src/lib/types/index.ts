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
  slug?: string;
  description?: string;
  season?: string;
  isActive?: boolean;
}

export interface CaptainHistory {
  id: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  notes: string | null;
  sport: Sport;
  athleteProfile?: {
    id: string;
    firstName: string;
    lastName: string;
    matricNumber: string;
    profilePhoto?: string;
    profileImageUrl?: string;
  };
  assignedBy?: {
    id: string;
    firstName: string;
    lastName: string;
  };
  createdAt?: string;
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

export interface CompetitionType {
  id: string;
  name: string;
  code: string;
  description?: string;
  isActive: boolean;
}

export interface CompetitionCriteria {
  id: string;
  name: string;
  competitionType: CompetitionType;
  sport: Sport;
  competitionLevel?: { id: string; name: string };
  competitionCategory?: { id: string; name: string };
  year: number;
  month?: number;
  startDate?: string;
  endDate?: string;
  location?: string;
  description?: string;
  isActive: boolean;
  createdBy?: { id: string; email: string };
}

export type ReviewStatusType = 'pending' | 'approved' | 'rejected' | 'returned_for_correction';
export type MedalResultType = 'gold' | 'silver' | 'bronze' | 'participated';

export interface Competition {
  id: string;
  name: string;
  sport?: Sport;
  competitionCriteria?: CompetitionCriteria;
  competitionType?: CompetitionType;
  competitionLevel?: { id: string; name: string };
  competitionCategory?: { id: string; name: string };
  year?: number;
  month?: number;
  eventDate?: string;
  location?: string;
  resultPosition?: string;
  resultTimeScore?: string;
  description?: string;
  reviewStatus: ReviewStatusType;
  reviewComments?: string;
  reviewedBy?: { id: string; email: string };
  reviewedAt?: string;
  athleteProfile?: AthleteProfile;
  achievements?: Achievement[];
  createdAt?: string;
}

export interface AchievementType {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  medalResult?: MedalResultType;
  year: number;
  month?: number;
  dateAwarded?: string;
  achievementType?: AchievementType;
  competition?: Competition;
  competitionCriteria?: CompetitionCriteria;
  sport?: Sport;
  issuer?: string;
  category?: string;
  description?: string;
  reviewStatus: ReviewStatusType;
  reviewComments?: string;
  reviewedBy?: { id: string; email: string };
  reviewedAt?: string;
  athleteProfile?: AthleteProfile;
  createdAt?: string;
}

export interface PerformanceSummary {
  totalCompetitions: number;
  totalAchievements: number;
  totalApprovedAchievements: number;
  totalMedals: number;
  goldCount: number;
  silverCount: number;
  bronzeCount: number;
  participationCount: number;
  podiumRate: number;
}

export interface PerformanceGroupItem {
  id?: string;
  code?: string;
  name?: string;
  year?: number;
  count: number;
  gold: number;
  silver: number;
  bronze: number;
}

export interface AthletePerformanceData {
  summary: PerformanceSummary;
  byCompetitionType: PerformanceGroupItem[];
  bySport: PerformanceGroupItem[];
  byYear: PerformanceGroupItem[];
  competitions: Competition[];
  achievements: Achievement[];
}

export interface AthleteProfile {
  id: string;
  firstName: string;
  lastName: string;
  matricNumber: string;
  profilePhoto?: string;
  profileImageUrl?: string;
  faculty?: any;
  department?: any;
  verificationStatus?: string;
  sports?: Sport[];
  achievements?: Achievement[];
  competitions?: Competition[];
  captainHistories?: CaptainHistory[];
  phoneNumber?: string;
  gender?: string;
  biography?: string;
  level?: number;
  yearOfEntry?: number;
  socialHandles?: Record<string, string>;
  email?: string;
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
