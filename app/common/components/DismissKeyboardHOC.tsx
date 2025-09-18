import React from 'react';
import {TouchableWithoutFeedback, Keyboard} from 'react-native';

type DismissKeyboardHOCProps = {
  children: React.ReactNode;
};

const DismissKeyboardHOC = ({children}: DismissKeyboardHOCProps) => (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    {children}
  </TouchableWithoutFeedback>
);

export default DismissKeyboardHOC;
