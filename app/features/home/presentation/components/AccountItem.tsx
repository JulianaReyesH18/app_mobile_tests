import React, {useCallback} from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {Icon} from 'react-native-paper';
import useSaveSelectedAccount from '@app/features/accounts/presentation/hooks/useSaveSelectedAccount';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import {AccountEntity} from '@app/features/accounts/domain/entities/Account';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {useHomeStore} from '@app/features/home/stores/homeStore';
import usePushNotificationActions from '../hooks/usePushNotificationsActions';

type AccountItemProps = {
  accountEntity: AccountEntity;
};

const AccountItem = ({accountEntity}: AccountItemProps) => {
  const {selectedAccountUuid} = useAccountStore();
  const {saveSelectedAccountMutation} = useSaveSelectedAccount();
  const {setIsMenuVisible} = useHomeStore();
  const {subscribeToTopicMutation} = usePushNotificationActions();

  const handleAccountSelection = useCallback(() => {
    setIsMenuVisible(false);

    Promise.all([
      saveSelectedAccountMutation.mutateAsync(accountEntity.uuid),
      subscribeToTopicMutation.mutateAsync({topic: accountEntity.uuid}),
    ]).catch(error => {
      console.error('Error changing account:', error);
    });
  }, [
    accountEntity.uuid,
    saveSelectedAccountMutation,
    subscribeToTopicMutation,
    setIsMenuVisible,
  ]);

  const isSelected = selectedAccountUuid === accountEntity.uuid;

  return (
    <TouchableOpacity onPress={handleAccountSelection} style={tw`py-4`}>
      <View style={tw`flex-row items-center rounded-lg`}>
        <Image
          style={tw`w-[42px] h-[42px] m-auto rounded-full`}
          source={{uri: accountEntity.logoUrl || ORBIDI_ISOTYTPE_URL}}
        />
        <View style={tw`ml-4 flex-1 justify-center`}>
          <OrbidiText
            text={accountEntity.businessName}
            style={tw`text-center text-4 font-bold text-left`}
          />
          <OrbidiText
            text={accountEntity.websiteUrl}
            style={tw`text-center text-3.5 text-left text-textSoft`}
            numberOfLines={1}
          />
        </View>
        <Icon
          source="check"
          size={24}
          color={isSelected ? tw.color('textPrimary') : 'transparent'}
        />
      </View>
    </TouchableOpacity>
  );
};

export default AccountItem;
