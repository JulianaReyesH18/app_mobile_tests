import React from 'react';
import {Image, View} from 'react-native';
import tw from 'styles';
import {isImageProfile} from '@app/common/utils/IsImageProfile';
import {
  CommentPlatformEntity,
  CommentPlatformStatusEnum,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import CommentToneTag from '../CommentToneTag/CommentToneTag';
import OrbidiText from '@app/common/components/OrbidiText';

const SocialLeftListInformation = ({
  comment,
}: {
  comment: CommentPlatformEntity;
}) => {
  return (
    <View style={tw`flex-row items-center`}>
      <View style={tw`pr-3`}>
        <Image
          style={tw`w-10 h-10 rounded-full`}
          source={{
            uri: isImageProfile(comment.account_image),
          }}
        />
      </View>
      <View style={tw`flex-col justify-between`}>
        <View style={tw`max-w-48 flex-row items-center gap-2`}>
          <OrbidiText
            style={tw`text-black font-geistSemiBold text-3 capitalize leading-7`}
            text={comment.comment_user_name}
            numberOfLines={1}
          />
          <CommentToneTag rating={comment.rating} />
        </View>
        <View style={tw`flex-row items-center w-52`}>
          <OrbidiText
            style={tw`leading-4 text-3 
                                
                                ${
                                  comment.status ===
                                  CommentPlatformStatusEnum.UNREAD
                                    ? 'font-geistMedium text-black'
                                    : ''
                                }
    
                                ${
                                  comment.status ===
                                  CommentPlatformStatusEnum.READ
                                    ? 'font-geistMedium text-black'
                                    : ''
                                }

                                ${
                                  comment.status ===
                                  CommentPlatformStatusEnum.ANSWERED
                                    ? 'font-geistMedium text-textSoft'
                                    : ''
                                }
    
                                `}
            numberOfLines={2}
            ellipsizeMode="tail"
            text={comment.comment}
          />
        </View>
      </View>
    </View>
  );
};

export {SocialLeftListInformation};
