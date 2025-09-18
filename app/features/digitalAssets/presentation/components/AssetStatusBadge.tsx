import {View, Image} from 'react-native';
import tw from 'styles';
import {AssetStatus} from '../../domain/entities';
import OrbidiText from '@app/common/components/OrbidiText';

interface AssetStatusBadgeProps {
  status: AssetStatus;
}

const AssetStatusBadgeLabel = {
  [AssetStatus.ACTIVE]: 'Activado',
  [AssetStatus.INACTIVE]: 'Desactivado',
  [AssetStatus.CONNECTED]: 'Conectado',
  [AssetStatus.DISCONNECTED]: 'Desconectado',
};

export default function AssetStatusBadge({status}: AssetStatusBadgeProps) {
  return (
    <View
      style={tw`flex-row items-center py-1.5 px-2 gap-1 bg-stateSuccess rounded-full`}>
      <Image
        source={require('assets/icons/tick-circle-white.png')}
        style={tw`w-5 h-5`}
      />
      <OrbidiText
        text={AssetStatusBadgeLabel[status]}
        style={tw`font-geistMedium text-sm text-white`}
      />
    </View>
  );
}
