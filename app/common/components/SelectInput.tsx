import ChevronDownIcon from '@app/common/components/icons/ChevronDownIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import {useEffect, useRef, useState} from 'react';
import {FlatList, Modal, Pressable, View} from 'react-native';
import tw from 'styles';

const SELECT_STYLES = {
  default: 'border-textInputBorder',
  focused: 'border-bgInteractive shadow shadow-bgInteractive',
};

type SelectOption = {
  label: string;
  value: string;
};

type SelectInputProps = Readonly<{
  disabled?: boolean;
  value?: string;
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}>;

export default function SelectInput({
  disabled,
  value,
  options,
  label,
  placeholder,
  onChange,
}: SelectInputProps) {
  const [openSelect, setOpenSelect] = useState(false);
  const [modalPosition, setModalPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  const selectRef = useRef<View>(null);

  useEffect(() => {
    if (selectRef.current && openSelect) {
      selectRef.current.measure((x, y, width, height, pageX, pageY) => {
        setModalPosition({
          top: pageY + height + 8,
          left: pageX,
          width: width,
        });
      });
    }
  }, [openSelect]);

  const bgColor = disabled ? 'bg-tagNeutralBg' : 'bg-white';
  const textColor =
    !value || disabled ? 'text-textInputPlaceholderTextColor' : '';

  const handleOpenSelect = () => {
    if (disabled) {
      return;
    }
    setOpenSelect(true);
  };

  const handleCloseSelect = () => setOpenSelect(false);

  return (
    <>
      {!!label && (
        <OrbidiText
          text={label}
          style={tw`text-3.5 font-geistMedium leading-5 mb-3`}
        />
      )}
      <Pressable ref={selectRef} style={tw`mb-6`} onPress={handleOpenSelect}>
        <View
          style={tw`flex flex-row items-center ${bgColor} border ${
            openSelect ? SELECT_STYLES.focused : SELECT_STYLES.default
          } rounded-md px-3 py-2.5 overflow-hidden h-12`}>
          <OrbidiText
            style={tw`${textColor} text-3.5 flex-1`}
            text={value ?? placeholder ?? ''}
          />
          <ChevronDownIcon />
        </View>
      </Pressable>
      <Modal
        visible={openSelect}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCloseSelect}>
        <Pressable
          onPress={handleCloseSelect}
          style={tw`flex-1 items-center bg-black bg-opacity-0`}>
          <View
            style={tw`bg-white rounded-lg px-1.5 py-3 w-${modalPosition.width}px mt-[${modalPosition.top}px] border border-textInputBorder`}>
            <FlatList
              data={options}
              keyExtractor={(item, index) => `${item}-${index}`}
              renderItem={({item}) => {
                const isSelected = value === item.value;
                return (
                  <Pressable
                    style={tw`flex-row items-center w-full py-3 px-2.5 text-left ${
                      isSelected ? 'bg-selectedOption' : ''
                    } rounded-1.5`}
                    onPress={() => {
                      onChange?.(item.value);
                      setOpenSelect(false);
                    }}>
                    <OrbidiText
                      text={item.label}
                      style={tw`text-4 leading-4 h-4`}
                    />
                  </Pressable>
                );
              }}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}
