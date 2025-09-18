import React, {useCallback} from 'react';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Image, Pressable, SafeAreaView, TextInput, View} from 'react-native';
import {Icon} from 'react-native-paper';
import {useProposalsStore} from '../stores/proposalStore';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {StackNavigation} from '@app/common/navigation/types';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import OrbidiText from '@app/common/components/OrbidiText';
import AppBar from '@app/common/components/AppBar';
import tw from 'styles';
import {
  ProposalMode,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import PrimaryButton from '@app/common/components/PrimaryButton';
import DismissKeyboardHOC from '@app/common/components/DismissKeyboardHOC';

interface EditCaptionProposalScreenProps {
  text?: string;
}

const EditCaptionProposalScreen: React.FC<EditCaptionProposalScreenProps> = ({
  text,
}) => {
  const {t} = useTranslation();
  const {currentProposal, setCurrentProposal} = useProposalsStore();
  const {showAlert} = userGlobalAlertStore();

  const [textValue, setTextValue] = React.useState(
    () => text ?? ProposalUtils.getMainText(currentProposal?.attachments!),
  );
  const navigation = useNavigation<StackNavigation>();
  const captionTextInputRef = React.createRef<TextInput>();
  const {proposalsDeliverableUpdateMutation} = useProposalMutations();

  useFocusEffect(
    useCallback(() => {
      if (captionTextInputRef?.current) {
        captionTextInputRef.current?.focus();
      }
    }, []),
  );

  const onUpdateCaptionHandler = () => {
    proposalsDeliverableUpdateMutation.mutate(
      {
        body: [{type: 'text', content: textValue}],
        proposalUuid: currentProposal?.uuid!,
      },
      {
        onSuccess: data => {
          showAlert({
            message: t('proposals.changeProposal.successCaptionUpdate'),
            type: 'success',
          });

          const currentAttachments = currentProposal?.attachments;
          const newAttachments = currentAttachments?.map(attachment => {
            if (attachment.type === 'text') {
              return {
                ...attachment,
                content: ProposalUtils.getMainText(data.data?.attachments!),
              };
            }

            return attachment;
          });

          setCurrentProposal({
            ...currentProposal!,
            attachments: newAttachments!,
          });
          navigation.goBack();
        },
        onError: () => {
          showAlert({
            message: t('proposals.errors.updateCaption'),
            type: 'error',
          });
        },
      },
    );
  };

  const image = ProposalUtils.getMainImage(currentProposal?.attachments!);

  return (
    <DismissKeyboardHOC>
      <SafeAreaView style={tw`flex items-center h-full`}>
        <AppBar
          title={t('proposals.viewProposal.editCaptionHeaderTitle')}
          prefixComponent={
            <Image
              source={{uri: image}}
              style={tw`w-32px h-32px rounded-6px`}
              resizeMode="cover"
            />
          }
        />
        <View style={tw`flex-row w-11/12 mt-2`}>
          <OrbidiText
            text={t(
              `proposals.captionTitle.${
                currentProposal?.type === ProposalType.CHOICE
                  ? ProposalMode.SINGLE_MULTIMEDIA_POST
                  : 'default'
              }`,
            )}
            style={tw`text-gray text-xs`}
          />
          <Pressable
            style={[tw`justify-center items-center ml-1`]}
            onPress={() => navigation.goBack()}>
            <Icon source="information" size={16} color={tw.color('gray')} />
          </Pressable>
        </View>
        <TextInput
          style={tw`w-11/12 border-2 border-lightGrayBorderColor rounded-lg mt-3 font-geistRegular text-black text-sm pl-3`}
          multiline={true}
          numberOfLines={4}
          placeholder={t('proposals.changeProposal.changeCaptionPlaceholder')}
          ref={captionTextInputRef}
          textAlignVertical="top"
          value={textValue}
          onChange={e => setTextValue(e.nativeEvent.text)}
        />

        <View style={tw`flex-grow`} />
        <View style={tw`w-11/12 my-4`}>
          <PrimaryButton
            onPress={onUpdateCaptionHandler}
            text={t('proposals.viewProposal.editCaptionUpdateButton')}
          />
        </View>
      </SafeAreaView>
    </DismissKeyboardHOC>
  );
};

export default EditCaptionProposalScreen;
