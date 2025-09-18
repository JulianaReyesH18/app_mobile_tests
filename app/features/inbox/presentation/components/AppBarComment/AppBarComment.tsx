import React from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import {screenWidth} from '@app/common/constants/deviceConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import {Icon} from 'react-native-paper';

interface AppBarCommentProps {
  name_user?: string;
  image_uri?: string;
  last_activity?: string;
  showGoBack?: boolean;
  leadingIcon?: string;
  backgroundColor?: string;
  onGoBack?: () => void;
  theme?: 'light' | 'dark';
  platformIcon?: React.ReactNode;
}

const AppBarComment = ({
  name_user,
  image_uri,
  last_activity,
  showGoBack = true,
  leadingIcon = 'arrow-left',
  backgroundColor = 'background',
  onGoBack,
  theme = 'light',
  platformIcon,
}: AppBarCommentProps) => {
  const {goBack} = useNavigation<StackNavigation>();

  const getBackgroundColor = () => {
    if (theme === 'dark') {
      return 'bg-black';
    }
    return `bg-${backgroundColor}`;
  };

  const handleGoBack = () => {
    if (showGoBack && onGoBack) {
      onGoBack();
    } else {
      goBack();
    }
  };

  return (
    <View style={tw`w-${screenWidth}px  py-5`}>
      <View
        style={tw`w-full flex-row items-center px-6 h-64px ${getBackgroundColor()}`}>
        <View style={tw`flex-row items-center flex-1 `}>
          <View style={tw`flex-initial justify-end items-center w-24px`}>
            {showGoBack && (
              <Pressable style={tw`flex-initial`} onPress={handleGoBack}>
                <Icon
                  source={leadingIcon}
                  size={18}
                  color={theme === 'light' ? '' : 'white'}
                />
              </Pressable>
            )}
          </View>
          <View
            style={tw`flex-1 flex-row justify-center items-center mx-4 gap-3`}>
            <Image
              style={tw`w-10 h-10 rounded-full`}
              source={{
                uri: image_uri || ORBIDI_ISOTYTPE_URL,
              }}
            />
            <View style={tw`flex-1 flex-col justify-center`}>
              <OrbidiText
                text={name_user}
                style={tw`items-stretch font-geistSemiBold capitalize
                  text-3 text-${theme === 'light' ? 'titlePrimary' : 'white'}`}
                numberOfLines={1}
              />
              {!!last_activity && (
                <Text style={tw`text-3 leading-4 font-geistMedium text-gray`}>
                  {`Hace ${last_activity}.`}
                </Text>
              )}
            </View>
          </View>
        </View>
        <View style={tw`flex-initial justify-end items-center w-24px`}>
          {platformIcon}
        </View>
      </View>
    </View>
  );
};

export {AppBarComment};
