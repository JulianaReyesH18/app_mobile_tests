import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import EmptyStateDots from '@app/common/components/icons/EmptyStateDots';
import Inbox from '@app/common/components/icons/Inbox';
import {View} from 'react-native';
import tw from 'styles';

interface EmptyListProps {
  testId: string;
  title?: string;
  description?: string;
}

export default function EmptyList({
  title,
  description,
  testId,
}: EmptyListProps) {
  return (
    <View testID={testId} style={tw`flex-1 items-center bg-white`}>
      <View style={tw`py-12 px-12 items-center gap-4`}>
        <View style={tw`w-41 h-27 mb-4`}>
          <EmptyStateDots />
          <View
            style={[
              tw`mx-auto`,
              {
                transform: [{translateY: -20}],
              },
            ]}>
            <Inbox />
          </View>
        </View>
        <OrbidiText
          text={title}
          style={tw`text-[18px] text-center text-black font-geistSemiBold`}
        />
        <OrbidiText
          text={description}
          style={tw`text-center text-tagNeutralText`}
        />
      </View>
    </View>
  );
}
