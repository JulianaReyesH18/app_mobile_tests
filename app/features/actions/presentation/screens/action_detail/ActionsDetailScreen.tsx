import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {ProposalMode} from '@app/features/proposals/domain/entities/Proposal';
import {SupportedProposalModes} from '@app/features/proposals/presentation/components/ProposalCard/ProposalCard';
import useProposalById from '@app/features/proposals/presentation/hooks/useProposalById';
import {
  PreviewScreenModes,
  useProposalPreviewStore,
} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import {ReactElement, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import ActionPreviewWrapper from '../../components/ActionPreviewWrapper';
import SingleMultimediaActionPreview from './components/SingleMultimediaActionPreview/SingleMultimediaActionPreview';
import SingleVideoPostActionPreview from './components/SingleVideoPostActionPreview/SingleVideoPostActionPreview';
import StoryActionPreview from './components/StoryActionPreview/StoryActionPreview';
import MultipleMultimediaActionPreview from './components/MultipleMultimediaActionPreview/MultipleMultimediaActionPreview';
import ExternalActionPreview from './components/ExternalActionPreview/ExternalActionPreview';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';

export type ActionsDetailScreenParams = {
  params?: any;
};

const PROPOSAL_PREVIEW_VARIANTS: {
  [X in SupportedProposalModes]: () => ReactElement;
} = {
  [ProposalMode.SINGLE_MULTIMEDIA_POST]: () => (
    <SingleMultimediaActionPreview />
  ),
  [ProposalMode.SINGLE_VIDEO_POST]: () => <SingleVideoPostActionPreview />,
  [ProposalMode.STORIES]: () => <StoryActionPreview />,
  [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: () => (
    <MultipleMultimediaActionPreview />
  ),
  [ProposalMode.EXTERNAL]: () => <ExternalActionPreview />,
};

const ActionsDetailScreen = (route: {route: ActionsDetailScreenParams}) => {
  useTrackPageView('proposals.summaryScreenView');
  const {setPreviewScreenMode} = useProposalPreviewStore();

  const {currentProposal, isFetching} = useProposalById(
    route.route.params.proposalUuid,
  );

  const {t} = useTranslation();

  useEffect(() => {
    setPreviewScreenMode(PreviewScreenModes.readonly);
  }, []);

  if (!currentProposal || isFetching) {
    return (
      <LoadingIndicator text={t('proposals.actionDetails.loadingPreview')} />
    );
  }

  const ProposalPreview =
    PROPOSAL_PREVIEW_VARIANTS[currentProposal?.mode as SupportedProposalModes];
  return (
    <ActionPreviewWrapper>
      <ProposalPreview />
    </ActionPreviewWrapper>
  );
};

export default ActionsDetailScreen;
