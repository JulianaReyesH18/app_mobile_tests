import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';

const SingleSelectFormInput = ({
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
        endChild={
          <View style={tw`justify-center gap--2 mr-3`}>
            <Icon
              source="chevron-up"
              size={20}
              color={tw.color('fgDisabled')}
            />
            <Icon
              source="chevron-down"
              size={20}
              color={tw.color('fgDisabled')}
            />
          </View>
        }
        onPressIn={onPress}
      />
    </View>
  );
};

export default SingleSelectFormInput;
