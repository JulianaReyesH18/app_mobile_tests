import {
  ProductCategory,
  ProductPlatform,
  ProposalEntity,
  ProposalMode,
  ProposalState,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';

export const HOME_DEMO_STEPS = {
  FIRST_STEPS: 'first_steps',
  PROPOSALS: 'proposals',
  SCHEDULE_BUTTON: 'schedule',
  SCHEDULE_WIDGET: 'schedule_widget',
  MENU: 'menu',
  GALLERY: 'gallery',
} as const;

export const ProposalsDemoStepMock: ProposalEntity[] = [
  {
    attachments: [
      {
        content:
          'https://d3ui3rlvn4r54n.cloudfront.net/task/65b259ef-b710-41dd-9f66-9967932ea9eb/derivables/66f58d7a-39be-4c41-952f-084a9777d354/cebc2ba2-3c81-4197-a1d1-67fd0c7dfd04.png',
        type: 'img',
      },
    ],
    created_at: '2025-01-13T10:04:59.737088Z',
    has_feedback: false,
    is_premium: true,
    mode: ProposalMode.EXTERNAL,
    name: 'Optimizar Perfil Google Empresa',
    platform: ProductPlatform.GMAIL,
    product_category: ProductCategory.GMB,
    release_date: '2026-04-14T21:17:38Z',
    responsible: {
      avatar: 'https://placekitten.com/700/532',
      name: 'Charles Horton',
      uuid: '6a944c58-09d9-4e68-b6f1-1e5e93c9224f',
    },
    task_state: ProposalState.TASK_PENDING_TO_REVIEW,
    type: ProposalType.CHOICE,
    uuid: '0b691ee2-7f2d-4e3b-bd48-ed48ce3c525b',
    delivery_date: '',
    feedbacks: null,
  },
  {
    attachments: [
      {
        content:
          'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/96c1e3f4-ac3e-4b18-9889-33a2a418fb43/derivables/b1bcba4f-bef4-4ff2-a605-dabe6653d05d/fcc85124-d287-46f9-bf67-22cb8b57b1e6.jpg',
        type: 'img',
      },
    ],
    created_at: '2025-03-07T21:01:53.062770Z',
    has_feedback: false,
    is_premium: true,
    mode: ProposalMode.SINGLE_MULTIMEDIA_POST,
    name: 'Post de Instagram',
    platform: ProductPlatform.INSTAGRAM,
    product_category: ProductCategory.RRSS,
    release_date: '2025-08-20T20:02:00Z',
    responsible: {
      avatar: 'https://placekitten.com/496/227',
      name: 'Peter Russell',
      uuid: 'c58abbed-6383-4b14-a0db-9ddd90a5adea',
    },
    task_state: ProposalState.TASK_PENDING_TO_REVIEW,
    type: ProposalType.CHOICE,
    uuid: '96c1e3f4-ac3e-4b18-9889-33a2a418fb43',
    feedbacks: null,
    delivery_date: '',
  },
];
