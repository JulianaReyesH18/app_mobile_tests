import {FlatList, View} from 'react-native';
import tw from 'styles';
import React from 'react';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import ProposalItem from '@app/features/home/presentation/components/ProposalItem';
import {ProposalsDemoStepMock} from './constants';

const ProposalsListMock = () => {
  const proposals = ProposalsDemoStepMock;
  if (proposals.length === 0) {
    return null;
  }

  return (
    <View style={tw`flex-row items-center`}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={proposals}
        initialNumToRender={5}
        windowSize={5}
        renderItem={e => <ProposalItem proposal={e.item as ProposalEntity} />}
        keyExtractor={(e: ProposalEntity) => e.uuid}
      />
    </View>
  );
};

export default ProposalsListMock;
