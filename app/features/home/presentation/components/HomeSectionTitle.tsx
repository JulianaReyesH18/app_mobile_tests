import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import SeeMoreButton from '@app/features/home/presentation/components/SeeMoreButton';
import {ReactElement} from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

interface HomeSectionTitleProps {
  icon: ReactElement;
  title: string;
  onMorePress?: () => void;
  enableMore?: boolean;
}

export default function HomeSectionTitle({
  icon,
  title,
  onMorePress,
  enableMore,
}: HomeSectionTitleProps) {
  const {trackEvent} = useEventTrack();

  const handleMorePress = () => {
    trackEvent('home.moduleMoreClicked');
    onMorePress?.();
  };

  return (
    <View style={tw`flex-row items-center`}>
      {icon}
      <OrbidiText
        style={tw`text-textSub font-geistMedium px-2 flex-1`}
        numberOfLines={2}
        text={title}
      />
      {enableMore && <SeeMoreButton onPress={handleMorePress} />}
    </View>
  );
}
