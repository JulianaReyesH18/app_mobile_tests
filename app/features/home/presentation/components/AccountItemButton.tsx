import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';

interface AccountItemButtonProps {
  onPress: () => void;
  label: string;
  icon: string;
}

const AccountItemButton = ({label, onPress}: AccountItemButtonProps) => {
  return (
    <View>
      <View style={tw`border-b border-unselectedDot my-4`} />
      <TouchableOpacity onPress={onPress}>
        <View style={tw`flex-row items-center`}>
          <View
            style={tw`w-42px h-42px m-auto rounded-full bg-translucentWhite items-center justify-center`}>
            <Icon source="logout" size={24} color={tw.color('primaryBase')} />
          </View>
          <View style={tw`ml-4 flex-1 justify-center`}>
            <OrbidiText
              style={tw`text-center text-16px font-bold text-left text-primaryBase`}
              text={label}
            />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default AccountItemButton;
