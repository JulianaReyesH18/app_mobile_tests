import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import Inbox from '@app/common/components/icons/Inbox';
import OrbidiText from '@app/common/components/OrbidiText';

export default function EmptyGallery() {
  const {t} = useTranslation();

  return (
    <View style={tw`items-center pt-10 gap-1 max-w-90 mx-auto`}>
      <Inbox width={30} height={30} />
      <OrbidiText
        text={t('gallery.emptyState.title')}
        style={tw`text-4 font-geistMedium text-textPrimary leading-6 h-6`}
      />
      <OrbidiText
        text={t('gallery.emptyState.description')}
        style={tw`text-3 text-textSoft text-center leading-5`}
        numberOfLines={2}
      />
    </View>
  );
}
