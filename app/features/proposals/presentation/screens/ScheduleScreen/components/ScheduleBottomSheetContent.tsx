import CloseIcon from '@app/common/components/icons/CloseIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import StringUtils from '@app/common/utils/StringUtils';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';
import {BottomSheetScrollView} from '@gorhom/bottom-sheet';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import Timeline from './Timeline';
import {getFormattedDateParts} from '@app/common/utils/CalendarUtils';

interface ScheduleBottomSheetContentProps {
  onClose: () => void;
  proposals: ProposalSchedule[];
  date: Date;
  onProposalPress?: (proposalUuid: string) => void;
}

export const ScheduleBottomSheetContent = ({
  onClose,
  proposals,
  date,
  onProposalPress,
}: ScheduleBottomSheetContentProps) => {
  const sortedProposals = ProposalUtils.sortProposalsByReleaseDate(proposals);
  const {t} = useTranslation();

  const {day, month, weekDay} = getFormattedDateParts(date);
  const title = t('proposalsSchedule.bottomSheet.title', {
    weekDay: StringUtils.capitilizeFirstLetter(weekDay),
    monthDay: StringUtils.capitilizeFirstLetter(day),
    month: StringUtils.capitilizeFirstLetter(month),
  });

  const handleCloseBottomSheet = () => {
    onClose();
  };

  return (
    <BottomSheetScrollView>
      <View style={tw`flex-row items-center justify-between py-6 px-5`}>
        <OrbidiText
          style={tw`text-titlePrimary text-lg font-geistSemiBold text-xl flex-1 `}
          text={title}
        />
        <CloseIcon
          fill={tw.color('black')}
          width={24}
          height={24}
          onPress={handleCloseBottomSheet}
        />
      </View>
      <View style={tw`px-5 mb-10`}>
        <Timeline
          proposals={sortedProposals}
          onProposalPress={onProposalPress}
        />
      </View>
    </BottomSheetScrollView>
  );
};
