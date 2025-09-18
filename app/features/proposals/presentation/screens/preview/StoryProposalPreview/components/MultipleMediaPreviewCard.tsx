import {launchImageLibrary} from 'react-native-image-picker';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Platform, TextInput, View} from 'react-native';
import {SocialMediaPost} from '@app/features/proposals/presentation/screens/view_proposal/components/SocialMediaPost';
import AlternativeButton from '@app/features/proposals/presentation/components/ProposalCard/AlternativeButton';
import ProposalCardImage from '@app/features/proposals/presentation/components/ProposalCard/ProposalCardImage';
import ProposalCarousel from '@app/features/proposals/presentation/components/ProposalCarousel';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {ProposalMode} from '@app/features/proposals/domain/entities/Proposal';
import {
  PreviewScreenModes,
  useProposalPreviewStore,
} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import PencilEdit from '@app/common/components/icons/PencilEdit';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import OrbidiText from '@app/common/components/OrbidiText';
import Paginator from '@app/common/components/Paginator';
import tw from 'styles';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {FeedbackCharacterLimit} from '@app/common/constants/appConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures.ts';

export default function MultipleMediaPreviewCard() {
  const {previewScreenMode} = useProposalPreviewStore();

  if (previewScreenMode === PreviewScreenModes.edit) {
    return <MultipleMediaPreviewCard.Edit />;
  }

  return <MultipleMediaPreviewCard.ReadOnly />;
}

interface MultimediaLoadingState {
  img: boolean;
  text: boolean;
}

const carouselWidth =
  Platform.OS === 'ios' ? widthWithPadding : widthWithPadding - 2;

const MultipleMediaPreviewCardEdit = () => {
  const {trackEvent} = useEventTrack();
  const {t} = useTranslation();
  const {showAlert} = userGlobalAlertStore();
  const {proposalsDeliverableUpdateMutation} = useProposalMutations();
  const [multimediaLoading, setMultimediaLoading] =
    useState<MultimediaLoadingState>({
      text: false,
      img: false,
    });
  const inputRef = React.useRef<TextInput>(null);
  const [readModeTextInput, setReadModeTextInput] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const {textInputFocus, textInputValue, setTextInputValue, setTextInputFocus} =
    useProposalPreviewStore();
  const {
    currentProposal,
    selectedProposalImageUpload,
    setSelectedProposalImageUpload,
  } = useProposalsStore();
  const caption = ProposalUtils.getMainText(currentProposal?.attachments ?? []);
  const darkIconColor = tw.color('textPrimary');
  const isSingleMultimediaPost =
    currentProposal?.mode === ProposalMode.SINGLE_MULTIMEDIA_POST;
  const {enablePremiumProposals} = useEnableFeatures();
  const showPremiumTag =
    enablePremiumProposals && !!currentProposal?.is_premium;

  const attachments = ProposalUtils.getMultimediaAttachments(
    currentProposal?.attachments ?? [],
  );

  const goToUploadImageScreen = () => {
    launchImageLibrary({mediaType: 'photo', includeBase64: true}, response => {
      if (!response.didCancel) {
        setMultimediaLoading(state => ({...state, img: true}));
        proposalsDeliverableUpdateMutation.mutate(
          {
            proposalUuid: currentProposal?.uuid || '',
            body: [
              {
                type: 'img',
                content: ProposalUtils.getImageUriBase64(
                  response.assets?.[0].base64 || '',
                ),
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
            },
            onError: _error => {
              showAlert({
                message: t(
                  'proposals.changeProposal.errorRequestNotificationTitle',
                ),
                type: 'error',
              });
            },
            onSettled: () => {
              setMultimediaLoading(state => ({...state, img: false}));
            },
          },
        );

        setSelectedProposalImageUpload(response.assets?.[0].uri || '');
      }
    });
  };

  const handleSaveButtonPress = () => {
    setMultimediaLoading(state => ({...state, text: true}));
    proposalsDeliverableUpdateMutation.mutate(
      {
        proposalUuid: currentProposal?.uuid || '',
        body: [{type: 'text', content: textInputValue}],
      },
      {
        onSuccess: () => {
          inputRef?.current?.blur();
          setTextInputFocus(false);
          setReadModeTextInput(true);
          showAlert({
            message: t(
              'proposals.changeProposal.sucessUploadImageNotificationTitle',
            ),
            type: 'warning',
            timeout: 6000,
          });
        },
        onError: _error => {
          showAlert({
            message: t(
              'proposals.changeProposal.errorRequestNotificationTitle',
            ),
            type: 'error',
          });
        },
        onSettled: () => {
          setMultimediaLoading(state => ({...state, text: false}));
        },
      },
    );
  };

  const getMultimediaContent = () => {
    if (selectedProposalImageUpload) {
      return <ProposalCardImage imageSrc={selectedProposalImageUpload} />;
    }

    return (
      <ProposalCarousel
        attachments={attachments}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        width={carouselWidth}
        scrollEnabled={attachments.length > 1}
      />
    );
  };

  const getTextInputContainerStyle = () => {
    if (readModeTextInput) {
      return 'bg-transparent border-transparent pl-0 mx-0';
    }
    return '';
  };

  useEffect(() => {
    setTextInputValue(caption);

    return () => {
      setReadModeTextInput(false);
      setTextInputFocus(false);
    };
  }, []);

  const handleCaptionChange = (value: string) => {
    if (value.length <= FeedbackCharacterLimit) {
      setTextInputValue(value);
    }
  };

  const handleEditTextPress = () => {
    trackEvent('proposals.editTextButtonClicked');
    inputRef?.current?.focus();
    setTextInputFocus(true);
    setReadModeTextInput(false);
  };

  return (
    <SocialMediaPost style={tw`w-${widthWithPadding}px mx-auto bg-white`}>
      <SocialMediaPost.Header showPremiumTag={showPremiumTag} />
      <SocialMediaPost.Body>
        {getMultimediaContent()}
        <View style={tw`absolute bottom-4 right-4.1`}>
          {isSingleMultimediaPost && (
            <AlternativeButton
              text={t('common.select')}
              onPress={goToUploadImageScreen}
              theme="light"
              loading={multimediaLoading.img}
            />
          )}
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
        <View style={tw`mt-0 items-end mb-0`}>
          <OrbidiTextInput
            textContentType="none"
            onChangeText={handleCaptionChange}
            autoFocus={false}
            value={textInputValue}
            inputRef={inputRef}
            multiline={true}
            onFocus={() => {
              setReadModeTextInput(false);
              setTextInputFocus(true);
            }}
            onBlur={() => setTextInputFocus(false)}
            textInputFocus={textInputFocus}
            containerStyle={tw`pl-0 mx-0 ${getTextInputContainerStyle()}`}
            textInputContentStyle={tw`pl-1 pb-2 pt-1 text-xs`}
          />

          <View style={tw`mt-2 mr-3.75`}>
            {!readModeTextInput && (
              <View style={tw`flex`}>
                <AlternativeButton
                  text={t('proposals.viewProposal.saveTextButton')}
                  onPress={() => {
                    handleSaveButtonPress();
                  }}
                  theme="dark"
                  icon={<PencilEdit width={16} height={16} />}
                  loading={multimediaLoading.text}
                />
              </View>
            )}
            {readModeTextInput && (
              <View style={tw`flex`}>
                <AlternativeButton
                  text={t('proposals.viewProposal.editTextButton')}
                  onPress={handleEditTextPress}
                  theme="light"
                  icon={
                    <PencilEdit width={16} height={16} color={darkIconColor} />
                  }
                  lightGradientColors={[
                    'rgba(253,253,253,255)',
                    'rgba(253,253,253,255)',
                  ]}
                />
              </View>
            )}
          </View>
        </View>
      </SocialMediaPost.Footer>
    </SocialMediaPost>
  );
};

MultipleMediaPreviewCard.Edit = MultipleMediaPreviewCardEdit;

MultipleMediaPreviewCard.ReadOnly = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const {currentProposal, selectedProposalImageUpload} = useProposalsStore();
  const caption = ProposalUtils.getMainText(currentProposal?.attachments ?? []);
  const attachments = ProposalUtils.getMultimediaAttachments(
    currentProposal?.attachments ?? [],
  );

  const getMultimediaContent = () => {
    if (selectedProposalImageUpload) {
      return <ProposalCardImage imageSrc={selectedProposalImageUpload} />;
    }

    return (
      <ProposalCarousel
        attachments={attachments}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        width={carouselWidth}
        scrollEnabled={attachments.length > 1}
      />
    );
  };

  return (
    <SocialMediaPost style={tw`w-${widthWithPadding}px mx-auto bg-white mb-3`}>
      <SocialMediaPost.Header />
      <SocialMediaPost.Body>
        {getMultimediaContent()}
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
  );
};
