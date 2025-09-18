import OrbidiText from '@app/common/components/OrbidiText';
import {PROGRESS_ITEM_COLORS} from '@app/common/components/TrackerProgress/constants';
import MinusIcon from '@app/common/components/icons/MinusIcon';
import PlusIcon from '@app/common/components/icons/PlusIcon';
import {ProjectStatus} from '@app/features/tracking/domain/entities/project';
import {Pressable} from 'react-native';
import tw from 'styles';

interface TrackerItemTitleProps {
  onPress?: () => void;
  status: ProjectStatus;
  isActive?: boolean;
  text: string;
  disableToggle?: boolean;
}

export default function TrackerItemTitle({
  onPress,
  status,
  isActive,
  text,
  disableToggle,
}: Readonly<TrackerItemTitleProps>) {
  const {title: titleColor} = PROGRESS_ITEM_COLORS[status];

  const toggleIcon = isActive ? <MinusIcon /> : <PlusIcon />;

  return (
    <Pressable
      onPress={disableToggle ? undefined : onPress}
      style={tw`flex flex-row items-center justify-between gap-2`}>
      <OrbidiText
        style={tw`font-geistMedium text-5 leading-6 ${
          isActive
            ? titleColor
            : disableToggle
            ? 'text-unselectedDot'
            : 'text-textSoft'
        } flex-1 flex-wrap`}
        text={text}
      />
      {disableToggle ? null : toggleIcon}
    </Pressable>
  );
}
