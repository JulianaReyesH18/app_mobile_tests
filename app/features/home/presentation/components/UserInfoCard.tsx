import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import {useHomeStore} from '../../stores/homeStore';
import AccountSelectionModal from './AccountSelectionModal';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import OrbidiText from '@app/common/components/OrbidiText';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import remoteConfigInstance from '@app/common/utils/RemoteConfig/RemoteConfig';
import {RemoteConfigKeys} from '@app/common/utils/RemoteConfig/constants';
import WithBadge from '@app/common/components/WithBadge';
import BellIcon from '@app/common/components/icons/BellIcon';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import usePendingNotifications from '@app/features/notificationsCenter/presentation/hooks/usePendingNotifications';
import {DemoStorageValue} from '@app/features/demosInApp/constants/steps';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import AccountLogo from '@app/common/components/AccountLogo/AccountLogo';

interface UserInfoCardProps {
  disabled?: boolean;
}

const UserInfoCard: React.FC<UserInfoCardProps> = ({disabled = false}) => {
  const {user} = useMyData();
  const {trackEvent} = useEventTrack();
  const navigation = useNavigation<StackNavigation>();
  const {hasPendingNotifications} = usePendingNotifications();
  const {selectedAccountUuid} = useSelectedAccount();
  const {setIsMenuVisible, setModalPosition} = useHomeStore();
  const [hasSeenTour] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasSeenHomeTour,
    {},
  );
  const userHasSeenTour = user ? hasSeenTour[user.id] : false;

  const updateLogoFF = remoteConfigInstance.getRemoteValue(
    RemoteConfigKeys.UpdateLogoFF,
  );
  const {enableNotificationsCenter} = useEnableFeatures();
  const shouldShowNotificationCenterIcon =
    enableNotificationsCenter && !disabled;

  const toggleAccountsMenu = () => {
    setIsMenuVisible(true);
    trackEvent('userMenu.nameClicked');
  };

  const selectedAccount = user?.accounts.find(
    account => account.uuid === selectedAccountUuid,
  );

  const handleAccountLogoPress = () => {
    trackEvent('userMenu.imageClicked');
    if (disabled) return;
    if (updateLogoFF.asBoolean()) {
      navigation.navigate(ScreenRouteConstants.UpdateLogoScreen);
    }
  };

  const handleGoToNotificationCenter = () => {
    navigation.navigate(ScreenRouteConstants.NotificationCenterScreen);
  };

  return (
    <View
      style={tw`flex flex-row gap-2 items-center rounded-lg z-0 pt-4 pr-2 ${
        !userHasSeenTour ? 'px-4' : ''
      }`}
      onLayout={event => {
        const layout = event.nativeEvent.layout;
        setModalPosition({
          top: layout.y + layout.height + 16,
          left: layout.x,
          width: layout.width,
        });
      }}>
      <AccountLogo onPress={handleAccountLogoPress} />

      <TouchableOpacity
        onPress={toggleAccountsMenu}
        style={tw`flex flex-row items-center mr-auto`}>
        <OrbidiText
          text={user?.firstName}
          style={tw`text-center text-6 font-geistMedium text-left`}
        />
        <Icon source="chevron-down" size={20} />
      </TouchableOpacity>
      {shouldShowNotificationCenterIcon && (
        <TouchableOpacity
          style={tw`w-5 h-5 items-center`}
          onPress={handleGoToNotificationCenter}>
          <WithBadge
            visible={hasPendingNotifications}
            backgroundColor={'bg-primaryBase'}
            size={12}
            positionStyle={'-top-1 -right-1'}
            borderStyle={'border-white border-[2px]'}>
            <BellIcon />
          </WithBadge>
        </TouchableOpacity>
      )}

      <AccountSelectionModal />
    </View>
  );
};

export default UserInfoCard;
