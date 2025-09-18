import React, {ReactElement, useEffect} from 'react';
import {Animated, StyleProp, ViewStyle} from 'react-native';

import {TouchableOpacity, View} from 'react-native';
import {Icon} from 'react-native-paper';
import {SafeAreaView} from 'react-native-safe-area-context';
import tw from 'styles';
import {widthWithPadding} from '../constants/deviceConstants';
import OrbidiText from './OrbidiText';
import {Shadow} from 'react-native-shadow-2';

interface AlertBoxProps {
  title?: string;
  message?: string;
  type?: 'info' | 'error' | 'warning' | 'success';
  onClose?: () => void;
  show: boolean;
  autoHide?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  hideAfter?: number;
  onHide?: (value: boolean) => void;
  floating?: boolean;
  showIcon?: boolean;
  iconSource?: string | ReactElement;
  iconPosition?: 'start' | 'center' | 'end';
  actionComponent?: React.ReactNode;
  timestamp?: number;
  testID?: string;
}

interface AlertBoxComponentColors {
  bgColor: string;
  borderColor: string;
  titleColor: string;
  messageColor: string;
  icon: string | ReactElement;
}

const HIDE_DELAY_SECONDS = 3000;
const ANIMATION_DURATION = 300;

const AlertBox = ({
  title,
  message,
  type,
  onClose,
  show,
  autoHide,
  containerStyle,
  hideAfter = HIDE_DELAY_SECONDS,
  onHide,
  floating = false,
  showIcon = false,
  iconSource = '',
  iconPosition = 'center',
  timestamp,
  actionComponent,
  testID,
}: AlertBoxProps) => {
  const absoluteStyle = floating ? `absolute z-99999999999 mt-4` : '';
  let properties = getProperties(type, iconSource);

  const opacity = React.useRef(new Animated.Value(0)).current;
  const [hide, setHide] = React.useState(false);

  useEffect(() => {
    setHide(false);
    let timer: NodeJS.Timeout | undefined;

    if (show) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(opacity, {
        toValue: 0,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start(() => {
        setHide(true);
      });
    }

    if (autoHide && show) {
      timer = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: ANIMATION_DURATION,
          useNativeDriver: true,
        }).start(() => {
          setHide(true);
          onHide && onHide(false);
        });
      }, hideAfter);

      return () => {
        if (timer) clearTimeout(timer);
      };
    }
  }, [show, autoHide, hideAfter, timestamp]);

  if (hide) return null;

  const isIconReactElement = typeof iconSource !== 'string';

  const renderAlertBox = () => {
    return (
      <Animated.View
        testID={testID}
        style={[
          tw`w-${widthWithPadding}px bg-${properties.bgColor} p-2.25 rounded-8px border-2 border-${properties.borderColor}`,
          {opacity: opacity},
          containerStyle,
        ]}>
        <View style={tw`flex-row items-${iconPosition}`}>
          {showIcon && (
            <View style={tw`mr-2.5 mt-0.5`}>
              {isIconReactElement ? (
                iconSource
              ) : (
                <Icon
                  source={properties.icon}
                  size={20}
                  color={tw.color(properties.titleColor)}
                />
              )}
            </View>
          )}
          <View style={tw`flex-1`}>
            {title && (
              <OrbidiText
                text={title}
                style={tw`text-${properties.titleColor} font-500 text-3.25 mb-1`}
              />
            )}
            {message !== undefined && (
              <OrbidiText
                text={message}
                style={tw`text-${properties.titleColor} text-3.25 leading-1.5`}
              />
            )}
          </View>
          {actionComponent && (
            <View style={tw`ml-auto`}>{actionComponent}</View>
          )}
          {onClose !== undefined && (
            <TouchableOpacity onPress={onClose} style={tw`ml-auto`}>
              <Icon
                source="close"
                size={20}
                color={tw.color(properties.messageColor)}
              />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    );
  };

  return floating ? (
    <SafeAreaView
      style={tw`justify-center ${absoluteStyle} items-center w-full`}>
      <Shadow offset={[0, 8]} distance={16} startColor="#03071214">
        {renderAlertBox()}
      </Shadow>
    </SafeAreaView>
  ) : (
    <View style={tw`justify-center ${absoluteStyle} items-center w-full`}>
      {renderAlertBox()}
    </View>
  );
};

function getProperties(
  type?: 'info' | 'error' | 'warning' | 'success',
  iconSource?: string | ReactElement,
): AlertBoxComponentColors {
  let colorPrefixName = 'Neutral';
  let icon = 'information';

  switch (type) {
    case 'error':
      colorPrefixName = 'Red';
      icon = 'information-outline';
      break;
    case 'warning':
      colorPrefixName = 'Orange';
      icon = 'alert-circle';
      break;
    case 'success':
      colorPrefixName = 'Green';
      icon = 'check-circle';
      break;
  }

  const shouldOverrideIcon =
    (typeof iconSource === 'string' && iconSource.length > 0) ||
    typeof iconSource !== 'string';

  return {
    bgColor: `tag${colorPrefixName}Bg`,
    borderColor: `tag${colorPrefixName}Border`,
    titleColor: `tag${colorPrefixName}Text`,
    messageColor: `tag${colorPrefixName}Icon`,
    icon: iconSource && shouldOverrideIcon ? iconSource : icon,
  };
}

export default AlertBox;
