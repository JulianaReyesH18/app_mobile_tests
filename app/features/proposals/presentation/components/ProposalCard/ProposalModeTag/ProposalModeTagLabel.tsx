import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';

interface ProposalModeTagLabelProps {
  productMode: string;
  icon?: React.ReactNode;
  compact?: boolean;
}

export default function ProposalModeTagLabel({
  productMode,
  icon,
  compact,
}: Readonly<ProposalModeTagLabelProps>) {
  const textSize = compact === true ? 'text-xs' : 'text-sm';
  const COMPACT_MAX_WIDTH = 85;

  const containerStyle = compact
    ? tw`items-center flex-row text-titlePrimary rounded-3 border border-tagNeutralBorder bg-tagNeutralBg overflow-hidden py-0.5 px-1 h-full gap-1 max-w-[${COMPACT_MAX_WIDTH}px]`
    : tw`items-center flex-row text-titlePrimary rounded-3 border border-tagNeutralBorder bg-tagNeutralBg overflow-hidden py-0.5 px-1 h-full gap-1`;

  return (
    <View style={containerStyle}>
      {icon}
      <OrbidiText
        text={productMode}
        style={tw`${textSize} text-titlePrimary font-geistMedium flex-shrink`}
        numberOfLines={compact ? 1 : 2}
        ellipsizeMode="tail"
      />
    </View>
  );
}
