import {INBOX_MANAGER_SERVICE_URL} from '@app/common/constants/apiConstants';
import React from 'react';
import {PlatformNamesEnum} from '@app/features/inbox/domain/entities/SummaryPlatform';
import FacebookIcon from '../icons/FacebookIcon';
import GoogleMyBusinessIcon from '../icons/GoogleMyBussinesIcon';
import InstagramColorIcon from '../icons/InstagramColorIcon';

export const getSocialMediaIcon = (platform: PlatformNamesEnum) => {
  switch (platform) {
    case PlatformNamesEnum.GOOGLE_MY_BUSINESS:
      return <GoogleMyBusinessIcon />;
    case PlatformNamesEnum.INSTAGRAM:
      return <InstagramColorIcon />;
    case PlatformNamesEnum.FACEBOOK:
      return <FacebookIcon />;
    default:
      return null;
  }
};

export const getSocialMediaConnectUrl = (
  accountId: string,
  platform: PlatformNamesEnum,
) => {
  const baseUrls = {
    [PlatformNamesEnum.GOOGLE_MY_BUSINESS]: `${INBOX_MANAGER_SERVICE_URL}/google-integrator/login/account/`,
    [PlatformNamesEnum.INSTAGRAM]: `${INBOX_MANAGER_SERVICE_URL}/meta-integrator/instagram/login/`,
    [PlatformNamesEnum.FACEBOOK]: `${INBOX_MANAGER_SERVICE_URL}/meta-integrator/facebook/auth/login/`,
  };

  return `${baseUrls[platform]}${accountId}`;
};
