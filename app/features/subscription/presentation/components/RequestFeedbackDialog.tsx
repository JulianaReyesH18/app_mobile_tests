import {TouchableOpacity, View} from 'react-native';
import React from 'react';
import tw from 'styles';
import LinearGradient from 'react-native-linear-gradient';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import {screenHeight} from '@app/common/constants/deviceConstants';
import {useTranslation} from 'react-i18next';
import CheckCircleOutlineIcon from '@app/common/components/icons/CheckCircleOutlineIcon';

interface RequestFeedbackDialogProps {
  onClose: () => void;
}

export default function RequestFeedbackDialog({
  onClose,
}: RequestFeedbackDialogProps) {
  const {t} = useTranslation();
  return (
    <View
      style={tw`p-5 absolute z-10 ios:h-${screenHeight * 0.25} android:h-${
        screenHeight * 0.235
      } w-full justify-center`}>
      <View style={tw`absolute inset-0 opacity-70 z-10 bg-titlePrimary`} />

      <LinearGradient
        colors={[tw.color('white')!, tw.color('secondaryBtnGradientEnd')!]}
        style={tw`rounded-3xl pt-4 px-5 pb-6 z-20 shadow-md justify-center`}>
        <View style={tw`items-end`}>
          <TouchableOpacity onPress={onClose}>
            <CloseIcon fill="#000" width={24} height={24} />
          </TouchableOpacity>
        </View>

        <View style={tw`mb-6`}>
          <View style={tw`items-center`}>
            <View
              style={tw`bg-sentimentStatus-positiveLight rounded-full p-1.5`}>
              <CheckCircleOutlineIcon />
            </View>
          </View>
          <OrbidiText
            style={tw`text-xl font-geistMedium mb-1 text-center mt-3`}
            text={t('yourServices.cancellationFlow.feedbackDialog.title')}
          />
          <OrbidiText
            style={tw`text-textSoft text-center text-sm mt-1`}
            text={t('yourServices.cancellationFlow.feedbackDialog.description')}
          />
        </View>
      </LinearGradient>
    </View>
  );
}
