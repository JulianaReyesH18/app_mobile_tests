import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {View} from 'react-native';
import tw from 'styles';

const TextFormInput = ({
  label,
  value,
  onPress,
}: {
  label: string | undefined;
  value: string | null;
  onPress?: () => void;
}) => {
  return (
    <View style={tw`mb-4`}>
      <OrbidiTextInput
        label={label}
        disabled
        value={value ?? ''}
        onPressIn={onPress}
      />
    </View>
  );
};

export default TextFormInput;
