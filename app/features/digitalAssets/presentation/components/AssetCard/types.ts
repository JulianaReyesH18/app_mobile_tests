import {ImageSourcePropType} from 'react-native';
import {AssetStatus} from '../../../domain/entities';

export interface AssetCardProps {
  iconPath: ImageSourcePropType;
  title: string;
  status: AssetStatus;
  onPress?: () => void;
  width?: number;
}
