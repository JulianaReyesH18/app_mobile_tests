import OrbidiText from '@app/common/components/OrbidiText';
import {ProjectStatus} from '@app/features/tracking/domain/entities/project';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';

interface ProjectStatusChipProps {
  status: ProjectStatus;
}

export default function ProjectStatusChip({
  status,
}: Readonly<ProjectStatusChipProps>) {
  const {t} = useTranslation();
  const statusDescription = t(`tracking.projectStatus.${status}`);
  const color = PROJECT_STATUS_CHIP_COLOR[status]?.color;

  return (
    <View style={tw`flex-row gap-1 items-center px-1 mr-4 justify-center`}>
      <View style={tw`h-3 w-3 bg-${color} rounded-md`} />
      <OrbidiText
        style={tw`text-3 leading-5 text-textPrimary`}
        numberOfLines={1}>
        {statusDescription}
      </OrbidiText>
    </View>
  );
}

const PROJECT_STATUS_CHIP_COLOR: {
  [x in ProjectStatus]: {
    color: string;
  };
} = {
  completed: {
    color: 'stateSuccess',
  },
  pending: {
    color: 'pending-background',
  },
  blocked: {
    color: 'stateError',
  },
  inactive: {
    color: 'unselectedDot',
  },
  waiting: {
    color: 'stateSuccess',
  },
  in_progress: {
    color: 'stateSuccess',
  },
};
