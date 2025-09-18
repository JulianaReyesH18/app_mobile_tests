export interface DigitalIdentityEntity {
  businessInfo: BusinessInfo;
  communication: Communication;
  targetAudience: TargetAudience;
}

export interface BusinessInfo {
  [key: string]: string | string[] | null | undefined;
  email: string | null;
  website: string | null;
  facebook: string | null;
  instagram: string | null;
  phone: string | null;
  address: string | null;
  workingHours: string | null;
  category: string | null;
  productsOrServices: string | null;
  objectives: string[] | null;
  businessContext: string | null;
  importantConsiderations: string | null;
}

export interface Communication {
  [key: string]: string | string[] | CommentResponse | null | undefined;
  brandingFiles: string[] | null;
  tone: string[] | null;
  typography: string | null;
  colors: string[] | null;
  contents: string[] | null;
  callToAction: string | null;
  languages: string[] | null;
  commentResponse: CommentResponse | null;
  favoriteEmojis: string[] | null;
}

export interface CommentResponse {
  [key: string]: CommentResponseContent | null | undefined;
  positives: CommentResponseContent | null;
  neutrals: CommentResponseContent | null;
  negatives: CommentResponseContent | null;
}

export interface CommentResponseContent {
  [key: string]: string | boolean | null | undefined;
  automaticResponse: boolean | null;
  value: string | null;
}

export interface TargetAudience {
  [key: string]: string | string[] | null | undefined;
  influenceArea: string | null;
  ageRanges: string[] | null;
  genders: string[] | null;
  maritalStatuses: string[] | null;
  educationalLevels: string[] | null;
  incomeLevels: string[] | null;
  occupations: string[] | null;
  interestsBehaviors: string[] | null;
  sectorIndustry: string | null;
  customerJourneyCycle: string[] | null;
  communicationChannels: string[] | null;
  geographicalBehaviors: string[] | null;
  devices: string[] | null;
  technologicalKnowledge: string[] | null;
}
