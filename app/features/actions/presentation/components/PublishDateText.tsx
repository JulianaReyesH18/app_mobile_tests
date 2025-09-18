import {View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {useTranslation} from 'react-i18next';

export default function PublishDateText() {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const date = currentProposal?.release_date
    ? currentProposal.release_date
    : currentProposal?.created_at;
  const formattedDate = DateTimeUtils.formatDateProposal({
    date: date || '',
    order: 'HDMY',
    t,
  });
  const textColor = tw.color('textSoft');
  return (
    <View style={tw`flex-row items-center justify-center flex-wrap mx-4`}>
      <OrbidiText
        text={t('proposals.actionDetails.lastActions.publishDateLabel')}
        style={tw`text-textSoft font-geistMedium text-center`}
      />
      <View style={tw`flex-row items-center max-w-full`}>
        <Icon source="clock" size={16} color={textColor} />
        <OrbidiText
          text={`${formattedDate}`}
          style={tw`text-textSoft font-geistMedium ml-1`}
          numberOfLines={1}
        />
      </View>
    </View>
  );
}
