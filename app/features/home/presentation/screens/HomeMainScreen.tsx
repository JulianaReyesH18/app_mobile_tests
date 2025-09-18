import React, {useEffect, useRef} from 'react';
import {RefreshControl, SafeAreaView, ScrollView} from 'react-native';
import tw from 'styles';
import OrbidiErrorBoundary from '@app/common/components/OrbidiErrorBoundary/OrbidiErrorBoundary';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import usePushNotificationsRegister from '../hooks/usePushNotificationsRegister';
import useBulkApproveProposals from '@app/features/proposals/presentation/hooks/useBulkApproveProposals';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {updateProposalsToApprove} from '@app/features/proposals/presentation/stores/proposalStore';
import useAppState from '../hooks/useAppState';
import PartnerBanner from '@app/common/components/PartnerBanner/PartnerBanner';
import usePartners from '@app/common/hooks/usePartners';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import HomeMainContent from './HomeMainContent';
import UserInfoCard from '../components/UserInfoCard';
import useRefreshHome from '@app/features/home/presentation/hooks/useRefreshHome';
import ModalBackgroundOverlay from '../components/ModalBackgroundOverlay';
import {CopilotWrapper} from '@app/features/demosInApp/components/CopilotWrapper';
import useInAppDemoConfig from '@app/features/demosInApp/hooks/useInAppDemoConfig';
import HomeDemoSteps from '@app/features/demosInApp/components/HomeInAppDemo/HomeDemoSteps';
import {
  DemoStorageValue,
  TourName,
} from '@app/features/demosInApp/constants/steps';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {useInAppDemoStore} from '@app/features/demosInApp/stores/inAppDemoStore';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {usePartnerStore} from '@app/common/stores/partnerStore';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';

const HomeMainScreen = () => {
  const {selectedAccount} = useSelectedAccount();
  const {enableInAppHomeDemo} = useEnableFeatures();

  const {isHomeContentReady} = useInAppDemoStore();
  const {bulkApproveProposals} = useBulkApproveProposals();
  const {HomeDemoTourConfig} = useInAppDemoConfig();
  const {user} = useUserStore();
  const [hasSeenHomeTour] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasSeenHomeTour,
    {},
  );
  const userHasSeenHomeTour = user ? hasSeenHomeTour[user?.id] : false;
  const hasSubscription = selectedAccount?.hasActiveSub;

  const {
    hasPartner,
    bannerLogo,
    bannerLogoOverlay,
    bannerBackgroundColor,
    onOverlayHidden,
    onShowPartner,
    hasShownPartner,
  } = usePartners();
  const {setIsTabBarVisible} = useTabBarStore();
  const {partnerOverlayVisible} = usePartnerStore();
  const shouldRenderHomeDemo =
    enableInAppHomeDemo &&
    !userHasSeenHomeTour &&
    hasSubscription &&
    isHomeContentReady &&
    !partnerOverlayVisible;

  const [proposalsToApproveStorage] = useAppStorage<string>(
    AppStorageKeys.ProposalsToApprove,
    '',
  );
  const {handleRefresh, isRefetching} = useRefreshHome();
  const scrollViewRef = useRef<ScrollView>(null);

  useTrackPageView('home.screenView');

  const appComingFromBackgroundHandler = async () => {
    if (proposalsToApproveStorage !== '') {
      const parsedProposalsToApprove = JSON.parse(proposalsToApproveStorage);
      await updateProposalsToApprove(parsedProposalsToApprove);
      bulkApproveProposals();
    }
  };

  useAppState({onAppComingFromBackground: appComingFromBackgroundHandler});
  usePushNotificationsRegister();

  useEffect(() => {
    if (selectedAccount?.businessName && hasPartner) {
      onShowPartner(false);
    } else {
      onShowPartner(true);
    }
  }, [selectedAccount?.businessName, onShowPartner, hasPartner]);

  useEffect(() => {
    if (!hasShownPartner) {
      setIsTabBarVisible(false);
      return;
    }

    if (shouldRenderHomeDemo) {
      setIsTabBarVisible(false);
      return;
    }

    if (!shouldRenderHomeDemo) {
      setIsTabBarVisible(true);
    }
  }, [shouldRenderHomeDemo, hasShownPartner, setIsTabBarVisible]);

  return (
    <CopilotWrapper tourConfig={HomeDemoTourConfig} tourName={TourName.HOME}>
      <OrbidiErrorBoundary>
        <SafeAreaView style={tw`flex-1`}>
          {shouldRenderHomeDemo && <UserInfoCard disabled={false} />}
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={[tw`px-4 android:pb-6`, {flexGrow: 1}]}
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                onRefresh={handleRefresh}
              />
            }>
            {!shouldRenderHomeDemo && <UserInfoCard disabled={false} />}

            <HomeMainContent />
          </ScrollView>

          <ModalBackgroundOverlay />
        </SafeAreaView>

        <PartnerBanner
          bannerBackgroundColor={bannerBackgroundColor}
          bannerLogo={bannerLogo}
          bannerLogoOverlay={bannerLogoOverlay}
          onOverlayHidden={onOverlayHidden}
          hasPartner={hasPartner}
          onShowPartner={() => onShowPartner(true)}
        />
        {shouldRenderHomeDemo && <HomeDemoSteps />}
      </OrbidiErrorBoundary>
    </CopilotWrapper>
  );
};

export default HomeMainScreen;
