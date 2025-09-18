import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {TourStepConfig} from '../constants/steps';
import {useInAppDemoStore} from '../stores/inAppDemoStore';
import {HOME_DEMO_STEPS} from '../components/HomeInAppDemo/constants';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';

const useInAppDemoConfig = () => {
  const {t} = useTranslation();
  const {
    menuBottomSheetModalRef,
    executeSlideBottomSheetClose,
    executeSlideBottomSheetOpen,
    setTabBarMenuMockVisible,
  } = useInAppDemoStore();
  const {setIsTabBarVisible} = useTabBarStore();

  const handleMenuVisibility = (shouldShow: boolean) => {
    setTabBarMenuMockVisible(shouldShow);
  };

  const handleDismiss = () => {
    setIsTabBarVisible(true);
  };

  const HomeDemoTourConfig: TourStepConfig[] = useMemo(
    () => [
      {
        name: HOME_DEMO_STEPS.FIRST_STEPS,
        title: t('home.homeDemo.firstSteps.title'),
        description: t('home.homeDemo.firstSteps.description'),
        actions: {
          skip: {
            label: t('home.homeDemo.actions.skip'),
            variant: 'secondary',
          },
          previous: {
            label: t('home.homeDemo.actions.previous'),
            variant: 'secondary',
          },
          next: {
            label: t('home.homeDemo.actions.next'),
            variant: 'primary',
          },
        },
        tooltipOnly: false,
        isInitialStep: true,
        backdropEnabled: false,
        order: 1,
        onDismiss: handleDismiss,
      },
      {
        name: HOME_DEMO_STEPS.PROPOSALS,
        title: t('home.homeDemo.proposals.title'),
        description: t('home.homeDemo.proposals.description'),
        actions: {
          skip: {
            label: t('home.homeDemo.actions.skip'),
            variant: 'text',
          },
          previous: {
            label: t('home.homeDemo.actions.previous'),
            variant: 'secondary',
          },
          next: {
            label: t('home.homeDemo.actions.nextStep'),
            variant: 'primary',
          },
        },
        order: 2,
        backdropEnabled: false,
        tooltipOnly: true,
        onDismiss: handleDismiss,
      },
      {
        name: HOME_DEMO_STEPS.SCHEDULE_BUTTON,
        title: t('home.homeDemo.scheduleButton.title'),
        description: t('home.homeDemo.scheduleButton.description'),
        actions: {
          skip: {
            label: t('home.homeDemo.actions.skip'),
            variant: 'text',
          },
          previous: {
            label: t('home.homeDemo.actions.previous'),
            variant: 'secondary',
          },
          next: {
            label: t('home.homeDemo.actions.nextStep'),
            variant: 'primary',
          },
        },
        order: 3,
        backdropEnabled: false,
        tooltipOnly: true,
        onDismiss: handleDismiss,
      },
      {
        name: HOME_DEMO_STEPS.SCHEDULE_WIDGET,
        title: t('home.homeDemo.scheduleWidget.title'),
        description: t('home.homeDemo.scheduleWidget.description'),
        actions: {
          skip: {
            label: t('home.homeDemo.actions.skip'),
            variant: 'text',
          },
          previous: {
            label: t('home.homeDemo.actions.previous'),
            variant: 'secondary',
          },
          next: {
            label: t('home.homeDemo.actions.nextStep'),
            variant: 'primary',
          },
        },
        order: 4,
        backdropEnabled: false,
        tooltipOnly: true,
        onDismiss: handleDismiss,
      },
      {
        name: HOME_DEMO_STEPS.MENU,
        title: t('home.homeDemo.menu.title'),
        description: t('home.homeDemo.menu.description'),
        actions: {
          skip: {
            label: t('home.homeDemo.actions.skip'),
            variant: 'text',
          },
          previous: {
            label: t('home.homeDemo.actions.previous'),
            variant: 'secondary',
          },
          next: {
            label: t('home.homeDemo.actions.nextStep'),
            variant: 'primary',
          },
        },
        order: 5,
        verticalOffset: 35,
        backdropEnabled: false,
        tooltipOnly: true,
        onNext: () => handleMenuVisibility(true),
        onDismiss: handleDismiss,
      },
      {
        name: HOME_DEMO_STEPS.GALLERY,
        title: t('home.homeDemo.gallery.title'),
        description: t('home.homeDemo.gallery.description'),
        actions: {
          skip: {
            label: t('home.homeDemo.actions.skip'),
            variant: 'text',
          },
          previous: {
            label: t('home.homeDemo.actions.previous'),
            variant: 'secondary',
          },
          next: {label: t('home.homeDemo.actions.finish'), variant: 'primary'},
        },
        order: 6,
        backdropEnabled: false,
        onNext: () => {
          handleMenuVisibility(false);
          handleDismiss();
        },
        onDismiss: () => {
          handleMenuVisibility(false);
          handleDismiss();
        },
        onPrev: () => handleMenuVisibility(false),
        tooltipOnly: true,
      },
    ],
    [
      t,
      menuBottomSheetModalRef,
      executeSlideBottomSheetClose,
      executeSlideBottomSheetOpen,
      handleMenuVisibility,
    ],
  );

  return {
    HomeDemoTourConfig,
  };
};

export default useInAppDemoConfig;
