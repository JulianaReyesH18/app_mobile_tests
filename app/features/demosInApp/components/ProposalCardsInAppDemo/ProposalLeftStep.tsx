import {View} from 'react-native';
import React from 'react';
import tw from 'styles';

import LeftSwipeGesture from '@components/icons/gestures/LeftSwipeGesture';
import OrbidiText from '@components/OrbidiText';
import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';
import {useTranslation} from 'react-i18next';

export const ProposalLeftStep = ({children}: {children: React.ReactNode}) => {
  const {yCard} = usePlacementProposalContentContext();
  const {t} = useTranslation();

  return (
    <View
      style={tw`w-full h-full absolute top-0 left-0 right-0 z-10 bg-[#000000b3]`}>
      <View style={tw`items-center ml-auto mr-10.5 gap-2 mt-[${yCard + 17}px]`}>
        <LeftSwipeGesture stroke="#FFF" />
        <OrbidiText
          text={t('proposals.demo.requestChanges.title')}
          style={tw`text-4 text-white font-geistBold`}
        />
      </View>
      {children}
    </View>
  );
};
