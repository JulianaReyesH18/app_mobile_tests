import ArrowRightIcon from '@app/common/components/icons/ArrowRightIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Shadow} from 'react-native-shadow-2';
import tw from 'styles';
import {PlatformNamesEnum} from '../../features/inbox/domain/entities/SummaryPlatform';
import {useInboxPlatformStore} from '../../features/inbox/presentation/stores/InboxPlatformStore';
import {getSocialMediaIcon} from './SocialMediaAuth/helpers';

export type ActionItemProps = {
  disableOnPress?: boolean;
  rounded?: boolean;
  platform: PlatformNamesEnum;
  onConnect: (platform: PlatformNamesEnum) => void;
  onDisconnect: (platform: PlatformNamesEnum) => void;
};

export const SocialMediaButton = ({
  disableOnPress,
  platform,
  rounded,
  onConnect,
  onDisconnect,
}: ActionItemProps) => {
  const {t} = useTranslation();

  const {getPlatformConnected} = useInboxPlatformStore();
  const isConnected = getPlatformConnected(platform);

  const label = t(
    isConnected
      ? 'socialMediaConnectScreen.platform.actions.disconnect'
      : 'socialMediaConnectScreen.platform.actions.connect',
    {
      socialMediaNames: t(
        `socialMediaConnectScreen.socialMediaNames.${platform}`,
      ),
    },
  );

  const icon = getSocialMediaIcon(platform);

  const handlePress = () => {
    if (isConnected) {
      onDisconnect(platform);
    } else {
      onConnect(platform);
    }
  };

  return (
    <Shadow
      style={[tw`w-full`]}
      distance={1}
      startColor={'#0307121f'}
      offset={[0.5, 0.5]}>
      <LinearGradient
        colors={[tw.color('white')!, tw.color('secondaryBtnGradientEnd')!]}
        style={[tw`rounded-lg w-full`]}>
        <TouchableOpacity disabled={disableOnPress} onPress={handlePress}>
          <View
            style={tw`flex-row items-center ${
              !rounded ? 'justify-between' : 'justify-center'
            }  py-3.5 px-3`}>
            <View style={tw`flex-row items-center`}>
              <View>{icon}</View>
              <OrbidiText
                style={tw`text-sm ml-1.5 font-medium text-textPrimary font-geistMedium`}
                text={label}
              />
            </View>
            {!rounded && <ArrowRightIcon />}
          </View>
        </TouchableOpacity>
      </LinearGradient>
    </Shadow>
  );
};
