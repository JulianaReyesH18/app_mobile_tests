import {create} from 'zustand';
import {ProposalSchedule} from '../../domain/entities/ProposalSchedule';
import {groupBy} from 'lodash';
import {
  endOfDay,
  endOfMonth,
  format,
  parseISO,
  startOfDay,
  startOfMonth,
} from 'date-fns';

export enum PreviewScreenModes {
  'edit',
  'readonly',
}

type ProposalScheduleStoreState = {
  schedule: ProposalSchedule[];
  selectedDate: string | null;
  groupedSchedule: Record<string, ProposalSchedule[]> | null;
  scheduleRange: [Date, Date];
};

type ProposalScheduleStoreActions = {
  setSchedule: (schedule: ProposalSchedule[]) => void;
  setSelectedDate: (date: string | null) => void;
  setScheduleRange: (range: [Date, Date]) => void;
};

const ProposalScheduleStoreInitialState: ProposalScheduleStoreState = {
  schedule: [],
  selectedDate: null,
  groupedSchedule: null,
  scheduleRange: [
    startOfMonth(startOfDay(new Date())),
    endOfMonth(endOfDay(new Date())),
  ],
};

export const useProposalScheduleStore = create<
  ProposalScheduleStoreState & ProposalScheduleStoreActions
>((set, get) => ({
  ...ProposalScheduleStoreInitialState,
  setSchedule: scheduleValue => {
    const groupedSchedule = groupBy(scheduleValue, item => {
      const formattedDate = format(parseISO(item.release_date), 'yyyy-MM');

      return formattedDate;
    });

    const currentGroupedSchedule = get().groupedSchedule || {};

    return set({
      schedule: scheduleValue,
      groupedSchedule: {...currentGroupedSchedule, ...groupedSchedule},
    });
  },
  setSelectedDate: value => set({selectedDate: value}),
  setScheduleRange: value => set({scheduleRange: value}),
}));
