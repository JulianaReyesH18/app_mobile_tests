import React, {useRef, useState} from 'react';
import {View, DimensionValue} from 'react-native';
import tw from 'styles';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import SafePressable from '@app/common/components/SafePressable';
import PickerEditIcon from '@app/common/components/icons/PickerEditIcon';
import PickerAddIcon from '@app/common/components/icons/PickerAddIcon';
import {BriefColorPickerValues} from '@app/features/brief/domain/entities/brief';
import {ColorPickerBottomSheet} from './ColorPickerBottomSheet';
import {getLuminance, hexToRgb} from './util';

interface ColorPickerProps {
  colors: BriefColorPickerValues[];
  onChange: (text: BriefColorPickerValues[]) => void;
}

const COLS_WIDTHS: DimensionValue[] = ['34%', '23.5%', '19.25%', '13%'];
const ColorPicker = ({colors, onChange}: ColorPickerProps) => {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const [selectedColor, setSelectedColor] = useState<BriefColorPickerValues>({
    id: '',
    value: '',
  });

  const handleOpenPicker = (color: BriefColorPickerValues) => {
    setSelectedColor(color);
    bottomSheetModalRef.current?.present();
  };

  const handleClosePicker = () => {
    bottomSheetModalRef.current?.close();
  };

  const updateColor = (id: string, value: string) => {
    const newColors = colors.map(color =>
      color.id === id ? {...color, value: value} : color,
    );

    onChange(newColors);
  };

  const handleSaveColor = () => {
    const newColors = colors.map(color =>
      color.id === selectedColor.id
        ? {...color, value: selectedColor.value}
        : color,
    );

    onChange(newColors);
    handleClosePicker();
  };

  const handleDeleteColor = () => {
    updateColor(selectedColor.id, '');
    handleClosePicker();
  };

  return (
    <View style={tw`mt-6`}>
      <View style={tw`flex-row justify-between w-full`}>
        {colors?.map((color, index) => {
          const rgb = hexToRgb(color.value);
          const luminance = getLuminance(rgb);
          const isTransparent = color.value === '';
          return (
            <View
              key={color.id}
              style={[
                tw`p-2 rounded-lg h-[190px] justify-center items-center`,
                {
                  width: COLS_WIDTHS[index],
                  backgroundColor: isTransparent
                    ? tw.color('transparent')
                    : color.value,
                  borderWidth: isTransparent ? 1 : 0,
                  borderColor: isTransparent
                    ? tw.color('brief-colorPicker-borderColor')
                    : undefined,
                },
              ]}>
              <SafePressable
                style={tw`justify-center items-center`}
                onPress={() => handleOpenPicker(color)}>
                {!isTransparent ? (
                  <PickerEditIcon
                    color={luminance > 0.7 ? '#9F9F9F' : '#FFFFFF'}
                  />
                ) : (
                  <PickerAddIcon />
                )}
              </SafePressable>
            </View>
          );
        })}
      </View>
      <ColorPickerBottomSheet
        bottomSheetModalRef={bottomSheetModalRef}
        onClose={handleClosePicker}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        onSaveColor={handleSaveColor}
        onDeleteColor={handleDeleteColor}
      />
    </View>
  );
};

export default ColorPicker;
