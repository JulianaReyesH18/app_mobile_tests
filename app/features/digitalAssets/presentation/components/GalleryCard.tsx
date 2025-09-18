import {View, ImageBackground, Image, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import tw from 'styles';

import useGalleryFiles from '@app/features/gallery/presentation/hook/useGalleryFiles';
import OrbidiText from '@app/common/components/OrbidiText';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';

const GALLERY_DEFAULT_IMAGE =
  'https://yasuo-prodline-media-storer.s3.us-east-1.amazonaws.com/task/96c1e3f4-ac3e-4b18-9889-33a2a418fb43/derivables/b1bcba4f-bef4-4ff2-a605-dabe6653d05d/fcc85124-d287-46f9-bf67-22cb8b57b1e6.jpg';

export default function GalleryCard() {
  const navigation = useNavigation<StackNavigation>();
  const {galleryFiles} = useGalleryFiles();
  const {t} = useTranslation();

  const galleryFirstImage =
    galleryFiles.find(file => file.type === 'img')?.content ??
    GALLERY_DEFAULT_IMAGE;
  const fileCount = galleryFiles.length;

  const handleNavigateToGallery = () => {
    navigation.navigate(ScreenRouteConstants.GalleryScreen);
  };

  return (
    <TouchableOpacity
      onPress={handleNavigateToGallery}
      style={tw`flex-1 aspect-174/284 rounded-10 overflow-hidden`}>
      <LinearGradient
        colors={['#E6EAEC', '#C3E0FF']}
        style={tw`flex-1 rounded-10 overflow-hidden`}>
        <ImageBackground
          source={{uri: galleryFirstImage}}
          style={tw`flex-1 px-4 pt-8 pb-4 overflow-hidden`}
          resizeMode="cover">
          <View style={tw`bg-white/60 rounded-4 mr-auto px-3 py-2`}>
            <OrbidiText
              text={t('digitalAssets.gallery.title')}
              style={tw`text-4.5 font-geistSemiBold`}
            />
          </View>
          <View style={tw`bg-white/60 rounded-10 mr-auto py-2 px-3 mt-2.5`}>
            <OrbidiText
              text={t('digitalAssets.gallery.files', {
                count: fileCount,
              })}
              style={tw`text-3 h-3 leading-3`}
            />
          </View>
          <TouchableOpacity
            onPress={handleNavigateToGallery}
            style={tw`w-8 h-8 rounded-full bg-black items-center justify-center ml-auto mt-auto`}>
            <Image
              source={require('assets/icons/right-up-arrow.png')}
              style={tw`w-2 h-2`}
            />
          </TouchableOpacity>
        </ImageBackground>
      </LinearGradient>
    </TouchableOpacity>
  );
}
