import React, {useState} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import OrbidiText from './OrbidiText';
import tw from 'styles';
import {View} from 'react-native';
import {BottomSheetTextInput} from '@gorhom/bottom-sheet';

interface OrbidiBottomSheetTextInputProps {
  helperText?: string;
  startChild?: React.ReactNode;
  endChild?: React.ReactNode;
  label?: string;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  textInputContentStyle?: StyleProp<ViewStyle>;
  textInputFocus?: Boolean;
  maxLength?: number;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  error?: boolean;
  disabled?: boolean;
  editable?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  multiline?: boolean;
  numberOfLines?: number;
}

export const OrbidiBottomSheetTextInput = ({
  label,
  error,
  helperText,
  startChild,
  endChild,
  containerStyle,
  textInputContentStyle,
  editable,
  maxLength,
  value,
  placeholder,
  onChangeText,
  disabled,
  autoCapitalize,
  multiline,
  numberOfLines,
  ...props
}: Readonly<OrbidiBottomSheetTextInputProps>) => {
  const [isFocused, setIsFocused] = useState(false);
  const focusedStyle = isFocused ? INPUT_STYLES.focused : INPUT_STYLES.input;

  const bgColor = disabled ? 'bg-tagNeutralBg' : 'bg-textInputBackground';

  return (
    <>
      {!!label && (
        <OrbidiText
          text={label}
          style={tw`text-sm font-geistMedium leading-5 mb-2`}
        />
      )}
      <View
        style={[
          tw`flex flex-row items-center ${bgColor} border-2 rounded-md pl-3 overflow-hidden ${
            helperText ? 'mb-2' : ''
          } ${error ? INPUT_STYLES.error : focusedStyle}`,
          containerStyle,
        ]}>
        {startChild}

        <BottomSheetTextInput
          returnKeyType="next"
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
          }}
          style={[
            tw`bg-transparent flex-1 border-transparent text-sm rounded-md`,
            {textAlign: 'auto'},
            textInputContentStyle,
          ]}
          placeholderTextColor={tw.color('textInputPlaceholderTextColor')}
          editable={editable}
          maxLength={maxLength}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
          {...props}
        />

        {endChild}
      </View>
      {!!helperText && (
        <OrbidiText
          style={tw`text-sm leading-4 ${
            error ? 'text-tagRedIcon' : 'text-textSoft'
          }`}>
          {helperText}
        </OrbidiText>
      )}
    </>
  );
};

const INPUT_STYLES = {
  error: `border-tagRedIcon shadow shadow-tagRedIcon`,
  focused: `border-bgInteractive shadow shadow-bgInteractive`,
  input: `border-textInputBorder`,
};
