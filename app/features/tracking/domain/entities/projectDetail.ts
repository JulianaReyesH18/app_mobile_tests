import {
  ProjectStatus,
  ProjectType,
  Step,
  StepperStatus,
} from '@app/features/tracking/domain/entities/project';

export interface StepGroup {
  id: string;
  name: string;
  type: 'info' | 'action';
  status: StepperStatus;
  metadata: {
    action_name: string;
  } | null;
  media?: {
    type: 'image' | 'video' | 'external_url' | 'intercom' | 'webview';
    url: string;
    label?: string;
  };
  steps?: Step[];
  description?: string;
}

export interface DetailStep {
  id: number;
  name: string;
  status: ProjectStatus;
  metadata: {
    video_url: string;
    description: string;
  };
  groups: StepGroup[];
}

export interface ProjectDetailEntity {
  type: ProjectType;
  status: ProjectStatus;
  description?: string;
  stepper_list: DetailStep[];
  current_step_name?: string;
}
