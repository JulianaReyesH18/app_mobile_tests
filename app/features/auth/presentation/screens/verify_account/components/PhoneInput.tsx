import React, {MutableRefObject, useEffect, useRef, useState} from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {CombinedEventNames} from '@app/common/constants/EventNames';
import {TEST_IDS} from '@app/common/constants/testIds';
import {SUPPORTED_COUNTRIES} from '@app/common/constants/countryConstants';
import useDebouncedValue from '@app/common/hooks/useDebouncedValue';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useIsFocused} from '@react-navigation/native';
import {t} from 'i18next';
import {
  Image,
  TextInput as NativeTextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CountryPicker, {
  Country,
  CountryCode,
} from 'react-native-country-picker-modal';
import tw from 'styles';

interface PhoneInputProps {
  onChange: (phone: string) => void;
  value: string | undefined;
  country: Country;
  setCountry: (country: Country) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  helperText?: string;
  autofocus?: boolean;
  changeEventName?: CombinedEventNames;
  testID?: string;
}

const validatePhone = (phone: string) => {
  const phoneRegex = /^(\d{6,10})$/;

  return phoneRegex.test(phone);
};

export default function PhoneInput({
  onChange,
  value,
  disabled,
  label = t('auth.input.phoneLabel'),
  placeholder,
  helperText,
  country,
  setCountry,
  autofocus,
  changeEventName,
  testID,
}: Readonly<PhoneInputProps>) {
  const {trackEvent} = useEventTrack();
  const inputRef = useRef<NativeTextInput>(null);
  const [isError, setIsError] = useState(false);

  const isScreenFocused = useIsFocused();
  const {debouncedValue} = useDebouncedValue({
    value: value,
  });

  const errorRef = useRef(isError);

  useEffect(() => {
    if (!debouncedValue) {
      setIsError(false);
      return;
    }

    const isValidPhone = validatePhone(debouncedValue);
    const isNewError = !errorRef.current && !isValidPhone;

    if (isNewError) {
      isScreenFocused && trackEvent('common.phoneInputError');
    } else if (isValidPhone) {
      isScreenFocused && handleTrackInput(debouncedValue, prevPhoneNumber);
    }

    errorRef.current = !isValidPhone;
    setIsError(!isValidPhone);
  }, [debouncedValue]);

  useEffect(() => {
    if (!value) {
      setIsError(false);
      return;
    }

    const isValidPhone = validatePhone(value);
    setIsError(!isValidPhone);
  }, [value]);

  const [visible, setVisible] = useState(false);

  const handleSelectCountry = (selectedCountry: Country) => {
    trackEvent('common.phoneCountryChange');
    setCountry(selectedCountry);
  };

  const prevPhoneNumber = useRef<string | undefined>(value);
  const handleTrackInput = (
    currentValue: string | undefined,
    prevValue: MutableRefObject<string | undefined>,
  ) => {
    if (!currentValue) {
      prevValue.current = undefined;
      return;
    }

    if (!isError && prevValue.current !== currentValue) {
      prevValue.current = value;
      changeEventName && trackEvent(changeEventName);
    }
  };

  return (
    <>
      <OrbidiTextInput
        testID={testID || TEST_IDS.PHONE_INPUT}
        label={label}
        error={isError}
        helperText={helperText}
        startChild={
          <CountryPicker
            countryCode={country?.cca2}
            withFlagButton={true}
            withCountryNameButton={false}
            withCallingCode
            countryCodes={Object.keys(SUPPORTED_COUNTRIES) as CountryCode[]}
            onClose={() => setVisible(false)}
            visible={visible}
            onSelect={handleSelectCountry}
            theme={{flagSizeButton: 17}}
            withEmoji={false}
            renderFlagButton={props => (
              <TouchableOpacity
                testID={TEST_IDS.COUNTRY_PICKER_BUTTON}
                onPress={props.onOpen}
                style={tw`flex flex-row items-center`}>
                <View style={tw`rounded-sm overflow-hidden w-5.5`}>
                  <Image
                    testID={TEST_IDS.COUNTRY_FLAG_IMAGE}
                    source={{uri: country?.flag}}
                    style={tw`w-5.5 h-4`}
                  />
                </View>
                <OrbidiText
                  style={tw`text-3.5 leading-5 text-textInputPlaceholderTextColor ml-2`}>
                  +{country.callingCode[0]}
                </OrbidiText>
              </TouchableOpacity>
            )}
          />
        }
        inputRef={inputRef}
        placeholder={placeholder}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        onChangeText={onChange}
        value={value}
        disabled={disabled}
        autoFocus={autofocus}
      />
    </>
  );
}
