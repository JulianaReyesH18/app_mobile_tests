import React from 'react';
import {useTranslation} from 'react-i18next';
import {View, TouchableOpacity, Image, Pressable} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import useAppStorage from '@app/common/hooks/useAppStorage';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';

interface DismissedAccounts {
  [accountUuid: string]: boolean;
}

const GalleryHomeBanner = () => {
  const {navigate} = useNavigation<StackNavigation>();
  const {enableGallery} = useEnableFeatures();
  const {selectedAccount} = useSelectedAccount();
  const [dismissedAccounts, setDismissedAccounts] =
    useAppStorage<DismissedAccounts>(
      AppStorageKeys.GalleryBannerDismissedAccounts,
      {},
    );
  const {t} = useTranslation();

  const handleNavigateToGallery = () => {
    navigate(ScreenRouteConstants.GalleryScreen);
  };

  const handleDismissBanner = () => {
    if (selectedAccount) {
      setDismissedAccounts(prev => ({
        ...prev,
        [selectedAccount.uuid]: true,
      }));
    }
  };

  const isBannerDismissed = selectedAccount
    ? dismissedAccounts[selectedAccount.uuid]
    : true;

  const hasSubscription = selectedAccount?.hasActiveSub;
  const showBanner = enableGallery && hasSubscription && !isBannerDismissed;

  if (!showBanner) return null;

  return (
    <Pressable
      onPress={handleNavigateToGallery}
      style={tw`flex-row justify-between items-center rounded-4 py-3.5 pr-3 pl-4 mb-4 border border-primaryBase bg-translucentWhite`}>
      <View style={tw`flex-1 max-w-[300px]`}>
        <OrbidiText
          text={t('gallery.homeBanner.title')}
          style={tw`text-3.75 font-geistSemiBold text-black`}
        />
        <OrbidiText
          text={t('gallery.homeBanner.description')}
          style={tw`text-textSub text-[13px] leading-[18px]`}
        />
      </View>
      <Image
        source={require('assets/images/gallery.png')}
        style={tw`w-20 h-20 ml-4`}
        resizeMode="contain"
      />

      <TouchableOpacity
        onPress={handleDismissBanner}
        style={tw`mb-auto`}
        hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
        accessibilityLabel={t('common.close', 'Cerrar')}>
        <CloseIcon
          width={20}
          height={20}
          color={tw.color('sentimentStatus-neutral')}
        />
      </TouchableOpacity>
    </Pressable>
  );
};

export default GalleryHomeBanner;
