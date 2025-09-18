import CloseIcon from '@app/common/components/icons/CloseIcon';
import CrashedShip from '@app/common/components/icons/CrashedShip';
import {ErrorFallbackComponentProps} from '@app/common/components/OrbidiErrorBoundary/types';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useTranslation} from 'react-i18next';
import {View, SafeAreaView} from 'react-native';
import tw from 'styles';
import SafePressable from '../SafePressable';

export default function FullScreenError({
  actionLabel,
  onReset,
}: Readonly<ErrorFallbackComponentProps>) {
  const {t} = useTranslation();
  const defaultActionLabel = t('error.fallbackAction.retry');

  return (
    <SafeAreaView style={tw`flex flex-1 px-6 pt-4.5 pb-10 relative`}>
      <SafePressable
        onPress={onReset}
        style={tw`justify-center ios:ml-2 ios:mt-2 items-center mr-auto android:-ml-2`}>
        <CloseIcon fill={tw.color('black')} width={24} height={24} />
      </SafePressable>
      <View style={tw`flex flex-1 items-center justify-center mb-4`}>
        <CrashedShip />
        <OrbidiText
          style={tw`text-8 text-center mt-8.5 mb-1 leading-10 font-geistSemiBold`}
          text={t('error.fallbackTitle')}
        />
        <OrbidiText
          style={tw`text-3.5 leading-5 text-textSoft text-center`}
          text={t('error.fallbackDescription')}
        />
      </View>
      <PrimaryButton
        containerStyle={tw`mt-auto h-12 ios:mx-4 ios:mb-4`}
        onPress={onReset}
        text={actionLabel ?? defaultActionLabel}
      />
    </SafeAreaView>
  );
}
