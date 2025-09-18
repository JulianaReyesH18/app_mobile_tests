import React from 'react';
import {Platform, Switch} from 'react-native';
import tw from 'styles';

interface ToggleFormInputProps {
  value: boolean;
  onChange: (value: boolean) => void;
}
const Toggle = ({value, onChange}: ToggleFormInputProps) => {
  const transformStyle =
    Platform.OS === 'ios'
      ? [{scaleX: 0.6}, {scaleY: 0.6}]
      : [{scaleX: 0.8}, {scaleY: 0.8}];

  return (
    <Switch
      value={value}
      onValueChange={onChange}
      thumbColor={tw.color('white')}
      trackColor={{
        false: tw.color('toggle-unchecked'),
        true: tw.color('toggle-checked'),
      }}
      style={{
        transform: transformStyle,
      }}
    />
  );
};

export default Toggle;
