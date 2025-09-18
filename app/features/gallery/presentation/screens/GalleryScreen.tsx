import {useEffect} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {PaperProvider} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import {GalleryCategory} from '@app/features/gallery/domain/entities/GalleryEntities';
import useGalleryCategories from '@app/features/gallery/presentation/hook/useGalleryCategories';
import {CopilotWrapper} from '@app/features/demosInApp/components/CopilotWrapper';
import useGalleryFiles from '@app/features/gallery/presentation/hook/useGalleryFiles';

import CategoryFilterSlider from '../components/CategoryFilterSlider';
import EmptyGallery from '../components/EmptyGallery';
import GalleryGrid from '../components/GalleryGrid';
import {useGalleryStore} from '../stores/galleryStore';
import AddNewGalleryFileButton from '../components/AddNewGalleryFileButton';
import {GALLERY_TOUR_STEP_CONFIG} from '@app/features/demosInApp/components/GalleryInAppDemo/constants';
import {TourName} from '@app/features/demosInApp/constants/steps';
import {useInAppDemoStore} from '@app/features/demosInApp/stores/inAppDemoStore';

export default function GalleryScreen() {
  const {setGalleryCategorySliderPosition} = useInAppDemoStore();
  const {top} = useSafeAreaInsets();
  const {
    galleryFiles,
    hasGalleryFiles,
    fetchNextPage,
    refetch,
    isRefetching,
    isFetchingNextPage,
  } = useGalleryFiles();

  const {t} = useTranslation();
  const {galleryCategories} = useGalleryCategories();
  const {filter, setFilter} = useGalleryStore();

  const handleSelectCategoryFilter = (category: GalleryCategory) => {
    setFilter(category.uuid);
  };

  useEffect(() => {
    return () => {
      setFilter('');
    };
  }, []);

  return (
    <CopilotWrapper
      tourConfig={GALLERY_TOUR_STEP_CONFIG}
      tourName={TourName.GALLERY}>
      <PaperProvider>
        <View style={tw`flex-1 bg-white pt-[${top}px] relative`}>
          <AppBar
            title={t('gallery.title')}
            showOrbidiIsotype={false}
            titleWeight="geistSemiBold"
            showGoBack
            backgroundColor="white"
          />

          <View style={tw`flex-1 pt-4 bg-background`}>
            <View style={tw`pb-6`}>
              <View
                onLayout={e => {
                  e.currentTarget.measure(
                    (x, y, width, height, pageX, pageY) => {
                      setGalleryCategorySliderPosition({x: pageX, y: pageY});
                    },
                  );
                }}>
                <CategoryFilterSlider
                  categories={galleryCategories}
                  onCategorySelect={handleSelectCategoryFilter}
                  selectedCategory={filter}
                />
              </View>
            </View>
            {hasGalleryFiles ? (
              <GalleryGrid
                files={galleryFiles}
                fetchNextPage={fetchNextPage}
                isRefetching={isRefetching}
                refetch={refetch}
                isFetchingNextPage={isFetchingNextPage}
              />
            ) : (
              <EmptyGallery />
            )}
          </View>

          <AddNewGalleryFileButton />
        </View>
      </PaperProvider>
    </CopilotWrapper>
  );
}
