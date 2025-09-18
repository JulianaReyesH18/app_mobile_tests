import CheckIcon from '@app/common/components/icons/CheckIcon';
import InProgressIcon from '@app/common/components/icons/InProgressIcon';
import RadioCircleIcon from '@app/common/components/icons/RadioCircleIcon';
import {ProjectStatus} from '@app/features/tracking/domain/entities/project';
import {SvgProps} from 'react-native-svg';

export const PROGRESS_ITEM_ICONS: {
  [x in ProjectStatus]: (props: SvgProps) => React.JSX.Element | null;
} = {
  completed: CheckIcon,
  pending: RadioCircleIcon,
  blocked: RadioCircleIcon,
  inactive: () => null,
  waiting: CheckIcon,
  in_progress: InProgressIcon,
};

export const PROGRESS_ITEM_COLORS: {
  [x in ProjectStatus]: {
    background: string;
    border: string;
    title: string;
  };
} = {
  completed: {
    background: 'bg-stateSuccess',
    border: 'border-stateSuccess',
    title: `text-textPrimary`,
  },
  pending: {
    background: 'bg-pending-background',
    border: 'border-pending-background',
    title: `text-textPrimary`,
  },
  blocked: {
    background: 'bg-blocked-background',
    border: 'border-blocked-background',
    title: `text-textPrimary`,
  },
  inactive: {
    background: 'bg-inactive-background',
    border: 'border-inactive-background',
    title: `text-textPrimary`,
  },
  waiting: {
    background: 'bg-stateSuccess',
    border: 'border-stateSuccess',
    title: `text-textPrimary`,
  },
  in_progress: {
    background: 'bg-stateSuccess',
    border: 'border-stateSuccess',
    title: `text-textPrimary`,
  },
};
