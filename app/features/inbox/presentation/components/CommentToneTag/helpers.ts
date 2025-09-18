import {t} from 'i18next';

export const getCommentToneStyle = (rating: number) => {
  const isPositiveComment = rating > 3;
  const isNeutralComment = rating === 3;

  if (isPositiveComment) {
    return 'text-sentimentStatus-positive bg-sentimentStatus-positiveLight';
  }

  if (isNeutralComment) {
    return 'text-sentimentStatus-neutral bg-sentimentStatus-neutralLight';
  }

  return 'text-sentimentStatus-negative bg-sentimentStatus-negativeLight';
};

export const getCommentToneText = (rating: number) => {
  if (rating > 3) {
    return t('inbox.comments.status.positive');
  }

  if (rating === 3) {
    return t('inbox.comments.status.neutral');
  }

  return t('inbox.comments.status.negative');
};
