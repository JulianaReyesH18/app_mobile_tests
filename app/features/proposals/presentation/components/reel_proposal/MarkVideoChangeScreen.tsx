import AppBar from '@app/common/components/AppBar';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {t} from 'i18next';
import React, {useCallback, useEffect, useRef} from 'react';
import {Keyboard, SafeAreaView, View} from 'react-native';
import * as Progress from 'react-native-progress';
import {VideoRef} from 'react-native-video';
import tw from 'styles';
import {useProposalsStore} from '../../stores/proposalStore';
import ProposalCardVideo from '../ProposalCard/ProposalCardVideo';
import AddVideoCommentBottomSheetModal from './AddVideoCommentBottomSheetModal';
import {widthWithPadding} from '@app/common/constants/deviceConstants.ts';
import {useReelProposalStore} from '../../stores/reelProposalStore';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {Icon} from 'react-native-paper';

const MarkVideoChangeScreen = () => {
  const videoRef = useRef<VideoRef>(null);
  const {currentProposal} = useProposalsStore();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const proposalMainVideo = ProposalUtils.getMainVideo(
    currentProposal?.attachments!,
  );
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const keyboardVisibile = Keyboard.isVisible;

  const renderBackdrop = useCallback((props: any) => {
    return (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={2}
        opacity={0.8}
      />
    );
  }, []);

  useEffect(() => {
    resumeVideo();
    return () => {
      pauseVideo();
    };
  }, []);

  useEffect(() => {
    return () => {};
  }, [keyboardVisibile]);

  const pauseVideo = () => {
    if (videoRef?.current) {
      videoRef.current.pause();
    }
  };

  const resumeVideo = () => {
    if (videoRef?.current) {
      videoRef.current.resume();
    }
  };

  const handleProgress = (
    e: Readonly<{
      currentTime: number;
      playableDuration: number;
      seekableDuration: number;
    }>,
  ) => {
    let {currentTime} = e;
    if (currentTime === 0) return;
    setCurrentTime(currentTime);
  };

  const handleOnLoad = (
    data: Readonly<{
      duration: number;
    }>,
  ) => {
    const {duration} = data;
    if (duration === 0) return;
    setDuration(duration);
  };

  return (
    <SafeAreaView style={tw`h-full`}>
      <AppBar title={t('proposals.changeProposal.videoMarkersScreenTitlte')} />
      <View style={tw`flex-1 bg-black`}>
        <ProposalCardVideo
          uri={proposalMainVideo}
          videoRef={videoRef}
          resizeMode="cover"
          onProgress={handleProgress}
          onLoad={handleOnLoad}
          repeat
        />
      </View>
      <View style={tw`p-4`}>
        <MarkersBar videoLength={duration} currentTime={currentTime} />
        <PrimaryButton
          child={
            <View style={tw`flex-row items-center justify-center`}>
              <OrbidiText
                text={t('proposals.changeProposal.addVideoMarkerButton')}
                style={tw`text-white text-center`}
              />
            </View>
          }
          containerStyle={tw`rounded-60px mt-4`}
          buttonStyle={tw`rounded-60px`}
          onPress={() => {
            pauseVideo();
            bottomSheetModalRef.current?.present();
          }}
          isSecondary={false}
        />
      </View>

      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        enableDynamicSizing={true}
        onDismiss={resumeVideo}
        enableDismissOnClose={true}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        keyboardBlurBehavior="restore">
        {_ => (
          <BottomSheetView>
            <AddVideoCommentBottomSheetModal data={currentTime} />
          </BottomSheetView>
        )}
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default MarkVideoChangeScreen;

type MarkersBarProps = {
  videoLength: number;
  currentTime: number;
};

const MarkersBar = ({videoLength, currentTime}: MarkersBarProps) => {
  let currentProgress = 0;
  const {markers} = useReelProposalStore();

  if (videoLength !== 0 && currentTime !== 0) {
    currentProgress = currentTime / videoLength;
  } else {
    return null;
  }

  return (
    <View style={tw`w-${widthWithPadding}px h-50px mt-20px`}>
      <Progress.Bar
        progress={currentProgress}
        width={widthWithPadding}
        borderWidth={0}
        style={tw`rounded-60px mt-4`}
        color={'black'}
        unfilledColor={tw.color('unselectedDot')!}
      />
      {markers.map(marker => {
        const markerSecond = Math.floor(marker.start_second);
        const markerWidthPercentage = (markerSecond * 100) / videoLength;
        const left = (markerWidthPercentage / 100) * widthWithPadding;

        return (
          <View key={marker.id} style={tw`absolute left-${left}px bottom-20px`}>
            <OrbidiText
              style={tw`text-12px font-500 text-textSub`}
              text={DateTimeUtils.secondsToMinuteSecondFormat(markerSecond)}
            />
            <View style={tw` w-20px`}>
              <View style={tw`w-20px absolute`}>
                <Icon source="octagon" size={20} color={tw.color('white')} />
              </View>
              <Icon
                source="alert-octagon"
                size={20}
                color={tw.color('stateError')}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
};
