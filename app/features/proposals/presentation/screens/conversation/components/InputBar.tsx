import React from 'react';
import {TouchableOpacity, View} from 'react-native';

import PlusIcon from '@app/common/components/icons/PlusIcon';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {t} from 'i18next';
import tw from 'styles';
import RecordManager from '@app/features/proposals/presentation/components/AudioRecorder/RecordManager';
import {SelectedMedia} from './PreviewList/types';
import useSendFeedbackMessage from '../../../hooks/useSendFeedbackMessage';

interface InputBarProps {
  onSendPress: () => void;
  onChangeText: (value: string) => void;
  onPressAddMedia: () => void;
  inputValue: string;
  disableInput: boolean;
  disableSendMessage: boolean;
  isLoading: boolean;
  onFinishRecording: (attachment: SelectedMedia) => void;
}

const InputBar = ({
  inputValue,
  disableInput,
  disableSendMessage,
  onChangeText,
  onSendPress,
  onPressAddMedia,
  isLoading,
  onFinishRecording,
}: InputBarProps) => {
  const {clearAttachments} = useSendFeedbackMessage();
  const placeholderTextColor = tw.color('textInputPlaceholderTextColor');

  const placeholder = t('proposals.conversation.messagePlaceholder');

  const handleFinishRecording = (path: string) => {
    const fileNameWithExtension = path.split('/').pop() || '';
    const [name, fileExtension] = fileNameWithExtension.split('.');

    onFinishRecording({
      fileExtension,
      filePath: path,
      name,
    });
  };

  if (disableInput) {
    return null;
  }

  return (
    <View
      style={tw`flex flex-row py-3 px-4 w-full bg-white border border-lightGrayBorderColor border-white`}>
      <RecordManager
        onDeleteRecording={clearAttachments}
        disableSendMessage={disableSendMessage}
        enableRecording={!inputValue}
        onSubmit={onSendPress}
        onRecordingStop={handleFinishRecording}
        isLoading={isLoading}>
        <TouchableOpacity
          onPress={onPressAddMedia}
          style={tw`items-center justify-center mr-3`}>
          <PlusIcon />
        </TouchableOpacity>
        <OrbidiTextInput
          textInputContentStyle={tw`
          font-geistRegular text-3.5 bg-textInputBackground 
        `}
          placeholder={placeholder}
          editable={true}
          disabled={disableInput}
          value={inputValue}
          containerStyle={tw`flex flex-1 pl-0 py-0 rounded-2xl`}
          onChangeText={onChangeText}
          multiline
          style={tw`max-h-[${inputValue ? '98px' : '40px'}] flex-1`}
          mode="flat"
          underlineStyle={tw`hidden`}
          placeholderTextColor={placeholderTextColor}
        />
      </RecordManager>
    </View>
  );
};

export default InputBar;
