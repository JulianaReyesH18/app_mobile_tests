import CrashedShip from '@app/common/components/icons/CrashedShip';
import {ErrorFallbackComponentProps} from '@app/common/components/OrbidiErrorBoundary/types';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';

export default function SectionError({
  actionLabel,
  onReset,
}: Readonly<ErrorFallbackComponentProps>) {
  const {t} = useTranslation();
  const defaultActionLabel = t('error.fallbackAction.retry');

  return (
    <View
      style={tw`flex flex-row items-center p-4 gap-4 border border-tagNeutralBorder rounded-xl bg-white`}>
      <CrashedShip width={80} height={80} />
      <View style={tw`flex flex-1 items-start justify-center`}>
        <OrbidiText
          style={tw`text-4.5 text-left mb-1 font-geistMedium`}
          text={t('error.fallbackTitle')}
        />
        <OrbidiText
          style={tw`text-3.5 leading-5 text-textSoft text-left`}
          text={t('error.fallbackDescription')}
        />
        <PrimaryButton
          containerStyle={tw`mt-4`}
          onPress={onReset}
          text={actionLabel ?? defaultActionLabel}
          buttonStyle={tw`py-2 px-4 text-2`}
          isSecondary
        />
      </View>
    </View>
  );
}
