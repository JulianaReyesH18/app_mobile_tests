import React from 'react';
import {Image, Text, View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import DateTimeUtils from '@app/common/utils/DateTimeUtils.ts';
import CommentToneTag from '../CommentToneTag/CommentToneTag';

const CommentReceivedPlatform = ({
  account_image,
  comment,
  created_at,
  rating,
}: {
  account_image: string;
  rating: number;
  comment: string;
  created_at: string;
}) => {
  if (!comment) return null;

  return (
    <View style={tw`flex-row py-6 gap-4`}>
      <View>
        <Image
          style={tw`w-10 h-10 rounded-full`}
          source={{
            uri: account_image,
          }}
        />
      </View>
      <View>
        <View style={tw`bg-titlePrimary rounded-2 py-3 px-4 shadow-md`}>
          <View style={tw`flex-row items-center`}>
            {rating > 0 &&
              Array.from({length: rating}, (_, index) => (
                <Icon
                  key={index}
                  source="star"
                  size={16}
                  color={tw.color('rating')}
                />
              ))}
          </View>
          <View style={tw`w-62 py-1`}>
            <Text
              style={tw`text-3 font-geistMedium leading-5 text-3.5 text-white`}>
              {comment}
            </Text>
          </View>
          <View style={tw`flex-row items-center justify-between`}>
            <CommentToneTag rating={rating} />
          </View>
        </View>

        <View style={tw`flex-row justify-end pt-0.5`}>
          <Text
            style={tw`text-3 font-geistMedium leading-4 text-gray capitalize`}>
            {DateTimeUtils.formatDateTime(created_at, {
              day: 'numeric',
              month: 'short',
            })}
          </Text>
        </View>
      </View>
    </View>
  );
};

export {CommentReceivedPlatform};
