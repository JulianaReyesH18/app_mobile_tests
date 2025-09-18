import {View} from 'react-native';
import React from 'react';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';

interface CompetitorsHeaderProps {
  children?: React.ReactNode;
  hasCompetitors?: boolean;
}

const CompetitorsHeader = ({
  children,
  hasCompetitors,
}: CompetitorsHeaderProps) => {
  const {t} = useTranslation();

  return (
    <View style={tw`bottom-2 px-6`}>
      <OrbidiText
        text={t(
          hasCompetitors
            ? 'competitors.title'
            : 'competitors.noCompetitorsTitle',
        )}
        style={tw`text-3xl font-geistSemiBold`}
      />
      <View style={tw`mt-6 mb-2 w-full`}>{children}</View>
    </View>
  );
};

export default CompetitorsHeader;
