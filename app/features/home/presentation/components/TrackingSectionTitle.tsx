import React from 'react';
import TrackingIcon from '@app/common/components/icons/TrackingIcon';
import HomeSectionTitle from '@app/features/home/presentation/components/HomeSectionTitle';
import {useTranslation} from 'react-i18next';
import tw from 'styles';

const TrackingSectionTitle = () => {
  const {t} = useTranslation();

  return (
    <HomeSectionTitle
      icon={
        <TrackingIcon width={17} height={17} fill={tw.color('stateFeature')} />
      }
      title={t('home.tracking')}
    />
  );
};

export default TrackingSectionTitle;
