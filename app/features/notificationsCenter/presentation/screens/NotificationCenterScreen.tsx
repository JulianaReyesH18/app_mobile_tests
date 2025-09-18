import React from 'react';
import {SafeAreaView, SectionList, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import AppBar from '@app/common/components/AppBar';
import NotificationItem from '@app/features/notificationsCenter/presentation/components/NotificationItem';
import OrbidiText from '@app/common/components/OrbidiText';
import useAllNotifications from '../hooks/useAllNotifications';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import useSetNotificationsRead from '../hooks/useSetNotificationsRead';
import {useQueryClient} from '@tanstack/react-query';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

export default function NotificationCenterScreen() {
  const {t} = useTranslation();
  const {selectedAccountUuid} = useAccountStore();
  const {fetchNextPage, groupNotificationsByDate} = useAllNotifications();
  const {goBack} = useNavigation<StackNavigation>();
  const {markNotificationsAsRead} = useSetNotificationsRead();
  const queryClient = useQueryClient();
  const onSuccessMutation = () => {
    queryClient.invalidateQueries({
      queryKey: useAllNotifications.getQueryKey({
        accountUuid: selectedAccountUuid,
      }),
    });
  };

  const handleSlideEnd = () => {
    fetchNextPage();
  };

  const handleGoBack = () => {
    goBack();
    markNotificationsAsRead(onSuccessMutation);
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <AppBar
        title={t('notificationCenter.title')}
        leadingIcon="close"
        backgroundColor="white"
        titleWeight={'bold'}
        onGoBack={handleGoBack}
      />
      <SectionList
        sections={groupNotificationsByDate}
        keyExtractor={(item, idx) => `${item.id}-${idx}`}
        renderItem={({item}) => <NotificationItem notification={item} />}
        renderSectionFooter={() => <View style={tw`pt-4`} />}
        renderSectionHeader={({section: {title}}) => (
          <View style={tw`px-6 pb-3 pt-2 bg-white`}>
            <OrbidiText text={title} style={tw`font-geistBold text-lg`} />
          </View>
        )}
        onEndReached={handleSlideEnd}
        scrollEventThrottle={60}
        onEndReachedThreshold={0.3}
      />
    </SafeAreaView>
  );
}
