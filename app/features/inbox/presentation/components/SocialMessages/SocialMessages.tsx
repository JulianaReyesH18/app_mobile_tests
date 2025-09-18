import {
  SocialFilterPlatform,
  SocialListPlatform,
} from '@app/features/inbox/presentation/components';
import {View} from 'react-native';
import tw from 'styles';

export const SocialMessages = () => {
  return (
    <View style={tw`flex-1`}>
      <SocialFilterPlatform />
      <SocialListPlatform />
    </View>
  );
};
