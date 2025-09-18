import {useCopilot} from 'react-native-copilot';
import {TourStepConfig} from '../constants/steps';
import {useEffect, useRef} from 'react';
import {useInAppDemoStore} from '../stores/inAppDemoStore';

interface DemoBackdropSwitchProps {
  tourConfig: TourStepConfig[];
}

export default function DemoBackdropSwitch({
  tourConfig,
}: DemoBackdropSwitchProps) {
  const {setBackdropEnabled, setTooltipArrowEnabled, setCurrentStep} =
    useInAppDemoStore();
  const {copilotEvents} = useCopilot();
  const prevBackdropEnabled = useRef<boolean | undefined>(undefined);

  useEffect(() => {
    const toggleTooltipArrow = (enabled: boolean) => {
      if (enabled !== undefined) {
        setTooltipArrowEnabled(enabled);
      }
    };

    const toggleBackdrop = (enabled: boolean) => {
      if (enabled !== undefined && prevBackdropEnabled.current !== enabled) {
        setBackdropEnabled(enabled);
        prevBackdropEnabled.current = enabled;
      }

      if (enabled === undefined) {
        setBackdropEnabled(true);
        prevBackdropEnabled.current = true;
      }
    };

    copilotEvents.on('start', () => {
      const stepConfig: TourStepConfig | undefined = tourConfig[0];

      toggleTooltipArrow(stepConfig?.tooltipOnly ?? true);
      toggleBackdrop(stepConfig?.backdropEnabled ?? true);
    });

    copilotEvents.on('stepChange', eventStep => {
      const stepConfig: TourStepConfig | undefined = tourConfig.find(
        step => step.name === eventStep?.name,
      );
      setCurrentStep(stepConfig?.name ?? '');
      toggleTooltipArrow(stepConfig?.tooltipOnly ?? true);
      toggleBackdrop(stepConfig?.backdropEnabled ?? true);
    });

    return () => {
      copilotEvents.off('stepChange', () => {});
      copilotEvents.off('start', () => {});
    };
  }, [copilotEvents, tourConfig]);

  return null;
}
