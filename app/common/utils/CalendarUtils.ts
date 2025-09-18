import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';
import {addDays, format, parseISO, startOfWeek} from 'date-fns';
import {groupBy} from 'lodash';
import DateTimeUtils from './DateTimeUtils';
import {t} from 'i18next';
import {UTCDate} from '@date-fns/utc';

const today = new UTCDate();
export const WeekLength = 7;

export const getWeekData = (proposalsSchedule: ProposalSchedule[]) => {
  const startDate = startOfWeek(today, {weekStartsOn: 1});
  const currWeekDates = Array.from({length: WeekLength}, (_, idx) => {
    return addDays(startDate, idx);
  });

  const proposalCounts = countProposalsByDay(proposalsSchedule, currWeekDates);

  return currWeekDates.map((date, index) => ({
    dayLetter: t(`proposalsSchedule.weekDays.${index}.short` as any),
    dayNumber: date.getUTCDate(),
    proposals: proposalCounts[index],
    isCurrentDay: date.getDate() === today.getDate(),
    isPastDay: date < new Date(),
  }));
};

export const countProposalsByDay = (
  data: ProposalSchedule[],
  dates: Date[],
) => {
  const groupedSchedule = groupBy(data, item => {
    return format(new Date(item.release_date), 'yyyy-MM-dd');
  });

  return dates.map(date => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return groupedSchedule[dateKey] ? groupedSchedule[dateKey].length : 0;
  });
};

export const getSelectedDaySchedule = (
  date: string,
  groupedSchedule: Record<string, ProposalSchedule[]> | null,
) => {
  const yearAndMonth = date ? date?.split('-').slice(0, 2).join('-') : '';
  const monthProposals = groupedSchedule?.[yearAndMonth] ?? [];

  const dateSchedule = monthProposals.filter(scheduleItem => {
    const formattedDate = format(
      parseISO(scheduleItem.release_date),
      'yyyy-MM-dd',
    );

    return formattedDate === date;
  });

  return dateSchedule;
};

export const getFormattedDateParts = (date: Date) => {
  const utcFormatter = new Intl.DateTimeFormat(
    DateTimeUtils.deviceLanguage.split('_')[0],
    {
      timeZone: 'UTC',
      weekday: 'long',
      month: 'numeric',
      year: 'numeric',
      day: 'numeric',
    },
  );

  const formattedParts = utcFormatter.formatToParts(date);
  const weekDay = formattedParts.find(part => {
    const trimVal = part.value.trim();
    return part.type === 'weekday' && !!trimVal;
  })?.value;
  const monthNumber = formattedParts.find(part => part.type === 'month')?.value;
  const monthName = t(`proposalsSchedule.months.${monthNumber}` as any);
  const day = formattedParts.find(part => part.type === 'day')?.value;

  return {
    weekDay,
    month: monthName,
    day,
  };
};
