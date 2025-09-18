import React from 'react';
import {Dialog, Portal} from 'react-native-paper';
import tw from 'styles';
import {GalleryCategory} from '../../domain/entities/GalleryEntities';
import SelectGalleryCategoryDialogContent from './SelectGalleryCategoryDialogContent';

interface SelectGalleryCategoryDialogProps {
  isVisible: boolean;
  onDismiss: () => void;
  onConfirm: () => void;
  onSelectCategory: (category: GalleryCategory | null) => void;
  categories: GalleryCategory[];
  selectedCategory: GalleryCategory | null;
}

export default function SelectGalleryCategoryDialog({
  isVisible,
  onDismiss,
  onConfirm,
  onSelectCategory,
  categories,
  selectedCategory,
}: Readonly<SelectGalleryCategoryDialogProps>) {
  return (
    <Portal>
      <Dialog
        visible={isVisible}
        onDismiss={onDismiss}
        style={tw`rounded-5 bg-white pt-4`}>
        <SelectGalleryCategoryDialogContent
          onDismiss={onDismiss}
          onConfirm={onConfirm}
          onSelectCategory={onSelectCategory}
          categories={categories}
          selectedCategory={selectedCategory}
        />
      </Dialog>
    </Portal>
  );
}
