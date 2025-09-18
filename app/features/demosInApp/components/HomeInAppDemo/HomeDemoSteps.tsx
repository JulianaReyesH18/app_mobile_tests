import tw from 'styles';
import {TourStep} from '@libs/rnCopilot';
import {useCopilot, walkthroughable} from 'react-native-copilot';
import React, {useEffect} from 'react';
import {View, TouchableOpacity, Pressable} from 'react-native';
import {useInAppDemoStore} from '../../stores/inAppDemoStore';
import {HOME_DEMO_STEPS} from './constants';
import CalendarWidget from '@app/features/home/presentation/components/CalendarWidget/CalendarWidget';
import SafeTouchableOpacity from '@app/common/components/SafeTouchableOpacity';
import {useTranslation} from 'react-i18next';
import usePartners from '@app/common/hooks/usePartners';
import {useTourStepsReady} from '../../hooks/useTourStepsReady';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import ProposalsListMock from './ProposalsListMock';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {DemoStorageValue} from '../../constants/steps';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import ProposalsSectionTitleMock from './ProposalSectionTitleMock';
import useRefreshHome from '@app/features/home/presentation/hooks/useRefreshHome';
import TabBarMock from './TabBarMock';
import {Image} from 'react-native';
import TabBarMenuMock from './TabBarMenuMock';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';
import TabBarMenuButton from '@app/common/navigation/app_tab_navigator/components/TabBarMenuButton';

const WalkableView = walkthroughable(View);

const IntroStep = () => {
  return (
    <TourStep name={HOME_DEMO_STEPS.FIRST_STEPS} order={1}>
      <WalkableView style={tw`absolute top-32 w-0 h-0 opacity-0`}>
        <View style={tw`w-0 h-0`} />
      </WalkableView>
    </TourStep>
  );
};

const ProposalStep = () => {
  const {proposalStepPosition} = useInAppDemoStore();
  const {currentStep} = useCopilot();
  const showStep = currentStep?.name === HOME_DEMO_STEPS.PROPOSALS;
  return (
    <TourStep name={HOME_DEMO_STEPS.PROPOSALS} order={2}>
      <WalkableView
        style={tw`absolute bg-white opacity-${showStep ? '100' : '0'} h-[${
          proposalStepPosition?.height ?? 0
        }px] top-[${proposalStepPosition?.pageY ?? 0}px] left-0 px-4] `}>
        <ProposalsSectionTitleMock />
        <ProposalsListMock />
      </WalkableView>
    </TourStep>
  );
};

const ScheduleButtonStep = () => {
  const {scheduleButtonPosition} = useInAppDemoStore();
  const {currentStep} = useCopilot();
  const showStep = currentStep?.name === HOME_DEMO_STEPS.SCHEDULE_BUTTON;
  const maskHeight = scheduleButtonPosition?.height ?? 0;

  return (
    <TourStep name={HOME_DEMO_STEPS.SCHEDULE_BUTTON} order={3}>
      <WalkableView
        style={tw`flex absolute w-[${
          scheduleButtonPosition?.width ?? 0
        }px] h-[${maskHeight}px] top-[${
          scheduleButtonPosition?.pageY ?? 0
        }px] left-[${scheduleButtonPosition?.pageX ?? 0}px] opacity-${
          showStep ? '100' : '0'
        }`}>
        <TouchableOpacity
          style={tw`items-center py-2 rounded-[16px] px-2 bg-white`}>
          <Image
            source={require('assets/icons/calendar-icon1.png')}
            style={[tw`w-[28px] h-[28px]`, {tintColor: tw.color('black')}]}
          />
        </TouchableOpacity>
      </WalkableView>
    </TourStep>
  );
};

const ScheduleWidgetStep = () => {
  const {currentStep} = useCopilot();
  const showStep = currentStep?.name === HOME_DEMO_STEPS.SCHEDULE_WIDGET;
  const {scheduleWidgetPosition} = useInAppDemoStore();

  return (
    <TourStep name={HOME_DEMO_STEPS.SCHEDULE_WIDGET} order={4}>
      <WalkableView
        style={tw`flex absolute  w-[${
          scheduleWidgetPosition?.width ?? 0
        }px] h-[${scheduleWidgetPosition?.height ?? 0}px] top-[${
          scheduleWidgetPosition?.pageY ?? 0
        }px] left-[${scheduleWidgetPosition?.pageX ?? 0}px] `}>
        {showStep && <CalendarWidget />}
      </WalkableView>
    </TourStep>
  );
};

const MenuStep = () => {
  const {menuStepPosition} = useInAppDemoStore();
  const {currentStep} = useCopilot();

  const showStep = currentStep?.name === HOME_DEMO_STEPS.MENU;

  return (
    <TourStep name={HOME_DEMO_STEPS.MENU} order={5}>
      <WalkableView
        style={tw`flex absolute w-[${menuStepPosition.width}px] h-[${menuStepPosition.height}px] top-[${menuStepPosition.pageY}px] left-[${menuStepPosition.pageX}px]`}>
        {showStep && (
          <SafeTouchableOpacity
            style={tw`flex flex-row items-center justify-center bg-white rounded-xl `}>
            <Image
              source={require('assets/icons/menu-icon.png')}
              style={[tw`w-[28px] h-[28px]`, {tintColor: tw.color('black')}]}
            />
          </SafeTouchableOpacity>
        )}
      </WalkableView>
    </TourStep>
  );
};

const GalleryStep = () => {
  const {galleryMenuIconPosition} = useInAppDemoStore();
  const {currentStep} = useCopilot();
  const {t} = useTranslation();
  const showStep = currentStep?.name === HOME_DEMO_STEPS.GALLERY;

  return (
    <TourStep name={HOME_DEMO_STEPS.GALLERY} order={6}>
      <WalkableView
        style={tw`absolute top-[${
          (galleryMenuIconPosition.pageY ?? 0) - 10
        }px] left-[${galleryMenuIconPosition.pageX ?? 0}px] w-[${
          galleryMenuIconPosition.width ?? 0
        }px] h-[${
          (galleryMenuIconPosition.height ?? 0) + 16
        }px] bg-white flex-col rounded-xl opacity-${
          showStep ? '100' : '0'
        } pt-2.5 pb-1`}>
        <TabBarMenuButton
          key="option-demo-gallery"
          icon={
            <Image
              source={require('assets/icons/gallery-icon.png')}
              style={[tw`w-[28px] h-[28px]`]}
            />
          }
          label={t('home.menu.gallery')}
          onPress={() => null}
        />
      </WalkableView>
    </TourStep>
  );
};

const HomeDemoSteps = () => {
  const {enableInAppHomeDemo} = useEnableFeatures();
  const {isRefetching} = useRefreshHome();
  const {start, visible} = useCopilot();
  const {isHomeContentReady, areTourStepsReady} = useInAppDemoStore();
  const {partnerOverlayVisible} = usePartners();
  const {user} = useUserStore();
  const {tabBarMeasurements} = useTabBarStore();
  const [hasSeenTour] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasSeenHomeTour,
    {},
  );
  const [hasCompletedOnboardingVideos] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasCompletedOnboardingVideos,
    {},
  );
  const userHasSeenVideoTutorial = user
    ? !!hasCompletedOnboardingVideos[user.id]
    : true;
  const userHasSeenTour = user ? hasSeenTour[user.id] : false;
  useTourStepsReady();

  useEffect(() => {
    const shouldStartDemo =
      isHomeContentReady &&
      areTourStepsReady &&
      !visible &&
      !partnerOverlayVisible &&
      enableInAppHomeDemo &&
      !userHasSeenTour;
    if (shouldStartDemo) {
      start();
    }
  }, [
    isHomeContentReady,
    areTourStepsReady,
    visible,
    partnerOverlayVisible,
    enableInAppHomeDemo,
    userHasSeenTour,
    isRefetching,
    userHasSeenVideoTutorial,
  ]);

  return (
    <>
      <TabBarMock />
      <TabBarMenuMock tabBarMeasurements={tabBarMeasurements} />

      <View
        style={tw`absolute bottom-0 bg-inAppDemo-backdrop left-0 right-0 top-0 items-center z-10`}>
        <IntroStep />
        <ProposalStep />
        <ScheduleButtonStep />
        <ScheduleWidgetStep />
        <MenuStep />
        <GalleryStep />
      </View>
    </>
  );
};

export default HomeDemoSteps;
