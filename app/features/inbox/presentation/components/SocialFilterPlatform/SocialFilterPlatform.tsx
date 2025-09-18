import React from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView, Text, View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {TouchableOpacity} from 'react-native-gesture-handler';
import FacebookIcon from '@app/common/components/icons/FacebookIcon';
import GoogleMyBusinessIcon from '@app/common/components/icons/GoogleMyBussinesIcon';
import InstagramColorIcon from '@app/common/components/icons/InstagramColorIcon';

import {
  SocialFilterType,
  StatusPlatform,
  useInboxPlatformStore,
} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';

type SocialFilterTab = {
  name: string;
  key: SocialFilterType;
  icon?: React.JSX.Element;
  enabled?: boolean;
};

const SocialFilterPlatform: React.FC = () => {
  const {t} = useTranslation();
  const {
    summaryPlatform,
    currentFilter,
    setCurrentFilter,
    getTotalUnreadMessages,
  } = useInboxPlatformStore();

  const {enableInstagramSSO, enableFacebookSSO} = useEnableFeatures();

  const unread = getTotalUnreadMessages();

  const filterTabs: SocialFilterTab[] = [
    {name: t('inbox.filter.all'), key: SocialFilterType.ALL},
    {
      name: t('inbox.filter.google'),
      key: SocialFilterType.GOOGLE_MY_BUSINESS,
      icon: <GoogleMyBusinessIcon />,
    },
    {
      name: t('inbox.filter.instagram'),
      key: SocialFilterType.INSTAGRAM,
      icon: <InstagramColorIcon />,
      enabled: enableInstagramSSO,
    },
    {
      name: t('inbox.filter.facebook'),
      key: SocialFilterType.FACEBOOK,
      icon: <FacebookIcon />,
      enabled: enableFacebookSSO,
    },
  ];

  const handleFilterChange = (filter: SocialFilterType) => {
    if (filter !== currentFilter) setCurrentFilter(filter);
  };

  return (
    <View
      style={tw`flex-row justify-between items-center py-2.3 bg-white pl-6 border-b border-tagNeutralBorder`}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {filterTabs.map(filter => {
          const isActive = currentFilter === filter.key;
          const isDisabled = filter.enabled === false;
          const isDisconnected =
            filter.key !== SocialFilterType.ALL &&
            summaryPlatform[filter.key]?.status === StatusPlatform.DISCONNECTED;

          if (isDisconnected || isDisabled) return null;

          return (
            <TouchableOpacity
              key={filter.key}
              onPress={() => handleFilterChange(filter.key)}
              style={tw`rounded-3xl font-medium bg-white ${
                isActive
                  ? 'border border-tagNeutralBorder'
                  : 'border border-white'
              }`}>
              <View style={tw`flex-row py-1.5 px-3 gap-1`}>
                {filter.icon}
                <OrbidiText
                  text={filter.name}
                  style={tw`text-sm ${
                    isActive ? 'text-darkBackground' : 'text-tagNeutralText'
                  } font-geistMedium`}
                />
                {filter.key !== SocialFilterType.ALL && unread > 0 && (
                  <View
                    style={tw`bg-primaryBlue rounded flex justify-center items-center rounded-full w-5 h-5`}>
                    <Text
                      style={tw`text-white text-${
                        unread > 99 ? '2.5' : '3'
                      } font-geistMedium leading-4`}>
                      {unread}
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export {SocialFilterPlatform};
