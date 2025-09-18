import {MIN_PUBLISH_DATE_TIME_DIFFERENCE_IN_HOURS} from '@app/common/constants/appConstants';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {toast} from '@backpackapp-io/react-native-toast';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {t} from 'i18next';
import React from 'react';
import {create} from 'zustand';

interface UpdateDateTimeStore {
  selectedDateTime: Date;
  bottomSheetModalRef: React.RefObject<BottomSheetModal>;
  isValidDateTime: boolean;
  setSelectedDate: (dateTime: Date) => void;
  setSelectedTime: (dateTime: Date) => void;
  setInitialDateTime: (dateTime: Date) => void;
}

export const useUpdateDateTimeStore = create<UpdateDateTimeStore>(
  (set, get) => ({
    selectedDateTime: new Date(),
    bottomSheetModalRef: React.createRef<BottomSheetModal>(),
    isValidDateTime: true,
    setSelectedDate: (dateTime: Date) => {
      const currentDateTime = get().selectedDateTime;

      const hours = currentDateTime.getHours();
      const minutes = currentDateTime.getMinutes();

      dateTime.setHours(hours);
      dateTime.setMinutes(minutes);

      set({selectedDateTime: dateTime});

      // Set isValidDateTime to false if the date is invalid
      if (isBefore24Hours(dateTime)) {
        showPublishDateTimeError();
        set({isValidDateTime: false});
      } else {
        set({isValidDateTime: true});
      }
    },
    setSelectedTime: (dateTime: Date) => {
      const currentDateTime = get().selectedDateTime;

      const year = currentDateTime.getFullYear();
      const month = currentDateTime.getMonth();
      const day = currentDateTime.getDate();

      const hours = dateTime.getHours();
      const minutes = dateTime.getMinutes();

      dateTime.setFullYear(year);
      dateTime.setMonth(month);
      dateTime.setDate(day);
      dateTime.setHours(hours);
      dateTime.setMinutes(minutes);

      set({selectedDateTime: dateTime});

      // Set isValidDateTime to false if the date is invalid
      if (isBefore24Hours(dateTime)) {
        showPublishDateTimeError();
        set({isValidDateTime: false});
      } else {
        set({isValidDateTime: true});
      }
    },
    setInitialDateTime: (dateTime: Date) => {
      const year = dateTime.getFullYear();
      const month = dateTime.getMonth();
      const day = dateTime.getDate();

      const hours = dateTime.getHours();
      const minutes = dateTime.getMinutes();

      dateTime.setFullYear(year);
      dateTime.setMonth(month);
      dateTime.setDate(day);
      dateTime.setHours(hours);
      dateTime.setMinutes(minutes);

      set({selectedDateTime: dateTime});
    },
  }),
);

function isBefore24Hours(dateTime: Date): boolean {
  const today = DateTimeUtils.getTodayDate();
  const minValidDateTime = new Date(today.getTime() + 48 * 60 * 60 * 1000);
  const selectedDateTimeOffset = dateTime.getTimezoneOffset();
  const selectedDateTime = new Date(
    dateTime.getTime() - selectedDateTimeOffset * 60 * 1000,
  );

  return selectedDateTime.getTime() < minValidDateTime.getTime();
}

function showPublishDateTimeError() {
  toast.dismiss();
  toast.error(
    t('proposals.updatePublishDate.publishDateTimeMustBeAfterNHours', {
      hours: MIN_PUBLISH_DATE_TIME_DIFFERENCE_IN_HOURS,
    }),
    {duration: 5000},
  );
}
