import TrackerIcon from '@app/common/components/TrackerProgress/TrackerIcon';
import TrackerItemTitle from '@app/common/components/TrackerProgress/TrackerItemTitle';
import {PROGRESS_ITEM_COLORS} from '@app/common/components/TrackerProgress/constants';
import {ProjectStatus} from '@app/features/tracking/domain/entities/project';
import {PropsWithChildren, ReactNode} from 'react';
import {View} from 'react-native';
import tw from 'styles';

export default function TrackerProgress({children}: PropsWithChildren) {
  return <View style={tw`flex flex-col`}>{children}</View>;
}

TrackerProgress.Item = function TrackerProgressItem({
  children,
  status,
  isLast,
  prevStatus,
  title,
  open = true,
  toggleOpen,
  disableToggle,
}: TrackerProgressItemProps) {
  const border = PROGRESS_ITEM_COLORS[status]?.border;
  const prevStatusColors = prevStatus ? PROGRESS_ITEM_COLORS[prevStatus] : null;

  const handleToggleItem = () => {
    toggleOpen?.();
  };

  return (
    <View
      style={tw`${
        open ? 'bg-white mt-0.5' : 'bg-transparent'
      } px-6 pt-4 pb-6 rounded-xl ${isLast ? 'mb-6' : ''} max-w-full`}>
      <View style={tw`flex flex-row gap-4`}>
        <View style={tw`flex flex-col items-center relative pt-0`}>
          {prevStatus && prevStatusColors && (
            <View
              style={tw`border-l-2 ${prevStatusColors?.border} absolute font-medium -top-6 h-6.5`}
            />
          )}
          {!isLast && (
            <View
              style={tw`border-l-2 ${border} absolute font-medium top-6.5 -bottom-8`}
            />
          )}
          <TrackerIcon status={status} />
        </View>
        <View style={tw`flex flex-1`}>
          <TrackerItemTitle
            status={status}
            text={title}
            isActive={open}
            onPress={handleToggleItem}
            disableToggle={disableToggle}
          />
          <View style={tw`pt-6 overflow-hidden h-${open ? 'auto' : 0}`}>
            {children}
          </View>
        </View>
      </View>
    </View>
  );
};

interface TrackerProgressItemProps {
  children: ReactNode;
  status: ProjectStatus;
  prevStatus: ProjectStatus | undefined;
  isLast?: boolean;
  title: string;
  id: number;
  open?: boolean;
  toggleOpen?: () => void;
  disableToggle?: boolean;
}
