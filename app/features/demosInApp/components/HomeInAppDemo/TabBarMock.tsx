import React from 'react';
import {View, TouchableOpacity, Image, LayoutChangeEvent} from 'react-native';
import tw from 'styles';
import {useInAppDemoStore} from '../../stores/inAppDemoStore';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';
import {useCopilot} from 'react-native-copilot';
import {HOME_DEMO_STEPS} from './constants';
import {usePartnersData} from '@app/common/hooks/usePartnersData';

const Icons = {
  Home: require('assets/icons/home-icon.png'),
  Inbox: require('assets/icons/text-message-icon.png'),
  Proposals: require('assets/icons/slider-horizontal-icon.png'),
  Schedule: require('assets/icons/calendar-icon1.png'),
  Menu: require('assets/icons/menu-icon.png'),
};

const TabBarMock = () => {
  const {setScheduleButtonPosition, setMenuStepPosition} = useInAppDemoStore();
  const {setTabBarMeasurements} = useTabBarStore();
  const {currentStep} = useCopilot();
  const {hasPartner} = usePartnersData();
  const isGalleryStep = currentStep?.name === HOME_DEMO_STEPS.GALLERY;

  const handleLayout = (event: LayoutChangeEvent, routeName: string) => {
    if (routeName === 'Schedule') {
      event.currentTarget.measure((x, y, width, height, pageX, pageY) => {
        setScheduleButtonPosition({
          x,
          y,
          width,
          height,
          pageX,
          pageY,
        });
      });
    }
  };

  const handleTabBarLayout = (event: LayoutChangeEvent) => {
    event.target.measure((x, y, width, height, pageX, pageY) => {
      setTabBarMeasurements({x, y, width, height, pageX, pageY});
    });
  };

  const handleMenuLayout = (event: LayoutChangeEvent) => {
    event.currentTarget.measure((x, y, width, height, pageX, pageY) => {
      setMenuStepPosition({
        x,
        y,
        pageX,
        pageY,
        width,
        height,
      });
    });
  };

  const mockRoutes = [
    {name: 'Home', key: 'home'},
    {name: 'Inbox', key: 'inbox'},
    {name: 'Proposals', key: 'proposals'},
    {name: 'Schedule', key: 'schedule'},
  ];

  const activeTintColor = tw.color('white')!;
  const inactiveTintColor = tw.color('black')!;

  return (
    <View
      onLayout={handleTabBarLayout}
      style={[
        tw`flex-row items-center justify-between bg-white absolute bottom-${
          hasPartner ? 16 : 10
        } left-5 right-5 border-t border-t-0 px-8 py-3`,
        // eslint-disable-next-line react-native/no-inline-styles
        {
          borderRadius: 40,
          shadowColor: tw.color('black')!,
          shadowOffset: {width: 0, height: 5},
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 5,
        },
        tw`z-10`,
      ]}>
      {mockRoutes.map((route, index) => {
        const isFocused = index === 0 && !isGalleryStep;
        const tintColor = isFocused ? activeTintColor : inactiveTintColor;
        const backgroundColor = isFocused ? inactiveTintColor : activeTintColor;

        const icon = Icons?.[route.name as keyof typeof Icons];
        const displayIcon = icon ? (
          <Image source={icon} style={[tw`w-[28px] h-[28px]`, {tintColor}]} />
        ) : null;

        return (
          <TouchableOpacity
            onLayout={event => handleLayout(event, route.name)}
            key={route.name}
            style={tw`items-center py-2 bg-[${backgroundColor}] rounded-2xl px-2`}
            disabled={true}
            testID={`mock-bottom-tab-${route.name.toLowerCase()}`}>
            {displayIcon}
          </TouchableOpacity>
        );
      })}
      <TouchableOpacity
        onLayout={handleMenuLayout}
        style={tw`items-center py-2 bg-[${
          isGalleryStep ? inactiveTintColor : activeTintColor
        }] rounded-[16px] px-2`}
        testID="bottom-tab-menu">
        <Image
          source={Icons.Menu}
          style={[
            tw`w-[28px] h-[28px]`,
            {tintColor: isGalleryStep ? activeTintColor : inactiveTintColor},
          ]}
        />
      </TouchableOpacity>
    </View>
  );
};

export default TabBarMock;
