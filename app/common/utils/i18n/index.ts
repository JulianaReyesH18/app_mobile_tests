import i18next from 'i18next';
import {initReactI18next} from 'react-i18next';
import RNLanguageDetector from '@os-team/i18next-react-native-language-detector';
import {en, es, ca} from '@app/common/utils/i18n/locales';

export const resources = {
  es: {
    translation: es,
  },
  en: {
    translation: en,
  },
  ca: {
    translation: ca,
  },
} as const;

export const init = () =>
  i18next
    .use(RNLanguageDetector)
    .use(initReactI18next)
    .init({
      compatibilityJSON: 'v3',
      fallbackLng: 'es',
      supportedLngs: ['en', 'es', 'ca'],
      resources,
      react: {
        useSuspense: false,
      },
    });
