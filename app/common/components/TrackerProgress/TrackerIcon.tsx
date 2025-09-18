import {
  PROGRESS_ITEM_COLORS,
  PROGRESS_ITEM_ICONS,
} from '@app/common/components/TrackerProgress/constants';
import {ProjectStatus} from '@app/features/tracking/domain/entities/project';
import {createElement} from 'react';
import {View} from 'react-native';
import tw from 'styles';

interface TrackerIconProps {
  status: ProjectStatus;
  size?: TrackerIconSize;
}

type TrackerIconSize = 'xs' | 'sm';

const PROGRESS_ICON_SIZE: {[x in TrackerIconSize]: string} = {
  xs: 'w-3.5',
  sm: 'w-6.5',
};

const SVG_SIZE: {[x in TrackerIconSize]: number} = {
  xs: 14,
  sm: 24,
};

export default function TrackerIcon({
  status,
  size = 'sm',
}: Readonly<TrackerIconProps>) {
  const {background} = PROGRESS_ITEM_COLORS[status];
  const icon = PROGRESS_ITEM_ICONS[status];

  const iconSize = PROGRESS_ICON_SIZE[size];
  const svgSize = SVG_SIZE[size];

  return (
    <View
      style={tw`rounded-full ${iconSize} aspect-square flex items-center justify-center p-1 z-10 ${background}`}>
      {createElement(icon, {width: svgSize, height: svgSize})}
    </View>
  );
}
