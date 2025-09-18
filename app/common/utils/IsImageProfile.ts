import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';

const isImageProfile = (imageUrl: string) => {
  if (!imageUrl.includes('http')) {
    return ORBIDI_ISOTYTPE_URL;
  }

  return imageUrl;
};

export {isImageProfile};
