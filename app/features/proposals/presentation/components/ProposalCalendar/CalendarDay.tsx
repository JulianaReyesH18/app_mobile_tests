import WithBadge from '@app/common/components/WithBadge';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import {TouchableOpacity, View} from 'react-native';
import {isPast, isSameMonth} from 'date-fns';
import {ReactNode} from 'react';
import {useProposalScheduleStore} from '@app/features/proposals/presentation/stores/proposalScheduleStore';
import {DateData, DayState} from 'react-native-calendars/src/types';
import {getSelectedDaySchedule} from '@app/common/utils/CalendarUtils';

export interface CalendarDayProps {
  date?: DateData;
  children?: ReactNode;
  state?: DayState;
  onPress?: (date: DateData) => void;
}

export default function CalendarDay({
  date,
  children,
  state,
  onPress,
}: Readonly<CalendarDayProps>) {
  const {selectedDate, setSelectedDate, groupedSchedule, scheduleRange} =
    useProposalScheduleStore();

  const dateSchedule = date?.dateString
    ? getSelectedDaySchedule(date?.dateString, groupedSchedule)
    : [];

  const proposalsCount = dateSchedule?.length ?? 0;
  const hasScheduledProposals = proposalsCount > 0;
  const isSelected = selectedDate === date?.dateString;
  const isDisabled = state === 'disabled';
  const isToday = state === 'today';

  const isTodayInDifferentMonth =
    isToday &&
    date &&
    !isSameMonth(scheduleRange[0], new Date(date.dateString));

  const handlePress = () => {
    if (isDisabled || isTodayInDifferentMonth) return;
    date && setSelectedDate(date.dateString);
    onPress && date && onPress(date);
  };

  const isPastDate = date ? isPast(new Date(date.dateString)) : true;

  const {container: containerStyle, text: textStyle} = getStyles(
    hasScheduledProposals,
    isSelected,
    isPastDate,
    isDisabled,
    isToday,
  );

  const isActiveBadge = (isPastDate || isDisabled) && !isToday;

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={isDisabled}
      style={tw`my-2`}>
      <WithBadge
        value={proposalsCount}
        visible={hasScheduledProposals}
        backgroundColor={
          isActiveBadge ? 'bg-calendar-pastBadge' : 'bg-calendar-badge'
        }
        positionStyle="-top-1.5 -right-1.5">
        <View
          style={tw` w-8.5 h-8.5 ${
            isToday ? 'rounded-full' : 'rounded-3'
          } items-center justify-center overflow-hidden ${containerStyle}`}>
          <OrbidiText style={tw`text-[15.152px] font-geistMedium ${textStyle}`}>
            {children}
          </OrbidiText>
        </View>
      </WithBadge>
    </TouchableOpacity>
  );
}

const getStyles = (
  isMarked: boolean,
  isSelected: boolean,
  isPastDate: boolean,
  isDisabled: boolean,
  isToday: boolean,
): {container: string; text: string} => {
  if (isDisabled) {
    return {
      container: '',
      text: 'text-fgDisabled',
    };
  }

  if (isSelected) {
    return {
      container: `bg-calendar-badge`,
      text: 'text-white',
    };
  }

  if (isToday) {
    return {container: 'bg-calendar-today', text: 'text-calendar-badge'};
  }

  if (isMarked) {
    if (isPastDate) {
      return {container: 'bg-calendar-markedDayPast', text: 'text-black'};
    }

    return {container: 'bg-calendar-markedDay', text: 'text-white'};
  }

  return {container: '', text: 'text-black'};
};
