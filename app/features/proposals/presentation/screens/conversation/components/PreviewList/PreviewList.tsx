import React from 'react';
import {FlatList} from 'react-native';
import tw from 'styles';
import PreviewItem from './PreviewItem';
import {PreviewListProps} from './types';

const PreviewList = ({selectedMedia, removeMediaItem}: PreviewListProps) => {
  return (
    <FlatList
      style={tw`w-full bg-white m-0 pb-1 relative h-20`}
      contentContainerStyle={tw`pb-0 pl-4 gap-4 pr-5 items-end justify-end`}
      data={selectedMedia}
      horizontal
      renderItem={({item}) => (
        <PreviewItem {...item} onRemove={removeMediaItem} />
      )}
      keyExtractor={(item, idx) => `${idx}-${item.filePath}`}
      removeClippedSubviews={true}
      initialNumToRender={2}
      maxToRenderPerBatch={1}
      updateCellsBatchingPeriod={100}
      windowSize={7}
      showsHorizontalScrollIndicator={false}
    />
  );
};

export default PreviewList;
