import React from 'react';
import {Modal, Pressable, View} from 'react-native';
import tw from 'styles';
import {GallerySelectedMedia} from '../../domain/entities/GalleryEntities';
import SelectFilesMenuContent from './SelectFilesMenuContent';

interface SelectFilesMenuProps {
  isVisible: boolean;
  setIsVisible: (visible: boolean) => void;
  onFilesSelected: (files: GallerySelectedMedia[]) => void;
  position: {
    bottom: number;
    left: number;
    width: number;
  };
}

export default function SelectFilesMenu({
  isVisible,
  setIsVisible,
  onFilesSelected,
  position,
}: SelectFilesMenuProps) {
  const handleMenuDismiss = () => {
    setIsVisible(false);
  };

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleMenuDismiss}>
      <Pressable style={tw`flex-1 bg-transparent`} onPress={handleMenuDismiss}>
        <View
          style={[
            tw`absolute flex-row justify-center items-center bottom-[${position.bottom}px] left-0 right-0 mb-4`,
          ]}>
          <SelectFilesMenuContent
            setIsVisible={setIsVisible}
            onFilesSelected={onFilesSelected}
          />
        </View>
      </Pressable>
    </Modal>
  );
}
