import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import {Pressable} from 'react-native';
import tw from 'styles';
import {GalleryCategory} from '@app/features/gallery/data/models/apiGallery';

interface CategoryItemProps {
  category: GalleryCategory;
  selectedCategory?: string;
  onPress: () => void;
}

export default function CategoryItem({
  category,
  onPress,
  selectedCategory,
}: CategoryItemProps) {
  const isSelected = selectedCategory === category.uuid;

  const textStyle = isSelected
    ? 'text-black font-geistMedium'
    : 'text-textSoft';

  return (
    <Pressable
      onPress={onPress}
      style={tw`min-w-21 px-3 py-2 ${
        isSelected ? 'bg-gallery-selected' : ''
      } items-center justify-center rounded-15`}>
      <OrbidiText text={category.name} style={tw`${textStyle} h-5 leading-5`} />
    </Pressable>
  );
}
