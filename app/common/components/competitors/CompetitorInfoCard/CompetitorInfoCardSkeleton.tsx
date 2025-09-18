import {Skeleton} from '@rneui/base';
import {View} from 'react-native';
import tw from 'styles';

export default function CompetitorInfoCardSkeleton() {
  return (
    <View
      style={tw`flex-row items-center bg-white px-3 py-4 rounded-lg shadow min-h-21`}>
      <View style={tw`flex-1 gap-4`}>
        <Skeleton style={tw`h-4 rounded-md w-1/2`} />
        <Skeleton style={tw`h-3 rounded-md w-2/3`} />
      </View>
      <View>
        <Skeleton style={tw`w-12 h-8 rounded-md`} />
        <Skeleton style={tw`w-4 h-2 ml-auto mt-1 rounded-md`} />
      </View>
    </View>
  );
}
