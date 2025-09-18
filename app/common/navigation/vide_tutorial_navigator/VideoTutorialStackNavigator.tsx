import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import VideoTutorialScreenRouteConstants, {
  VideoTutorialStackParamList,
} from './types';
import VideoTutorialWelcomeScreen from '@app/features/demosInApp/presentation/screens/VideoTutorialWelcomeScreen';
import VideoTutorialScreen from '@app/features/demosInApp/presentation/screens/VideoTutorialScreen';

const VideoTutorialStack =
  createNativeStackNavigator<VideoTutorialStackParamList>();

const VideoTutorialStackNavigator = () => {
  return (
    <VideoTutorialStack.Navigator
      initialRouteName={
        VideoTutorialScreenRouteConstants.VideoTutorialWelcomeScreen
      }>
      <VideoTutorialStack.Screen
        name={VideoTutorialScreenRouteConstants.VideoTutorialWelcomeScreen}
        component={VideoTutorialWelcomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <VideoTutorialStack.Screen
        name={VideoTutorialScreenRouteConstants.VideoTutorialScreen}
        component={VideoTutorialScreen}
        options={{
          headerShown: false,
        }}
      />
    </VideoTutorialStack.Navigator>
  );
};

export default VideoTutorialStackNavigator;
