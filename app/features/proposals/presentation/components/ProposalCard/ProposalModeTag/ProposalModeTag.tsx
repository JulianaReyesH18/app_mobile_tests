import React from 'react';
import {View} from 'react-native';
import ProposalModeTagLabel from './ProposalModeTagLabel';
import tw from 'styles';

export interface ProposalModeTagProps {
  productMode: string;
  productModeIcon: React.ReactNode;
}

export default function ProposalModeTag({
  productMode,
  productModeIcon,
}: Readonly<ProposalModeTagProps>) {
  return (
    <View style={tw`flex-shrink overflow-hidden`}>
      <ProposalModeTagLabel productMode={productMode} icon={productModeIcon} />
    </View>
  );
}
