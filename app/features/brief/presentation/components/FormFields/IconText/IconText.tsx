import React, {useEffect, useRef} from 'react';
import {TouchableOpacity, View, Image} from 'react-native';
import OrbidiTextInput, {
  OrbidiTextInputProps,
} from '@app/common/components/OrbidiTextInput';
import tw from 'styles';
import {TextInput as NativeTextInput} from 'react-native';
import {Icon} from 'react-native-paper';
import {Control} from 'react-hook-form';
import {BriefHelpText} from '../../../../domain/entities/brief';
import AlertBox from '@app/common/components/AlertBox';

export interface IconTextProps extends OrbidiTextInputProps {
  icon: string;
  name: string;
  control: Control<any>;
  isEnabled?: boolean;
  helpText?: BriefHelpText;
}

const IconText: React.FC<IconTextProps> = ({
  icon,
  value,
  onChangeText,
  isEnabled = true,
  helpText,
  inputRef,
  ...props
}) => {
  const localRef = useRef<NativeTextInput>(null);
  const ref = inputRef || localRef;

  const bgColor = !isEnabled ? 'bg-tagNeutralBg' : 'bg-white';

  const handleClear = () => {
    if (onChangeText) {
      onChangeText('');
    }
  };

  useEffect(() => {
    if (!isEnabled) {
      handleClear();
    }
  }, [isEnabled]);

  if (!isEnabled && helpText) {
    return (
      <AlertBox
        showIcon
        iconPosition={'start'}
        containerStyle={tw`w-full bg-translucentWhite border-0`}
        show
        title={helpText.title}
        type={helpText.type}
        message={helpText.description}
      />
    );
  }

  if (!isEnabled && !helpText) {
    return null;
  }

  return (
    <OrbidiTextInput
      {...props}
      value={value}
      onChangeText={onChangeText}
      inputRef={ref}
      disabled={!isEnabled}
      startChild={
        <View style={tw`pl-1 pr-2 justify-center items-center`}>
          <Image
            source={{uri: icon}}
            style={tw`w-6 h-6 rounded`}
            resizeMode="contain"
          />
        </View>
      }
      endChild={
        value ? (
          <TouchableOpacity
            onPress={handleClear}
            style={tw`pr-3 pl-2 justify-center items-center`}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
            <Icon
              source="close"
              size={20}
              color={tw.color('text-textSub') || '#A0A0A0'}
            />
          </TouchableOpacity>
        ) : null
      }
      textInputContentStyle={tw`pl-0 text-black`}
      containerStyle={tw`min-h-12 ${bgColor}`}
    />
  );
};

export default IconText;
