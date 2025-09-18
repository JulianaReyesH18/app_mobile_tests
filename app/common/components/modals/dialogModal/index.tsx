import React, {useState} from 'react';
import {Modal, View} from 'react-native';
import tw from 'styles';

interface DialogModalProps {
  children: React.ReactNode;
  animationType?: 'slide' | 'none' | 'fade';
  hasShadow?: boolean;
}

const DialogModal = ({
  children,
  hasShadow = true,
  animationType = 'fade',
}: DialogModalProps) => {
  const [showed, setShowed] = useState(true);

  const hideModalDialog: () => void = () => {
    setShowed(false);
  };

  return (
    <Modal
      animationType={animationType}
      transparent
      visible={showed}
      onRequestClose={hideModalDialog}>
      {hasShadow && (
        <View style={tw`absolute w-full h-full bg-black opacity-50 -z-10`} />
      )}
      {children}
    </Modal>
  );
};

export {DialogModal};
