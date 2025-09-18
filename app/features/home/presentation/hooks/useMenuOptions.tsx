import {useTranslation} from 'react-i18next';
import tw from 'styles';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import useLogout from '@app/features/auth/presentation/hooks/useLogout';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import remoteConfigInstance from '@app/common/utils/RemoteConfig/RemoteConfig';
import usePushNotificationsActions from './usePushNotificationsActions';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {RemoteConfigKeys} from '@app/common/utils/RemoteConfig/constants';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {Image} from 'react-native';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';

export default function useMenuOptions() {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {logoutMutation} = useLogout();
  const {selectedAccount} = useSelectedAccount();
  const {resetMenuFocus} = useTabBarStore();
  const {removeDeviceSubscriptionMutation} = usePushNotificationsActions();
  const hasKdProduct = selectedAccount?.hasKdProduct;
  const hasActiveSub = selectedAccount?.hasActiveSub;
  const isKdOnlyUser = hasKdProduct && !hasActiveSub;
  const [notificationToken, _] = useAppStorage<string>(
    AppStorageKeys.FcmToken,
    '',
  );

  const enableInbox = remoteConfigInstance.getRemoteValue(
    RemoteConfigKeys.EnableInbox,
  );
  const {
    enableWebChangesRequestApp,
    enableGallery,
    enableInAppBrief,
    enableCompetitors,
  } = useEnableFeatures();

  const hasBriefCompleted = selectedAccount?.hasBriefCompleted;

  const handleLogout = () => {
    removeDeviceSubscriptionMutation.mutate(
      {deviceToken: notificationToken},
      {
        onSuccess: () => {
          resetMenuFocus();
          logoutMutation.mutate();
        },
      },
    );
  };

  const handleUploadLogo = () => {
    navigate(ScreenRouteConstants.UpdateLogoScreen);
  };

  const handleOpenBrief = () => {
    resetMenuFocus();
    navigate(ScreenRouteConstants.BriefScreen);
  };

  const hasSubscription = selectedAccount?.hasActiveSub;
  const showGalleryOption = enableGallery && hasSubscription;
  const showWebChangesOption = enableWebChangesRequestApp && hasSubscription;

  const menuOptions = [
    {
      label: t('home.menu.myServices'),
      icon: (
        <Image
          source={require('assets/icons/planet-slim-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => navigate(ScreenRouteConstants.YourServicesScreen),
      hide: !hasSubscription,
    },
    {
      label: t('home.menu.gallery'),
      icon: (
        <Image
          source={require('assets/icons/gallery-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => navigate(ScreenRouteConstants.GalleryScreen),
      hide: !showGalleryOption,
    },
    {
      label: t('home.menu.myIdentity'),
      icon: (
        <Image
          source={require('assets/icons/verify-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () =>
        navigate(ScreenRouteConstants.DigitalIdentityScreen, {
          tab: undefined,
        }),
      hide: !hasSubscription,
    },
    {
      label: t('home.menu.webChanges'),
      icon: (
        <Image
          source={require('assets/icons/desktop-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => null,
      hide: !showWebChangesOption,
    },
    {
      label: t('home.menu.competitors'),
      icon: (
        <Image
          source={require('assets/icons/people-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => navigate(ScreenRouteConstants.CompetitorsScreen),
      hide: !enableCompetitors || !selectedAccount?.universalId,
    },

    {
      label: t('proposals.historyButton'),
      icon: (
        <Image
          source={require('assets/icons/notes-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => navigate(ScreenRouteConstants.ActionsListScreen),
      hide: !hasSubscription,
    },

    {
      label: 'Brief',
      icon: (
        <Image
          source={require('assets/icons/note-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => handleOpenBrief(),
      hide: !enableInAppBrief,
    },

    {
      label: t('home.menu.settings'),
      icon: (
        <Image
          source={require('assets/icons/setting-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => navigate(ScreenRouteConstants.SettingsScreen),
      hide: !enableInbox.asBoolean() || isKdOnlyUser,
    },

    {
      label: t('home.menu.logout'),
      icon: (
        <Image
          source={require('assets/icons/logout-icon.png')}
          style={[tw`w-[28px] h-[28px]`]}
        />
      ),
      onPress: () => handleLogout(),
    },
  ];

  const filteredMenuOptions =
    enableInAppBrief && !hasBriefCompleted
      ? menuOptions.filter(
          option =>
            option.label === t('home.menu.yourDigitalIdentity') ||
            option.label === t('home.menu.logout') ||
            option.label === 'Brief',
        )
      : menuOptions;

  return {
    menuOptions: filteredMenuOptions,
    handleLogout,
    handleUploadLogo,
    handleOpenBrief,
  };
}
