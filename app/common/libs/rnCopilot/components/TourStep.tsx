import {CopilotStep} from 'react-native-copilot';

interface TourStepProps {
  name: string;
  children: React.ReactElement;
  order: number;
}

export const TourStep = ({name, children, order}: TourStepProps) => {
  return (
    <CopilotStep text={''} name={name} order={order}>
      {children}
    </CopilotStep>
  );
};
