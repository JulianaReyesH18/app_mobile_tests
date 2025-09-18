import React, {useRef} from 'react';
import {LayoutChangeEvent, View} from 'react-native';
import tw from 'styles';

import GalleryHomeBanner from '@app/features/gallery/presentation/components/GalleryHomeBanner';
import CalendarWidget from '../components/CalendarWidget/CalendarWidget';
import ScoringSummaryCard from '@app/features/home/presentation/components/ScoringSummaryCard';
import ProposalsList from '../components/ProposalsList';
import TrackingSectionTitle from '../components/TrackingSectionTitle';
import ProjectList from '@app/features/tracking/presentation/screens/home/components/ProjectList';
import DigitalIdentitySection from '../components/DigitalIdentitySection';
import HomePersonalAgentCard from '../components/HomePersonalAgentCard';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useSupportAgent from '@app/common/hooks/useSupportAgent';
import useTrackingProjects from '@app/features/tracking/presentation/hooks/useTrackingProjects';
import {DigitalIdentitySectionTitle} from '../components/DigitalIdentitySectionTitle';
import {useInAppDemoStore} from '@app/features/demosInApp/stores/inAppDemoStore';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {DemoStorageValue} from '@app/features/demosInApp/constants/steps';
import ProposalsListMock from '@app/features/demosInApp/components/HomeInAppDemo/ProposalsListMock';
import ProposalsSectionTitleMock from '@app/features/demosInApp/components/HomeInAppDemo/ProposalSectionTitleMock';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {ClientFeedback} from '@app/features/clientFeedback/components/ClientFeedback';
import {usePartnerStore} from '@app/common/stores/partnerStore';
import HomeSection from '../components/DigitalAssetsHomeSection';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';

interface MeasureLayoutParams {
  x: number;
  y: number;
  width: number;
  height: number;
  pageX: number;
  pageY: number;
}

const HomeMainContent = () => {
  const {partnerOverlayVisible} = usePartnerStore();

  const {
    setProposalStepPosition,
    setScheduleWidgetPosition,
    setHomeContentReady,
  } = useInAppDemoStore();
  const proposalsViewRef = useRef<View>(null);
  const {user} = useUserStore();
  const [hasSeenTour] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasSeenHomeTour,
    {},
  );

  const {
    enableInAppHomeDemo,
    enableInAppClientFeedback,
    enableCompetitors,
    enableAppSchedule,
  } = useEnableFeatures();
  const userHasSeenHomeTour = user ? hasSeenTour[user.id] : false;
  const shouldShowProposalsMock = !userHasSeenHomeTour && enableInAppHomeDemo;
  const {selectedAccount} = useSelectedAccount();

  const {supportAgent} = useSupportAgent();
  const {
    projects,
    isLoading: isLoadingProjects,
    hasProjects,
  } = useTrackingProjects();

  const navigation = useNavigation<StackNavigation>();

  const hasKdProduct = selectedAccount?.hasKdProduct;
  const hasSubscription = selectedAccount?.hasActiveSub;
  const hasKdOrSubscription = hasKdProduct || hasSubscription;
  const shouldShowCalendarWidget = hasSubscription && enableAppSchedule;
  const shouldShowClientFeedBack =
    userHasSeenHomeTour && !partnerOverlayVisible && enableInAppClientFeedback;

  const handleHomeContentLayout = () => {
    setHomeContentReady(true);
  };

  const handleScheduleWidgetLayout = (e: LayoutChangeEvent) => {
    e.currentTarget.measure(
      (
        x: number,
        y: number,
        width: number,
        height: number,
        pageX: number,
        pageY: number,
      ) => {
        const layoutParams: MeasureLayoutParams = {
          x,
          y,
          width,
          height,
          pageX,
          pageY,
        };
        setScheduleWidgetPosition(layoutParams);
      },
    );
  };

  const handleProposalsLayout = (event: any) => {
    event.currentTarget.measure(
      (
        x: number,
        y: number,
        width: number,
        height: number,
        pageX: number,
        pageY: number,
      ) => {
        const layoutParams: MeasureLayoutParams = {
          x,
          y,
          width,
          height,
          pageX,
          pageY,
        };
        setProposalStepPosition(layoutParams);
      },
    );
  };

  const handleNavigateToDigitalAssets = () => {
    navigation.navigate(ScreenRouteConstants.DigitalAssetsScreen);
  };

  return (
    <View style={tw`pb-20`} onLayout={handleHomeContentLayout}>
      <View style={tw`pt-5`}>
        <GalleryHomeBanner />
      </View>
      {shouldShowCalendarWidget && (
        <View onLayout={handleScheduleWidgetLayout} style={tw`mb-1`}>
          <CalendarWidget />
        </View>
      )}

      {enableCompetitors && selectedAccount?.universalId && (
        <ScoringSummaryCard universalId={selectedAccount?.universalId} />
      )}

      {hasSubscription && (
        <>
          <View
            ref={proposalsViewRef}
            onLayout={handleProposalsLayout}
            style={tw`mt-5`}>
            {shouldShowProposalsMock ? (
              <>
                <ProposalsSectionTitleMock />
                <ProposalsListMock />
              </>
            ) : (
              <ProposalsList />
            )}
          </View>
        </>
      )}

      {hasKdProduct && hasProjects && (
        <View style={tw`mt-5`}>
          <TrackingSectionTitle />
          <View
            style={tw`border border-tagNeutralBorder rounded-xl bg-white mt-3`}>
            <ProjectList projects={projects} isLoading={isLoadingProjects} />
          </View>
        </View>
      )}
      <HomeSection
        title="Digital Assets"
        onMorePress={handleNavigateToDigitalAssets}
      />
      {hasSubscription && (
        <View style={tw`mt-${hasKdProduct && hasProjects ? 5 : 3}`}>
          <DigitalIdentitySectionTitle showMore />
          <DigitalIdentitySection />
        </View>
      )}
      {hasKdOrSubscription && (
        <HomePersonalAgentCard personalAgent={supportAgent} />
      )}
      {shouldShowClientFeedBack && <ClientFeedback />}
    </View>
  );
};

export default HomeMainContent;
