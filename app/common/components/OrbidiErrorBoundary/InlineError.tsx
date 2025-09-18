import CrashedShip from '@app/common/components/icons/CrashedShip';
import {ErrorFallbackComponentProps} from '@app/common/components/OrbidiErrorBoundary/types';
import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {View, Pressable} from 'react-native';
import tw from 'styles';

export default function InlineError({
  onReset,
}: Readonly<ErrorFallbackComponentProps>) {
  const {t} = useTranslation();

  return (
    <Pressable
      onPress={onReset}
      style={tw`flex flex-row items-center justify-center gap-4 max-w-full px-4`}>
      <CrashedShip width={48} height={48} />
      <View style={tw`flex flex-1 justify-center`}>
        <OrbidiText
          style={tw`text-5 mb-1 font-geistMedium`}
          text={t('error.fallbackTitle')}
        />
        <OrbidiText
          style={tw`text-3 leading-5 text-textSoft text-justify`}
          text={t('error.fallbackDescription')}
        />
      </View>
    </Pressable>
  );
}
