import {Notification} from '@app/features/notificationsCenter/data/models/apiNotifications';
import {differenceInDays, isToday} from 'date-fns';
import {TFunction} from 'i18next';
import DateTimeUtils from './DateTimeUtils';

const TIME_LABELS = {
  TODAY: 'notificationCenter.list.labels.today' as const,
  LAST_SEVEN_DAYS: 'notificationCenter.list.labels.last_seven_days' as const,
  LAST_THIRTY_DAYS: 'notificationCenter.list.labels.last_thirty_days' as const,
};

export const getNotificationSectionTitle = (
  date: Date,
  now: Date,
  t: TFunction,
) => {
  if (isToday(date)) return t(TIME_LABELS.TODAY);
  if (differenceInDays(now, date) <= 7) return t(TIME_LABELS.LAST_SEVEN_DAYS);
  return t(TIME_LABELS.LAST_THIRTY_DAYS);
};

export const groupNotificationsBySection = (
  notificationList: Notification[],
  now: Date,
  t: TFunction,
) => {
  return notificationList.reduce((sections, notification) => {
    const date = new Date(notification.created_at * 1000);
    const sectionTitle = getNotificationSectionTitle(date, now, t);
    const formattedNotification = {
      ...notification,
      formattedTime: DateTimeUtils.formatNotificationDate(
        notification.created_at,
        t,
      ),
    };
    const section = sections.find(s => s.title === sectionTitle);
    if (section) {
      section.data.push(formattedNotification);
    } else {
      sections.push({
        title: sectionTitle,
        data: [formattedNotification],
      });
    }
    return sections;
  }, [] as {title: string; data: Notification[]}[]);
};
