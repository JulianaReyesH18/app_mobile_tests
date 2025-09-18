import {View} from 'react-native';
import React from 'react';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import tw from 'styles';
import {
  screenWidth,
  widthWithPadding,
} from '@app/common/constants/deviceConstants';
import SendMessageIcon from '@app/common/components/icons/SendMessageIcon';
import AlternativeButton from '../ProposalCard/AlternativeButton';

interface FeedbackInput {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSendFeedback: () => void;
  disabled?: boolean;
}

const FeedbackInput = ({
  value,
  placeholder,
  onSendFeedback,
  onChangeText,
  disabled = false,
}: FeedbackInput) => {
  const sendMessageIconColor = tw.color('white');
  const paddingX = (screenWidth - widthWithPadding) / 2;
  return (
    <View style={tw`flex-row items-center px-${paddingX}px gap-2`}>
      <OrbidiTextInput
        containerStyle={tw`flex-1`}
        placeholder={placeholder ?? 'Escribe tus comentarios aquí'}
        contentStyle={tw`p-0 m-0 justify-center items-center pt-2`}
        value={value}
        onChangeText={onChangeText}
        style={tw`text-sm h-10 w-full`}
        textAlign="center"
        textAlignVertical="center"
        multiline={true}
        disabled={disabled}
      />
      <AlternativeButton
        pressableStyle={tw`rounded-md h-11`}
        linearGradientStyle={tw`rounded-md h-11`}
        content={
          <View style={tw`items-center justify-center`}>
            <SendMessageIcon color={sendMessageIconColor} />
          </View>
        }
        onPress={onSendFeedback}
      />
    </View>
  );
};

export default FeedbackInput;
