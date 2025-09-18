import {Image, TouchableOpacity} from 'react-native';
import tw from 'styles';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';

interface AccountLogoProps {
  onPress?: () => void;
  size?: number;
}

export default function AccountLogo({onPress, size = 50}: AccountLogoProps) {
  const {user} = useMyData();
  const {selectedAccountUuid} = useSelectedAccount();
  const selectedAccount = user?.accounts.find(
    account => account.uuid === selectedAccountUuid,
  );

  return (
    <TouchableOpacity onPress={onPress}>
      <Image
        style={tw`w-[${size}px] h-[${size}px] rounded-full`}
        source={{uri: selectedAccount?.logoUrl || ORBIDI_ISOTYTPE_URL}}
      />
    </TouchableOpacity>
  );
}
