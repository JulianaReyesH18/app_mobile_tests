import React from 'react';
import GalleryScreen from '@app/features/gallery/presentation/screens/GalleryScreen';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import GalleryScreenRouteConstants, {GalleryStackParamList} from './types';
import {RootStackParamList} from '@app/common/navigation/types';
import GalleryPreviewScreen from '@app/features/gallery/presentation/screens/GalleryPreviewScreen';

const GalleryStack = createNativeStackNavigator<
  GalleryStackParamList & RootStackParamList
>();

const GalleryStackNavigation = () => {
  return (
    <GalleryStack.Navigator>
      <GalleryStack.Screen
        name={GalleryScreenRouteConstants.GalleryGridScreen}
        component={GalleryScreen}
        options={{
          headerShown: false,
        }}
      />
      <GalleryStack.Screen
        name={GalleryScreenRouteConstants.GalleryPreviewScreen}
        component={GalleryPreviewScreen}
        options={{
          headerShown: false,
        }}
      />
    </GalleryStack.Navigator>
  );
};

export default GalleryStackNavigation;
