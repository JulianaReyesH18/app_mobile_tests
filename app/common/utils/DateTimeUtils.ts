import {
  format,
  formatDistance,
  formatDistanceStrict,
  differenceInMinutes,
  isToday,
} from 'date-fns';
import {enUS, es, ca} from 'date-fns/locale';
import {TFunction} from 'i18next';
import {NativeModules, Platform} from 'react-native';

const milisecondsInHour = 60 * 60 * 1000; // minutes*seconds*milliseconds
const LatestNotificationsMinutesThreshold = 15;

/**
 * Validates if a string is in YYYY-MM-DD format
 */
const isSimpleDateString = (dateString: string): boolean => {
  return dateString.length === 10 && dateString.includes('-');
};

class DateTimeUtils {
  static locale: string =
    Platform.OS === 'ios'
      ? NativeModules.SettingsManager.settings.AppleLocale ||
        NativeModules.SettingsManager.settings.AppleLanguages[0] //iOS 13
      : (NativeModules.I18nManager.localeIdentifier as string);

  public static readonly deviceLanguage: string =
    DateTimeUtils.locale.split('@')[0];

  static getLocale() {
    const deviceLanguage = DateTimeUtils.deviceLanguage;

    if (deviceLanguage.includes('ca')) {
      return ca;
    }

    if (deviceLanguage.includes('es')) {
      return es;
    }

    return enUS;
  }

  static formatDateTime(
    date: Date | string,
    options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    },
    formatText?: string,
  ): string {
    if (date === null || date === undefined) {
      return '';
    }

    const originalInput = date;

    if (typeof date === 'string') {
      date = new Date(date);
    }

    if (formatText) {
      let dateToFormat = date;
      if (
        typeof originalInput === 'string' &&
        isSimpleDateString(originalInput)
      ) {
        const [year, month, day] = originalInput.split('-').map(Number);
        const now = new Date();
        dateToFormat = new Date(
          year,
          month - 1,
          day,
          now.getHours(),
          now.getMinutes(),
          now.getSeconds(),
        );
      }

      const returnValue = format(dateToFormat, formatText, {
        locale: this.getLocale(),
      });
      return returnValue;
    }

    return date.toLocaleString(
      DateTimeUtils.deviceLanguage.replace('_', '-'),
      options,
    );
  }

  static formatDistance(
    t: TFunction<'translation'>,
    created_at?: Date | string,
  ): string {
    if (created_at === null || created_at === undefined) {
      return '';
    }

    return formatDistance(new Date(created_at), new Date(), {
      addSuffix: false,
      locale: DateTimeUtils.deviceLanguage.includes('es') ? es : enUS,
      includeSeconds: true,
    });
  }

  static formatDistanceStrict({
    startDate,
    endDate = new Date(),
  }: {
    startDate?: Date | string;
    endDate?: Date | string;
  }): string {
    if (startDate === null || startDate === undefined) {
      return '';
    }

    const hoursRemaining = formatDistanceStrict(
      new Date(endDate),
      new Date(startDate),
      {
        unit: 'hour',
      },
    );
    const parsedHoursRemaining = parseInt(hoursRemaining);

    if (parsedHoursRemaining < 24 && parsedHoursRemaining > 1) {
      const minutesRemaining = formatDistanceStrict(
        new Date(endDate),
        new Date(startDate),
        {
          unit: 'minute',
        },
      );
      const parsedMinutesRemaining = parseInt(minutesRemaining);
      const hoursToExpiration = Math.floor(parsedMinutesRemaining / 60);
      const minutesToExpiration = parsedMinutesRemaining % 60;
      return `${hoursToExpiration}:${minutesToExpiration}h`;
    }

    return formatDistanceStrict(new Date(endDate), new Date(startDate), {
      locale: DateTimeUtils.deviceLanguage.includes('es') ? es : enUS,
    });
  }

  static secondsToMinuteSecondFormat(seconds: number | string): string {
    if (typeof seconds === 'string') {
      seconds = parseInt(seconds, 10);
    }

    const secondsRounded = Math.floor(seconds);
    const minutes = Math.floor(secondsRounded / 60);
    const remainingSeconds = secondsRounded % 60;
    const paddedSeconds = remainingSeconds.toString().padStart(2, '0');
    return `${minutes}:${paddedSeconds}`;
  }
  // t: TFunction<'translation'>
  static formatDateProposal({
    date,
    order = 'DMYH',
    t,
  }: {
    date: string;
    order?:
      | 'DMYH'
      | 'HDMY'
      | 'HDM'
      | 'DH'
      | 'DMH'
      | 'DMT'
      | 'PUBLISHED'
      | 'EXPIRED';
    t: TFunction<'translation'>;
  }) {
    const dayOfWeek = DateTimeUtils.formatDateTime(date, {
      weekday: 'long',
    });
    const month = DateTimeUtils.formatDateTime(date, {
      month: 'long',
    });
    const year = DateTimeUtils.formatDateTime(date, {
      year: 'numeric',
    });
    const day = new Date(date).getDate();
    const time = DateTimeUtils.formatDateTime(date, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    // Formatting for format not working
    const covertToUpperCase = (str: string) => {
      return str.charAt(0).toUpperCase() + str.slice(1);
    };

    if (order === 'PUBLISHED') {
      return t('proposals.actionDetails.lastActions.releaseAt', {
        day,
        month,
      });
    }

    if (order === 'EXPIRED') {
      return t('proposals.actionDetails.lastActions.expired', {
        day,
        month,
      });
    }

    if (order === 'DMH') {
      return t('proposals.actionDetails.dateFormattedDDMH', {
        dayOfWeek: covertToUpperCase(dayOfWeek),
        month: covertToUpperCase(month),
        day: day,
        hour: time,
      });
    }
    if (order === 'DH') {
      return t('proposals.actionDetails.dateFormattedDH', {
        dayOfWeek: covertToUpperCase(dayOfWeek),
        day: day,
        hour: time,
      });
    }
    if (order === 'DMT') {
      return t('proposals.actionDetails.dateFormattedDMT', {
        day: day,
        month: month,
        hour: time,
      });
    }
    if (order === 'DMYH') {
      return t('proposals.actionDetails.dateFormattedDMYH', {
        dayOfWeek: dayOfWeek,
        day: day,
        month: month,
        year: year,
        hour: time,
      });
    }
    if (order === 'HDM') {
      return t('proposals.actionDetails.dateFormattedHDM', {
        hour: time,
        day: day,
        month: month,
      });
    }

    return t('proposals.actionDetails.dateFormattedHDMY', {
      hour: time,
      dayOfWeek: dayOfWeek,
      day: day,
      month: month,
      year: year,
    });
  }

  static getDateDiff(Date1: Date, Date2: Date) {
    return Number(Date1) - Number(Date2);
  }

  static getHoursDistance(targetDate: Date, sourceDate: Date) {
    const dateDiff = DateTimeUtils.getDateDiff(targetDate, sourceDate);
    return Math.round(Math.abs(dateDiff / milisecondsInHour));
  }

  static getDateTimeString({
    date,
    selector,
  }: {
    date: Date;
    selector: 'date' | 'time';
  }) {
    return date.toISOString().split('T')[selector === 'date' ? 0 : 1];
  }

  /**
   * Returns today's date in either local time or UTC, depending on the `keepOffset` parameter.
   *
   * @param {boolean} keepOffset - If `true`, returns the date in UTC (GMT 0) without adjusting for the timezone.
   *                               If `false` (default), adjusts the date to the local timezone.
   * @returns {Date} A Date object representing today's date, adjusted to either local time or UTC.
   */
  static getTodayDate(keepOffset: boolean = false): Date {
    const todayUTC = new Date(); // Current date and time in UTC
    const timezoneOffset = todayUTC.getTimezoneOffset(); // Timezone offset in minutes from UTC
    const offset = keepOffset ? 0 : timezoneOffset; // Offset adjustment based on `keepOffset` flag
    const today = new Date(todayUTC.getTime() - offset * 60 * 1000); // Date adjusted according to offset

    return today;
  }

  static formatNotificationDate(
    timestamp: number = Math.floor(Date.now() / 1000),
    t: TFunction<'translation'>,
  ) {
    const now = new Date();
    const date = new Date(timestamp * 1000);
    const minsDiff = differenceInMinutes(now, date);

    if (minsDiff < LatestNotificationsMinutesThreshold) {
      return t('notificationCenter.list.item.now');
    }
    if (isToday(date)) {
      return format(date, "HH:mm'h'", {
        locale: DateTimeUtils.getLocale(),
      });
    }
    return format(date, 'd MMM', {locale: DateTimeUtils.getLocale()});
  }
}

export default DateTimeUtils;
