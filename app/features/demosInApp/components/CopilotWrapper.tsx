import React, {useCallback} from 'react';
import {CopilotProvider as CopilotProviderLib} from 'react-native-copilot';
import tw from 'styles';
import {CopilotTooltip} from './DemoTooltip';
import {Platform, StatusBar} from 'react-native';
import {TourStepConfig, TourName} from '../constants/steps';
import {useInAppDemoStore} from '../stores/inAppDemoStore';
import {widthWithPadding} from '../../../common/constants/deviceConstants';
import DemoBackdropSwitch from './DemoBackdropSwitch';
import DemoMask from './DemoMask';

interface CopilotWrapperProps {
  children: React.ReactNode;
  tourConfig: TourStepConfig[];
  tourName: TourName;
}

export const CopilotWrapper: React.FC<CopilotWrapperProps> = ({
  children,
  tourConfig,
  tourName,
}) => {
  const {backdropEnabled, tooltipArrowEnabled} = useInAppDemoStore();

  const CopilotTooltipComponent = useCallback(() => {
    return <CopilotTooltip tourConfig={tourConfig} tourName={tourName} />;
  }, [tourConfig, tourName]);

  const getVerticalOffset = () => {
    if (Platform.OS === 'ios') return 0;
    return StatusBar.currentHeight;
  };

  return (
    <CopilotProviderLib
      backdropColor={
        backdropEnabled ? tw.color('inAppDemo-backdrop') : 'rgba(0, 0, 0, 0)'
      }
      tooltipComponent={CopilotTooltipComponent}
      stepNumberComponent={() => null}
      arrowColor="#375DFB"
      tooltipStyle={tw`bg-primaryBase p-5 rounded-2.5 w-[${widthWithPadding}px] max-w-[${widthWithPadding}px] left-4 right-4`}
      verticalOffset={getVerticalOffset()}
      svgMaskPath={DemoMask}
      arrowSize={tooltipArrowEnabled ? undefined : 0}>
      {children}
      <DemoBackdropSwitch tourConfig={tourConfig} />
    </CopilotProviderLib>
  );
};
