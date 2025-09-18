import {
  Attachment,
  Feedback,
  ProductCategory,
  ProductPlatform,
  ProposalEntity,
  ProposalMode,
  ProposalState,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import {build, oneOf} from '@jackfranklin/test-data-bot';
import {faker} from '@faker-js/faker';

const attachmentBuilder = build<Attachment>('ProposalAttachment', {
  fields: {
    content: faker.internet.url(),
    type: oneOf('text', 'image', 'video'),
  },
});

const feedbackBuilder = build<Feedback>('Feedback', {
  fields: {
    created_at: faker.date.past(),
    content: faker.lorem.paragraph(),
    attachments: attachmentBuilder.many(1),
    user_uuid: faker.string.uuid(),
    uuid: faker.string.uuid(),
  },
});

export const proposalEntityBuilder = build<ProposalEntity>('ProposalEntity', {
  fields: {
    uuid: faker.string.uuid(),
    created_at: faker.date.past().toDateString(),
    delivery_date: faker.date.future().toDateString(),
    mode: oneOf(
      ProposalMode.ARTICLE,
      ProposalMode.EXTERNAL,
      ProposalMode.MULTIPLE_MULTIMEDIA_POST,
      ProposalMode.SINGLE_MULTIMEDIA_POST,
      ProposalMode.SINGLE_VIDEO_POST,
      ProposalMode.STORIES,
    ),
    attachments: attachmentBuilder.many(1),
    feedbacks: feedbackBuilder.many(1),
    platform: oneOf(
      ProductPlatform.INSTAGRAM,
      ProductPlatform.WEBSITE,
      ProductPlatform.GMAIL,
    ),
    product_category: oneOf(
      ProductCategory.SEO,
      ProductCategory.GMB,
      ProductCategory.RRSS,
      ProductCategory.WEB,
    ),
    type: oneOf(ProposalType.INFO, ProposalType.CHOICE, ProposalType.INPUT),
    release_date: faker.date.future().toDateString(),
    responsible: {
      avatar: faker.internet.url(),
      name: faker.person.fullName(),
      uuid: faker.string.uuid(),
    },
    task_state: oneOf(
      ProposalState.TASK_PENDING_TO_REVIEW,
      ProposalState.TASK_PENDING_TO_APPLY_CHANGES,
      ProposalState.TASK_PENDING_TO_DEPLOY,
      ProposalState.TASK_DEPLOYED,
      ProposalState.TASK_APPROVED,
      ProposalState.TASK_DECLINED,
      ProposalState.TASK_DISCARDED,
      ProposalState.TASK_IN_PROGRESS,
    ),
    name: faker.lorem.words(),
    product_name: faker.lorem.words(),
  },
});
