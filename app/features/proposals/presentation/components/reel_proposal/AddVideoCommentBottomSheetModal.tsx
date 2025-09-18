import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {BottomSheetTextInput, useBottomSheetModal} from '@gorhom/bottom-sheet';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Divider, IconButton} from 'react-native-paper';
import {useReelProposalStore} from '../../stores/reelProposalStore';
import tw from 'styles';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import PinIcon from '@app/common/components/icons/PinIcon';

type RestoreProposalBottomSheetModalProps = {
  data?: any;
};

const AddVideoCommentBottomSheetModal = ({
  data,
}: RestoreProposalBottomSheetModalProps) => {
  const {t} = useTranslation();
  const [comment, setComment] = React.useState('');
  const {showAlert} = userGlobalAlertStore();
  const {dismiss} = useBottomSheetModal();
  const closeIconColor = tw.color('tagNeutralText');
  const timeInMinuteSecond = DateTimeUtils.secondsToMinuteSecondFormat(data);
  const [onFocusStyle, setOnFocusStyle] = React.useState('');

  const {addMarker} = useReelProposalStore();

  const handleSaveVideoComment = () => {
    dismiss();
    addMarker({
      start_second: data,
      end_second: data,
      content: comment,
    });
    showAlert({
      message: t('proposals.changeProposal.successAddVideoMarkerNotification'),
      type: 'success',
    });
  };

  return (
    <View style={tw`px-4 pb-4`}>
      <View style={tw`flex-row items-center`}>
        <View style={tw`ml-4`} />
        <PinIcon height={32} width={32} />
        <OrbidiText
          style={tw`text-20px font-500 text-textPrimary ml-4 font-geistMedium`}
          text={t('proposals.changeProposal.addVideoMarkerButton')}
        />
        <View style={tw`flex-1`} />
        <IconButton
          icon="close"
          onPress={() => {
            dismiss();
          }}
          iconColor={closeIconColor}
        />
      </View>
      <Divider style={tw`my-5`} />
      <OrbidiText
        style={tw`text-textSoft`}
        text={t('proposals.changeProposal.describeRequestDescription', {
          timestamp: timeInMinuteSecond,
        })}
      />
      <View style={tw`flex-row ios:pb-4 mt-5`}>
        <BottomSheetTextInput
          placeholder={t('proposals.changeProposal.writeHerePlaceholder')}
          placeholderTextColor={tw.color('tagNeutralText')}
          style={tw`bg-textInputBackground items-center rounded-md px-4 py-2 border shadow-sm border-textInputBorder ${onFocusStyle} text-textPrimary flex-1`}
          keyboardType="default"
          value={comment}
          onChange={e => setComment(e.nativeEvent.text)}
          multiline={true}
          focusable={true}
          onFocus={() => setOnFocusStyle('border-bgInteractive')}
        />
        <View style={tw`ml-4`}>
          <PrimaryButton
            buttonStyle={tw`w-12 h-12 p-0 items-center`}
            child={<PinIcon color={'white'} width={20} height={20} />}
            onPress={handleSaveVideoComment}
          />
        </View>
      </View>
    </View>
  );
};

export default AddVideoCommentBottomSheetModal;
