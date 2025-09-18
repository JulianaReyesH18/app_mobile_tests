import React, {useEffect, useState, useCallback} from 'react';
import {SafeAreaView} from 'react-native';
import {WebView} from 'react-native-webview';
import queryString from 'query-string';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import tw from 'styles';
import AppBar from '@app/common/components/AppBar';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {StackNavigation} from '@app/common/navigation/types';
import {USER_AGENT} from '@app/common/constants/appConstants';
import {ERROR_MESSAGE_RESPONSE} from '@app/features/socialMediaConnect/presentation/constants';
import useSummaryPlatform from '@app/features/inbox/presentation/hooks/useSummaryPlatform';
import {PlatformNamesEnum} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useInboxPlatformStore} from '@app/features/inbox/presentation/stores/InboxPlatformStore';

export type SocialMediaConnectScreenParams = {
  params: {
    uri: string;
    title?: string;
    platform: PlatformNamesEnum;
  };
};

const SocialMediaConnectScreen = ({
  route: {params},
}: {
  route: SocialMediaConnectScreenParams;
}) => {
  const {t} = useTranslation();
  const [isLoading, setIsLoading] = useState(true);
  const {goBack} = useNavigation<StackNavigation>();
  const {refetch} = useSummaryPlatform();
  const {getPlatformConnected} = useInboxPlatformStore();
  const {showAlert} = userGlobalAlertStore();
  const {trackEvent} = useEventTrack();

  const isConnected = getPlatformConnected(params.platform);

  const trackSocialMediaSuccessConnectEvent = () => {
    if (params.platform === PlatformNamesEnum.GOOGLE_MY_BUSINESS) {
      trackEvent('inbox.googleConnectionSuccess');
    }

    if (params.platform === PlatformNamesEnum.INSTAGRAM) {
      trackEvent('inbox.igConnectionSuccess');
    }
  };

  const trackSocialMediaErrorConnectEvent = () => {
    if (params.platform === PlatformNamesEnum.GOOGLE_MY_BUSINESS) {
      trackEvent('inbox.googleConnectionError');
    }

    if (params.platform === PlatformNamesEnum.INSTAGRAM) {
      trackEvent('inbox.igConnectionError');
    }
  };

  const showAlertMessage = useCallback(
    (type: 'success' | 'error', titleKey: string, messageKey: string) => {
      const companyName = t(
        `socialMediaConnectScreen.companyNames.${params.platform}`,
      );
      const platformName = t(
        `socialMediaConnectScreen.socialMediaNames.${params.platform}`,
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
    [params.platform, showAlert, t],
  );

  const onConnectionSuccess = useCallback(() => {
    setIsLoading(true);
    showAlertMessage(
      'success',
      'socialMediaConnectScreen.messages.connection.success.title',
      'socialMediaConnectScreen.messages.connection.success.message',
    );
    trackSocialMediaSuccessConnectEvent();
    refetch();
  }, [showAlertMessage]);

  const onConnectionError = useCallback(() => {
    goBack();
    showAlertMessage(
      'error',
      'socialMediaConnectScreen.messages.connection.error.title',
      'socialMediaConnectScreen.messages.connection.error.message',
    );
    trackSocialMediaErrorConnectEvent();
  }, [goBack, showAlertMessage]);

  const handleNavigationStateChange = useCallback(
    (navState: any) => {
      const {
        query: {code, error},
      } = queryString.parseUrl(navState.url);
      if (code) onConnectionSuccess();
      if (error === ERROR_MESSAGE_RESPONSE) onConnectionError();
    },
    [onConnectionError, onConnectionSuccess],
  );

  useEffect(() => {
    if (isConnected) {
      goBack();
    }
    return () => setIsLoading(false);
  }, [goBack, isConnected]);

  return (
    <>
      <SafeAreaView style={tw`flex-1`}>
        <AppBar title={params?.title ?? ''} leadingIcon="close" />
        <WebView
          source={{uri: params?.uri}}
          onLoadEnd={() => setIsLoading(false)}
          onError={() => setIsLoading(false)}
          cacheEnabled={false}
          userAgent={USER_AGENT}
          onNavigationStateChange={handleNavigationStateChange}
        />
      </SafeAreaView>
      {isLoading && (
        <LoadingIndicator
          text={t('socialMediaConnectScreen.socialAuth.loading')}
        />
      )}
    </>
  );
};

export default SocialMediaConnectScreen;
