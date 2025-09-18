import CommentIcon from '@app/common/components/icons/CommentIcon';
import StarIcon from '@app/common/components/icons/StarIcon';
import {CommentPlatformEntity} from '@app/features/inbox/domain/entities/CommentPlatform';
import {SocialFilterType} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import {formatDistanceStrict} from 'date-fns';
import React from 'react';
import {Text, View} from 'react-native';
import tw from 'styles';
import {enUS, es} from 'date-fns/locale';
import {useTranslation} from 'react-i18next';

const SocialRightListInformation = ({
  comment,
}: {
  comment: CommentPlatformEntity;
}) => {
  const {t} = useTranslation();
  const currentLocale = t('common.locale.locale.key') == 'es' ? es : enUS;
  return (
    <View style={tw`flex-col justify-between`}>
      <View style={tw`flex-row items-center justify-end gap-2`}>
        {comment.platform.toLowerCase() ===
        SocialFilterType.GOOGLE_MY_BUSINESS.toLowerCase() ? (
          <StarIcon />
        ) : (
          <CommentIcon />
        )}

        {comment.platform.toLowerCase() ===
        SocialFilterType.GOOGLE_MY_BUSINESS.toLowerCase() ? (
          <Text style={tw`text-black font-geistMedium text-4 leading-5`}>
            {comment.rating}
          </Text>
        ) : null}
      </View>
      <View style={tw`flex-row items-center justify-end`}>
        <Text style={tw`text-2.5 leading-3 font-geistMedium text-textSoft`}>
          {formatDistanceStrict(new Date(comment.created_at), new Date(), {
            addSuffix: false,
            locale: currentLocale,
          })}
        </Text>
      </View>
    </View>
  );
};

export {SocialRightListInformation};
