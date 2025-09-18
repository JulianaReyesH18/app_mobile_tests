import {useEffect, useState} from 'react';
import {Pressable, View, LayoutChangeEvent} from 'react-native';
import {Menu} from 'react-native-paper';
import {useFormContext} from 'react-hook-form';
import tw from 'styles';
import ChevronDownIcon from '@app/common/components/icons/ChevronDownIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import {useKeyboard} from '@app/common/hooks/useKeyboard';
import {
  BriefOption,
  GroupedBriefOptions,
} from '@app/features/brief/domain/entities/brief';

type SelectInputProps = Readonly<{
  value: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  source_value_field_id?: string;
  onChange?: (value: string) => void;
  options: BriefOption[] | GroupedBriefOptions[];
  isGrouped: boolean;
}>;

export default function SelectInput({
  disabled,
  value,
  options,
  label,
  placeholder,
  onChange,
  source_value_field_id,
  isGrouped,
}: SelectInputProps) {
  const [visible, setVisible] = useState(false);
  const [anchorWidth, setAnchorWidth] = useState(0);
  const {Keyboard, isKeyboardVisible} = useKeyboard({});
  const {getValues} = useFormContext();

  const selected = getValues(source_value_field_id ?? '');

  const flatOptions: BriefOption[] = (() => {
    if (!isGrouped) return options as BriefOption[];

    if (source_value_field_id) {
      return (
        (options as GroupedBriefOptions[]).find(group => group.key === selected)
          ?.values ?? []
      );
    }
    return (options as GroupedBriefOptions[]).flatMap(group => group.values);
  })();

  const openMenu = () => {
    if (disabled) return;

    if (isKeyboardVisible) {
      Keyboard.dismiss();
      setTimeout(() => {
        setVisible(true);
      }, 500);
      return;
    }

    setVisible(true);
  };

  const closeMenu = () => {
    setVisible(false);
  };

  const handleLayout = (event: LayoutChangeEvent) => {
    event.currentTarget.measure((x, y, width) => {
      setAnchorWidth(width);
    });
  };

  const resetOptionsIfInvalid = () => {
    const currentGroup = (options as GroupedBriefOptions[]).find(
      group => group.key === selected,
    );
    const isValueValid = currentGroup?.values.some(opt => opt.value === value);
    if (!isValueValid) {
      onChange?.('');
    }
  };

  useEffect(() => {
    if (isGrouped && source_value_field_id) {
      resetOptionsIfInvalid();
    }
  }, [selected]);

  const bgColor = disabled ? 'bg-tagNeutralBg' : 'bg-white';
  const textColor =
    !value || disabled ? 'text-textInputPlaceholderTextColor' : '';

  return (
    <>
      {!!label && (
        <OrbidiText
          text={label}
          style={tw`text-3.5 font-geistMedium leading-5 mb-3`}
        />
      )}
      <View onLayout={handleLayout}>
        <Menu
          visible={visible}
          onDismiss={closeMenu}
          mode="elevated"
          keyboardShouldPersistTaps
          anchor={
            <Pressable onPress={openMenu}>
              <View
                style={tw`flex flex-row items-center ${bgColor} border border-2 ${
                  visible
                    ? 'border-bgInteractive shadow shadow-bgInteractive'
                    : 'border-textInputBorder'
                } rounded-md px-3 py-2.5 overflow-hidden h-13`}>
                <OrbidiText
                  style={tw`${textColor} text-3.5 flex-1`}
                  text={value?.trim() ? value : placeholder ?? ''}
                />
                <ChevronDownIcon />
              </View>
            </Pressable>
          }
          contentStyle={[
            tw`bg-white rounded-lg border border-graySecondary `,
            {
              width: anchorWidth,
            },
          ]}>
          {flatOptions.map((item, index) => {
            const isSelected = item.value === value;
            return (
              <Pressable
                key={`${item.value}-${index}`}
                onPress={() => {
                  onChange?.(item.value);
                  closeMenu();
                }}
                style={tw`w-full px-3 py-3 ${
                  isSelected ? 'bg-selectedOption' : ''
                }`}>
                <OrbidiText text={item.label} style={tw`text-base text-left`} />
              </Pressable>
            );
          })}
        </Menu>
      </View>
    </>
  );
}
