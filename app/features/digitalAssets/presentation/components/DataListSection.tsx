import {View} from 'react-native';
import tw from 'styles';
import {
  AssetStatus,
  DataListSectionType,
  SummaryShortSectionType,
} from '../../domain/entities';
import DataList from './DataList';
import OrbidiText from '@app/common/components/OrbidiText';
import AssetStatusBadge from './AssetStatusBadge';

interface DataListSectionProps {
  section: DataListSectionType | SummaryShortSectionType;
  status: AssetStatus;
  disableBackground?: boolean;
}

export default function DataListSection({
  section,
  status,
  disableBackground = false,
}: DataListSectionProps) {
  return (
    <View style={tw`${disableBackground ? '' : 'bg-white rounded-3 p-4'}`}>
      <View style={tw`flex-row justify-between items-center`}>
        <OrbidiText
          text={'Estado'}
          style={tw`text-sm text-darkBlueGray flex-1`}
        />
        <AssetStatusBadge status={status} />
      </View>
      <DataList data={section.data} />
    </View>
  );
}
