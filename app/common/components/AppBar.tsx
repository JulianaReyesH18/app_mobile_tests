import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {View, ViewStyle} from 'react-native';
import tw from 'styles';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';

import {StackNavigation} from '@app/common/navigation/types';
import {screenWidth} from '@app/common/constants/deviceConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

import OrbidiIsotype from '@app/common/components/OrbidiIsotype';
import OrbidiText from '@app/common/components/OrbidiText';
import SafePressable from '@app/common/components/SafePressable';
import LeftArrowIcon from './icons/LeftArrowIcon';
import CloseIcon from './icons/CloseIcon';
import {useDebounce} from '../hooks/useDebounce';

interface AppBarProps {
  title?: string;
  showGoBack?: boolean;
  showOrbidiIsotype?: boolean;
  prefixComponent?: React.ReactNode;
  leadingIcon?: string;
  backgroundColor?: string;
  onGoBack?: () => void;
  bottomComponent?: React.ReactNode;
  titleFontSize?: number;
  theme?: 'light' | 'dark';
  actionComponent?: React.ReactNode;
  containerStyle?: ViewStyle;
  titleWeight?: string;
}

const LEADING_ICONS = {
  close: CloseIcon,
  arrowLeft: LeftArrowIcon,
};

const AppBar = ({
  title,
  showGoBack = true,
  showOrbidiIsotype = false,
  prefixComponent,
  leadingIcon = 'arrow-left',
  backgroundColor = 'background',
  onGoBack,
  bottomComponent,
  titleFontSize = 20,
  titleWeight = 'normal',
  theme = 'light',
  actionComponent,
  containerStyle,
}: AppBarProps) => {
  const {goBack} = useNavigation<StackNavigation>();
  const {debounce} = useDebounce();

  const {trackEvent} = useEventTrack();

  const getBackgroundColor = () => {
    if (theme === 'dark') {
      return 'bg-black';
    }

    return `bg-${backgroundColor}`;
  };

  const handleGoBack = () => {
    trackEvent('common.goBackButtonClicked');
    if (showGoBack && onGoBack) {
      debounce(onGoBack);
    } else {
      debounce(goBack);
    }
  };

  const LeadingIconComponent =
    leadingIcon === 'close' ? LEADING_ICONS.close : LEADING_ICONS.arrowLeft;

  const tap = Gesture.Tap();

  return (
    <View style={{...tw`w-[${screenWidth}px] px-4`, ...containerStyle}}>
      <View
        style={tw`w-full flex-row justify-between items-center h-16 ${getBackgroundColor()}`}>
        <View style={tw`w-10.5`}>
          {showGoBack && (
            <GestureDetector gesture={tap}>
              <SafePressable
                style={tw`justify-center items-center`}
                onPress={handleGoBack}>
                <LeadingIconComponent
                  width={24}
                  height={24}
                  fill={tw.color(theme === 'light' ? 'black' : 'white')}
                />
              </SafePressable>
            </GestureDetector>
          )}
        </View>
        <View style={tw`flex-1 justify-center items-center mx-4`}>
          {!!title && (
            <View style={tw`flex-row justify-center items-center`}>
              {prefixComponent && (
                <View style={tw`mr-2`}>{prefixComponent}</View>
              )}
              <OrbidiText
                text={title}
                style={tw`items-stretch font-${
                  titleWeight ?? 'geistSemiBold'
                } text-${titleFontSize}px text-${
                  theme === 'light' ? 'titlePrimary' : 'white'
                } text-center`}
              />
            </View>
          )}
          {bottomComponent && (
            <View style={tw`flex w-38`}>{bottomComponent}</View>
          )}
        </View>
        <View style={tw`flex-row justify-end items-center w-10.5 relative`}>
          {actionComponent}
          {showOrbidiIsotype && <OrbidiIsotype width={24} height={24} />}
        </View>
      </View>
    </View>
  );
};

export default AppBar;
