import {View} from 'react-native';
import {useCopilot, walkthroughable} from 'react-native-copilot';

import {TourStep} from './components/TourStep';
import OrbidiText from '@app/common/components/OrbidiText';

const WalkthroughableView = walkthroughable(View);
const CopilotText = walkthroughable(OrbidiText);

export {TourStep, useCopilot, WalkthroughableView, CopilotText};
