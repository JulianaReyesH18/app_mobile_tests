import OrbidiText from '@app/common/components/OrbidiText';
import useLogout from '@app/features/auth/presentation/hooks/useLogout';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import {useHomeStore} from '../../stores/homeStore';

const AddNewAccountButton = () => {
  const {logoutMutation} = useLogout();
  const {setIsMenuVisible} = useHomeStore();

  return (
    <View>
      <View style={tw`border-b border-unselectedDot my-4`} />
      <TouchableOpacity
        onPress={() => {
          setIsMenuVisible(false);
          logoutMutation.mutate();
        }}>
        <View style={tw`flex-row items-center`}>
          <View
            style={tw`w-42px h-42px m-auto rounded-full bg-translucentWhite items-center justify-center`}>
            <Icon source="plus" size={24} color={tw.color('primaryBase')} />
          </View>
          <View style={tw`ml-4 flex-1 justify-center`}>
            <OrbidiText
              text="Añadir nuevo"
              style={tw`text-center text-16px font-bold text-left text-primaryBase`}
            />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default AddNewAccountButton;
