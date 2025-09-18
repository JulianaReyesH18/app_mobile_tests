import {APP_URL_PREFIXES} from '@app/common/constants/appConstants';
import {ROUTES} from '@app/common/constants/linkingScreensConfig';

export interface ApiPendingNotifications {
  pending_notifications: number;
}

export type NotificationStatus = 'SENT' | 'READ';

type RouteValues = (typeof ROUTES)[keyof typeof ROUTES];

type DeepLink = `${typeof APP_URL_PREFIXES}${RouteValues}`;

export interface Notification {
  created_at: number;
  id: string;
  content: string;
  status: NotificationStatus;
  action: {
    type: string;
    value: DeepLink;
  };
  image_url: string;
}

export interface ApiNotificationsResponse {
  results: Notification[];
  total: number;
  current_page: number;
  has_next: boolean;
  has_previous: boolean;
  total_pages: number;
}

export interface ApiNotificationsReadResponse {
  message: string;
}

export interface ApiPendingNotificationResponse {
  pending_notifications: number;
}
