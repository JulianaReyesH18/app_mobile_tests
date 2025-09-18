import React from 'react';
import {
  Attachment,
  ProductCategory,
  ProductPlatform,
  ProposalEntity,
  ProposalMode,
  ProposalType,
  MediaUriType,
} from '@app/features/proposals/domain/entities/Proposal';
import {ORBIDI_ISOTYTPE_URL} from '../constants/appConstants';
import {TFunction, t} from 'i18next';
import {URL_ATTACHMENT_TYPES} from '@app/features/proposals/presentation/constants.ts';
import {ProposalActionEntity} from '@app/features/actions/domain/entities/Action';
import StringUtils from '@app/common/utils/StringUtils';
import {AttachmentContent} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import {ReactNode} from 'react';
import StoryIcon from '@app/common/utils/StoryIcon';
import CarruselIcon from '@app/common/utils/CarruselIcon';
import InstagramReelIcon from '@app/common/utils/InstagramReelIcon';
import {View} from 'react-native';
import tw from 'styles';
import SinglePostIcon from '@app/common/components/icons/SinglePostIcon';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';
import {parseISO} from 'date-fns';
import {sortBy} from 'lodash';
import DateTimeUtils from './DateTimeUtils';
import remoteConfigInstance from '@app/common/utils/RemoteConfig/RemoteConfig';
import {RemoteConfigKeys} from '@app/common/utils/RemoteConfig/constants';

class ProposalUtils {
  static getMainImage(
    attachments?: Attachment[] | AttachmentContent[],
    canReturnEmpty = false,
  ): string {
    if (!attachments) {
      return ORBIDI_ISOTYTPE_URL;
    }

    const attachment = attachments?.find(
      attachment => attachment.type === 'img',
    );

    if (!attachment) {
      return canReturnEmpty ? '' : ORBIDI_ISOTYTPE_URL;
    }
    // is empty
    if (!attachment.content) {
      return canReturnEmpty ? '' : ORBIDI_ISOTYTPE_URL;
    }

    return attachment.content as string;
  }

  static getMainText(attachments: Attachment[], type?: string): string {
    const attachment = attachments?.find(
      attachment => attachment.type === (type ? type : 'text'),
    );

    if (!attachment) {
      return '';
    }

    return attachment.content;
  }

  static getMainVideo(attachments?: Attachment[]): string {
    if (!attachments) {
      return '';
    }

    const attachment = attachments?.find(
      attachment => attachment.type === 'video',
    );

    if (!attachment) {
      return '';
    }
    // is empty
    if (!attachment.content) {
      return '';
    }

    return attachment.content;
  }

  static getImageUriBase64(image: string | null): string {
    if (image) {
      return 'data:image/png;base64,'.concat(image || '');
    }

    return '';
  }

  static formatProductMode(mode: string | undefined): string {
    switch (mode) {
      case ProposalMode.SINGLE_MULTIMEDIA_POST:
        return t('proposals.mode.singleMultimediaPost');
      case ProposalMode.MULTIPLE_MULTIMEDIA_POST:
        return t('proposals.mode.multipleMultimediaPost');
      case ProposalMode.STORIES:
        return t('proposals.mode.stories');
      case ProposalMode.SINGLE_VIDEO_POST:
        return t('proposals.mode.singleVideoPost');
      case ProposalMode.ARTICLE:
        return t('proposals.mode.article');
      case ProposalMode.EXTERNAL:
        return t('proposals.mode.external');
      default:
        return '';
    }
  }

  static getProposalModeLabel(
    params: Pick<
      ProposalEntity,
      'type' | 'mode' | 'attachments' | 'name'
    > | null,
  ): string {
    if (!params) {
      return '';
    }

    if (params.mode === ProposalMode.EXTERNAL && params.name) {
      return params.name;
    }

    const {type, mode, attachments} = params;

    if (type === ProposalType.INFO) {
      return t('proposals.mode.info');
    }

    const hasPdfContent = attachments.some(
      attachment => attachment.type === 'pdf',
    );

    if (hasPdfContent) {
      return t('proposals.mode.pdf');
    }

    return this.formatProductMode(mode);
  }

  static getProposalTitleByModeAndPlatform(
    t: TFunction<'translation'>,
    mode: string | undefined,
    platform: string | undefined,
  ): string {
    if (!mode || !platform) {
      return '';
    }

    // Platform to CamelCase. First, convert to lowercase and then capitalize the first letter
    platform = platform
      .toLowerCase()
      .replace(/(?:^|\s)\S/g, a => a.toUpperCase());

    return t('proposals.titles.newModeOnPlatform', {
      mode: ProposalUtils.formatProductMode(mode),
      platform,
    });
  }

  static getProposalArticleAttachment(
    attachments: Attachment[] | undefined,
  ): Attachment | null {
    if (!attachments) {
      return null;
    }

    const attachment = this.getUrlAttachment(attachments);

    if (!attachment?.content) {
      return null;
    }

    return attachment;
  }

  static getPlatformIcon = (
    params: Pick<
      ProposalEntity,
      'type' | 'platform' | 'attachments' | 'product_category'
    > | null,
    isDark = false,
  ) => {
    if (!params) {
      return require('@assets/icons/instagram.png');
    }

    const {platform, type, attachments, product_category} = params;

    if (type === ProposalType.INFO) {
      const attachment = this.getUrlAttachment(attachments);

      if (attachment && attachment.type === 'pdf') {
        return require('@assets/icons/pdf.png');
      }
    }

    if (
      product_category === ProductCategory.SEO &&
      platform === ProductPlatform.WEBSITE
    ) {
      return require('@assets/icons/seo.png');
    }

    switch (platform) {
      case ProductPlatform.INSTAGRAM:
        if (!isDark) {
          return require('@assets/icons/instagram.png');
        }
        return require('@assets/icons/instagram_black.png');

      case ProductPlatform.GMAIL:
        return require('@assets/icons/GoogleMyBussiness.png');

      case ProductPlatform.WEBSITE:
        return require('@assets/icons/web.png');

      default:
        return require('@assets/icons/instagram.png');
    }
  };

  static getUrlAttachment(attachments: Attachment[]): Attachment | undefined {
    return attachments.find(attachment =>
      URL_ATTACHMENT_TYPES.includes(attachment.type),
    );
  }

  static getImages(attachments: Attachment[]): string[] {
    return attachments
      .filter(attachment => attachment.type === 'img')
      .map(attachment => attachment.content);
  }

  static getMediaUris(
    attachments: Attachment[],
    mediaTypes: string[] = ['img', 'video'],
  ): MediaUriType[] {
    if (!attachments) {
      return [];
    }

    return attachments
      .filter(
        attachment =>
          mediaTypes.includes(attachment.type as string) && attachment.content,
      )
      .map(attachment => ({
        uri: attachment.content,
        type: attachment.type,
      }));
  }

  static getMultimediaAttachments(attachments: Attachment[]): Attachment[] {
    return attachments.filter(
      attachment => attachment.type === 'img' || attachment.type === 'video',
    );
  }

  static getLastActionCaption(
    params: Pick<ProposalActionEntity, 'mode' | 'attachments'>,
  ): string {
    switch (params.mode) {
      case ProposalMode.ARTICLE:
      case ProposalMode.MULTIPLE_MULTIMEDIA_POST:
      case ProposalMode.SINGLE_MULTIMEDIA_POST:
      case ProposalMode.SINGLE_VIDEO_POST:
        return ProposalUtils.getMainText(params.attachments);
      case ProposalMode.STORIES:
        return t('proposals.actionDetails.lastActions.storyProposalCaption');
      default:
        return '';
    }
  }

  static getPlatformLabel(platform: ProductPlatform | undefined): string {
    if (!platform) {
      return StringUtils.capitilizeFirstLetter(ProductPlatform.INSTAGRAM);
    }

    if (platform === ProductPlatform.GMAIL) {
      return 'Google';
    }

    return StringUtils.capitilizeFirstLetter(platform);
  }

  static getProposalModeIcon(mode: string | undefined): ReactNode {
    switch (mode) {
      case ProposalMode.SINGLE_MULTIMEDIA_POST:
        return <SinglePostIcon />;
      case ProposalMode.MULTIPLE_MULTIMEDIA_POST:
        return (
          <View style={tw`pt-0.25`}>
            <CarruselIcon />
          </View>
        );
      case ProposalMode.STORIES:
        return <StoryIcon />;
      case ProposalMode.SINGLE_VIDEO_POST:
        return (
          <View style={tw`pt-0.25`}>
            <InstagramReelIcon />
          </View>
        );
      default:
        return null;
    }
  }

  public static readonly countProposalsByDay = (
    data: ProposalSchedule[],
    dates: Date[],
  ) => {
    const proposalCounts = Object.fromEntries(
      dates.map(date => [date.toISOString().split('T')[0], 0]),
    );

    data.forEach(({release_date}) => {
      const proposalDate = new Date(release_date).toISOString().split('T')[0];
      if (proposalCounts[proposalDate]) {
        proposalCounts[proposalDate]++;
      }
    });

    return dates.map(date => proposalCounts[date.toISOString().split('T')[0]]);
  };
  public static readonly sortProposalsByReleaseDate = (
    proposals: ProposalSchedule[],
  ): ProposalSchedule[] => {
    return sortBy(proposals, proposal => parseISO(proposal.release_date));
  };

  public static formatProposalPublishDate(publishDate: Date): string {
    const date = DateTimeUtils.formatDateTime(
      publishDate,
      {},
      "d MMM yyyy, HH:mm'h'",
    );

    return date.replace(/\b[a-zñáéíóúü]/g, (char, index) => {
      return index === 0 || date[index - 1] === ' ' ? char.toUpperCase() : char;
    });
  }

  public static getProposalRemainingTime(expirationDate: Date) {
    const releaseCutoffDays = remoteConfigInstance
      .getRemoteValue(RemoteConfigKeys.ReleaseCutOffTime)
      .asNumber();

    const relaseCutOffHours = releaseCutoffDays * 48;

    const cutOffExpirationDate = new Date(expirationDate);

    const remainingTime = DateTimeUtils.formatDistanceStrict({
      startDate: cutOffExpirationDate,
    });

    const hoursRemaining = DateTimeUtils.getHoursDistance(
      cutOffExpirationDate,
      new Date(),
    );

    const isNextToExpire = hoursRemaining < relaseCutOffHours;

    return {
      remainingTime,
      isNextToExpire,
    };
  }

  public static parseProposalsToApprove(proposalsToApprove: string) {
    const parsedProposalsToApprove = JSON.parse(proposalsToApprove);
    return parsedProposalsToApprove;
  }
}

export default ProposalUtils;
