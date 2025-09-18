import TrackerProgress from '@app/common/components/TrackerProgress/TrackerProgress';
import {CombinedEventNames} from '@app/common/constants/EventNames';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {DetailStep} from '@app/features/tracking/domain/entities/projectDetail';
import ProjectDetailStep from '@app/features/tracking/presentation/components/ProjectDetailStep';
import useTrackingDetail from '@app/features/tracking/presentation/hooks/useTrackingDetail';
import {useState} from 'react';

interface ProjectStatusTrackerProps {
  stepperList: DetailStep[];
  currentStepName?: string;
}

const TrackerStepIdsToEventMap: {[id: number]: CombinedEventNames} = {
  0: 'tracking.trackerStepTabOneClicked',
  1: 'tracking.trackerStepTabTwoClicked',
  2: 'tracking.trackerStepTabThreeClicked',
  3: 'tracking.trackerStepTabFourClicked',
};

export default function ProjectStatusTracker({
  stepperList,
  currentStepName,
}: Readonly<ProjectStatusTrackerProps>) {
  const {trackEvent} = useEventTrack();
  const {selectedAccount, selectedAccountUuid} = useSelectedAccount();
  const {project} = useTrackingDetail();

  const [activeStep, setActiveStep] = useState<number | null>(() => {
    const activeStepIndex = stepperList.findIndex(step => {
      return currentStepName === step.name;
    });

    return activeStepIndex >= 0 ? activeStepIndex : null;
  });

  const toggleOpen = (index: number) => {
    const eventId = TrackerStepIdsToEventMap[index];
    const title = stepperList[index].name;
    const isStepClosed = activeStep !== index || activeStep === null;

    if (eventId && isStepClosed) {
      trackEvent(eventId, {
        tracking_tab_click_name: title,
        tracking_project_type: project?.type,
        tracking_project_status: project?.status,
        is_kd_only_user: '',
        account_uuid: selectedAccountUuid,
        account_name: selectedAccount?.businessName,
      });
    }

    if (activeStep === index) {
      setActiveStep(null);
    } else {
      setActiveStep(index);
    }
  };

  return (
    <TrackerProgress>
      {stepperList.map((step, index, arr) => {
        const prevStepIndex = index - 1;
        const hasPrevStep = prevStepIndex >= 0;
        const prevStepStatus = hasPrevStep
          ? arr[prevStepIndex].status
          : undefined;

        const isLastStep = index === arr.length - 1;
        const disableToggle =
          step.groups.length === 0 && step.status === 'inactive';

        return (
          <TrackerProgress.Item
            key={step.id}
            status={step.status}
            prevStatus={prevStepStatus}
            isLast={isLastStep}
            title={step.name}
            id={step.id}
            open={activeStep === index}
            toggleOpen={() => toggleOpen(index)}
            disableToggle={disableToggle}>
            <ProjectDetailStep step={step} />
          </TrackerProgress.Item>
        );
      })}
    </TrackerProgress>
  );
}
