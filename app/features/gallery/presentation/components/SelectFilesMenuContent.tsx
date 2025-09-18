import React from 'react';
import {Pressable, View} from 'react-native';
import {Divider} from 'react-native-paper';
import {Shadow} from 'react-native-shadow-2';
import {useTranslation} from 'react-i18next';
import tw from 'styles';

import OrbidiText from '@app/common/components/OrbidiText';
import ImageFileIcon from '@app/common/components/icons/ImageFileIcon';
import FileIcon from '@app/common/components/icons/FileIcon';

import useSaveGalleryFiles from '../hook/useSaveGalleryFiles';
import {GallerySelectedMedia} from '../../domain/entities/GalleryEntities';

interface SelectFilesMenuContentProps {
  setIsVisible: (visible: boolean) => void;
  onFilesSelected: (files: GallerySelectedMedia[]) => void;
}

export default function SelectFilesMenuContent({
  setIsVisible,
  onFilesSelected,
}: SelectFilesMenuContentProps) {
  const {t} = useTranslation();
  const {chooseGalleryFile, chooseGalleryMedia} = useSaveGalleryFiles();

  const handleSelectMedia = async () => {
    setIsVisible(false);
    const selectedMedia = await chooseGalleryMedia();

    if (selectedMedia) {
      onFilesSelected(selectedMedia);
    }
  };

  const handleSelectFiles = async () => {
    setIsVisible(false);
    const selectedFiles = await chooseGalleryFile();

    if (selectedFiles) {
      onFilesSelected(selectedFiles);
    }
  };

  return (
    <Shadow offset={[0, 2]} distance={16} startColor="#00000010">
      <View
        style={tw`bg-white rounded-3.5 border border-textInputBorder overflow-hidden w-[250px]`}>
        <Pressable
          style={tw`px-4 py-2.75 flex-row items-center justify-between`}
          onPress={handleSelectMedia}>
          <OrbidiText
            text={t('gallery.addNew.addPicturesOrVideos')}
            style={tw`text-4 leading-5`}
          />
          <ImageFileIcon width={22} height={22} />
        </Pressable>
        <Divider />
        <Pressable
          style={tw`px-4 py-2.75 flex-row items-center justify-between`}
          onPress={handleSelectFiles}>
          <OrbidiText
            text={t('gallery.addNew.addFiles')}
            style={tw`text-4 leading-5`}
          />
          <FileIcon width={22} height={22} />
        </Pressable>
      </View>
    </Shadow>
  );
}
