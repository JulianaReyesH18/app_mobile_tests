import React from 'react';
import tw from 'styles';

import OrbidiText from '@app/common/components/OrbidiText';
import {TouchableButton} from '@common/components/buttons/TouchableButton';

interface InformationButtonProps {
  btnText: string;
  textColor?: string;
  borderColor?: string;
  backgroundColor?: string;
  disabled?: boolean;
  onPress?: () => void;
  children?: React.ReactNode;
  fixWidth?: string;
}

const InformationButton = ({
  btnText,
  textColor = '',
  borderColor = '',
  backgroundColor = '',
  disabled = false,
  onPress,
  children,
  fixWidth = '',
}: InformationButtonProps) => {
  return (
    <TouchableButton
      style={tw`flex-row items-center ${
        !borderColor ? borderColor : `border-${borderColor} border`
      } rounded-5 p-1 px-3 ${
        !backgroundColor ? backgroundColor : `bg-${backgroundColor}`
      }`}
      onPress={() => onPress && onPress()}
      disabled={disabled}>
      {children}
      <OrbidiText
        text={btnText}
        style={tw`text-14px font-geistSemiBold ${
          children !== undefined ? 'ml-2' : ''
        } ${!textColor ? textColor : `text-${textColor}`} ${fixWidth} ${
          !fixWidth.length ? '' : 'leading-4'
        }`}
        adjustsFontSizeToFit
      />
    </TouchableButton>
  );
};

export {InformationButton};
