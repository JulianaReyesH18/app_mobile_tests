import React from 'react';
import {TouchableOpacity, View, Image} from 'react-native';
import tw from 'styles';
import MessageDetail from '@app/common/components/MessageDetail';
import {useTranslation} from 'react-i18next';
import LinkinUtils from '@app/common/utils/LinkinUtils';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

function ButtonSupport({supportNumber}: {supportNumber: string}) {
  const {t} = useTranslation();
  const {selectedAccount} = useAccountStore();

  let avatarSrc;
  const source = avatarSrc
    ? {uri: avatarSrc}
    : require('@assets/images/default_agent.png');

  return (
    <View style={tw`absolute bottom-0 right-0  p-4 `}>
      <TouchableOpacity
        onPress={() => {
          LinkinUtils.openAgentWhatsappChatCustom(
            supportNumber,
            `${
              t('yourServices.section.button.messageDefaultSupport') +
              selectedAccount?.uuid
            }`,
          );
        }}
        style={tw`w-15.5 h-13 px-3.5 py-2.5 relative rounded-full border border-lightGrayBorderColor bg-background shadow-sm justify-center items-center`}>
        <View style={tw`rounded-full border border-lightGrayBorderColor`}>
          <Image
            source={source}
            style={tw`w-8 h-8 rounded-full`}
            resizeMode="cover"
          />
        </View>
        <View style={tw`absolute top-2 right-1.5 bg-white`}>
          <MessageDetail />
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default ButtonSupport;
