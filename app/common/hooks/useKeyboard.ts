import {useState, useEffect} from 'react';
import {Keyboard, Platform} from 'react-native';

interface UseKeyboardProps {
  onKeyboardDidHide?: () => void;
}
export const useKeyboard = ({onKeyboardDidHide}: UseKeyboardProps) => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => setIsKeyboardVisible(true),
    );

    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
        onKeyboardDidHide && onKeyboardDidHide();
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [onKeyboardDidHide]);

  return {Keyboard, isKeyboardVisible};
};
