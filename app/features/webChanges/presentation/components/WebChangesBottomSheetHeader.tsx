import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import SafePressable from '@app/common/components/SafePressable';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import {Divider} from 'react-native-paper';

interface WebChangesBottomSheetHeaderProps {
  title: string;
  icon?: React.ReactNode;
  onClose: () => void;
}

export default function WebChangesBottomSheetHeader({
  title,
  icon,
  onClose,
}: WebChangesBottomSheetHeaderProps) {
  return (
    <>
      <View style={tw`flex flex-row justify-between pt-6 px-8`}>
        <View style={tw`flex flex-row gap-2 items-center`}>
          {icon}
          <OrbidiText
            text={title}
            style={tw`text-xl font-geistMedium text-textPrimary`}
          />
        </View>
        <SafePressable
          style={tw`items-center justify-center`}
          onPress={onClose}>
          <CloseIcon fill={tw.color('black')} width={24} height={24} />
        </SafePressable>
      </View>
      <Divider style={tw`my-4`} />
    </>
  );
}
