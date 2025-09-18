import React from 'react';
import {useTranslation} from 'react-i18next';
import {SafeAreaView, View, ScrollView} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import AppBar from '@app/common/components/AppBar';
import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import {
  Connect,
  SocialActionsButton,
  SocialMessages,
} from '@app/features/inbox/presentation/components';
import tw from 'styles';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {useInboxPlatformStore} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import useSummaryPlatform from '../hooks/useSummaryPlatform';

const InboxDetailScreen = () => {
  const {t} = useTranslation();
  const {getIsAnyPlatformConnected} = useInboxPlatformStore();
  const isAnyPlatformConnected = getIsAnyPlatformConnected();
  const {setIsTabBarVisible} = useTabBarStore();
  const insets = useSafeAreaInsets();
  const {goBack} = useNavigation();
  useTrackPageView('inbox.screenView');
  useSummaryPlatform();

  useFocusEffect(
    React.useCallback(() => {
      if (isAnyPlatformConnected) {
        setIsTabBarVisible(false);
      }
    }, [isAnyPlatformConnected, setIsTabBarVisible]),
  );

  const handleGoBack = () => {
    setIsTabBarVisible(true);
    goBack();
  };

  useFocusEffect(
    React.useCallback(() => {
      if (isAnyPlatformConnected) {
        setIsTabBarVisible(false);
      }
    }, [isAnyPlatformConnected, setIsTabBarVisible]),
  );

  return (
    <SafeAreaView style={tw`flex-1`}>
      <View
        style={tw`${
          isAnyPlatformConnected ? 'bg-white' : 'bg-background'
        } android:mb-12 flex-1`}>
        <AppBar
          actionComponent={
            isAnyPlatformConnected ? <SocialActionsButton /> : null
          }
          onGoBack={handleGoBack}
          backgroundColor={isAnyPlatformConnected ? 'white' : 'transparent'}
        />
        {isAnyPlatformConnected ? (
          <View style={tw`flex-1 bg-background pb-[${insets.bottom}px]`}>
            <OrbidiText
              style={tw`leading-10 text-8 text-left font-geistMedium px-6 pb-6 bg-white`}
              text={t('inbox.title')}
            />
            <SocialMessages />
          </View>
        ) : (
          <ScrollView
            style={tw`w-[${widthWithPadding}px] mx-auto mb-8`}
            showsVerticalScrollIndicator={false}>
            <OrbidiText
              style={tw`leading-10 text-8 text-left font-geistMedium`}
              text={t('inbox.title')}
            />
            <Connect />
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
};

export default InboxDetailScreen;
