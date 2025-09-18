import React from 'react';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';
import {ScrollView, View} from 'react-native';
import OrbidiText from '@app/common/components/OrbidiText';
import TimelineItem from './TimelineItem';

interface TimelineProps {
  proposals: ProposalSchedule[];
  onProposalPress?: (proposalUuid: string) => void;
}

const Timeline = ({proposals, onProposalPress}: TimelineProps) => {
  const {t} = useTranslation();
  const hasProposals = proposals.length > 0;

  if (!hasProposals) {
    return (
      <OrbidiText
        style={tw`text-left text-textSecondaryGray text-3.75`}
        text={t('proposalsSchedule.bottomSheet.empty')}
      />
    );
  }

  return (
    <ScrollView style={tw`flex-col px-0`}>
      {proposals.map((proposal, idx) => {
        return (
          <View style={tw`${idx > 0 ? 'pt-3' : ''}`}>
            <TimelineItem
              proposalSchedule={proposal}
              key={`${proposal.uuid}-${idx}`}
              onPress={onProposalPress}
            />
          </View>
        );
      })}
    </ScrollView>
  );
};

export default Timeline;
