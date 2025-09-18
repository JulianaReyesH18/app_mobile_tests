import {View} from 'react-native';
import React from 'react';
import {DataListItemType} from '../../domain/entities';
import DataListItem from './DataListItem';

interface DataListProps {
  data: DataListItemType[];
}

export default function DataList({data}: DataListProps) {
  return (
    <View>
      {data.map((item, index) => (
        <DataListItem
          key={`data-list-item-${index}`}
          item={item}
          isLast={index === data.length - 1}
        />
      ))}
    </View>
  );
}
