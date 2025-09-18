import {
  ProductCategory,
  ProposalMode,
  ProductPlatform,
  ProposalEntity,
  ProposalState,
  ProposalType,
} from '../../domain/entities/Proposal';

export const PROPOSALS_DATA: ProposalEntity[] = [
  {
    uuid: 'abc12',
    task_state: ProposalState.TASK_PENDING_TO_REVIEW,
    responsible: {
      name: 'Maria',
      avatar: 'http://www.gravatar.com/avatar/1?d=identicon',
      uuid: '1234',
    },
    product_category: ProductCategory.RRSS,
    attachments: [
      {
        type: 'img',
        content:
          'https://i.pinimg.com/736x/3d/c0/2f/3dc02ff2ed5143a2ecf121f826d7f9f9.jpg',
      },
    ],
    delivery_date: '2022-08-01',
    release_date: '2022-08-01',
    created_at: '2022-08-01',
    type: ProposalType.INFO,
    platform: ProductPlatform.GMAIL,
    mode: ProposalMode.ARTICLE,
    feedbacks: null,
  },
  {
    uuid: 'abc123',
    task_state: ProposalState.TASK_PENDING_TO_REVIEW,
    responsible: {
      name: 'Maria',
      avatar: 'http://www.gravatar.com/avatar/2?d=identicon',
      uuid: '1234',
    },
    product_category: ProductCategory.RRSS,
    attachments: [
      {
        type: 'img',
        content:
          'https://i.pinimg.com/236x/37/7a/01/377a0122ce700af5e48e76e4fd8a6b3b.jpg',
      },
      {
        type: 'pdf',
        content:
          'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      },
    ],
    delivery_date: '2022-08-01',
    release_date: '2022-08-01',
    created_at: '2022-08-01',
    type: ProposalType.INFO,
    platform: ProductPlatform.GMAIL,
    mode: ProposalMode.STORIES,
    feedbacks: null,
  },

  {
    uuid: 'abc124',
    task_state: ProposalState.TASK_PENDING_TO_REVIEW,
    responsible: {
      name: 'Maria',
      avatar: 'http://www.gravatar.com/avatar/3?d=identicon',
      uuid: '1234',
    },
    product_category: ProductCategory.WEB,
    attachments: [
      {
        type: 'img',
        content:
          'https://i.pinimg.com/736x/6f/ab/43/6fab43555298da3d44f7df81cab89527.jpg',
      },
      {
        type: 'external-url',
        content: 'https://www.google.com',
      },
      {
        type: 'text',
        content:
          'Google lanza el nuevo Consent Mode para todos. Las webs se actualizarán el próximo 1 de Marzo de forma automática.',
      },
    ],
    delivery_date: '2022-08-01',
    release_date: '2022-08-01',
    created_at: '2022-08-01',
    type: ProposalType.CHOICE,
    platform: ProductPlatform.GMAIL,
    mode: ProposalMode.ARTICLE,
    feedbacks: null,
  },
];
