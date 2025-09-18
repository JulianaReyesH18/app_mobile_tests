import OrbidiText from '@app/common/components/OrbidiText';
import React, {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import {TouchableOpacity} from 'react-native';
import {TEST_IDS} from '@app/common/constants/testIds';

interface UndoButtonProps {
  onPress: () => void;
  proposal?: any;
}

const UndoButton = ({onPress}: UndoButtonProps) => {
  const {t} = useTranslation();
  const isPressedRef = useRef(false);

  const handlePress = () => {
    if (!isPressedRef.current) {
      isPressedRef.current = true;
      onPress();
    }
  };

  return (
    <TouchableOpacity
      testID={TEST_IDS.UNDO_BUTTON}
      style={tw`justify-center items-center w-auto h-6`}
      onPress={handlePress}>
      <OrbidiText text={t('common.undo')} style={tw`text-xs`} />
    </TouchableOpacity>
  );
};

export default UndoButton;
