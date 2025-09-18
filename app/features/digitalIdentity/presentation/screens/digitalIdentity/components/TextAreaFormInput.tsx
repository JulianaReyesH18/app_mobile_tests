import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {View, ViewStyle} from 'react-native';
import tw from 'styles';

interface TextAreaFormInputProps {
  label?: string | undefined;
  value: string | null;
  onPress?: () => void;
  disabled?: boolean;
  onChange: (text: string) => void;
  maxLength?: number;
  textInputContentStyle?: ViewStyle;
  containerTextInputStyle?: ViewStyle;
  placeholder?: string;
}

const TextAreaFormInput = ({
  label,
  value,
  onPress,
  disabled = false,
  onChange,
  maxLength,
  textInputContentStyle,
  containerTextInputStyle,
  placeholder,
}: TextAreaFormInputProps) => {
  return (
    <View style={tw`mb-4`}>
      <OrbidiTextInput
        label={label}
        value={value ?? ''}
        numberOfLines={4}
        multiline
        style={[
          tw`bg-transparent flex-1 border-transparent text-3.5 h-32 pb-4`,
          textInputContentStyle,
        ]}
        placeholder={placeholder}
        disabled={disabled}
        onPressIn={onPress}
        onChangeText={onChange}
        maxLength={maxLength}
        containerStyle={containerTextInputStyle}
        textInputContentStyle={textInputContentStyle}
      />
    </View>
  );
};

export default TextAreaFormInput;
