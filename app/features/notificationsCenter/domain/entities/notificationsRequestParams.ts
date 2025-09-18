export interface GetNotificationsRequestParams {
  accessToken: string;
  accountUuid: string;
  page: number;
  size: number;
}

export interface SetNotificationsReadRequestParams {
  accountUuid: string;
  accessToken: string;
}

export interface GetPendingNotificationsRequestParams {
  accountUuid: string;
  accessToken: string;
}
