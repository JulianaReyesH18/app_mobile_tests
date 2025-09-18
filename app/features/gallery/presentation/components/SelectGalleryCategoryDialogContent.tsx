import React from 'react';
import {useTranslation} from 'react-i18next';
import {Pressable, View} from 'react-native';
import tw from 'styles';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import SafePressable from '@app/common/components/SafePressable';
import {GalleryCategory} from '../../domain/entities/GalleryEntities';
import {Dialog} from 'react-native-paper';

interface SelectGalleryCategoryDialogContentProps {
  onDismiss: () => void;
  onConfirm: () => void;
  onSelectCategory: (category: GalleryCategory | null) => void;
  categories: GalleryCategory[];
  selectedCategory: GalleryCategory | null;
}

export default function SelectGalleryCategoryDialogContent({
  onDismiss,
  onConfirm,
  onSelectCategory,
  categories,
  selectedCategory,
}: Readonly<SelectGalleryCategoryDialogContentProps>) {
  const {t} = useTranslation();

  return (
    <Dialog.Content style={tw`px-4 pb-6`}>
      <View style={tw`min-w-full flex-row items-center justify-between`}>
        <OrbidiText
          text={t('gallery.selectCategory.title')}
          style={tw`text-5 leading-8 h-8 font-geistMedium`}
        />
        <SafePressable
          style={tw`w-8 h-8 items-center justify-center`}
          onPress={onDismiss}>
          <CloseIcon fill={'#000'} width={24} height={24} />
        </SafePressable>
      </View>

      <View style={tw`flex-row flex-wrap gap-x-3 gap-y-2 mt-6 mb-12`}>
        {categories.map(category => {
          const isSelected = selectedCategory?.uuid === category.uuid;
          const selectedStyle = `bg-translucentWhite border border-primaryBase`;
          const unselectedStyle = `bg-white border border-unselectedDot`;
          const categoryChipStyle = isSelected
            ? selectedStyle
            : unselectedStyle;

          return (
            <Pressable
              key={category.uuid}
              style={tw`px-3 py-2 items-center justify-center rounded-15 ${categoryChipStyle}`}
              onPress={() => onSelectCategory(category)}>
              <OrbidiText
                text={category.name}
                style={tw`text-black text-3.5 h-5 leading-5`}
              />
            </Pressable>
          );
        })}
      </View>
      <PrimaryButton
        text={t('gallery.selectCategory.confirm')}
        onPress={onConfirm}
        disabled={!selectedCategory}
      />
    </Dialog.Content>
  );
}
