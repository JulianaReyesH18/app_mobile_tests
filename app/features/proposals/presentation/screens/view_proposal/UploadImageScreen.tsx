import {SafeAreaView, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import React from 'react';

import ViewProposalFooter from './components/ViewProposalFooter';
import AppBar from '@app/common/components/AppBar';
import tw from 'styles';
import {SocialMediaPost} from './components/SocialMediaPost';
import {ActivityIndicator} from 'react-native-paper';
import OrbidiText from '@app/common/components/OrbidiText';
import useProposalMutations from '../../hooks/useProposalMutations';
import {useProposalsStore} from '../../stores/proposalStore';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import ImagePicker from './components/ImagePicker';

const UploadImageScreen = () => {
  const {t} = useTranslation();
  const {
    currentProposal,
    selectedProposalImageUpload,
    setSelectedProposalImageUpload,
    setLoading,
    loading,
  } = useProposalsStore();

  const {proposalsDeliverableUpdateMutation} = useProposalMutations();
  const {showAlert} = userGlobalAlertStore();
  const {navigate} = useNavigation<StackNavigation>();

  const handleUploadPhoto = async () => {
    setLoading(true);
    proposalsDeliverableUpdateMutation.mutate(
      {
        proposalUuid: currentProposal?.uuid || '',
        body: [
          {
            type: 'img',
            content:
              ProposalUtils.getImageUriBase64(selectedProposalImageUpload) ||
              '',
          },
        ],
      },
      {
        onSuccess: () => {
          showAlert({
            message: t(
              'proposals.changeProposal.sucessUploadImageNotificationTitle',
            ),
            type: 'warning',
            timeout: 6000,
          });

          navigate(ScreenRouteConstants.AllProposalsScreen);
          setSelectedProposalImageUpload(null);
        },
        onError: _error => {
          showAlert({
            message: t(
              'proposals.changeProposal.errorRequestNotificationTitle',
            ),
            type: 'error',
          });
          setSelectedProposalImageUpload(null);
        },
        onSettled: () => {
          setLoading(false);
        },
      },
    );
  };

  return (
    <SafeAreaView style={tw`flex-1`}>
      {loading ? (
        <View
          style={[
            tw`absolute h-full w-full justify-center items-center z-1 bg-transparentBlack`,
          ]}>
          <ActivityIndicator color={tw.color('white')} style={tw`mr-8px`} />
          <OrbidiText text="Uploading Image.." style={tw`text-white`} />
        </View>
      ) : null}
      <View style={tw`flex items-center`}>
        <AppBar
          title={t('proposals.viewProposal.uploadImage.previewHeaderTitle')}
        />

        <SocialMediaPost>
          <SocialMediaPost.Header />
          <SocialMediaPost.Body>
            <ImagePicker />
          </SocialMediaPost.Body>
          <SocialMediaPost.Footer />
        </SocialMediaPost>
      </View>
      <ViewProposalFooter
        primaryAction={{
          action: handleUploadPhoto,
          icon: '',
          label: t('proposals.viewProposal.finishButton'),
        }}
        secondaryAction={{
          action: () => console.log('Edit pressed'),
          icon: 'pencil-outline',
        }}
        tertiaryAction={{
          action: () => console.log('Assitant'),
          icon: 'assistant',
        }}
      />
    </SafeAreaView>
  );
};

export default UploadImageScreen;
