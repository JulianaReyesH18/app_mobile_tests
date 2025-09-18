import React from 'react';
import {Text} from 'react-native';
import tw from 'styles';
import {getCommentToneStyle, getCommentToneText} from './helpers';

interface CommentToneTagProps {
  rating: number;
}

export default function CommentToneTag({
  rating,
}: Readonly<CommentToneTagProps>) {
  const statusStyle = getCommentToneStyle(rating);
  const label = getCommentToneText(rating);

  return (
    <Text
      style={tw`overflow-hidden text-2.5 font-geistMedium px-1.5 py-0.5 rounded-2
      ${statusStyle}
    `}
      numberOfLines={1}
      ellipsizeMode="tail">
      {label}
    </Text>
  );
}
