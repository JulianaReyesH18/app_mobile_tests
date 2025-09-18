import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TrackingScreenRouteConstants, {TrackingStackParamList} from './types';
import ProjectDetailScreen from '@app/features/tracking/presentation/screens/ProjectDetailScreen';
import TermsAndConditionsKitDigitalScreen from '@app/features/tracking/presentation/screens/TermsAndConditionsKitDigitalScreen';
import VideoPlayerScreen from '@app/features/tracking/presentation/screens/VideoPlayerScreen';

const TrackingStack = createNativeStackNavigator<TrackingStackParamList>();

const TrackingStackNavigation = () => {
  return (
    <TrackingStack.Navigator>
      <TrackingStack.Screen
        name={TrackingScreenRouteConstants.ProjectDetailScreen}
        component={ProjectDetailScreen}
        options={{
          headerShown: false,
        }}
      />
      <TrackingStack.Screen
        name={TrackingScreenRouteConstants.TermsAndConditionsKitDigitalScreen}
        component={TermsAndConditionsKitDigitalScreen}
        options={{
          headerShown: false,
        }}
      />
      <TrackingStack.Screen
        name={TrackingScreenRouteConstants.VideoPlayerScreen}
        component={VideoPlayerScreen}
        options={{
          headerShown: false,
        }}
      />
    </TrackingStack.Navigator>
  );
};

export default TrackingStackNavigation;
