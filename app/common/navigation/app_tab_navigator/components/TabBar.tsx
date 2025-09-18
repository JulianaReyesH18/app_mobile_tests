import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import React, {useRef, useCallback, useMemo} from 'react';
import {View, TouchableOpacity, Image, LayoutChangeEvent} from 'react-native';

import {useTabBarStore} from '@app/common/stores/useTabBarStore';
import tw from 'styles';
import {usePartnersData} from '@app/common/hooks/usePartnersData';
import {AppTabRouteConstants} from '../types';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import WebChangesBottomSheet from '@app/features/webChanges/presentation/components/WebChangesBottomSheet';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import useWebChanges from '@app/features/webChanges/hooks/useWebChanges';
import TabBarMenu from './TabBarMenu';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {widthWithPadding} from '@app/common/constants/deviceConstants';

interface TabBarProps extends BottomTabBarProps {
  activeTintColor: string;
  inactiveTintColor: string;
  disabledTintColor: string;
}

const Icons = {
  Home: require('assets/icons/home-icon.png'),
  Inbox: require('assets/icons/text-message-icon.png'),
  Proposals: require('assets/icons/slider-horizontal-icon.png'),
  Schedule: require('assets/icons/calendar-icon1.png'),
  Menu: require('assets/icons/menu-icon.png'),
  DigitalAssets: require('assets/icons/chart-success.png'),
} as const;

const KdDisabledTabs = [
  AppTabRouteConstants.Inbox,
  AppTabRouteConstants.Proposals,
  AppTabRouteConstants.Schedule,
];

const TabBar = React.memo<TabBarProps>(
  ({
    activeTintColor,
    inactiveTintColor,
    disabledTintColor,
    state,
    navigation,
  }) => {
    const currentTab = state.routes[state.index].name;
    const currentStackState = state.routes[state.index].state;
    const currentStackScreen =
      currentStackState?.routes?.[currentStackState?.index ?? 0];
    const currentScreen = currentStackScreen?.name || currentTab;
    const isHomeScreen = currentScreen === AppTabRouteConstants.Home;
    const {selectedAccount} = useSelectedAccount();
    const hasKdProduct = selectedAccount?.hasKdProduct;
    const hasActiveSub = selectedAccount?.hasActiveSub;
    const isKdOnlyUser = hasKdProduct && !hasActiveSub;

    const {hasPartner} = usePartnersData();

    const {
      tabBarMeasurements,
      isMenuFocused,
      setTabBarMeasurements,
      setIsMenuFocused,
      resetMenuFocus,
      isTabBarVisible,
    } = useTabBarStore();

    const webChangesBottomSheetRef = useRef<BottomSheetModal>(null);
    const {handleNotifyWebChanges, hasAccess} = useWebChanges();
    const {trackEvent} = useEventTrack();

    const tabBarBottomPosition = useMemo(() => {
      return isHomeScreen && hasPartner ? 16 : 10;
    }, [isHomeScreen, hasPartner]);

    const handleConfirmWebChanges = useCallback(() => {
      webChangesBottomSheetRef.current?.dismiss();
      handleNotifyWebChanges();
    }, [handleNotifyWebChanges]);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const handleCancelWebChanges = () => {
      webChangesBottomSheetRef.current?.close();
    };

    const handleTabPress = useCallback(
      (
        routeName: string,
        routeKey: string,
        isFocused: boolean,
        shouldDisableRoute: boolean,
      ) => {
        if (shouldDisableRoute) {
          return;
        }
        resetMenuFocus();

        const event = navigation.emit({
          type: 'tabPress',
          target: routeKey,
          canPreventDefault: true,
        });

        if (!isFocused && !event.defaultPrevented) {
          navigation.navigate(routeName);
        }
      },
      [navigation, resetMenuFocus],
    );

    const handleMenuPress = useCallback(() => {
      if (isMenuFocused) {
        resetMenuFocus();
      } else {
        setIsMenuFocused(true);
        trackEvent('home.mainMenuClicked');
      }
    }, [isMenuFocused, resetMenuFocus, setIsMenuFocused, trackEvent]);

    const handleTabBarLayout = useCallback(
      (event: LayoutChangeEvent) => {
        event.target.measure((x, y, width, height, pageX, pageY) => {
          setTabBarMeasurements({x, y, width, height, pageX, pageY});
        });
      },
      [setTabBarMeasurements, selectedAccount],
    );

    const getTintColor = (isFocused: boolean, disabled: boolean) => {
      if (disabled) {
        return disabledTintColor;
      }
      if (isFocused) {
        return activeTintColor;
      }
      return inactiveTintColor;
    };

    const tabBarStyle = useMemo(
      () => [
        tw`w-[${widthWithPadding}px] flex-row items-center justify-between bg-white absolute bottom-${tabBarBottomPosition} left-5 right-5 px-8 py-3`,
        {
          borderRadius: 40,
          shadowColor: tw.color('black'),
          shadowOffset: {width: 0, height: 5},
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 5,
        },
        tw`z-0`,
      ],
      [tabBarBottomPosition],
    );

    const tabItems = useMemo(
      () =>
        state.routes.map((route, index) => {
          let isFocused = isMenuFocused ? false : state.index === index;
          const shouldDisableRoute =
            (KdDisabledTabs.includes(route.name as AppTabRouteConstants) &&
              isKdOnlyUser) ??
            false;
          let tintColor = getTintColor(isFocused, shouldDisableRoute);
          const backgroundColor = isFocused
            ? inactiveTintColor
            : activeTintColor;

          const icon = Icons?.[route.name as keyof typeof Icons];
          const testID = `bottom-tab-${route.name.toLowerCase()}`;

          if (!icon) return null;

          return (
            <TouchableOpacity
              key={route.name}
              style={tw`items-center py-2 bg-[${backgroundColor}] rounded-2xl px-2`}
              onPress={() =>
                handleTabPress(
                  route.name,
                  route.key,
                  isFocused,
                  shouldDisableRoute,
                )
              }
              testID={testID}>
              <View style={[tw`p-1 rounded-2xl`, {backgroundColor}]}>
                <Image
                  source={icon}
                  style={[tw`w-[28px] h-[28px]`, {tintColor}]}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          );
        }),
      [
        state.routes,
        state.index,
        isMenuFocused,
        activeTintColor,
        inactiveTintColor,
        handleTabPress,
        selectedAccount,
      ],
    );

    const menuButton = useMemo(
      () => (
        <TouchableOpacity
          style={tw`items-center py-2 bg-[${
            isMenuFocused ? inactiveTintColor : activeTintColor
          }] rounded-[16px] px-2`}
          onPress={handleMenuPress}
          testID="bottom-tab-menu">
          <Image
            source={Icons.Menu}
            style={[
              tw`w-[28px] h-[28px]`,
              {tintColor: isMenuFocused ? activeTintColor : inactiveTintColor},
            ]}
          />
        </TouchableOpacity>
      ),
      [isMenuFocused, activeTintColor, inactiveTintColor, handleMenuPress],
    );

    const tabBarMenuProps = useMemo(
      () => ({
        tabBarMeasurements,
        webChangesBottomSheetRef,
        isHomeScreen,
      }),
      [tabBarMeasurements, isHomeScreen],
    );

    const webChangesBottomSheetProps = useMemo(
      () => ({
        bottomSheetRef: webChangesBottomSheetRef,
        onConfirm: handleConfirmWebChanges,
        onCancel: handleCancelWebChanges,
        hasAccess,
      }),
      [handleConfirmWebChanges, handleCancelWebChanges, hasAccess],
    );

    if (!isTabBarVisible) return null;

    return (
      <>
        {isMenuFocused && <TabBarMenu {...tabBarMenuProps} />}
        <View onLayout={handleTabBarLayout} style={tabBarStyle}>
          {tabItems}
          {menuButton}
        </View>
        <WebChangesBottomSheet {...webChangesBottomSheetProps} />
      </>
    );
  },
);

TabBar.displayName = 'TabBar';

export default TabBar;
