import React, {useCallback, useMemo} from 'react';
import {Pressable, View, ViewStyle} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useTranslation} from 'react-i18next';
import useMenuOptions from '@app/features/home/presentation/hooks/useMenuOptions';
import {TabBarMeasurements} from '@app/common/stores/useTabBarStore';

import TabBarMenuButton from './TabBarMenuButton';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';
import {usePartnersData} from '@app/common/hooks/usePartnersData';
import {widthWithPadding} from '@app/common/constants/deviceConstants';

const Styles = {
  borderRadius: {
    top: 33,
    bottom: 8,
  },
  shadow: {
    offset: {width: 0, height: 4},
    opacity: 0.2,
    radius: 16,
    elevation: 8,
    color: tw.color('grayMedium'),
  },
  homeScreenOffset: 20,
  padding: {
    top: 32,
    bottom: 16,
    horizontal: 32,
    bottomMenu: 96,
  },
  titleFontSize: 22,
} as const;

interface TabBarMenuProps {
  readonly containerStyle?: ViewStyle;
  readonly tabBarMeasurements: TabBarMeasurements;
  readonly webChangesBottomSheetRef: React.RefObject<BottomSheetModal>;
  readonly isHomeScreen: boolean;
}

const TabBarMenu = React.memo<TabBarMenuProps>(
  ({tabBarMeasurements, webChangesBottomSheetRef, isHomeScreen}) => {
    const {t} = useTranslation();
    const {hasPartner} = usePartnersData();
    const {setIsMenuFocused} = useTabBarStore();
    const {menuOptions, handleLogout} = useMenuOptions();

    const handleOpenWebChanges = useCallback(() => {
      webChangesBottomSheetRef.current?.present();
    }, [webChangesBottomSheetRef]);

    const handleOverlayPress = useCallback(() => {
      setIsMenuFocused(false);
    }, [setIsMenuFocused]);

    const positioningStyles = useMemo(
      () => ({
        width: widthWithPadding,
        left: 20,
        bottom:
          isHomeScreen && hasPartner
            ? tabBarMeasurements.height
            : tabBarMeasurements.height - Styles.homeScreenOffset,
      }),
      [tabBarMeasurements, isHomeScreen, hasPartner],
    );

    const menuOptionsWithHandlers = useMemo(
      () =>
        menuOptions.map(option => {
          if (option.label === t('home.menu.logout')) {
            return {
              ...option,
              onPress: () => handleLogout(),
            };
          }
          if (
            option.label === t('home.menu.requestWebChanges') ||
            option.label === t('home.menu.webChanges')
          ) {
            return {
              ...option,
              onPress: () => handleOpenWebChanges(),
            };
          }
          return {
            ...option,
            onPress: option.onPress,
          };
        }),
      [menuOptions, t, handleLogout, handleOpenWebChanges],
    );

    const overlayStyle: ViewStyle = useMemo(
      () => ({
        ...tw`absolute w-full h-full bg-titlePrimary opacity-70`,
      }),
      [],
    );

    const backgroundStyle: ViewStyle = useMemo(
      () => ({
        ...tw`absolute bg-white opacity-30`,
        ...positioningStyles,
        bottom: tabBarMeasurements.height,
      }),
      [positioningStyles, tabBarMeasurements.height],
    );

    const menuContainerStyle: ViewStyle = useMemo(
      () => ({
        ...tw`absolute rounded-t-[33px] rounded-b-8 bg-translucentWhiteSecondary`,
        ...positioningStyles,
        shadowColor: Styles.shadow.color,
        shadowOffset: Styles.shadow.offset,
        shadowOpacity: Styles.shadow.opacity,
        shadowRadius: Styles.shadow.radius,
        elevation: Styles.shadow.elevation,
      }),
      [positioningStyles],
    );

    const menuButtons = useMemo(
      () =>
        menuOptionsWithHandlers.map((option, i) => {
          if (option.hide) {
            return null;
          }

          return (
            <TabBarMenuButton
              key={`menu-option-${i}`}
              icon={option.icon}
              label={option.label}
              onPress={option.onPress}
              textStyle={
                option.label === t('home.menu.logout')
                  ? tw`text-red`
                  : undefined
              }
            />
          );
        }),
      [menuOptionsWithHandlers, t],
    );

    return (
      <>
        <Pressable
          style={overlayStyle}
          onPress={handleOverlayPress}
          accessible={true}
          accessibilityRole="button"
        />

        <View style={backgroundStyle} />

        <View style={menuContainerStyle}>
          <View
            style={tw`pt-8 pb-4 px-8 flex flex-row items-center justify-between`}>
            <OrbidiText
              text={t('home.menu.title')}
              style={tw`text-[22px] font-geistSemiBold`}
            />
          </View>

          <View
            style={tw`pb-24 px-8 flex flex-row flex-wrap items-start justify-between gap-x-2`}>
            {menuButtons}
          </View>
        </View>
      </>
    );
  },
);

TabBarMenu.displayName = 'TabBarMenu';

export default TabBarMenu;
