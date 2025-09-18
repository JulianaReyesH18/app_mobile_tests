import React from 'react';
import {LayoutChangeEvent, View, ViewStyle} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {useInAppDemoStore} from '../../stores/inAppDemoStore';
import useMenuOptions from '@app/features/home/presentation/hooks/useMenuOptions';
import {useCopilot} from 'react-native-copilot';
import {HOME_DEMO_STEPS} from './constants';
import TabBarMenuButton from '@app/common/navigation/app_tab_navigator/components/TabBarMenuButton';

interface TabBarMenuMockProps {
  readonly containerStyle?: ViewStyle;
  readonly tabBarMeasurements: {
    x: number;
    y: number;
    width: number;
    height: number;
    pageX: number;
    pageY: number;
  };
}

export default function TabBarMenuMock({
  tabBarMeasurements,
}: TabBarMenuMockProps) {
  const {menuOptions} = useMenuOptions();
  const {t} = useTranslation();

  const {visible, currentStep} = useCopilot();
  const {setGalleryMenuIconPosition, tabBarMenuMockVisible} =
    useInAppDemoStore();
  const shouldShowMenu = currentStep?.name === HOME_DEMO_STEPS.GALLERY;

  const handleGalleryMenuIconLayout = (event: LayoutChangeEvent) => {
    event.currentTarget.measure((_x, _y, _width, _height, pageX, pageY) => {
      setGalleryMenuIconPosition({
        x: _x,
        y: _y,
        pageX: pageX,
        pageY: pageY,
        height: _height,
        width: _width,
      });
    });
  };

  return (
    <View
      style={tw`opacity-${
        visible && shouldShowMenu && tabBarMenuMockVisible ? '100' : '0'
      } `}>
      <View
        style={[
          tw`absolute bg-white opacity-30`,
          {
            bottom: tabBarMeasurements.height,
            width: tabBarMeasurements.width,
            left: tabBarMeasurements.pageX,
          },
        ]}
      />

      <View
        style={[
          tw`absolute rounded-t-[33px] rounded-b-1 bg-translucentWhiteSecondary`,
          // eslint-disable-next-line react-native/no-inline-styles
          {
            bottom: tabBarMeasurements.height,
            width: tabBarMeasurements.width,
            left: tabBarMeasurements.pageX,
            shadowColor: tw.color('grayMedium'),
            shadowOffset: {
              width: 0,
              height: 4,
            },
            shadowOpacity: 0.2,
            shadowRadius: 16,
            elevation: 8,
          },
        ]}>
        <View
          style={[
            tw`pt-8 pb-4 px-8 flex flex-row items-center justify-between`,
          ]}>
          <OrbidiText
            text={t('home.menu.title')}
            style={tw`text-[22px] font-geistSemiBold`}
          />
        </View>

        <View
          style={tw`pb-14 px-6 flex flex-row flex-wrap items-start justify-between`}>
          {menuOptions.map((option, i) => {
            const isGalleryOption = option.label === t('home.menu.gallery');
            if (isGalleryOption) {
              return (
                <View
                  style={tw`z-9999`}
                  key={`menu-option-${i}`}
                  onLayout={handleGalleryMenuIconLayout}>
                  <TabBarMenuButton
                    key={`menu-option-${i}`}
                    icon={option.icon}
                    label={option.label}
                    onPress={() => null}
                    textStyle={
                      option.label === t('home.menu.logout')
                        ? tw`text-red`
                        : undefined
                    }
                  />
                </View>
              );
            }
            return (
              <TabBarMenuButton
                key={`menu-option-${i}`}
                icon={option.icon}
                label={option.label}
                onPress={() => null}
                textStyle={
                  option.label === t('home.menu.logout')
                    ? tw`text-red`
                    : undefined
                }
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}
