import React from 'react';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {StackNavigation} from '@app/common/navigation/types';
import HomeSectionTitle from '@app/features/home/presentation/components/HomeSectionTitle';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Icon} from 'react-native-paper';
import tw from 'styles';

interface DigitalIdentitySectionTitleProps {
  showMore?: boolean;
}

export const DigitalIdentitySectionTitle = ({
  showMore = false,
}: DigitalIdentitySectionTitleProps) => {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {trackEvent} = useEventTrack();

  const handleNavigateToDigitalIdentity = () => {
    trackEvent('home.digitalIdentityClicked');
    navigate(ScreenRouteConstants.DigitalIdentityScreen, {
      tab: undefined,
    });
  };

  return (
    <HomeSectionTitle
      icon={
        <Icon
          source="check-decagram"
          size={17}
          color={tw.color('stateFeature')}
        />
      }
      title={t('home.digitalIdentity')}
      enableMore={showMore}
      onMorePress={handleNavigateToDigitalIdentity}
    />
  );
};
