import {SocialMediaButton} from '@app/common/components';
import {SocialMediaBottomSheet} from '@app/common/components/SocialMediaAuth/SocialMediaBottomSheet';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {StackNavigation} from '@app/common/navigation/types';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {PlatformNamesEnum} from '@app/features/inbox/domain/entities/SummaryPlatform.ts';
import useDeleteAccountPlatform from '@app/features/inbox/presentation/hooks/useDeleteAccountPlatform';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import React, {useCallback, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import {CombinedEventNames} from '../../constants/EventNames';
import {getSocialMediaConnectUrl} from './helpers';
import useEnableFeatures from '../../hooks/useEnableFeatures';

type PropsType = {
  roundedButton?: boolean;
};

const EVENT_NAMES: {[x in PlatformNamesEnum]: CombinedEventNames} = {
  [PlatformNamesEnum.GOOGLE_MY_BUSINESS]: 'inbox.googleConnectionClick',
  [PlatformNamesEnum.INSTAGRAM]: 'inbox.igConnectionClick',
  [PlatformNamesEnum.FACEBOOK]: 'inbox.fbConnectionClick',
};

export const SocialMediaAuth = ({roundedButton}: PropsType) => {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {trackEvent} = useEventTrack();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const {showAlert} = userGlobalAlertStore();

  const {deleteAccountPlatform} = useDeleteAccountPlatform();

  const {enableFacebookSSO, enableInstagramSSO} = useEnableFeatures();

  const [disconnectPlatform, setDisconnectPlatform] =
    React.useState<PlatformNamesEnum>(PlatformNamesEnum.INSTAGRAM);

  const {selectedAccount} = useSelectedAccount();

  const showAlertMessage = useCallback(
    (type: 'success' | 'error', titleKey: string, messageKey: string) => {
      const companyName = t(
        `socialMediaConnectScreen.companyNames.${disconnectPlatform}`,
      );
      const platformName = t(
        `socialMediaConnectScreen.socialMediaNames.${disconnectPlatform}`,
      );
      showAlert({
        type: type,
        title: t(titleKey, {defaultValue: '', companyName}),
        message: t(messageKey, {defaultValue: '', platformName}),
        autoHide: true,
        showIcon: true,
        timeout: 5000,
      });
    },
    [disconnectPlatform, showAlert, t],
  );

  const socialMediaName = useMemo(() => {
    const names = t('socialMediaConnectScreen.socialMediaNames', {
      returnObjects: true,
    });
    return names[disconnectPlatform];
  }, [disconnectPlatform, t]);

  const onDisconnectionSuccess = useCallback(() => {
    showAlertMessage(
      'success',
      'socialMediaConnectScreen.messages.disconnect.success.title',
      'socialMediaConnectScreen.messages.disconnect.success.message',
    );
    bottomSheetModalRef.current?.close();
  }, [showAlertMessage]);

  const onDisconnectionError = useCallback(() => {
    showAlertMessage(
      'error',
      'socialMediaConnectScreen.messages.disconnect.error.title',
      'socialMediaConnectScreen.messages.disconnect.error.message',
    );
  }, [showAlertMessage]);

  const onConfirmDisconnection = () => {
    deleteAccountPlatform.mutate(disconnectPlatform, {
      onError: () => onDisconnectionError(),
      onSuccess: () => onDisconnectionSuccess(),
    });
  };

  const onDisconnect = (platform: PlatformNamesEnum) => {
    setDisconnectPlatform(platform);
    bottomSheetModalRef.current?.present();
  };

  const handleTrackConnectClickEvent = (platform: PlatformNamesEnum) => {
    const event = EVENT_NAMES[platform];
    trackEvent(event);
  };

  const handleConnect = useCallback(
    (platform: PlatformNamesEnum) => {
      handleTrackConnectClickEvent(platform);

      const connectUrl = getSocialMediaConnectUrl(
        selectedAccount?.uuid!,
        platform,
      );

      navigate(ScreenRouteConstants.SocialMediaConnectScreen, {
        uri: connectUrl,
        title: t('socialMediaConnectScreen.platform.actions.connect', {
          socialMediaNames: t(
            `socialMediaConnectScreen.socialMediaNames.${platform}`,
          ),
        }),
        platform,
      });
    },
    [navigate, selectedAccount?.uuid, t],
  );

  const socialMediaOptions = useMemo(() => {
    return [
      {platform: PlatformNamesEnum.INSTAGRAM, enabled: enableInstagramSSO},
      {platform: PlatformNamesEnum.GOOGLE_MY_BUSINESS, enabled: true},
      {platform: PlatformNamesEnum.FACEBOOK, enabled: enableFacebookSSO},
    ];
  }, [enableInstagramSSO, enableFacebookSSO]);

  return (
    <>
      {socialMediaOptions.map((option, index: number) =>
        option.enabled ? (
          <View key={`${option.platform}-${index}`} style={tw`my-2 w-full`}>
            <SocialMediaButton
              rounded={roundedButton}
              platform={option.platform}
              onConnect={handleConnect}
              onDisconnect={onDisconnect}
            />
          </View>
        ) : null,
      )}
      <SocialMediaBottomSheet
        onConfirm={onConfirmDisconnection}
        loading={deleteAccountPlatform.isPending}
        socialMediaName={socialMediaName}
        bottomSheetModalRef={bottomSheetModalRef}
      />
    </>
  );
};
