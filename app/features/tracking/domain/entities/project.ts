export enum ProjectType {
  SEO = 'KD-SEO',
  WEB = 'KD-WEB',
  ECOM = 'KD-ECOM',
  SOCIAL_MEDIA = 'KD-RRSS',
  ANALYTICS = 'KD-ANLT',
  DESKTOP = 'KD-DESK',
  PROCEDURE = 'KD-TRAM',
}

export type ProjectStatus =
  | 'completed'
  | 'pending'
  | 'blocked'
  | 'inactive'
  | 'waiting'
  | 'in_progress';
export type StepperStatus =
  | 'completed'
  | 'pending'
  | 'blocked'
  | 'inactive'
  | 'waiting'
  | 'in_progress';

export interface Step {
  id: string;
  status: StepperStatus;
  name: string;
  media?: {
    type: 'video' | 'image' | 'external_url' | 'link' | 'intercom';
    url: string;
    label?: string;
  };
}

export interface ProjectEntity {
  id: string;
  type: ProjectType;
  project_image_url: string;
  status: ProjectStatus;
  stepper_list: Step[];
  current_step_name: string;
  price: number | null;
  price_without_discount: number | null;
}
