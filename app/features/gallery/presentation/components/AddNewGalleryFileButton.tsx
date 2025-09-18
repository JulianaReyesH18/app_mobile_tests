import React, {useState} from 'react';
import {View} from 'react-native';
import {useCopilot} from 'react-native-copilot';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';

import PrimaryButton from '@app/common/components/PrimaryButton';
import PlusIcon from '@app/common/components/icons/PlusIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';

import useSaveGalleryFiles from '../hook/useSaveGalleryFiles';
import useGalleryCategories from '../hook/useGalleryCategories';
import {useGalleryStore} from '../stores/galleryStore';
import {GallerySelectedMedia} from '../../domain/entities/GalleryEntities';
import SelectGalleryCategoryDialog from './SelectGalleryCategoryDialog';
import SelectFilesMenu from './SelectFilesMenu';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import AddGalleryFileDemoSteps from '@app/features/demosInApp/components/GalleryInAppDemo/AddGalleryFileDemoSteps';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {
  DemoStorageValue,
  TourName,
} from '@app/features/demosInApp/constants/steps';

export default function AddNewGalleryFileButton() {
  const {trackEvent} = useEventTrack();
  const {user} = useUserStore();
  const [hasSeenTour] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasSeenGalleryTour,
    {},
  );

  const {t} = useTranslation();
  const {bottom} = useSafeAreaInsets();
  const [menuVisible, setMenuVisible] = useState(false);
  const {uploadFiles, isPending} = useSaveGalleryFiles();
  const {
    filesToUpload,
    filesToUploadCategory,
    setFilesToUpload,
    setFilesToUploadCategory,
  } = useGalleryStore();
  const {galleryCategories} = useGalleryCategories();

  const [modalPosition, setModalPosition] = useState({
    bottom: 0,
    left: 0,
    width: 0,
  });

  const {start} = useCopilot();

  const {enableInAppGalleryDemo} = useEnableFeatures();

  const handleFilesSelected = (files: GallerySelectedMedia[]) => {
    setFilesToUpload(files);
  };

  const handleCategorySelect = (category: any) => {
    setFilesToUploadCategory(category);
  };

  const handleCategorySelectionDialogDismiss = () => {
    setFilesToUploadCategory(null);
    setFilesToUpload([]);
  };

  const handleCategorySelectionConfirm = () => {
    uploadFiles();
  };

  const showCategoryDialog =
    !isPending && !!filesToUpload && filesToUpload.length > 0;

  const userHasSeenTour = user ? hasSeenTour[user.id] : false;

  const showInAppGalleryDemo = enableInAppGalleryDemo && !userHasSeenTour;

  const handleStartTour = () => {
    trackEvent('inAppDemos.demoExplanationScreenViewed', {
      user_id: user?.id,
      step: TourName.GALLERY,
    });
    start();
  };

  return (
    <>
      <View
        onLayout={e => {
          e.currentTarget.measure((x, y, width, height, pageX) => {
            setModalPosition({
              bottom: bottom + height,
              left: pageX - width / 2,
              width: width * 1.5,
            });
          });

          showInAppGalleryDemo && handleStartTour();
        }}
        style={tw`flex-row items-center justify-center w-full absolute bottom-[${bottom}px] right-0 left-0`}>
        <PrimaryButton
          horizontalPadding={8}
          buttonStyle={tw`rounded-15`}
          containerStyle={tw`rounded-15 mb-4`}
          child={
            <View style={tw`flex-row items-center`}>
              <PlusIcon fill="white" width={24} height={24} />
              <OrbidiText
                text={t('gallery.addNew.button')}
                style={tw`text-white text-base font-geistMedium ml-2`}
              />
            </View>
          }
          onPress={() => setMenuVisible(true)}
        />
      </View>

      {showInAppGalleryDemo && <AddGalleryFileDemoSteps />}

      <SelectFilesMenu
        isVisible={menuVisible}
        setIsVisible={setMenuVisible}
        onFilesSelected={handleFilesSelected}
        position={modalPosition}
      />

      <SelectGalleryCategoryDialog
        isVisible={showCategoryDialog}
        onDismiss={handleCategorySelectionDialogDismiss}
        onConfirm={handleCategorySelectionConfirm}
        onSelectCategory={handleCategorySelect}
        categories={galleryCategories}
        selectedCategory={filesToUploadCategory}
      />
    </>
  );
}
