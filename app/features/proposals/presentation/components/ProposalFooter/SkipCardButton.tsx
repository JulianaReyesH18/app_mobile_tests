import {View, TouchableOpacity} from 'react-native';
import tw from 'styles';
import SkipCard from '@app/common/components/icons/SkipCard';
import {TEST_IDS} from '@app/common/constants/testIds';

interface SkipCardButtonProps {
  onPress: () => void;
}

export default function SkipCardButton({onPress}: SkipCardButtonProps) {
  return (
    <View style={tw`items-center`}>
      <TouchableOpacity
        testID={TEST_IDS.PROPOSAL_SKIP_BUTTON}
        style={tw`h-12 w-12 rounded-full items-center justify-center shadow-md bg-background border border-tagNeutralBorder`}
        onPress={onPress}>
        <SkipCard />
      </TouchableOpacity>
    </View>
  );
}
