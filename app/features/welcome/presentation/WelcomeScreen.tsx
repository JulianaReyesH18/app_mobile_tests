import OrbidiIsotype from '@app/common/components/OrbidiIsotype';
import CarouselItem from '@app/features/welcome/presentation/components/CarouselItem';
import NextButton from '@app/features/welcome/presentation/components/NextButton';
import Paginator from '@app/common/components/Paginator';
import {useWelcomeStore} from '@app/features/welcome/presentation/stores/welcomeStore';
import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  SafeAreaView,
  View,
} from 'react-native';
import tw from 'styles';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const WelcomeScreen = () => {
  const {trackEvent} = useEventTrack();
  const {slides, currentSlide, setCurrentSlide} = useWelcomeStore();
  const [previousScrollX, setPreviousScrollX] = useState(0);

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({animated: true, index: currentSlide});
    }

    trackEvent(
      currentSlide === 0
        ? 'welcome.firstSlideViewed'
        : 'welcome.secondSlideViewed',
    );
  }, [currentSlide]);

  const viewConfig = React.useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;
  const scrollX = React.useRef(new Animated.Value(0)).current;

  const viewableItemsChanged = React.useRef(({viewableItems}: any) => {
    setCurrentSlide(viewableItems[0].index);
  }).current;

  const handleMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const currentScrollX = event.nativeEvent.contentOffset.x;
    if (currentScrollX > previousScrollX) {
      trackEvent('welcome.slideDragLeft');
    } else if (currentScrollX < previousScrollX) {
      trackEvent('welcome.slideDragRight');
    }
    setPreviousScrollX(currentScrollX);
  };

  return (
    <SafeAreaView>
      <View style={tw`flex h-full`}>
        <OrbidiIsotype width={48} height={48} style={tw`mt-4 mb-9 mx-auto`} />
        <View style={tw`flex items-center flex-1`}>
          <FlatList
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            data={slides}
            renderItem={({item}) => <CarouselItem {...item} />}
            bounces={false}
            keyExtractor={item => item.id.toString()}
            onScroll={Animated.event(
              [{nativeEvent: {contentOffset: {x: scrollX}}}],
              {useNativeDriver: false},
            )}
            onViewableItemsChanged={viewableItemsChanged}
            viewabilityConfig={viewConfig}
            scrollEventThrottle={32}
            ref={flatListRef}
            onScrollToIndexFailed={() => {
              const wait = new Promise(resolve => setTimeout(resolve, 500));
              wait.then(() => {
                flatListRef.current?.scrollToIndex({
                  index: 0,
                  animated: true,
                });
              });
            }}
            onMomentumScrollEnd={handleMomentumScrollEnd}
          />
        </View>
        <View style={tw`w-full mb-8 flex-initial`}>
          <Paginator data={slides} currentIndex={currentSlide} />
        </View>
        <View style={tw`w-full p-4 flex-initial`}>
          <NextButton />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;
