import OrbidiText from '@app/common/components/OrbidiText';
import {format} from 'date-fns';
import {enUS, es} from 'date-fns/locale';
import {useTranslation} from 'react-i18next';
import tw from 'styles';

interface AudioDurationTextProps {
  duration: number;
}

export default function AudioDurationText({duration}: AudioDurationTextProps) {
  const {t} = useTranslation();
  const currentLocale = t('common.locale.locale.key') === 'es' ? es : enUS;

  const durationValue = duration ?? 0;
  return (
    <OrbidiText
      text={format(new Date(durationValue), 'mm:ss', {
        locale: currentLocale,
      })}
      style={tw`min-w-11 text-center text-3.5 font-geistMedium`}
    />
  );
}
