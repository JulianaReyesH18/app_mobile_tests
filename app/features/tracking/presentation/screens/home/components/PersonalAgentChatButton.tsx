import {View, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import tw from 'styles';

import MessageDetail from '@app/common/components/MessageDetail';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

interface PersonalAgentChatButtonProps {
  onPress?: () => void;
}

const PersonalAgentChatButton = ({onPress}: PersonalAgentChatButtonProps) => {
  const {supportAgent} = useAccountStore();

  if (!supportAgent) return null;

  const {imageUrl} = supportAgent;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={tw`w-15.5 h-13 px-3.5 py-2.5 relative rounded-full border border-lightGrayBorderColor bg-background shadow-sm justify-center items-center`}>
      <View style={tw`rounded-full border border-lightGrayBorderColor`}>
        <Image
          source={{uri: imageUrl}}
          style={tw`w-8 h-8 rounded-full`}
          resizeMode="cover"
        />
      </View>
      <View style={tw`absolute top-2 right-1.5 bg-white`}>
        <MessageDetail />
      </View>
    </TouchableOpacity>
  );
};

export default PersonalAgentChatButton;
