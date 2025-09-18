import OrbidiText from '@app/common/components/OrbidiText';
import AlternativeButton from '@app/features/proposals/presentation/components/ProposalCard/AlternativeButton';
import AssistantButton from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/AssitantButton/AssistantButton';
import {ProposalActionConfig} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/types';
import PublishTimeChangeButton from '@app/features/proposals/presentation/components/PublishTimeChangeButton';
import {useProposalPreviewStore} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import React from 'react';
import {View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';

interface ViewProposalFooterProps {
  primaryAction: ProposalActionConfig | null;
  secondaryAction: ProposalActionConfig | null;
  tertiaryAction: ProposalActionConfig | null;
}

const ViewProposalFooter = ({
  primaryAction,
  tertiaryAction,
}: ViewProposalFooterProps) => {
  const {textInputFocus} = useProposalPreviewStore();
  const {currentProposal} = useProposalsStore();

  if (!currentProposal) {
    return null;
  }

  if (textInputFocus) {
    return null;
  }

  return (
    <View
      style={[
        tw`flex-row justify-center items-center w-full gap-2 absolute bottom-0`,
      ]}>
      <View style={tw`w-60 py-2`}>
        <PublishTimeChangeButton currentProposal={currentProposal} />
      </View>
      {primaryAction && (
        <AlternativeButton
          onPress={() => {
            currentProposal && primaryAction.action(currentProposal);
          }}
          theme="dark"
          linearGradientStyle={tw`h-12 w-25`}
          content={
            <View>
              {primaryAction?.icon && (
                <Icon source={primaryAction.icon} size={14} />
              )}
              <OrbidiText
                text={primaryAction.label ?? ''}
                style={tw`text-white text-base font-geistMedium`}
              />
            </View>
          }
        />
      )}
      {tertiaryAction && (
        <AssistantButton
          onPress={
            currentProposal
              ? () => tertiaryAction.action(currentProposal)
              : undefined
          }
          style={tw`bg-white flex h-11 rounded-3xl w-14 border-lightGrayBorderColor`}
        />
      )}
    </View>
  );
};

export default ViewProposalFooter;
