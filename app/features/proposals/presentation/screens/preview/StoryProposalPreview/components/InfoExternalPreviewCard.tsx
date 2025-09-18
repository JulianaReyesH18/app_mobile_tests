import {View} from 'react-native';
import React from 'react';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import tw from 'styles';
import ExternalPreviewCard from './ExternalPreviewCard';

export default function InfoExternalPreviewCard() {
  const {currentProposal} = useProposalsStore();
  if (!currentProposal) {
    return null;
  }

  return (
    <View style={tw`flex-1 w-full`}>
      <ExternalPreviewCard />
    </View>
  );
}
