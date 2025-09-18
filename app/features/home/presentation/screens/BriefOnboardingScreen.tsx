import React from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import tw from 'styles';
import OrbidiErrorBoundary from '@app/common/components/OrbidiErrorBoundary/OrbidiErrorBoundary';
import usePushNotificationsRegister from '../hooks/usePushNotificationsRegister';
import useBulkApproveProposals from '@app/features/proposals/presentation/hooks/useBulkApproveProposals';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {updateProposalsToApprove} from '@app/features/proposals/presentation/stores/proposalStore';
import useAppState from '../hooks/useAppState';
import PartnerBanner from '@app/common/components/PartnerBanner/PartnerBanner';
import usePartners from '@app/common/hooks/usePartners';
import HomeBriefOnboarding from './HomeBriefOnboarding';
import UserInfoCard from '../components/UserInfoCard';
import ModalBackgroundOverlay from '../components/ModalBackgroundOverlay';
import useInAppDemoConfig from '@app/features/demosInApp/hooks/useInAppDemoConfig';
import {TourName} from '@app/features/demosInApp/constants/steps';
import {CopilotWrapper} from '@app/features/demosInApp/components/CopilotWrapper';
import ProposalUtils from '@app/common/utils/ProposalUtils';

const BriefOnboardingScreen = () => {
  const {HomeDemoTourConfig} = useInAppDemoConfig();
  const {bulkApproveProposals} = useBulkApproveProposals();
  const [proposalsToApproveStorage] = useAppStorage<string>(
    AppStorageKeys.ProposalsToApprove,
    '',
  );

  const {
    hasPartner,
    bannerLogo,
    bannerLogoOverlay,
    bannerBackgroundColor,
    onOverlayHidden,
  } = usePartners();

  const appComingFromBackgroundHandler = async () => {
    if (proposalsToApproveStorage !== '') {
      const parsedProposalsToApprove = ProposalUtils.parseProposalsToApprove(
        proposalsToApproveStorage,
      );
      await updateProposalsToApprove(parsedProposalsToApprove);
      bulkApproveProposals();
    }
  };

  useAppState({onAppComingFromBackground: appComingFromBackgroundHandler});
  usePushNotificationsRegister();

  return (
    <CopilotWrapper tourConfig={HomeDemoTourConfig} tourName={TourName.HOME}>
      <OrbidiErrorBoundary>
        <SafeAreaView style={tw`flex-1`}>
          <ScrollView contentContainerStyle={[tw`px-4`, {flexGrow: 1}]}>
            <UserInfoCard disabled={true} />
            <HomeBriefOnboarding />
          </ScrollView>

          <ModalBackgroundOverlay />
        </SafeAreaView>

        {hasPartner && (
          <PartnerBanner
            bannerBackgroundColor={bannerBackgroundColor}
            bannerLogo={bannerLogo}
            bannerLogoOverlay={bannerLogoOverlay}
            onOverlayHidden={onOverlayHidden}
          />
        )}
      </OrbidiErrorBoundary>
    </CopilotWrapper>
  );
};

export default BriefOnboardingScreen;
