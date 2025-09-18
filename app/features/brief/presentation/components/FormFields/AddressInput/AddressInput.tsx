import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  View,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import {Icon} from 'react-native-paper';
import {t} from 'i18next';
import debounce from 'lodash/debounce';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {useFieldAddress} from './useFieldAddress';
import useBriefAddressSuggestions from '../../../hooks/useBriefAddressSuggestions';
import {useBriefStore} from '@app/features/brief/presentation/stores/briefStore';

type AddressInputProps = Readonly<{
  onChange: (value: string) => void;
  options_type?: 'address' | 'countries';
  dependOn?: string;
  copyValueFrom?: string;
  value?: string;
  placeholder?: string;
}>;

export default function AddressInput({
  copyValueFrom,
  dependOn,
  placeholder,
  value,
  onChange,
  options_type = 'address',
}: AddressInputProps) {
  const [rawInput, setRawInput] = useState<string>(value ?? '');
  const [query, setQuery] = useState<string>(value ?? '');
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [isLoading, setIsloading] = useState<boolean>(false);
  const hasRunOnce = useRef(false);
  const {triggerValue, sourceFieldValue} = useFieldAddress({
    dependOn: dependOn ?? '',
    copyValueFrom: copyValueFrom ?? '',
  });
  const {briefCountryCode, setBriefCountryCode} = useBriefStore();
  const {briefAddressSuggestions = [], rawData: countries} =
    useBriefAddressSuggestions({
      input: query,
      optionType: options_type,
      language: t('common.locale.locale.key'),
      countryCode: briefCountryCode,
    });

  const debouncedSetQuery = useMemo(
    () =>
      debounce((text: string) => {
        setIsloading(false);
        setQuery(text);
      }, 500),
    [],
  );

  const handleChange = (text: string) => {
    setIsloading(true);
    if (text === '') {
      onChange('');
    }
    setRawInput(text);
    debouncedSetQuery(text);
    setShowDropdown(true);
  };

  const onSelectValue = (selection: string) => {
    if (options_type === 'countries' && countries) {
      const selectedCountry = countries.find(c => c.name === selection.trim());
      if (selectedCountry) {
        setBriefCountryCode?.(selectedCountry.code);
      }
    }
    setRawInput(selection);
    setQuery(selection);
    setShowDropdown(false);
    onChange?.(selection);
  };

  useEffect(() => {
    setRawInput(value ?? '');
    setQuery(value ?? '');
  }, [value]);

  useEffect(() => {
    if (typeof triggerValue !== 'boolean') return;

    if (triggerValue) {
      onChange(sourceFieldValue);
    } else {
      onChange('');
    }
  }, [triggerValue, sourceFieldValue]);

  useEffect(() => {
    if (options_type === 'countries' && value) {
      setQuery(value);
    }
  }, [options_type, value]);

  useEffect(() => {
    if (hasRunOnce.current) return;

    if (
      options_type === 'countries' &&
      value &&
      countries &&
      countries.length > 0
    ) {
      onSelectValue(value);
      hasRunOnce.current = true;
    }
  }, [countries, options_type, value]);

  return (
    <>
      <OrbidiTextInput
        onChangeText={handleChange}
        value={rawInput}
        placeholder={placeholder}
        containerStyle={tw`bg-white`}
        textInputContentStyle={tw`text-black`}
        endChild={
          isLoading && <ActivityIndicator size="small" style={tw`mr-4`} />
        }
      />
      {rawInput.trim().length > 0 && showDropdown && !isLoading && (
        <ScrollView
          style={tw`rounded-2 bg-white border border-2 mt-2 border-graySecondary max-h-30`}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled">
          {briefAddressSuggestions?.length > 0
            ? briefAddressSuggestions.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => onSelectValue(item)}>
                  <OrbidiText style={tw`px-4 py-1.5 text-black`} text={item} />
                </TouchableOpacity>
              ))
            : !isLoading && (
                <TouchableOpacity
                  onPress={() => onSelectValue(rawInput.trim())}>
                  <View style={tw`px-4 py-3 flex-row items-center`}>
                    <Icon
                      source={'information'}
                      size={18}
                      color={tw.color('rating')}
                    />
                    <OrbidiText
                      style={tw`ml-1 text-black`}
                      text={`${t('brief.search.use')}: ${rawInput.trim()}`}
                    />
                  </View>
                </TouchableOpacity>
              )}
        </ScrollView>
      )}
    </>
  );
}
