import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import tw from 'styles';
import ActionItemMainMedia from '@app/common/components/ActionItem/ActionItemMainMedia';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';
import BoosterChip from '@app/common/components/BoosterChip';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {format, parseISO} from 'date-fns';
interface ProposalItemProps {
  proposalSchedule: ProposalSchedule;
  onPress?: (proposalUuid: string) => void;
}

const TimelineItem = ({proposalSchedule, onPress}: ProposalItemProps) => {
  const {name, attachments, is_premium} = proposalSchedule;
  const mainText = ProposalUtils.getMainText(proposalSchedule.attachments);
  const {enablePremiumProposals} = useEnableFeatures();
  const showPremiumTag = enablePremiumProposals && !!is_premium;
  const formattedDate = format(
    parseISO(proposalSchedule.release_date),
    'HH:mm',
  );

  return (
    <TouchableOpacity
      onPress={() => onPress?.(proposalSchedule.uuid)}
      style={tw`border-r-solid flex-row`}>
      <View style={tw`flex-row flex-1`}>
        <View
          style={tw`mb-2 border-solid border-r-[1px] border-quaternaryGray h-full w-12`}>
          <OrbidiText
            style={tw`text-sm font-geistMedium text-gray-700`}
            text={formattedDate}
          />
        </View>
        <View
          style={tw`flex-row py-2.5 px-2.5 bg-quaternaryGray rounded-xl ml-2.5 flex-1`}>
          <ActionItemMainMedia
            attachments={attachments}
            styles="w-[44px] h-[44px]"
          />
          <View style={tw`ml-2 justify-center flex-1`}>
            <OrbidiText
              text={name}
              style={tw`font-geistMedium text-sm max-w-full`}
              ellipsizeMode="tail"
              numberOfLines={1}
            />
            <OrbidiText
              text={mainText}
              style={tw`text-textSecondaryGray text-xs max-w-full`}
              ellipsizeMode="tail"
              numberOfLines={1}
            />
          </View>
          <View style={tw`ml-1`}>
            <BoosterChip
              isActive={showPremiumTag}
              boosterType={'premium'}
              color={'light'}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default TimelineItem;
