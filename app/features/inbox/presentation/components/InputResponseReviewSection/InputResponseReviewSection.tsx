import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import SendMessageIcon from '@app/common/components/icons/SendMessageIcon';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import AlternativeButton from '@app/features/proposals/presentation/components/ProposalCard/AlternativeButton';

const InputResponseReviewSection = ({
  handlePressInput,
  valueInput,
  handlePressResponse,
  client_reply,
  isPending,
}: {
  handlePressInput: (value: string) => void;
  handlePressResponse: () => void;
  client_reply: string;
  valueInput: string;
  isPending: boolean;
}) => {
  return (
    <View
      style={tw`px-6 flex-row gap-3 bg-white py-2.5
          border-t border-lightGrayBorderColor
      `}>
      <NewResponseReviewInput
        handlePressInput={handlePressInput}
        valueInput={valueInput}
        client_reply={client_reply}
      />

      <View style={tw`mb-0.25`}>
        <AlternativeButton
          pressableStyle={tw`rounded-md h-10`}
          linearGradientStyle={tw`rounded-md h-10`}
          content={
            <View style={tw`items-center justify-center`}>
              <SendMessageIcon />
            </View>
          }
          onPress={() => {
            handlePressResponse();
          }}
          loading={isPending}
        />
      </View>
    </View>
  );
};

const NewResponseReviewInput = ({
  client_reply,
  handlePressInput,
  valueInput,
}: {
  handlePressInput: (value: string) => void;
  valueInput: string;
  client_reply: string;
}) => {
  const {t} = useTranslation();

  return (
    <View style={tw`flex-1`}>
      <OrbidiTextInput
        textInputContentStyle={tw`
          font-geistRegular text-3.5 bg-textInputBackground
        `}
        placeholder={!client_reply ? t('inbox.responseReview') : ''}
        editable={true}
        disabled={!!client_reply}
        value={!client_reply ? valueInput : ''}
        containerStyle={tw`pl-0 py-0`}
        onChangeText={handlePressInput}
        multiline={true}
        style={tw`max-h-[98px] w-full leading-3.5`}
        mode="flat"
        underlineStyle={tw`hidden`}
      />
    </View>
  );
};

export {InputResponseReviewSection};
