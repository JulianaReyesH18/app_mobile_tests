import {FlatList, View} from 'react-native';
import tw from 'styles';
import CategoryItem from './CategoryItem';
import {GalleryCategory} from '@app/features/gallery/domain/entities/GalleryEntities';

interface CategoryFilterSliderProps {
  categories: GalleryCategory[];
  onCategorySelect: (filter: GalleryCategory) => void;
  selectedCategory?: string;
}

export const ALL_CATEGORY_FILTER: GalleryCategory = {name: 'Todo', uuid: ''};

export default function CategoryFilterSlider({
  categories,
  onCategorySelect,
  selectedCategory,
}: Readonly<CategoryFilterSliderProps>) {
  const filterOptions = [ALL_CATEGORY_FILTER, ...categories];

  return (
    <FlatList
      data={filterOptions}
      renderItem={({item, index}) => {
        const isFirstItem = index === 0;
        const isLastItem = index === filterOptions.length - 1;

        const itemMargin = isFirstItem
          ? 'ml-4 mr-0.5'
          : isLastItem
          ? 'mr-4 ml-0.5'
          : 'mx-0.5';

        return (
          <View style={tw`${itemMargin}`}>
            <CategoryItem
              category={item}
              onPress={() => onCategorySelect(item)}
              selectedCategory={selectedCategory}
            />
          </View>
        );
      }}
      keyExtractor={(item, index) => `${item.name}-${index}`}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      style={tw`grow-0`}
    />
  );
}
