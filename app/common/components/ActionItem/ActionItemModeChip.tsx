import React from 'react';
import {Text, View} from 'react-native';
import tw from 'styles';
import {ProposalActionEntity} from '@app/features/actions/domain/entities/Action';
import ProposalUtils from '@app/common/utils/ProposalUtils';

interface ActionItemModeChipProps {
  action: ProposalActionEntity;
  hideIcon?: boolean;
}

const ActionItemModeChip = ({
  action,
  hideIcon = false,
}: ActionItemModeChipProps) => {
  const mode = ProposalUtils.getProposalModeLabel({
    attachments: action.attachments,
    mode: action.mode,
    type: action.type,
  });

  const icon = ProposalUtils.getProposalModeIcon(action.mode);

  return (
    <View
      style={[
        tw`items-center justify-center flex-row text-titlePrimary rounded-lg bg-tagNeutralBg overflow-hidden py-1 px-1.5 gap-1`,
      ]}>
      {!hideIcon && icon}
      <Text style={tw`text-xs text-titlePrimary font-geistMedium`}>{mode}</Text>
    </View>
  );
};

export default ActionItemModeChip;
