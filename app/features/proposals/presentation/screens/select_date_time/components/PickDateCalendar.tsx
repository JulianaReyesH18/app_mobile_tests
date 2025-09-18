import OrbidiText from '@app/common/components/OrbidiText';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import React, {useCallback, useEffect, useState} from 'react';
import {Calendar, DateData} from 'react-native-calendars';
import {DayProps} from 'react-native-calendars/src/calendar/day';
import tw from 'styles';
import {useProposalsStore} from '../../../stores/proposalStore';
import {useUpdateDateTimeStore} from '../../../stores/updateDateTimeStore';
import CustomDayComponent from './CustomDayComponent';

export const PickDateCalendar: React.FC = () => {
  const {selectedDateTime, setSelectedDate, setInitialDateTime} =
    useUpdateDateTimeStore();
  const {currentProposal} = useProposalsStore();
  const todayUTC = new Date();
  const timezoneOffset = todayUTC.getTimezoneOffset();
  const today = DateTimeUtils.getTodayDate(true);

  useEffect(() => {
    if (currentProposal) {
      const currentProposalDate = new Date(currentProposal!.release_date);
      setInitialDateTime(currentProposalDate);
    } else {
      setInitialDateTime(today);
    }
  }, []);

  const notRecommendedDate = new Date(
    today.getTime() + 24 * 60 * 60 * 1000 * 2,
  );

  let newSelectedDateTime = new Date(
    selectedDateTime.getTime() - timezoneOffset * 60 * 1000,
  );

  if (!selectedDateTime) {
    newSelectedDateTime = today;
  }

  const [monthControllerDate, setMonthControllerDate] = useState(today);

  const onMonthChange = (month: any) => {
    setMonthControllerDate(month.dateString);
  };

  const onDayPress = useCallback(
    (date?: DateData) => {
      const day = date!.day;
      const month = date!.month;
      const year = date!.year;
      setSelectedDate(new Date(year, month - 1, day));
    },
    [selectedDateTime],
  );

  const dayComponent = useCallback(
    (
      props: DayProps & {
        date: DateData;
      },
    ) => {
      const notRecommendedDateString = DateTimeUtils.getDateTimeString({
        date: notRecommendedDate,
        selector: 'date',
      });
      const newSelectedDateTimeString = DateTimeUtils.getDateTimeString({
        date: newSelectedDateTime,
        selector: 'date',
      });
      const todayDateString = DateTimeUtils.getDateTimeString({
        date: today,
        selector: 'date',
      });
      const isNotRecommended =
        props.date?.dateString === notRecommendedDateString;
      const isSelected = props.date?.dateString === newSelectedDateTimeString;
      const isToday = props.date?.dateString === todayDateString;
      const isDisabled = props?.state === 'disabled';

      return (
        <CustomDayComponent
          key={props?.date?.dateString}
          onDayPress={onDayPress}
          today={isToday}
          notRecommendedDate={notRecommendedDate}
          disabled={isDisabled}
          isNotRecommended={isNotRecommended}
          isSelected={isSelected}
          {...props}
        />
      );
    },
    [onDayPress],
  );

  return (
    <Calendar
      allowSelectionOutOfRange={false}
      i18nIsDynamicList={true}
      customHeaderTitle={
        <OrbidiText
          text={DateTimeUtils.formatDateTime(monthControllerDate, {
            month: 'long',
            year: 'numeric',
          })}
          style={tw`text-lg text-textPrimary`}
        />
      }
      minDate={today.toISOString()}
      onMonthChange={onMonthChange}
      initialDate={newSelectedDateTime.toISOString()}
      date={newSelectedDateTime.toISOString()}
      dayComponent={dayComponent}
      enableSwipeMonths={true}
      style={tw`rounded-10px`}
    />
  );
};

export default PickDateCalendar;
