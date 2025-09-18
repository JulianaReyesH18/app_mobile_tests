import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Pressable, StyleProp, View, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {ActivityIndicator, Icon} from 'react-native-paper';
import {Shadow, ShadowProps} from 'react-native-shadow-2';
import tw from 'styles';

interface AlternativeButtonProps {
  onPress: () => void;
  text?: string;
  content?: React.ReactNode;
  icon?: React.ReactNode;
  theme?: 'dark' | 'light';
  iconSrc?: string;
  lightGradientColors?: string[];
  loading?: boolean;
  linearGradientStyle?: StyleProp<ViewStyle>;
  pressableStyle?: StyleProp<ViewStyle>;
  ShadowProps?: Partial<ShadowProps>;
  fullWidth?: boolean;
}

const AlternativeButton = ({
  onPress,
  text,
  icon,
  theme = 'dark',
  iconSrc,
  lightGradientColors,
  loading,
  linearGradientStyle,
  content,
  pressableStyle,
  shadowProps,
  fullWidth = false,
}: Readonly<AlternativeButtonProps>) => {
  const {t} = useTranslation();

  const isDarkTheme = theme === 'dark';

  const shadowStartColor = isDarkTheme
    ? 'rgba(3, 7, 18)'
    : 'rgba(3, 7, 18, 0.03)';
  const shadowEndColor = isDarkTheme
    ? 'rgba(3, 7, 18, 0.0)'
    : 'rgba(3, 7, 18, 0.03)';

  const getGradientColors = () => {
    if (isDarkTheme) {
      return ['rgba(255, 255, 255, 0.16)', 'rgba(255, 255, 255, 0)'];
    }

    if (lightGradientColors) {
      return lightGradientColors;
    }
    return ['rgba(255, 255, 255, 1)', 'rgba(255, 255, 255, 1)'];
  };
  const textColor = isDarkTheme ? 'text-white' : 'text-darkBackground';
  const iconColor = isDarkTheme ? tw.color('white') : tw.color('textPrimary');

  const getIcon = () => {
    if (icon) return icon;

    if (iconSrc) {
      return <Icon size={16} source={iconSrc} color={iconColor} />;
    }

    return null;
  };

  return (
    <Shadow
      distance={1}
      startColor={shadowStartColor}
      endColor={shadowEndColor}
      offset={[0, 1]}
      {...shadowProps}>
      <Pressable
        onPress={onPress}
        style={[
          tw`rounded-3xl border border-lightGrayBorderColor `,
          pressableStyle,
        ]}
        disabled={loading}>
        <LinearGradient
          colors={getGradientColors()}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 0.3}}
          style={[
            tw`flex-row rounded-3xl py-1.3 px-3 items-center justify-center `,
            linearGradientStyle,
          ]}>
          {loading ? (
            <ActivityIndicator size={16} />
          ) : (
            <View style={tw`flex-row gap-1.5 ${fullWidth ? 'w-full' : ''}`}>
              {content ? (
                content
              ) : (
                <>
                  {getIcon()}
                  <OrbidiText
                    text={text ?? t('proposals.edit')}
                    style={tw`${textColor} text-xs font-geistMedium`}
                  />
                </>
              )}
            </View>
          )}
        </LinearGradient>
      </Pressable>
    </Shadow>
  );
};

export default AlternativeButton;
