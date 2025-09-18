import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import tw from 'styles';

import {TOUR_STEPS, TourStepConfig} from '../constants/steps';

import {TourStep, useCopilot, CopilotText} from '@libs/rnCopilot';

export const getStepConfig = (
  stepName: string,
  stepsConfig: TourStepConfig[],
) => {
  return stepsConfig.find(step => step.name === stepName);
};

export const TourDemo: React.FC = () => {
  const {start} = useCopilot();

  const startTour = () => {
    start();
  };

  return (
    <View style={tw`h-40 w-full p-5`}>
      <TourStep name={TOUR_STEPS.WELCOME} order={0}>
        <CopilotText text="Step 1" style={tw`w-10`} />
      </TourStep>

      <TourStep name={TOUR_STEPS.FEATURES} order={1}>
        <CopilotText text="Step 2" style={tw`w-10`} />
      </TourStep>

      <TourStep name={TOUR_STEPS.LAST_STEP} order={2}>
        <CopilotText text="Step 3" style={tw`w-12`} />
      </TourStep>

      <TouchableOpacity onPress={startTour}>
        <Text>Start Tour</Text>
      </TouchableOpacity>
    </View>
  );
};
