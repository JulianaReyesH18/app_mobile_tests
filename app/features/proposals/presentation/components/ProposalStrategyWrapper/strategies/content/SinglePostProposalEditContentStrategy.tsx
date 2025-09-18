import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Image, ScrollView, View} from 'react-native';
import tw from 'styles';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants.ts';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import EditProposalHeader from '@app/features/proposals/presentation/components/EditProposalHeader';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import ChangeRequestFooter from '../../../ChangeRequest/ChangeRequestFooter';
import {SocialMediaPost} from '@app/features/proposals/presentation/screens/view_proposal/components/SocialMediaPost';
import ProposalCarousel from '../../../ProposalCarousel';
import Paginator from '@app/common/components/Paginator';
import AlternativeButton from '../../../ProposalCard/AlternativeButton';
import PaintPencilIcon from '@app/common/components/icons/PaintPencilIcon';

export default function SinglePostProposalEditContentStrategy() {
  const {setScreenContentContext} = useProposalContentContext();

  useEffect(() => {
    setScreenContentContext({
      content: <SinglePostProposalEditContent />,
      primaryAction: null,
      secondaryAction: null,
      tertiaryAction: null,
      title: null,
      titleComponent: <EditProposalHeader />,
      footer: <ChangeRequestFooter />,
      showUpdatePublicationTime: false,
    });
  }, []);

  return <></>;
}

function SinglePostProposalEditContent() {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {currentProposal, editedProposalImage, setEditedProposalImage} =
    useProposalsStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const caption = ProposalUtils.getMainText(currentProposal?.attachments ?? []);

  const attachments = ProposalUtils.getMultimediaAttachments(
    currentProposal?.attachments ?? [],
  );

  const getMediaContent = () => {
    if (editedProposalImage) {
      return (
        <Image
          source={{
            uri: ProposalUtils.getImageUriBase64(editedProposalImage),
          }}
          style={tw`w-full h-full`}
        />
      );
    }

    return (
      <ProposalCarousel
        attachments={attachments}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        width={widthWithPadding}
        scrollEnabled={attachments.length > 1}
      />
    );
  };

  useEffect(() => {
    setEditedProposalImage(null);
  }, []);

  if (!currentProposal)
    return <LoadingIndicator text={t('auth.login.loading')} />;

  return (
    <ScrollView style={tw`flex-1`} showsVerticalScrollIndicator={false}>
      <EditProposalHeader
        title={t('proposals.changeProposal.requestChanges')}
      />
      <SocialMediaPost style={tw`w-${widthWithPadding}px mx-auto bg-white`}>
        <SocialMediaPost.Header />
        <SocialMediaPost.Body>
          {getMediaContent()}
          <View style={[tw`flex-row absolute  bottom-4 right-3.5`]}>
            <AlternativeButton
              theme="light"
              onPress={() => navigate(ScreenRouteConstants.PhotoEditScreen)}
              icon={<PaintPencilIcon />}
              text={t('proposals.changeProposal.markEditImageButton')}
            />
          </View>
          <View style={tw`absolute left-0 right-0 bottom-0 w-full pb-2`}>
            {attachments.length > 1 && (
              <Paginator
                data={attachments}
                currentIndex={currentSlide}
                indicatorStyle={tw`mx-0.5 mb-2`}
                indicatorColor={(isActive: boolean) =>
                  isActive ? 'bg-white' : 'bg-lightUnselectedDot'
                }
              />
            )}
          </View>
        </SocialMediaPost.Body>
        <SocialMediaPost.Footer>
          <OrbidiText text={caption} style={tw`text-xs ml-0.5`} />
        </SocialMediaPost.Footer>
      </SocialMediaPost>
    </ScrollView>
  );
}
