import React from 'react';
import {Image, Text, View} from 'react-native';
import tw from 'styles';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';

const CommentResponsePlatform = ({
  client_reply,
  updated_at,
  profile_image,
}: {
  updated_at: string;
  client_reply: string;
  profile_image: string;
}) => {
  if (!client_reply) return null;

  return (
    <View
      style={tw`flex-row justify-end gap-4
  `}>
      <View>
        <View
          style={tw`bg-white rounded-2 py-3 px-4 w-62
            border border-tagNeutralBorder border-t-0 border-l-0 border-r-2 border-b-2
        `}>
          <Text
            style={tw`text-3 font-geistMedium leading-5 text-3.5 text-black `}>
            {client_reply}
          </Text>
        </View>
        <View style={tw`flex-row justify-end pt-0.5`}>
          <Text
            style={tw`text-3 font-geistMedium leading-4 text-gray capitalize`}>
            {updated_at
              ? DateTimeUtils.formatDateTime(updated_at, {
                  day: 'numeric',
                  month: 'short',
                })
              : ''}{' '}
          </Text>
        </View>
      </View>
      <View style={tw``}>
        <Image
          style={tw`w-10 h-10 rounded-full `}
          source={{
            uri: profile_image,
          }}
        />
      </View>
    </View>
  );
};

export {CommentResponsePlatform};
