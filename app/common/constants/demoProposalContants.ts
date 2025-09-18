import {TourStepConfig} from '@app/features/demosInApp/constants/steps';
import {
  ProductCategory,
  ProductPlatform,
  ProposalEntity,
  ProposalMode,
  ProposalState,
  ProposalType,
} from '../../features/proposals/domain/entities/Proposal';
import {t} from 'i18next';

export const PROPOSALS_TOUR_STEPS = {
  APPROVE: 'approve_proposal',
  REQUEST_CHANGES: 'request_changes_proposal',
  SKIP: 'skip_proposal',
  SCHEDULE: 'schedule_proposal',
  EDIT: 'edit_proposal',
} as const;

export const PROPOSALS_TOUR_STEP_CONFIG: TourStepConfig[] = [
  {
    name: PROPOSALS_TOUR_STEPS.APPROVE,
    title: t('proposals.demo.approve.title'),
    description: t('proposals.demo.approve.description'),
    order: 1,
    backdropEnabled: false,
    tooltipArrowEnabled: false,
  },
  {
    name: PROPOSALS_TOUR_STEPS.REQUEST_CHANGES,
    title: t('proposals.demo.requestChanges.title'),
    description: t('proposals.demo.requestChanges.description'),
    order: 2,
    backdropEnabled: false,
    tooltipArrowEnabled: false,
  },
  {
    name: PROPOSALS_TOUR_STEPS.SKIP,
    title: t('proposals.demo.skip.title'),
    description: t('proposals.demo.skip.description'),
    order: 3,
    backdropEnabled: false,
  },
  {
    name: PROPOSALS_TOUR_STEPS.SCHEDULE,
    title: t('proposals.demo.schedule.title'),
    description: t('proposals.demo.schedule.description'),
    order: 4,
    backdropEnabled: false,
  },
  {
    name: PROPOSALS_TOUR_STEPS.EDIT,
    title: t('proposals.demo.edit.title'),
    description: t('proposals.demo.edit.description'),
    order: 5,
    backdropEnabled: false,
  },
];

export const DEMO_PROPOSAL_MOCK: ProposalEntity = {
  attachments: [
    {
      content:
        'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/96c1e3f4-ac3e-4b18-9889-33a2a418fb43/derivables/b1bcba4f-bef4-4ff2-a605-dabe6653d05d/fcc85124-d287-46f9-bf67-22cb8b57b1e6.jpg',
      type: 'img',
    },
  ],
  created_at: '2024-12-13T15:24:21.691397Z',
  has_feedback: false,
  is_premium: false,
  mode: ProposalMode.SINGLE_MULTIMEDIA_POST,
  name: t('proposals.demo.mock.instagramPost.title'),
  platform: ProductPlatform.INSTAGRAM,
  product_category: ProductCategory.RRSS,
  release_date: '2026-01-12T15:17:38Z',
  responsible: {
    avatar: 'https://dummyimage.com/771x891',
    name: 'Melissa Odonnell',
    uuid: '2396adb1-257f-4bba-9ebb-72df25e3c663',
  },
  task_state: ProposalState.TASK_PENDING_TO_REVIEW,
  type: ProposalType.CHOICE,
  uuid: 'daa39b15-4a4e-453b-a250-9e691ba3fa9f',
  delivery_date: '2026-01-12T15:17:38Z',
  feedbacks: [],
};

export const DEMO_EDIT_PROPOSAL_MOCK: ProposalEntity = {
  attachments: [
    {
      content:
        'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/510e3ca8-eec7-4e95-8cfd-24ba07b5e426/derivables/d891d79c-d2a2-43c2-af90-b4cd637617b1/9b69b554-7c31-47bc-a3f2-134269324741.jpg',
      type: 'img',
    },
  ],
  created_at: '2024-12-13T15:24:21.691397Z',
  has_feedback: false,
  is_premium: false,
  mode: ProposalMode.SINGLE_MULTIMEDIA_POST,
  name: t('proposals.demo.mock.instagramPost.title'),
  platform: ProductPlatform.INSTAGRAM,
  product_category: ProductCategory.RRSS,
  release_date: '2026-01-12T15:17:38Z',
  responsible: {
    avatar: 'https://dummyimage.com/771x891',
    name: 'Melissa Odonnell',
    uuid: '2396adb1-257f-4bba-9ebb-72df25e3c663',
  },
  task_state: ProposalState.TASK_PENDING_TO_REVIEW,
  type: ProposalType.CHOICE,
  uuid: 'edit-proposal-mock',
  delivery_date: '2026-01-12T15:17:38Z',
  feedbacks: [],
};
