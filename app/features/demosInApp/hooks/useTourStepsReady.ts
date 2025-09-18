import {useEffect} from 'react';
import {useInAppDemoStore} from '../stores/inAppDemoStore';

export const useTourStepsReady = () => {
  const {
    proposalStepPosition,
    scheduleButtonPosition,
    scheduleWidgetPosition,
    menuStepPosition,
    galleryMenuIconPosition,
    setTourStepsReady,
  } = useInAppDemoStore();

  useEffect(() => {
    const hasProposalPosition = proposalStepPosition !== null;
    const hasScheduleButtonPosition = scheduleButtonPosition !== null;
    const hasScheduleWidgetPosition = scheduleWidgetPosition !== null;
    const hasMenuPosition =
      menuStepPosition.width > 0 && menuStepPosition.height > 0;
    const hasGalleryPosition = galleryMenuIconPosition.height > 0;
    const allPositionsReady =
      hasProposalPosition &&
      hasScheduleButtonPosition &&
      hasScheduleWidgetPosition &&
      hasMenuPosition &&
      hasGalleryPosition;
    setTourStepsReady(allPositionsReady);
  }, [
    proposalStepPosition,
    scheduleButtonPosition,
    scheduleWidgetPosition,
    menuStepPosition,
    galleryMenuIconPosition,
    setTourStepsReady,
  ]);
};
