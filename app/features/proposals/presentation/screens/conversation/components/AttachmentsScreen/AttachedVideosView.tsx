import CloseIconOpacity from '@app/common/components/icons/CloseIconOpacity';
import VideoCard from '@app/common/components/icons/VideoCard';
import VideoPlayer from '@app/common/components/VideoPlayer';
import {screenWidth} from '@app/common/constants/deviceConstants';
import {MessageAttachment} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import {useNavigation} from '@react-navigation/native';
import React, {useRef, useState} from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {Pressable} from 'react-native-gesture-handler';
import {ActivityIndicator} from 'react-native-paper';
import {VideoRef} from 'react-native-video';
import tw from 'styles';

type AttachedVideosViewProps = {
  videos: MessageAttachment[];
};

const AttachedVideosView = ({videos}: AttachedVideosViewProps) => {
  const navigation = useNavigation();
  const videoRef = useRef<VideoRef>(null);
  const flatListRef = useRef<FlatList>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [isPLaying, setIsPlaying] = useState(true);
  const [isLoading, setIsLoading] = useState(() => videos.length === 1);
  const [videoDimensions, setVideoDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);

  const onVideoLoad = (data: any) => {
    setIsLoading(false);
    const {width, height} = data.naturalSize;
    const computedHeight = screenWidth * (height / width);
    setVideoDimensions({width: screenWidth, height: computedHeight});
    videoRef.current?.resume();
  };

  const handleTogglePlay = () => {
    setIsPlaying(() => {
      if (isPLaying) {
        videoRef.current?.pause();
      } else {
        videoRef.current?.resume();
      }

      return !isPLaying;
    });
  };

  const renderVideo = (video: MessageAttachment) => {
    const containerStyle: StyleProp<ViewStyle> = videoDimensions
      ? tw`w-[${videoDimensions.width}px] h-[${videoDimensions.height}px]`
      : tw`max-w-full overflow-hidden`;
    return (
      <Pressable
        style={tw`relative w-full z-99 py-4`}
        onPress={handleTogglePlay}>
        <VideoPlayer
          uri={video.content}
          videoRef={videoRef}
          containerStyle={containerStyle}
          autoplay
          onError={e => console.log('error', e)}
          repeat
          disablePlayIcon
          ignoreSilentSwitch="ignore"
          onLoad={onVideoLoad}
        />
      </Pressable>
    );
  };
  const renderVideoCard = ({
    item,
    index,
  }: {
    item: MessageAttachment;
    index: number;
  }) => {
    const handlePressCard = () => {
      setSelectedVideo(item.content);
      flatListRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0,
      });
    };

    return (
      <TouchableOpacity style={tw`py-4`} onPress={handlePressCard}>
        <VideoCard />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={tw`flex-1`}>
      <View style={tw`items-end pr-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <CloseIconOpacity />
        </TouchableOpacity>
      </View>
      {isLoading && (
        <ActivityIndicator
          size="small"
          color="#000"
          style={tw`w-full h-full`}
        />
      )}
      <FlatList
        ref={flatListRef}
        data={videos}
        renderItem={({item, index}) => {
          if (selectedVideo === item.content || videos.length === 1) {
            return renderVideo(item);
          }
          return renderVideoCard({item, index});
        }}
        keyExtractor={item => item.uuid}
        contentContainerStyle={tw`pt-4`}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default AttachedVideosView;
