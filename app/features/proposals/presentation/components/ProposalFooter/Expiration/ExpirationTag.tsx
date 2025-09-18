import ChronometerRunIcon from '@app/common/components/icons/ChronometerRunIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {View} from 'react-native';
import tw from 'styles';

interface ExpirationTagProps {
  expirationDate: Date;
  containerStyle?: string;
  textStyle?: string;
  variant?: 'default' | 'icon';
}

export default function ExpirationTag({
  expirationDate,
  containerStyle,
  textStyle,
  variant = 'default',
}: Readonly<ExpirationTagProps>) {
  const {remainingTime} =
    ProposalUtils.getProposalRemainingTime(expirationDate);

  const showOnlyIcon = variant === 'icon';

  return (
    <View
      style={tw`flex-row items-center gap-1 rounded-3 bg-lightRedBackground px-4 py-1 ${
        containerStyle ?? ''
      }`}>
      <ChronometerRunIcon stroke={tw.color('stateError')} />
      {!showOnlyIcon && (
        <OrbidiText
          text={remainingTime}
          style={tw`text-stateError text-3.75 font-geistMedium ${
            textStyle ?? ''
          }`}
        />
      )}
    </View>
  );
}
