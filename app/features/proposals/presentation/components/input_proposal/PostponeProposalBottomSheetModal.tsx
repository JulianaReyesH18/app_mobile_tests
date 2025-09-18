import PrimaryButton from '@app/common/components/PrimaryButton';
import {useBottomSheetModal} from '@gorhom/bottom-sheet';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Divider, Icon, IconButton} from 'react-native-paper';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';

type PosponeProposalBottomSheetModaProps = {
  data?: any;
};

const postponeButtons = [
  {id: 'postpone-next-week', daysToPostpone: 7},
  {id: 'postpone-five-days', daysToPostpone: 5},
  {id: 'postpone-two-days', daysToPostpone: 2},
  {id: 'postpone-tomorrow', daysToPostpone: 1},
];

const PostponeProposalBottomSheetModal = ({
  data,
}: PosponeProposalBottomSheetModaProps) => {
  const {t} = useTranslation();
  const {dismiss} = useBottomSheetModal();
  const proposal = data?.data;
  if (!proposal) {
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handlePostponeProposalPress = (daysToPostpone: number) => {};

  return (
    <View style={tw`px-4 pb-4`}>
      <View style={tw`flex-row items-center`}>
        <View style={tw`ml-4`} />
        <Icon source="alarm-snooze" size={24} color="black" />
        <OrbidiText
          text={`${t('proposals.postponeProposal.title')}`}
          style={tw`text-20px font-500 text-textPrimary ml-4 font-geistMedium`}
        />
        <View style={tw`flex-1`} />
        <IconButton
          icon="close"
          onPress={() => {
            dismiss();
          }}
        />
      </View>
      <Divider style={tw`my-4`} />
      <OrbidiText
        text={`${t('proposals.postponeProposal.descriptionTime')}`}
        style={tw`text-textSoft px-1 font-geistMedium`}
      />
      <OrbidiText
        text={`${t('proposals.postponeProposal.descriptionConsideration')}`}
        style={tw`text-textSoft px-1 font-geistMedium`}
      />
      <View style={tw`h-4`} />

      {postponeButtons.map((buttonAttr, idx) => (
        <PrimaryButton
          text={t(
            `proposals.postponeProposal.actionButtons.${buttonAttr.id}` as any,
          )}
          isSecondary={true}
          containerStyle={tw`${idx !== 0 ? 'mt-3' : ''}`}
          buttonStyle={tw`font-geistMedium`}
          onPress={() => handlePostponeProposalPress(buttonAttr.daysToPostpone)}
          key={`button-${buttonAttr.id}`}
        />
      ))}
    </View>
  );
};

export default PostponeProposalBottomSheetModal;
