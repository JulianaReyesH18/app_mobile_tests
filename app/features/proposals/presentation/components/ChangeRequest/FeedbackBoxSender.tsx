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
import {useTranslation} from 'react-i18next';

interface FeedbackBoxSenderProps {
  placeholder?: string;
  feedbackText: string;
  onSendFeedback: (feedback: string) => void;
  onChangeFeedbackText: (feedback: string) => void;
}

const FeedbackBoxSender = ({
  placeholder,
  onSendFeedback,
  feedbackText,
  onChangeFeedbackText,
}: FeedbackBoxSenderProps) => {
  const sendMessageIconColor = tw.color('white');
  const paddingX = (screenWidth - widthWithPadding) / 2;
  const {t} = useTranslation();

  return (
    <View
      style={tw`flex-row items-center px-${paddingX}px gap-2 justify-center h-11`}>
      <OrbidiTextInput
        containerStyle={tw`flex-1`}
        placeholder={
          placeholder ??
          t('proposals.changeProposal.changeDescriptionTextInputPlaceholder')
        }
        contentStyle={tw`p-0 m-0 justify-center items-center pt-2 bg-textInputBackground`}
        value={feedbackText}
        onChangeText={text => onChangeFeedbackText(text)}
        style={tw`text-sm h-10 w-full`}
        textAlign="center"
        textAlignVertical="center"
        multiline={true}
      />
      <View style={tw`mb-0.25`}>
        <AlternativeButton
          pressableStyle={tw`rounded-md h-full `}
          linearGradientStyle={tw`rounded-md h-10`}
          content={
            <View style={tw`items-center justify-center`}>
              <SendMessageIcon color={sendMessageIconColor} />
            </View>
          }
          onPress={() => feedbackText && onSendFeedback(feedbackText)}
        />
      </View>
    </View>
  );
};

export default FeedbackBoxSender;
