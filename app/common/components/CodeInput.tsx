import React from 'react';
import tw from 'styles';
import {View} from 'react-native';

import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import {TEST_IDS} from '@app/common/constants/testIds';
import {OtpInput} from 'react-native-otp-entry';
import {CODE_LENGTH} from '../../features/auth/presentation/stores/forgotPasswordStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

interface CodeInputProps {
  onChange: (code: string) => void;
  helperText?: string;
  isError?: boolean;
  testID?: string;
}

const errorStyles = `border-tagRedIcon`;

const CodeInput = ({onChange, helperText, isError, testID}: CodeInputProps) => {
  const {trackEvent} = useEventTrack();

  const inputWidth = (widthWithPadding - 50) / 6;

  const handleOnFilled = (_code: string) => {
    trackEvent('verifyCode.codeInput');
  };

  return (
    <>
      <View testID={testID || TEST_IDS.OTP_CODE_INPUT}>
        <OtpInput
          numberOfDigits={CODE_LENGTH}
          autoFocus={false}
          focusColor={tw.color('primaryBase')}
          focusStickBlinkingDuration={500}
          onTextChange={onChange}
          theme={{
            pinCodeTextStyle: tw`text-textPrimary font-geistMedium text-4`,
            pinCodeContainerStyle: tw`${
              isError ? errorStyles : 'border border-textInputBorder'
            } rounded-1.5 w-[${inputWidth}px] h-15.5`,
            focusedPinCodeContainerStyle: tw`border-2 rounded-1.5 m-0.25`,
          }}
          onFilled={handleOnFilled}
          textInputProps={{contextMenuHidden: true}}
        />
      </View>
      {!!helperText && (
        <OrbidiText
          text={helperText}
          style={tw`${
            isError ? 'text-tagRedIcon' : 'text-textSoft'
          } text-3 mt-2`}
        />
      )}
    </>
  );
};

export default CodeInput;
