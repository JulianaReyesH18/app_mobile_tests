import MessageDetailAlt from '@app/common/components/MessageDetailAlt';
import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {Shadow} from 'react-native-shadow-2';
import tw from 'styles';

interface PersonalAgentBoxProps {
  avatarSrc?: string;
  name: string;
  description: string;
  onPress?: () => void;
}

const PersonalAgentBox = ({
  avatarSrc,
  name,
  description,
  onPress,
}: PersonalAgentBoxProps) => {
  const source = avatarSrc
    ? {uri: avatarSrc}
    : require('@assets/images/default_agent.png');

  return (
    <Shadow>
      <TouchableOpacity
        style={tw`flex-row bg-titlePrimary rounded-lg p-4 w-full shadow items-center justify-center gap-3`}
        onPress={onPress}>
        <Image
          source={source}
          style={tw`w-16 h-16 rounded-full`}
          resizeMode="cover"
        />
        <View style={tw`flex-1 gap-1`}>
          <OrbidiText
            text={name}
            style={tw`font-geistMedium text-4 text-white`}
          />
          <OrbidiText
            text={description}
            style={tw`text-unselectedDot text-xs text-left font-geistMedium`}
          />
        </View>
        <View>
          <MessageDetailAlt height={20} width={20} />
        </View>
      </TouchableOpacity>
    </Shadow>
  );
};

export default PersonalAgentBox;
