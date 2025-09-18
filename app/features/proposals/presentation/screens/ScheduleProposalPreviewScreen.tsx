import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {
  ProposalMode,
  ProposalState,
} from '@app/features/proposals/domain/entities/Proposal';
import {SupportedProposalModes} from '@app/features/proposals/presentation/components/ProposalCard/ProposalCard';
import useProposalById from '@app/features/proposals/presentation/hooks/useProposalById';
import {
  PreviewScreenModes,
  useProposalPreviewStore,
} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import {ReactElement, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '@app/common/navigation/types';

import {SafeAreaView, View} from 'react-native';
import tw from 'styles';
import AppBar from '@app/common/components/AppBar';
import MultipleMediaPreviewCard from './preview/StoryProposalPreview/components/MultipleMediaPreviewCard';
import SingleVideoPreviewCard from '../components/SingleVideoPreviewCard';
import StoryPreviewCard from './preview/StoryProposalPreview/components/StoryPreviewCard';
import InfoExternalPreviewCard from './preview/StoryProposalPreview/components/InfoExternalPreviewCard';
import PublishTimeChangeButton from '../components/PublishTimeChangeButton';
import {widthWithPadding} from '@app/common/constants/deviceConstants';

export type ScheduleProposalPreviewScreenProps = NativeStackScreenProps<
  RootStackParamList,
  ScreenRouteConstants.ScheduleProposalPreviewScreen
>;

const PROPOSAL_PREVIEW_VARIANTS: {
  [X in SupportedProposalModes]: () => ReactElement;
} = {
  [ProposalMode.SINGLE_MULTIMEDIA_POST]: () => <MultipleMediaPreviewCard />,
  [ProposalMode.SINGLE_VIDEO_POST]: () => <SingleVideoPreviewCard />,
  [ProposalMode.STORIES]: () => <StoryPreviewCard />,
  [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: () => <MultipleMediaPreviewCard />,
  [ProposalMode.EXTERNAL]: () => <InfoExternalPreviewCard />,
};

function ScheduleProposalPreviewScreen({
  route,
}: ScheduleProposalPreviewScreenProps) {
  const proposalUuid = route.params.proposalUuid;
  const {setPreviewScreenMode} = useProposalPreviewStore();

  const {currentProposal, isFetching} = useProposalById(proposalUuid);
  const {t} = useTranslation();

  useEffect(() => {
    setPreviewScreenMode(PreviewScreenModes.readonly);
  }, []);

  if (!currentProposal || isFetching) {
    return <LoadingIndicator text={t('common.loading')} />;
  }

  const ProposalPreview =
    PROPOSAL_PREVIEW_VARIANTS[currentProposal?.mode as SupportedProposalModes];

  const enableChangePublishDate =
    currentProposal.task_state === ProposalState.TASK_PENDING_TO_REVIEW;

  return (
    <SafeAreaView style={tw`flex-1`}>
      <AppBar
        leadingIcon="close"
        title={t('proposals.preview')}
        containerStyle={tw`py-2`}
      />
      <View
        style={tw`w-full flex flex-1 flex-col justify-between items-center pb-0`}>
        <ProposalPreview />
      </View>

      {enableChangePublishDate && (
        <View style={tw`w-[${widthWithPadding}px] mx-auto py-4`}>
          <PublishTimeChangeButton currentProposal={currentProposal} />
        </View>
      )}
    </SafeAreaView>
  );
}

export default ScheduleProposalPreviewScreen;
