import React, {useEffect, useCallback} from 'react';
import {View, LayoutChangeEvent} from 'react-native';
import {useSafeAreaInsets, EdgeInsets} from 'react-native-safe-area-context';
import tw from 'styles';
import OrbidiIsotypeLarge from '@app/common/components/OrbidiIsotypeLarge';
import OrbidiText from '@app/common/components/OrbidiText';
import {useInAppDemoStore} from '@app/features/demosInApp/stores/inAppDemoStore';
import {usePartnerStore} from '@app/common/stores/partnerStore';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';

export const ADJUST_BOTTOM = 12;
export const OVERLAY_DISPLAY_TIME = 3000;

type PartnerBannerProps = {
  bannerBackgroundColor: string;
  bannerLogo?: React.ReactNode;
  bannerLogoOverlay?: React.ReactNode;
  onOverlayHidden?: () => void;
  hasPartner?: boolean;
  onShowPartner?: () => void;
};

interface PartnerOverlayProps {
  overlayLogo: React.ReactNode;
  insets: EdgeInsets;
}

const PartnerOverlay: React.FC<PartnerOverlayProps> = ({
  overlayLogo,
  insets,
}) => {
  return (
    <View
      style={[
        tw`absolute bg-white h-full w-full flex justify-between items-center z-1`,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom || ADJUST_BOTTOM,
        },
      ]}>
      <View style={tw`flex justify-center flex-1`}>{overlayLogo}</View>
      <View style={tw`flex justify-center`}>
        <OrbidiText
          text="powered by"
          style={tw`text-sm mb-2 font-geistMedium tracking-[4.5px] text-3.5 text-black `}
        />
        <OrbidiIsotypeLarge />
      </View>
    </View>
  );
};

const PartnerBanner: React.FC<PartnerBannerProps> = ({
  bannerLogo,
  bannerLogoOverlay,
  bannerBackgroundColor,
  onOverlayHidden,
  hasPartner = false,
  onShowPartner,
}) => {
  const insets = useSafeAreaInsets();
  const {partnerOverlayVisible, setPartnerOverlayVisible} = usePartnerStore();
  const {setPartnerBannerHeight} = useInAppDemoStore();
  const {setIsTabBarVisible} = useTabBarStore();

  const memoizedOnOverlayHidden = useCallback(() => {
    onOverlayHidden?.();
  }, [onOverlayHidden]);

  useEffect(() => {
    if (hasPartner && !partnerOverlayVisible) {
      setIsTabBarVisible(false);
      setPartnerOverlayVisible(true);
    }
  }, [hasPartner, setIsTabBarVisible, setPartnerOverlayVisible]);

  useEffect(() => {
    if (partnerOverlayVisible && hasPartner) {
      const timer = setTimeout(() => {
        setPartnerOverlayVisible(false);
        memoizedOnOverlayHidden();
        onShowPartner?.();
      }, OVERLAY_DISPLAY_TIME);
      return () => {
        clearTimeout(timer);
      };
    }
  }, [
    partnerOverlayVisible,
    hasPartner,
    memoizedOnOverlayHidden,
    setPartnerOverlayVisible,
  ]);

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const {height} = event.nativeEvent.layout;
      setPartnerBannerHeight(height);
    },
    [setPartnerBannerHeight],
  );

  if (!hasPartner) {
    return null;
  }

  if (partnerOverlayVisible) {
    return <PartnerOverlay insets={insets} overlayLogo={bannerLogoOverlay} />;
  }

  return (
    <View
      style={[
        tw`pt-[${ADJUST_BOTTOM}px] justify-center items-center ${bannerBackgroundColor}`,
        {
          paddingBottom: insets.bottom
            ? insets.bottom - ADJUST_BOTTOM
            : ADJUST_BOTTOM,
        },
      ]}
      onLayout={handleLayout}>
      {bannerLogo}
    </View>
  );
};

export default PartnerBanner;
