import {Dispatch, SetStateAction, useCallback, useEffect, useRef} from 'react';
import {Attachment} from '@app/features/proposals/domain/entities/Proposal';
import {Animated, FlatList, TouchableOpacity, View} from 'react-native';
import tw from 'styles';
import {IconButton} from 'react-native-paper';
import ProposalCarouselItem from '@app/features/proposals/presentation/components/ProposalCarouselItem';

interface ProposalCarouselProps {
  width: number;
  attachments: Attachment[];
  currentSlide: number;
  setCurrentSlide: Dispatch<SetStateAction<number>>;
  scrollEnabled?: boolean;
}

interface ProposalCarouselControlsProps {
  attachments: Attachment[];
  currentSlide: number;
  setCurrentSlide: Dispatch<SetStateAction<number>>;
}

export default function ProposalCarousel({
  attachments,
  width,
  currentSlide,
  setCurrentSlide,
  scrollEnabled = true,
}: Readonly<ProposalCarouselProps>) {
  const flatListRef = useRef<FlatList>(null);

  const scrollX = useRef(new Animated.Value(0)).current;

  const viewableItemsChanged = useRef(({viewableItems}: any) => {
    setCurrentSlide(viewableItems[0]?.index ?? 0);
  }).current;

  const viewConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({animated: true, index: currentSlide});
    }
  }, [currentSlide]);

  const renderItem = useCallback(
    ({item, index}: {item: Attachment; index: number}) => (
      <ProposalCarouselItem
        isVisibile={currentSlide === index}
        media={item}
        width={width}
      />
    ),
    [currentSlide],
  );

  if (attachments.length === 0) {
    return null;
  }

  return (
    <FlatList
      windowSize={attachments.length + 1}
      initialNumToRender={1}
      scrollEnabled={scrollEnabled}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      data={attachments}
      renderItem={renderItem}
      bounces={false}
      keyExtractor={item => item.content?.toString()}
      onScroll={Animated.event([{nativeEvent: {contentOffset: {x: scrollX}}}], {
        useNativeDriver: false,
      })}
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
      getItemLayout={(_, index) => ({
        length: width,
        offset: width * index,
        index,
      })}
      maxToRenderPerBatch={1}
    />
  );
}

ProposalCarousel.Controls = function Controls({
  attachments,
  currentSlide,
  setCurrentSlide,
}: ProposalCarouselControlsProps) {
  const isLastSlide = currentSlide === attachments.length - 1;
  const isFirstSlide = currentSlide === 0;

  return (
    <>
      {!isFirstSlide && (
        <View style={tw`absolute left-1 top-[50%]`}>
          <TouchableOpacity
            onPress={() => setCurrentSlide(prev => Math.max(prev - 1, 0))}>
            <IconButton
              icon={'chevron-left'}
              style={[
                tw`w-[28px] h-[28px] bg-white opacity-80`,
                {
                  transform: [{translateY: -14}],
                },
              ]}
            />
          </TouchableOpacity>
        </View>
      )}
      {!isLastSlide && (
        <View style={tw`absolute right-1 top-[50%]`}>
          <TouchableOpacity
            onPress={() =>
              setCurrentSlide(prev =>
                Math.min(prev + 1, attachments.length - 1),
              )
            }>
            <IconButton
              icon={'chevron-right'}
              style={[
                tw`w-[28px] h-[28px] bg-white opacity-80`,
                {
                  transform: [{translateY: -14}],
                },
              ]}
            />
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};
