import VersionNumber from 'react-native-version-number';
import {Platform} from 'react-native';

export const ORBIDI_ISOTYTPE_URL =
  'https://www.orbidi.com/wp-content/uploads/2022/12/icono-orbidi-3web.png';

export const ORBIDI_ISOTYTPE_URL_TRANSPARENT = require('@assets/images/orbidi-isotype.png');

export const PERSONAL_AGENT_DUMMY_DATA = {
  avatarSrc: require('@assets/images/orbidi-isotype-white.png'),
  contactPhone: '+34601895127',
};

export const WHATSAPP_REDIRECT_URL = 'whatsapp://send';
export const APP_VERSION = VersionNumber.appVersion;
export const APP_BUILD_NUMBER = VersionNumber.buildVersion;
export const WHATSAPP_DEFAULT_URL = 'https://wa.me/';
export const USER_AGENT =
  Platform.OS === 'android'
    ? 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.6613.88 Mobile Safari/537.36'
    : 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/128.0.6613.98 Mobile/15E148 Safari/604.1';
export const FeedbackCharacterLimit = 2200;

export const EDIT_COMPETITORS_INTENTION_FORM_URL =
  'https://growth97.typeform.com/to/N2CQcK2R';

export const MAX_ORBIDI_SCORE = 100;
export const MAX_RATING_STARS = 5;

export const APP_STORE_URL = 'itms-apps://apps.apple.com/us/app/id6504261948';
export const APP_STORE_URL_FALLBACK = 'https://apps.apple.com/app/id6504261948';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.orbidi.app.production';
export const MIN_PUBLISH_DATE_TIME_DIFFERENCE_IN_HOURS = 48;
export const APP_URL_PREFIXES = 'orbidi-app://';
