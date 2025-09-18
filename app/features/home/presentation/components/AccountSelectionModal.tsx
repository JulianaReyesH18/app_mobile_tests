import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import React from 'react';
import {FlatList, Modal, TouchableOpacity, View} from 'react-native';
import tw from 'styles';
import {useHomeStore} from '../../stores/homeStore';
import AccountItem from './AccountItem';

const AccountSelectionModal: React.FC = () => {
  const {user} = useUserStore();
  const {isMenuVisible, setIsMenuVisible, modalPosition} = useHomeStore();

  const toggleMenu = () => {
    setIsMenuVisible(false);
  };

  const userCompanies = user?.accounts || [];

  return (
    <Modal
      visible={isMenuVisible}
      transparent={true}
      onRequestClose={toggleMenu}>
      <TouchableOpacity style={tw`flex-1`} onPress={toggleMenu}>
        <View
          style={[
            tw`rounded-lg p-4 mt-[${modalPosition.top}px] ml-[${modalPosition.left}px] bg-white w-[${modalPosition.width}px] border border-unselectedDot`,
          ]}>
          <FlatList
            data={userCompanies}
            renderItem={({item}) => <AccountItem accountEntity={item} />}
            keyExtractor={item => item.uuid}
            ItemSeparatorComponent={() => (
              <View style={tw`border-b border-unselectedDot`} />
            )}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default AccountSelectionModal;
