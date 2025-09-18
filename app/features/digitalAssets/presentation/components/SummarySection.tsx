import {View, Image, TouchableOpacity, ImageBackground} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {AssetStatus, SummarySectionType} from '../../domain/entities';
import DataList from './DataList';
import AssetStatusBadge from './AssetStatusBadge';

interface SummarySectionProps {
  section: SummarySectionType;
  status: AssetStatus;
}

export default function SummarySection({section, status}: SummarySectionProps) {
  return (
    <View style={tw`bg-white rounded-3 px-4 pt-4 pb-0`}>
      <View style={tw`flex-row justify-between items-center mb-4`}>
        <OrbidiText
          text={section.title.main}
          style={tw`text-lg font-geistMedium text-textPrimary`}
        />
        <AssetStatusBadge status={status} />
      </View>
      <View
        style={tw`flex-1 aspect-336/287 rounded-2xl overflow-hidden p-4 mb-2 mx-auto`}>
        <Image
          source={{uri: section.preview.url}}
          resizeMode="cover"
          style={tw`flex-1 aspect-336/287 rounded-2xl overflow-hidden p-4 absolute top-0 left-0 right-0 bottom-0`}
        />
        <TouchableOpacity
          onPress={() => {}}
          style={tw`flex-row items-center gap-2 bg-white/80 mt-auto ml-auto py-1 pr-1 pl-3.5 rounded-full`}>
          <OrbidiText
            text={section.preview.action?.label}
            style={tw`text-3.25`}
          />
          <View
            style={tw`w-8 h-8 rounded-full bg-black items-center justify-center`}>
            <Image
              source={require('assets/icons/right-up-arrow.png')}
              style={tw`w-2 h-2`}
            />
          </View>
        </TouchableOpacity>
      </View>
      <DataList data={section.data} />
    </View>
  );
}
