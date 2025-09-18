import React, {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView, View, Platform} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';

import ProposalsCardStack from '../components/ProposalsCardStack';

import AppBar from '@app/common/components/AppBar';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {useRefreshOnFocus} from '@app/common/hooks/useRefreshOnFocus';
import EmptyProposalCardStack from '@app/features/proposals/presentation/components/EmptyProposalCardStack';
import ProposalActions from '@app/features/proposals/presentation/components/ProposalActions';
import {ProposalInteractionProvider} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext';
import useAllProposals from '@app/features/proposals/presentation/hooks/useAllProposals';

import {useNavigation} from '@react-navigation/native';
import {useQueryClient} from '@tanstack/react-query';
import {useProposalsStore} from '../stores/proposalStore';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import useBulkApproveProposals from '../hooks/useBulkApproveProposals';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {CopilotWrapper} from '@app/features/demosInApp/components/CopilotWrapper';
import {PROPOSALS_TOUR_STEP_CONFIG} from '@app/common/constants/demoProposalContants';
import {
  DemoStorageValue,
  TourName,
} from '@app/features/demosInApp/constants/steps';
import ProposalsDemoScreen from '@app/features/demosInApp/components/ProposalCardsInAppDemo/ProposalsDemoScreen';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {PlacementProposalContextProvider} from '@app/features/proposals/presentation/context/placementProposalContext';
import HistoryButton from '@app/features/proposals/presentation/components/HistoryButton';
import {TEST_IDS} from '@app/common/constants/testIds';

const TAB_BAR_PADDING = {
  ios: 60,
  android: 100,
} as const;

const AllProposalsScreen = () => {
  const {top, bottom} = useSafeAreaInsets();
  const {user} = useUserStore();
  const {enableProposalsDemo} = useEnableFeatures();
  const [hasSeenProposalsTour] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasSeenProposalsTour,
    {},
  );
  useTrackPageView('proposals.proposalDeckScreenView');
  const {t} = useTranslation();

  const {proposalsToApprove, setTappedCardUuid, lastApprovedProposal} =
    useProposalsStore();
  const {proposals} = useProposalsStore();
  const {bulkApproveProposals} = useBulkApproveProposals();
  const navigation = useNavigation<StackNavigation>();
  const queryClient = useQueryClient();
  const {isLoading, refetch, isFetching} = useAllProposals();
  const {hideAlert} = userGlobalAlertStore();

  const userHasSeenProposalsTour = user
    ? hasSeenProposalsTour[user?.id]
    : false;
  const showProposalsDemo = enableProposalsDemo && !userHasSeenProposalsTour;

  useRefreshOnFocus(refetch);

  const handleOnBlur = () => {
    bulkApproveProposals();
    hideAlert();
  };

  useEffect(() => {
    queryClient.invalidateQueries({queryKey: ['proposals', 'all']});
    return () => {
      setTappedCardUuid(null);
      queryClient.invalidateQueries({queryKey: ['proposals', 'all']});
    };
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('state', e => {
      const currentRoute = e.data.state.routes[e.data.state.index].name;
      if (currentRoute !== ScreenRouteConstants.AllProposalsScreen) {
        handleOnBlur();
      }
    });

    return () => {
      unsubscribe();
    };
  }, [navigation, proposalsToApprove]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      handleOnBlur();
    });

    return () => {
      unsubscribe();
    };
  }, [navigation, proposalsToApprove]);

  const isLoadingProposals = isFetching || isLoading || !proposals;
  const isEmpty = !isLoading && (!proposals || proposals.length === 0);
  const title = `${t('proposals.title')}`;

  if (isLoadingProposals) {
    return <LoadingIndicator text={t('proposals.loading')} />;
  }

  const lastApprovedProposalNotInStack =
    proposals?.length === 1 &&
    proposals.some(proposal => proposal.uuid === lastApprovedProposal?.uuid);
  const showEmptyState = isEmpty || lastApprovedProposalNotInStack;

  const getConditionalStyle = (condition: boolean) => {
    if (condition) {
      return tw`flex-1`;
    }
    return tw`flex-0 opacity-0 h-0`;
  };

  const getBottomPadding = () => {
    return Platform.select({
      ios: TAB_BAR_PADDING.ios,
      android: TAB_BAR_PADDING.android,
      default: 0,
    });
  };

  return (
    <ProposalInteractionProvider>
      <CopilotWrapper
        tourConfig={PROPOSALS_TOUR_STEP_CONFIG}
        tourName={TourName.PROPOSALS}>
        <PlacementProposalContextProvider>
          {showProposalsDemo ? (
            <ProposalsDemoScreen />
          ) : (
            <View
              testID={TEST_IDS.PROPOSALS_SCREEN}
              style={tw`flex-1 relative mb-[${bottom}px] mt-[${top}px]`}>
              {showEmptyState ? (
                <View style={getConditionalStyle(showEmptyState)}>
                  <AppBar title={title} actionComponent={<HistoryButton />} />
                  <EmptyProposalCardStack />
                </View>
              ) : (
                <View style={tw`flex-1`}>
                  <ScrollView
                    style={tw`flex-1`}
                    contentContainerStyle={tw`grow-1 pb-[${getBottomPadding()}]`}
                    showsVerticalScrollIndicator={false}>
                    <AppBar
                      title={title}
                      showOrbidiIsotype={false}
                      actionComponent={<HistoryButton />}
                      containerStyle={tw`pl-2`}
                    />
                    <ProposalsCardStack proposals={proposals} />
                  </ScrollView>
                  <ProposalActions />
                </View>
              )}
            </View>
          )}
        </PlacementProposalContextProvider>
      </CopilotWrapper>
    </ProposalInteractionProvider>
  );
};

export default AllProposalsScreen;
