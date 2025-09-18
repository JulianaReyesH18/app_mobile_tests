import AppBar from '@app/common/components/AppBar';
import OrbidiText from '@app/common/components/OrbidiText';
import React, {useCallback, useRef} from 'react';
import {
  FlatList,
  SafeAreaView,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {Icon} from 'react-native-paper';
import {VideoRef} from 'react-native-video';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import ProposalScreenRouteConstants from '@app/common/navigation/proposal_stack_navigator/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useReelProposalStore} from '../../stores/reelProposalStore';
import {StackNavigation} from '@app/common/navigation/types';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {useProposalsStore} from '../../stores/proposalStore';
import useProposalMutations from '../../hooks/useProposalMutations';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {t} from 'i18next';
import ProposalCardVideo from '../ProposalCard/ProposalCardVideo';
import tw from 'styles';
import {VideoCommentItem} from './VideoCommentItem';
import {ScrollView} from 'react-native-gesture-handler';
import SendChangesButton from '@app/features/proposals/presentation/components/SendChangesButton';

export const VideoAdjustmentsScreen = () => {
  const {currentProposal} = useProposalsStore();
  const videoRef = useRef<VideoRef>(null);
  const {navigate} = useNavigation<StackNavigation>();
  const {markers, clearMarkers} = useReelProposalStore();
  const proposalMainVideo = ProposalUtils.getMainVideo(
    currentProposal?.attachments!,
  );
  const infoIconColor = tw.color('textInputPlaceholderTextColor');
  const addChangeButtonColor = tw.color('primaryBase');
  const {requestChangeProposalMutation} = useProposalMutations();
  const {showAlert} = userGlobalAlertStore();
  const shouldDisableButton = markers.length === 0;

  const handleSendChangeRequest = () => {
    const bodyArray = markers.map(marker => ({
      start_second: marker.start_second,
      end_second: marker.end_second,
      content: marker.content,
    }));

    requestChangeProposalMutation.mutate(
      {
        proposalUuid: currentProposal?.uuid || '',
        additionalContent: {content: bodyArray, type: 'json'},
      },
      {
        onSuccess: result => {
          if (result.error) {
            showAlert({
              message: t(
                'proposals.changeProposal.errorRequestNotificationTitle',
              ),
              type: 'error',
            });
            return;
          }
          showAlert({
            message: t(
              'proposals.changeProposal.successRequestNotificationTitle',
            ),
            type: 'warning',
          });
          clearMarkers();
          navigate(ScreenRouteConstants.AllProposalsScreen);
        },
        onError: _error => {
          console.log('error', _error);

          showAlert({
            message: t(
              'proposals.changeProposal.errorRequestNotificationTitle',
            ),
            type: 'error',
          });
        },
      },
    );
  };

  const goToMarkVideoChangesScreen = () => {
    navigate(ScreenRouteConstants.ViewProposal, {
      screen: ProposalScreenRouteConstants.MarkVideoChangesScreen,
    } as any);
  };

  useFocusEffect(
    useCallback(() => {
      if (videoRef?.current) {
        videoRef.current.resume();
      }
    }, []),
  );

  return (
    <SafeAreaView>
      <ScrollView contentContainerStyle={tw`grow justify-between`}>
        <View>
          <AppBar title={'Ajustes video'} />

          <View style={tw`mx-6`}>
            <View style={tw`flex flex-row items-center gap-1`}>
              <OrbidiText
                text={t('proposals.changeProposal.videoClip')}
                style={tw`text-darkBackground text-sm`}
              />
              <Icon source="information" size={20} color={infoIconColor} />
            </View>
            <OrbidiText
              text={t('proposals.changeProposal.moveArrowsToLimitSeconds')}
              style={tw`text-textSoft text-xs mt-2`}
            />
            <View
              style={tw`h-50 flex justify-center items-center relative mt-4 rounded-12px overflow-hidden`}>
              <ProposalCardVideo
                uri={proposalMainVideo}
                videoRef={videoRef}
                controls={false}
                resizeMode="cover"
                style={tw`w-full h-full`}
                repeat={true}
                onLoad={() => {}}
                onProgress={() => {}}
              />
            </View>
            <View style={tw`mt-4`}>
              <FlatList
                data={markers}
                scrollEnabled={false}
                renderItem={({item, index}) => (
                  <VideoCommentItem marker={item} index={index} />
                )}
                keyExtractor={item => item.id}
              />
            </View>

            <TouchableWithoutFeedback onPress={goToMarkVideoChangesScreen}>
              <View style={tw`flex-row items-center gap-1.5 mt-4`}>
                <Icon source="plus" size={20} color={addChangeButtonColor} />
                <OrbidiText
                  text={
                    markers.length > 0
                      ? t('proposals.changeProposal.addAnotherChange')
                      : t('proposals.changeProposal.addChange')
                  }
                  style={tw`text-primaryBase text-sm`}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </View>
        <View style={tw` justify-end items-center mb-10 mt-2`}>
          <SendChangesButton
            disabled={shouldDisableButton}
            onSendRequest={handleSendChangeRequest}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
