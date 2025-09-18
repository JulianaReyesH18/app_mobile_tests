import OrbidiText from '@app/common/components/OrbidiText';
import {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {CalendarList, DateData} from 'react-native-calendars';
import {CalendarListImperativeMethods} from 'react-native-calendars/src/calendar-list';
import {Direction} from 'react-native-calendars/src/types';
import tw from 'styles';
import {useProposalScheduleStore} from '../../stores/proposalScheduleStore';
import CalendarDay from './CalendarDay';
import {SupportedCalendarLocales} from './constants';
import {
  getCalendarMonthLabel,
  getNewMonthDate,
  setCalendarDefaultLocale,
} from './helpers';
import SelectMonthArrow from './SelectMonthArrow';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';

interface ProposalCalendarProps {
  isLoading?: boolean;
  onDayPress?: (date: DateData) => void;
  onMonthChange?: (month: DateData) => void;
}

export default function ProposalCalendar({
  isLoading,
  onDayPress,
  onMonthChange,
}: Readonly<ProposalCalendarProps>) {
  const {t} = useTranslation();
  const calendarRef = useRef<CalendarListImperativeMethods>(null);
  const [currentMonth, setCurrentMonth] = useState<string>(
    new Date().toDateString(),
  );

  const {setSelectedDate} = useProposalScheduleStore();

  useEffect(() => {
    return () => {
      setSelectedDate(null);
    };
  }, []);

  const monthLabel = getCalendarMonthLabel(currentMonth);

  const handleMonthChange = (month: DateData) => {
    const formattedDate = DateTimeUtils.formatDateTime(
      month.dateString,
      {},
      'yyyy-MM-dd HH:mm:ss',
    );
    setCurrentMonth(formattedDate);
    onMonthChange?.(month);
  };

  const handleArrowPress = (direction: Direction) => {
    const newMonthDate = getNewMonthDate(direction, currentMonth);
    calendarRef.current?.scrollToMonth(newMonthDate);
  };

  const localeKey = t('common.locale.locale.key') as SupportedCalendarLocales;
  setCalendarDefaultLocale(localeKey);

  return (
    <CalendarList
      ref={calendarRef}
      firstDay={1}
      horizontal
      pagingEnabled
      pastScrollRange={18}
      futureScrollRange={1}
      displayLoadingIndicator={isLoading}
      hideExtraDays={false}
      renderArrow={(direction: Direction) => (
        <SelectMonthArrow direction={direction} />
      )}
      onPressArrowLeft={() => handleArrowPress('left')}
      onPressArrowRight={() => handleArrowPress('right')}
      staticHeader
      dayComponent={CalendarDay}
      theme={{
        backgroundColor: tw.color('calendar-background'),
        calendarBackground: tw.color('calendar-background'),
        weekVerticalMargin: 0,
        timelineContainer: tw`pt-0`,
        'stylesheet.calendar.header': {
          week: {
            flexDirection: 'row',
            justifyContent: 'space-around',
          },
          dayHeader: {
            color: 'black',
            fontWeight: '500',
            fontSize: 16,
            paddingBottom: 10,
            marginTop: 16,
          },
        },
      }}
      onDayPress={onDayPress}
      onMonthChange={handleMonthChange}
      customHeaderTitle={
        <OrbidiText
          text={currentMonth ? monthLabel : ''}
          style={tw`text-4.5 font-geistMedium`}
        />
      }
      style={tw`pt-10`}
    />
  );
}
