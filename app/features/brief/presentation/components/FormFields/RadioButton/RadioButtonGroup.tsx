import React from 'react';
import {View, ViewStyle, Text} from 'react-native';
import RadioButton, {RadioButtonProps} from './RadioButton';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';

type RadioButtonOption = Pick<
  RadioButtonProps,
  'label' | 'value' | 'span' | 'coverImage' | 'style'
>;

interface RadioButtonGroupProps {
  options: RadioButtonOption[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  style?: ViewStyle;
  name?: string; // for react-hook-form
  setValue?: (name: string, value: string | string[]) => void; // for react-hook-form
  error?: string;
  disabled?: boolean;
  listType?: 'flat' | 'cover';
  label?: string;
  mode?: 'multi-select' | 'single-select';
  min?: number;
  max?: number;
}

const RadioButtonGroup: React.FC<RadioButtonGroupProps> = ({
  options,
  value,
  onChange,
  style,
  name,
  setValue,
  error,
  disabled,
  listType = 'flat',
  label,
  mode = 'single-select',
  max,
}) => {
  const handlePress = (val: string) => {
    if (disabled) return;

    let newValue: string | string[];
    if (mode === 'single-select') {
      newValue = value === val ? '' : val;
    } else {
      const currentValues = Array.isArray(value) ? value : [];
      const maxSelections = max ?? currentValues.length;

      if (currentValues.includes(val)) {
        newValue = currentValues.filter(v => v !== val);
      } else {
        if (currentValues.length < maxSelections) {
          newValue = [...currentValues, val];
        } else {
          return;
        }
      }
    }

    onChange(newValue);
    if (name && setValue) setValue(name, newValue);
  };

  const isSelected = (optionValue: string) => {
    if (mode === 'single-select') {
      return value === optionValue;
    }
    const currentValues = Array.isArray(value) ? value : [];
    return currentValues.includes(optionValue);
  };

  return (
    <View
      style={[tw`flex-row w-full gap-y-3 flex-wrap justify-between`, style]}>
      {!!label && <OrbidiText text={label} />}
      {options.map(option => (
        <RadioButton
          key={option.value}
          label={option.label}
          value={option.value}
          selected={isSelected(option.value)}
          onPress={handlePress}
          span={option.span}
          coverImage={option.coverImage}
          style={option.style}
          disabled={disabled}
          listType={listType}
        />
      ))}
      {error && (
        <View style={tw`w-full mt-2`}>
          <Text style={tw`italic text-error text-[14px]`}>{error}</Text>
        </View>
      )}
    </View>
  );
};

export default RadioButtonGroup;
