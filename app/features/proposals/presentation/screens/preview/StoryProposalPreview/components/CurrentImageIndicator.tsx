import React, {useEffect, useRef, useState, useCallback, useMemo} from 'react';
import {View, Animated, Easing} from 'react-native';
import tw from 'styles';

const CurrentImageIndicator = ({
  onProgressEnd,
  totalIndicators,
  currentIndex,
  isMediaPaused,
  mediaDuration,
  barColor = 'white/50',
  progressColor = 'white',
}: {
  onProgressEnd: () => void;
  totalIndicators: number;
  currentIndex: number;
  isMediaPaused: boolean;
  mediaDuration: number;
  barColor?: string;
  progressColor?: string;
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const animationRef = useMemo(
    () => ({current: null as Animated.CompositeAnimation | null}),
    [],
  );
  const [progress, setProgress] = useState(0);

  const createAnimation = useCallback(
    (duration: number) => {
      return Animated.timing(animatedValue, {
        toValue: 1,
        duration,
        delay: 500,
        easing: Easing.linear,
        useNativeDriver: false,
      });
    },
    [animatedValue],
  );

  const getContainerStyle = (isFirst: boolean, isLast: boolean) => {
    return [
      isFirst && tw`mr-2`,
      isLast && tw`ml-2`,
      !isFirst && !isLast && tw`mx-2`,
    ];
  };

  useEffect(() => {
    animatedValue.setValue(0);
    setProgress(0);

    const animation = createAnimation(mediaDuration);
    animationRef.current = animation;

    animation.start(({finished}) => {
      if (finished) {
        onProgressEnd();
      }
    });

    return () => {
      animationRef.current?.stop();
    };
  }, [currentIndex, createAnimation, mediaDuration]);

  useEffect(() => {
    if (isMediaPaused) {
      animationRef.current?.stop();
      animatedValue.stopAnimation(value => setProgress(value));
    } else {
      const remainingDuration = (1 - progress) * mediaDuration;
      const resumedAnimation = createAnimation(remainingDuration);
      animationRef.current = resumedAnimation;
      resumedAnimation.start(({finished}) => {
        if (finished) {
          onProgressEnd();
        }
      });
    }
  }, [isMediaPaused, progress, createAnimation, mediaDuration]);

  return (
    <View style={tw`flex-row justify-between`}>
      {Array.from({length: totalIndicators}).map((_, index) => {
        const isFirst = index === 0;
        const isLast = index === totalIndicators - 1;
        const visited = index < currentIndex;
        const isCurrent = index === currentIndex;

        const baseStyle = tw`flex-1 h-1 rounded-full bg-${barColor}`;
        const containerStyle = getContainerStyle(isFirst, isLast);

        if (isCurrent) {
          const animatedWidth = animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: ['0%', '100%'],
          });

          return (
            <View
              key={`${index}-${totalIndicators}`}
              style={[baseStyle, ...containerStyle]}>
              <Animated.View
                style={[
                  tw`h-1 bg-${progressColor} rounded-full`,
                  {width: animatedWidth},
                ]}
              />
            </View>
          );
        }

        return (
          <View
            key={`${index}-${totalIndicators}`}
            style={[
              baseStyle,
              ...containerStyle,
              visited ? tw`bg-${progressColor}` : tw`bg-${barColor}`,
            ]}
          />
        );
      })}
    </View>
  );
};

export default CurrentImageIndicator;
