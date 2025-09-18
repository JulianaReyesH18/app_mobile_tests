import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useCopilot, walkthroughable} from 'react-native-copilot';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';

import {screenHeight} from '@app/common/constants/deviceConstants';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import PlusIcon from '@app/common/components/icons/PlusIcon';
import {TourStep} from '@app/common/libs/rnCopilot';

import useGalleryCategories from '../../../gallery/presentation/hook/useGalleryCategories';
import SelectFilesMenuContent from '../../../gallery/presentation/components/SelectFilesMenuContent';
import SelectGalleryCategoryDialogContent from '../../../gallery/presentation/components/SelectGalleryCategoryDialogContent';

import {Shadow} from 'react-native-shadow-2';
import {GALLERY_TOUR_STEPS} from './constants';
import CategoryFilterSlider, {
  ALL_CATEGORY_FILTER,
} from '../../../gallery/presentation/components/CategoryFilterSlider';
import {useInAppDemoStore} from '../../stores/inAppDemoStore';

const WalkthroughableView = walkthroughable(View);

export default function AddGalleryFileDemoSteps() {
  const {galleryCategorySliderPosition} = useInAppDemoStore();
  const [dialogHeight, setDialogHeight] = useState(0);
  const {currentStep} = useCopilot();
  const {galleryCategories} = useGalleryCategories();
  const {bottom} = useSafeAreaInsets();
  const {t} = useTranslation();

  return (
    <View
      style={tw`absolute bottom-0 left-0 right-0 top-0 bg-inAppDemo-backdrop items-center`}>
      <TourStep name={GALLERY_TOUR_STEPS.CATEGORIES} order={2}>
        <WalkthroughableView
          style={tw`absolute top-[${
            galleryCategorySliderPosition?.y ?? 0
          }px] left-0 right-0 bg-background -mt-2 pt-2 pb-2 opacity-${
            currentStep?.name === GALLERY_TOUR_STEPS.CATEGORIES ? '100' : '0'
          }`}>
          <CategoryFilterSlider
            categories={galleryCategories}
            onCategorySelect={() => {}}
            selectedCategory={ALL_CATEGORY_FILTER.uuid}
          />
        </WalkthroughableView>
      </TourStep>
      <TourStep name={GALLERY_TOUR_STEPS.SELECT_CATEGORY} order={3}>
        <WalkthroughableView
          onLayout={e => {
            e.currentTarget.measure((x, y, width, height) => {
              setDialogHeight(height);
            });
          }}
          style={tw`rounded-5 pt-6 pb-4 bg-white absolute mx-6 top-[${
            screenHeight / 2 - dialogHeight / 2
          }px] opacity-${
            currentStep?.name === GALLERY_TOUR_STEPS.SELECT_CATEGORY
              ? '100'
              : '0'
          }`}>
          <SelectGalleryCategoryDialogContent
            onDismiss={() => {}}
            onConfirm={() => {}}
            onSelectCategory={() => {}}
            categories={galleryCategories}
            selectedCategory={null}
          />
        </WalkthroughableView>
      </TourStep>
      <TourStep name={GALLERY_TOUR_STEPS.ADD_CONTENT} order={1}>
        <WalkthroughableView
          style={tw`items-center mt-auto mb-[${bottom}px] opacity-${
            currentStep?.name === GALLERY_TOUR_STEPS.ADD_CONTENT ? '100' : '0'
          }`}>
          <SelectFilesMenuContent
            setIsVisible={() => {}}
            onFilesSelected={() => {}}
          />
          <Shadow
            style={tw`rounded-15`}
            containerStyle={tw`rounded-15 mt-4 mb-4`}
            startColor="#ffffff14"
            offset={[0, 0]}
            distance={30}>
            <PrimaryButton
              horizontalPadding={8}
              buttonStyle={tw`rounded-15`}
              containerStyle={tw`rounded-15 mt-0 mb-0`}
              child={
                <View style={tw`flex-row items-center`}>
                  <PlusIcon fill="white" width={24} height={24} />
                  <OrbidiText
                    text={t('gallery.addNew.button')}
                    style={tw`text-white text-base font-geistMedium ml-2`}
                  />
                </View>
              }
              onPress={() => {}}
            />
          </Shadow>
        </WalkthroughableView>
      </TourStep>
    </View>
  );
}
