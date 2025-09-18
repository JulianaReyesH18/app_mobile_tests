import OrbidiText from '@app/common/components/OrbidiText';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import {t} from 'i18next';
import SafeTouchableOpacity from '@app/common/components/SafeTouchableOpacity';

interface SeeMoreButtonProps {
  onPress: () => void;
}

export default function SeeMoreButton({onPress}: SeeMoreButtonProps) {
  return (
    <SafeTouchableOpacity
      onPress={onPress}
      style={tw`flex-row items-center w-auto`}>
      <OrbidiText
        text={t('home.seeMore')}
        style={tw`text-textSub mr-0.5 text-textSoft font-geistMedium`}
      />
      <Icon source="chevron-right" size={20} color={tw.color('textSoft')} />
    </SafeTouchableOpacity>
  );
}
