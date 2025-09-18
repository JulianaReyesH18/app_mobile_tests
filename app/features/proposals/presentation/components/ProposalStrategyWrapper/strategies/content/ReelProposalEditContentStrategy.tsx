import LoadingIndicator from '@app/common/components/LoadingIndicator';
import PinIcon from '@app/common/components/icons/PinIcon';
import {screenWidth} from '@app/common/constants/deviceConstants';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useReelProposalStore} from '@app/features/proposals/presentation/stores/reelProposalStore';
import {useCallback, useEffect, useRef, useState} from 'react';
import {FlatList, Keyboard, Platform, View} from 'react-native';
import tw from 'styles';
import ChangeRequestFooter from '../../../ChangeRequest/ChangeRequestFooter';
import EditProposalHeader from '../../../EditProposalHeader';
import AlternativeButton from '../../../ProposalCard/AlternativeButton';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {useTranslation} from 'react-i18next';
import {ScrollView} from 'react-native-gesture-handler';
import {VideoRef} from 'react-native-video';
import ReelVideoPreview from '../../../ReelVideoPreview';
import AddVideoCommentBottomSheetModal from '../../../reel_proposal/AddVideoCommentBottomSheetModal';
import {VideoCommentItem} from '../../../reel_proposal/VideoCommentItem';
import React from 'react';

export default function ReelProposalEditContentStrategy() {
  const {setScreenContentContext} = useProposalContentContext();
  const {t} = useTranslation();

  useEffect(() => {
    setScreenContentContext({
      content: <ReelProposalEditContent />,
      primaryAction: null,
      secondaryAction: null,
      tertiaryAction: null,
      title: t('proposals.viewProposal.headerTitle'),
      titleComponent: null,
      footer: <ReelProposalEditFooter />,
      showUpdatePublicationTime: false,
    });
  }, []);

  return <></>;
}

function ReelProposalEditContent() {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const videoRef = useRef<VideoRef>(null);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const keyboardVisibile = Keyboard.isVisible;
  const [currentTime, setCurrentTime] = useState(0);
  const {markers} = useReelProposalStore();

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

  const handleProgress = (currentTime: number) => {
    if (currentTime === 0) return;
    setCurrentTime(currentTime);
  };

  const videoPreviewHeight =
    markers.length > 0 ? screenWidth * 1.3 : screenWidth * 1.5;

  if (!currentProposal)
    return <LoadingIndicator text={t('auth.login.loading')} />;

  return (
    <View style={tw`flex-1`}>
      <EditProposalHeader
        title={t('proposals.changeProposal.requestChanges')}
      />
      <ScrollView contentContainerStyle={tw``} style={tw`flex-1`}>
        <View style={tw``}>
          <View style={tw`h-${videoPreviewHeight}px items-center mb-4`}>
            <ReelVideoPreview
              mode="view"
              videoRef={videoRef}
              onProgressCallback={handleProgress}
            />
          </View>
          <View style={tw`ml-4`}>
            <AlternativeButton
              text={t('proposals.changeProposal.addVideoMarkerButton')}
              onPress={() => {
                pauseVideo();
                bottomSheetModalRef.current?.present();
              }}
              theme={'light'}
              icon={<PinIcon width={20} height={20} />}
            />
          </View>
          <View style={tw`mt-4 px-4 mb-4`}>
            <FlatList
              data={markers}
              nestedScrollEnabled={true}
              scrollEnabled={false}
              renderItem={({item, index}) => (
                <VideoCommentItem marker={item} index={index} />
              )}
              keyExtractor={item => item.id}
            />
          </View>
        </View>
        <BottomSheetModal
          ref={bottomSheetModalRef}
          index={0}
          enableDynamicSizing={Platform.OS === 'ios'}
          onDismiss={resumeVideo}
          snapPoints={Platform.OS === 'ios' ? undefined : ['50%', '50%']}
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
      </ScrollView>
    </View>
  );
}

const ReelProposalEditFooter = () => {
  return <ChangeRequestFooter />;
};
