import React from 'react';
import {ActivityIndicator, FlatList, RefreshControl, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import GalleryScreenRouteConstants, {
  GalleryStackNavigation,
} from '@app/common/navigation/gallery_stack_navigator/types';
import {GalleryFile} from '@app/features/gallery/domain/entities/GalleryEntities';
import GalleryThumbnail from './GalleryThumbnail';

interface GalleryGridProps {
  files: GalleryFile[];
  fetchNextPage?: () => void;
  refetch?: () => void;
  isRefetching?: boolean;
  isFetchingNextPage?: boolean;
}

const GRID_COLUMNS = 3;
const ANDROID_BOTTOM_PADDING = 16;
const BOTTOM_EXTRA_PADDING = 100;

export default function GalleryGrid({
  files,
  fetchNextPage,
  refetch,
  isFetchingNextPage = false,
  isRefetching = false,
}: Readonly<GalleryGridProps>) {
  const {bottom} = useSafeAreaInsets();
  const {navigate} = useNavigation<GalleryStackNavigation>();

  const itemWidth = widthWithPadding / GRID_COLUMNS;

  const handleItemPress = (item: GalleryFile) => {
    navigate(GalleryScreenRouteConstants.GalleryPreviewScreen, {file: item});
  };

  return (
    <FlatList
      contentContainerStyle={tw`mx-auto ios:pb-[${
        bottom + BOTTOM_EXTRA_PADDING
      }px] android:pb-[${
        bottom + ANDROID_BOTTOM_PADDING + BOTTOM_EXTRA_PADDING
      }px]`}
      data={files}
      renderItem={item => (
        <View style={tw`mx-0.5 my-1`}>
          <GalleryThumbnail
            file={item.item}
            containerStyle={tw`w-[${itemWidth}px] h-[${itemWidth}px]`}
            onPress={() => handleItemPress(item.item)}
          />
        </View>
      )}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
      }
      ListFooterComponent={
        isFetchingNextPage ? (
          <ActivityIndicator style={tw`my-4`} size="small" color="#000" />
        ) : null
      }
      onEndReachedThreshold={1}
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      windowSize={5}
      keyExtractor={item => item.uuid}
      numColumns={GRID_COLUMNS}
      showsVerticalScrollIndicator={false}
      onEndReached={fetchNextPage}
      viewabilityConfig={{
        itemVisiblePercentThreshold: 50,
      }}
    />
  );
}
