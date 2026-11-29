export type LanguageCode = 'en' | 'hi' | 'kn';
export type PillarId = 'life' | 'health' | 'accident' | 'pension' | 'retirement' | 'family';

export type SchemeCategory = 'pension' | 'insurance';
export type SectorType = 'government' | 'public-sector' | 'private';

export interface Scheme {
  id: string;
  name: string;
  shortName: string;
  category: SchemeCategory;
  sector: 'government';
  subCategory: string;
  ministryOrRegulator: string;
  description: string;
  eligibilitySummary: string;
  minAge: number | null;
  maxAge: number | null;
  ageDisplay: string;
  contributionOrPremium: string;
  coverageOrPension: string;
  benefits: string[];
  exclusions: string[];
  documentsRequired: string[];
  applicationProcess: string[];
  officialUrl: string;
  officialPortalLabel: string;
  lastUpdated: string;
  highlights: string;
}

export interface InsurerCompany {
  id: string;
  name: string;
  shortCode: string;
  sector: 'public-sector' | 'private';
  insuranceCategory: 'Life Insurance' | 'Health & General Insurance' | 'General Insurance';
  accentColor: string;
  headquarters: string;
  regulator: string;
  description: string;
  products: {
    name: string;
    type: string;
    coverageNotes: string;
    premiumNotes: string;
  }[];
  eligibilitySummary: string;
  benefits: string[];
  exclusions: string[];
  officialUrl: string;
  lastUpdated: string;
}

export type OccupationType =
  | 'unorganized_worker'
  | 'farmer'
  | 'construction_worker'
  | 'street_vendor'
  | 'daily_wage_labourer'
  | 'small_trader'
  | 'salaried_formal'
  | 'self_employed'
  | 'homemaker_senior_unemployed';

export type EmploymentCategory =
  | 'unorganized'
  | 'agriculture'
  | 'organized_private'
  | 'self_employed_trade'
  | 'not_currently_working';

export interface EligibilityProfile {
  age: number;
  occupation: OccupationType;
  monthlyIncome: number;
  state: string;
  employmentCategory: EmploymentCategory;
  isEpfoMember: boolean;
  isEsicMember: boolean;
  isIncomeTaxPayer: boolean;
  hasBankAccount: boolean;
}

export type EligibilityStatus =
  | 'potentially_eligible'
  | 'not_eligible'
  | 'verification_required';

export interface EligibilityEvaluationItem {
  scheme: Scheme;
  status: EligibilityStatus;
  explanation: string;
  verificationNotes?: string;
}

export interface EligibilityResult {
  potentiallyEligible: EligibilityEvaluationItem[];
  notEligible: EligibilityEvaluationItem[];
  verificationRequired: EligibilityEvaluationItem[];
}

export interface GovernmentInitiative {
  id: string;
  title: string;
  focusArea: string;
  ministry: string;
  description: string;
  keyImpact: string;
  officialUrl: string;
}

export interface DocumentChecklistItem {
  id: string;
  name: string;
  purpose: string;
  mandatoryFor: string;
  safetyNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
