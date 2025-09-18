import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Pressable, View} from 'react-native';
import tw from 'styles';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import ExpirationTag from './ExpirationTag';

interface ExpirationCounterProps {
  expirationDate: Date;
  onClose: () => void;
  onPress: () => void;
}

const ExpirationCounter = ({
  expirationDate,
  onPress,
}: ExpirationCounterProps) => {
  const {t} = useTranslation();

  const {isNextToExpire} =
    ProposalUtils.getProposalRemainingTime(expirationDate);

  if (!isNextToExpire) {
    return null;
  }

  return (
    <Pressable style={tw`mx-auto px-8 mt-3`} onPress={onPress}>
      <View style={tw`flex-col justify-center items-center`}>
        <View style={tw`flex-row items-center`}>
          <OrbidiText
            text={t('proposals.timeToExpire.remainingTimeLabel')}
            style={tw`text-stateError text-3`}
          />
        </View>
        <ExpirationTag expirationDate={expirationDate} />
      </View>
    </Pressable>
  );
};

export default ExpirationCounter;
