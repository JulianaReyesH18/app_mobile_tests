import React, {useState, useEffect} from 'react';
import {Animated, ViewStyle} from 'react-native';

interface FadeProps {
  visible: boolean;
  style?: ViewStyle;
  children?: React.ReactNode;
}

const Fade = ({visible, style, children, ...rest}: FadeProps) => {
  const [isVisible, setIsVisible] = useState(visible);
  const visibility = useState(new Animated.Value(visible ? 1 : 0))[0];

  useEffect(() => {
    if (visible) {
      setIsVisible(true);
    }
    Animated.timing(visibility, {
      toValue: visible ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setIsVisible(visible);
    });
  }, [visible, visibility]);

  const containerStyle = {
    opacity: visibility.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    }),
    transform: [
      {
        scale: visibility.interpolate({
          inputRange: [0, 1],
          outputRange: [1.1, 1],
        }),
      },
    ],
  };

  const combinedStyle = [containerStyle, style];

  return (
    <Animated.View
      style={[isVisible ? combinedStyle : containerStyle]}
      {...rest}>
      {isVisible ? children : null}
    </Animated.View>
  );
};

export default Fade;
