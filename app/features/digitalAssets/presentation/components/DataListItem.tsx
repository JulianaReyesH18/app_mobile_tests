import {View, Image} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {DataListItemType, SummaryDataStatus} from '../../domain/entities';
import {format} from 'date-fns';

interface DataListItemProps {
  item: DataListItemType;
  isLast?: boolean;
}

const SummaryDataStatusLabel = {
  [SummaryDataStatus.ACTIVE]: 'Activa',
  [SummaryDataStatus.INACTIVE]: 'Inactiva',
  [SummaryDataStatus.CONNECTED]: 'Conectada',
  [SummaryDataStatus.DISCONNECTED]: 'Desconectada',
};

function StatusBadge({status}: {status: SummaryDataStatus}) {
  return (
    <View style={tw`flex-row items-center gap-1  rounded-full`}>
      <Image
        source={require('assets/icons/tick-circle-green.png')}
        style={tw`w-4 h-4`}
      />
      <OrbidiText
        text={SummaryDataStatusLabel[status]}
        style={tw`font-geistMedium text-sm text-stateSuccess`}
      />
    </View>
  );
}

function DataListValue({item}: {item: DataListItemType}) {
  const {value, type} = item;

  if (type === 'date') {
    return (
      <OrbidiText
        text={format(value, 'dd/MM/yy')}
        style={tw`text-sm text-darkBlueGray`}
      />
    );
  }

  if (type === 'boolean') {
    return (
      <OrbidiText
        text={value ? 'Si' : 'No'}
        style={tw`text-sm text-darkBlueGray`}
      />
    );
  }

  if (type === 'status') {
    return <StatusBadge status={value} />;
  }

  return (
    <OrbidiText text={value as string} style={tw`text-sm text-darkBlueGray`} />
  );
}

export default function DataListItem({
  item,
  isLast = false,
}: DataListItemProps) {
  const {label} = item;

  return (
    <>
      <View style={tw`flex-row items-center justify-between py-2.5`}>
        <OrbidiText text={label} style={tw`text-sm text-darkBlueGray flex-1`} />

        <DataListValue item={item} />
      </View>
      {!isLast && <View style={tw`h-px bg-lightGrayBackgroundAlt`} />}
    </>
  );
}
