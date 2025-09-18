import {View, Pressable} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import tw from 'styles';
import {
  screenHeight,
  screenWidth,
  widthWithPadding,
} from '@app/common/constants/deviceConstants';
import {Image} from 'react-native';
import {RootStackParamList} from '@app/common/navigation/types';
import SafePressable from '@app/common/components/SafePressable';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import useProposalMutations from '../hooks/useProposalMutations';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import useDiscardChangesModal from '../hooks/useDiscardChangesModal';

export type DiscardChangeRequestModalScreenProps = NativeStackScreenProps<
  RootStackParamList,
  ScreenRouteConstants.DiscardChangeRequestModalScreen
>;

export default function DiscardChangeRequestModalScreen({
  route,
}: DiscardChangeRequestModalScreenProps) {
  const {feedbackGiven = false} = route?.params || {};

  const {updateProposalStateMutation, deleteFeedbackMutation} =
    useProposalMutations();
  const {modalConfig} = useDiscardChangesModal({
    feedbackGiven,
  });

  return (
    <View
      style={tw`h-[${screenHeight}px] w-[${screenWidth}px] relative flex items-center justify-center`}>
      <Pressable
        onPress={modalConfig.primaryButtonOnPress}
        style={tw`absolute top-0 left-0 w-full h-${screenHeight} bg-black opacity-50 z-10`}
      />
      <View
        style={tw`absolute w-[${widthWithPadding}px] bg-white rounded-[20px] z-11`}>
        <View style={tw`flex-1 items-end mt-3 mx-5`}>
          <SafePressable
            style={tw`justify-center items-center`}
            onPress={modalConfig.primaryButtonOnPress}>
            <CloseIcon width={24} height={24} fill={tw.color('black')} />
          </SafePressable>
        </View>
        <View style={tw`flex flex-row items-center justify-center rounded-2xl`}>
          <Image
            source={require('@assets/images/conversation-ai-agent.png')}
            style={tw`h-42.5 w-35 rounded-[32px] border border-orangeRefresh`}
          />
        </View>
        <View style={tw`flex flex-col items-center justify-center mt-5 px-5`}>
          <OrbidiText
            text={modalConfig.title}
            style={tw`text-xl font-geistMedium text-titlePrimary leading-8 tracking-tight text-black `}
          />
          <OrbidiText
            text={modalConfig.description}
            style={tw`text-sm text-textSoft font-normal text-center leading-[22px] tracking-tight mt-3`}
          />
        </View>
        <View style={tw`px-5 mt-8 gap-3 pb-8`}>
          <PrimaryButton
            onPress={modalConfig.primaryButtonOnPress}
            type={modalConfig.primaryButtonType}
            child={
              <OrbidiText
                text={modalConfig.primaryButtonText}
                style={tw`text-base font-medium text-white text-center leading-5`}
              />
            }
          />
          <PrimaryButton
            text={modalConfig.secondaryButtonText}
            onPress={modalConfig.secondaryButtonOnPress}
            loading={
              updateProposalStateMutation.isPending ||
              deleteFeedbackMutation.isPending
            }
            isSecondary
          />
        </View>
      </View>
    </View>
  );
}
