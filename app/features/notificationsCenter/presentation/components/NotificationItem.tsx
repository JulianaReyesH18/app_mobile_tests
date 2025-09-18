import React from 'react';
import {Image, Linking, TouchableOpacity, View} from 'react-native';
import tw from 'styles';
import {Badge} from 'react-native-paper';
import OrbidiText from '@app/common/components/OrbidiText';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {
  ORBIDI_ISOTYTPE_URL,
  ORBIDI_ISOTYTPE_URL_TRANSPARENT,
} from '@app/common/constants/appConstants';
import {useTranslation} from 'react-i18next';
import {Notification} from '../../data/models/apiNotifications';

interface NotificationItemProps {
  notification: Notification;
}

const ImageCard = ({uri = ORBIDI_ISOTYTPE_URL}: {uri?: string}) => {
  return (
    <Image
      style={tw`h-[25px] w-[32px]`}
      source={uri ? {uri} : ORBIDI_ISOTYTPE_URL_TRANSPARENT}
      resizeMode="contain"
    />
  );
};

const NotificationItem = ({notification}: NotificationItemProps) => {
  const {t} = useTranslation();
  const {created_at, status, action, image_url, content} = notification || {};
  const isSent = status === 'SENT';

  const handleDeepLink = () => {
    if (action.type === 'deeplink') {
      try {
        Linking.openURL(action.value);
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <TouchableOpacity onPress={handleDeepLink}>
      <View
        style={tw`flex-row items-center ${
          isSent ? 'bg-notificationCenter-item-background' : 'bg-white'
        }`}>
        <View
          style={tw`flex-row border-b border-notificationCenter-item-separator px-5 py-3`}>
          <View
            style={tw`bg-notificationCenter-item-imageBackground rounded-lg flex items-center justify-center my-auto w-[44px] h-[44px]`}>
            <ImageCard uri={image_url} />
          </View>
          <View style={tw`ml-2 mr-4 justify-center flex-1`}>
            <OrbidiText
              text={content}
              style={tw`${
                isSent ? 'font-geistMedium' : 'font-geistRegular'
              } text-sm max-w-full`}
            />
          </View>

          <View style={tw`flex-col justify-between py-4`}>
            <Badge style={tw`bg-primaryBase`} size={10} visible={isSent} />
            <OrbidiText
              text={DateTimeUtils.formatNotificationDate(created_at, t)}
              style={tw`text-textSecondaryGray text-xs`}
              ellipsizeMode="tail"
              numberOfLines={1}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationItem;
