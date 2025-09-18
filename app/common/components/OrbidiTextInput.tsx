import React, {useState} from 'react';
import {TextInput, TextInputProps} from 'react-native-paper';
import tw from 'styles';
import {
  TextInput as NativeTextInput,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import OrbidiText from '@app/common/components/OrbidiText';
import {AutoCapitalizeOptions} from '@app/common/utils/KeyboardUtils';

export interface OrbidiTextInputProps extends TextInputProps {
  helperText?: string;
  startChild?: React.ReactNode;
  endChild?: React.ReactNode;
  label?: string;
  inputRef?: React.RefObject<NativeTextInput>;
  containerStyle?: StyleProp<ViewStyle>;
  textInputContentStyle?: StyleProp<ViewStyle>;
  textInputFocus?: Boolean;
  maxLength?: number;
  placeholder?: string;
  autocapitalize?: AutoCapitalizeOptions;
}

export default function OrbidiTextInput({
  label,
  error,
  helperText,
  startChild,
  endChild,
  inputRef,
  containerStyle,
  textInputContentStyle,
  editable,
  maxLength,
  value,
  placeholder,
  autocapitalize,
  ...props
}: Readonly<OrbidiTextInputProps>) {
  const [isFocused, setIsFocused] = useState(
    () => props.textInputFocus || false,
  );
  const focusedStyle =
    props.textInputFocus ?? isFocused
      ? INPUT_STYLES.focused
      : INPUT_STYLES.input;

  const bgColor = props.disabled ? 'bg-tagNeutralBg' : 'bg-textInputBackground';
  const textColor = props.disabled ? 'text-textSub' : '';

  return (
    <>
      {!!label && (
        <OrbidiText
          text={label}
          style={tw`text-3.5 font-geistMedium leading-5 mb-2`}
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

        <TextInput
          ref={inputRef}
          returnKeyType="next"
          mode="outlined"
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
          }}
          style={[
            tw`bg-transparent flex-1 border-transparent text-3.5 rounded-md`,
            {textAlign: 'auto'},
          ]}
          placeholderTextColor={tw.color('textInputPlaceholderTextColor')}
          contentStyle={[tw`pl-2 ${textColor}`, textInputContentStyle]}
          outlineColor={'transparent'}
          theme={{roundness: 6}}
          outlineStyle={{borderWidth: 0}}
          dense={true}
          autoCapitalize={autocapitalize ?? 'none'}
          editable={editable}
          maxLength={maxLength}
          value={value}
          placeholder={placeholder}
          {...props}
        />

        {endChild}
      </View>
      {!!helperText && (
        <OrbidiText
          style={tw`text-3.5 leading-4 ${
            error ? 'text-tagRedIcon' : 'text-textSoft'
          }`}>
          {helperText}
        </OrbidiText>
      )}
    </>
  );
}

const INPUT_STYLES = {
  error: `border-tagRedIcon shadow shadow-tagRedIcon`,
  focused: `border-bgInteractive shadow shadow-bgInteractive`,
  input: `border-textInputBorder`,
};
