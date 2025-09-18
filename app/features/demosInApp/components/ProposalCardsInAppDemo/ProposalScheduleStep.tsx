import {View} from 'react-native';
import React from 'react';
import tw from 'styles';

import ClockIconFilled from '@components/icons/ClockIconFilled';
import OrbidiText from '@components/OrbidiText';
import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';
import {useTranslation} from 'react-i18next';

export const ProposalScheduleStep = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const {yCard} = usePlacementProposalContentContext();
  const {t} = useTranslation();

  return (
    <View
      style={tw`w-full h-full absolute top-0 left-0 right-0 z-10 bg-[#000000b3]`}>
      <View style={tw`items-center mx-auto gap-2 mt-[${yCard + 38}px]`}>
        <ClockIconFilled stroke="#FFF" />
        <OrbidiText
          text={t('proposals.demo.schedule.title')}
          style={tw`text-4 text-white font-geistBold`}
        />
      </View>
      {children}
    </View>
  );
};
