import {
  CommentPlatformEntity,
  CommentPlatformStatusEnum,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import {
  PlatformNamesEnum,
  SummaryEntity,
} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {create} from 'zustand';

export enum StatusPlatform {
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
}

export enum SocialFilterType {
  ALL = 'ALL',
  GOOGLE_MY_BUSINESS = 'GOOGLE_MY_BUSINESS',
  INSTAGRAM = 'INSTAGRAM',
  FACEBOOK = 'FACEBOOK',
}

export enum SocialFilterBy {
  ALL = 'ALL',
  NOT_ANSWERED = 'NOT_ANSWERED',
}

export const defaultSummaryPlatform: SummaryEntity = {
  INSTAGRAM: {
    counter_unread: 0,
    counter_read: 0,
    status: StatusPlatform.DISCONNECTED,
  },
  GOOGLE_MY_BUSINESS: {
    counter_unread: 0,
    counter_read: 0,
    status: StatusPlatform.DISCONNECTED,
  },
  FACEBOOK: {
    counter_unread: 0,
    counter_read: 0,
    status: StatusPlatform.DISCONNECTED,
  },
};

type InboxPlatformStoreState = {
  summaryPlatform: SummaryEntity;
  commentsPlatform: CommentPlatformEntity[];
  commentsPlatformWithoutProcess: CommentPlatformEntity[];
  currentFilter: keyof typeof SocialFilterType;
  currentCommentSelected: CommentPlatformEntity | null;
  currentFilterBy: SocialFilterBy;
};

type InboxPlatformStoreActions = {
  setSummaryPlatform: (summaryPlatform: SummaryEntity) => void;
  setCommentsPlatform: (commentsPlatform: CommentPlatformEntity[]) => void;
  setCurrentFilter: (filter: keyof typeof SocialFilterType) => void;
  setCurrentCommentSelected: (comment: CommentPlatformEntity) => void;
  setCurrentFilterBy: (filterBy: SocialFilterBy) => void;
  getPlatformConnected: (platform: PlatformNamesEnum) => boolean;
  getIsAnyPlatformConnected: () => boolean;
  getTotalUnreadMessages: () => number;
};

const inboxPlatformStoreInitialState: InboxPlatformStoreState = {
  currentFilter: SocialFilterType.ALL,
  summaryPlatform: defaultSummaryPlatform,
  commentsPlatform: [],
  commentsPlatformWithoutProcess: [],
  currentCommentSelected: null,
  currentFilterBy: SocialFilterBy.ALL,
};

export const useInboxPlatformStore = create<
  InboxPlatformStoreState & InboxPlatformStoreActions
>((set, get) => ({
  ...inboxPlatformStoreInitialState,
  setSummaryPlatform: (summaryPlatform: SummaryEntity) =>
    set({summaryPlatform}),
  setCommentsPlatform: (commentsPlatform: CommentPlatformEntity[]) =>
    set(() => {
      return {
        commentsPlatform: commentsPlatform,
        commentsPlatformWithoutProcess: commentsPlatform,
      };
    }),
  setCurrentFilter: filter => set({currentFilter: filter}),
  getPlatformConnected: (platform: PlatformNamesEnum) => {
    const summaryPlatform = get().summaryPlatform;
    return summaryPlatform[platform].status === StatusPlatform.CONNECTED;
  },
  getTotalUnreadMessages: () => {
    const {summaryPlatform} = get();
    const connectedPlatforms = Object.keys(summaryPlatform).filter(platform => {
      const key = platform as keyof SummaryEntity;
      return summaryPlatform[key].status === StatusPlatform.CONNECTED;
    });

    return connectedPlatforms.reduce((total, platform) => {
      const key = platform as keyof SummaryEntity;
      return total + summaryPlatform[key].counter_unread;
    }, 0);
  },
  getIsAnyPlatformConnected: () => {
    const summaryPlatform = get().summaryPlatform;
    return Object.values(summaryPlatform).some(platform => {
      return platform.status === StatusPlatform.CONNECTED;
    });
  },
  setCurrentCommentSelected: comment => set({currentCommentSelected: comment}),
  setCurrentFilterBy: filterBy =>
    set(state => {
      const commentsPlatformFilter =
        state.commentsPlatformWithoutProcess.filter(comment => {
          if (filterBy === SocialFilterBy.NOT_ANSWERED) {
            return comment.status !== CommentPlatformStatusEnum.ANSWERED;
          }
          if (filterBy === SocialFilterBy.ALL) {
            return true;
          }
        });
      return {
        currentFilterBy: filterBy,
        commentsPlatform: commentsPlatformFilter,
      };
    }),
}));
