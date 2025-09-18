import StringUtils from '@app/common/utils/StringUtils';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {addMonths, subMonths} from 'date-fns';
import {CalendarLocales, SupportedCalendarLocales} from './constants';
import {LocaleConfig} from 'react-native-calendars';

export const getCalendarMonthLabel = (currentDateString: string) => {
  const formattedMonth = DateTimeUtils.formatDateTime(
    currentDateString,
    {
      month: 'long',
      year: 'numeric',
    },
    'MMMM yyyy',
  );

  return StringUtils.capitilizeFirstLetter(formattedMonth);
};

export const getNewMonthDate = (
  direction: 'left' | 'right',
  currentMonth: string,
) => {
  if (direction === 'left') {
    return subMonths(new Date(currentMonth), 1);
  } else {
    return addMonths(new Date(currentMonth), 1);
  }
};

export const setCalendarDefaultLocale = (
  localeKey: SupportedCalendarLocales,
) => {
  LocaleConfig.locales[localeKey] = CalendarLocales[localeKey];
  LocaleConfig.defaultLocale = localeKey;
};
