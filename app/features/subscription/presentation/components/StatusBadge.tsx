import {View} from 'react-native';
import React from 'react';
import ClockIcon from '@app/common/components/icons/ClockIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {SubscriptionStatus} from '../../domain/entities/subscription';

interface StatusBadgeProps {
  status: SubscriptionStatus;
}

const StatusBadge = ({status}: StatusBadgeProps) => {
  const {t} = useTranslation();
  if (status === SubscriptionStatus.pending_cancellation)
    return (
      <View
        style={tw`bg-lightAmber justify-center items-center px-2 rounded-[4px] flex-row gap-1`}>
        <ClockIcon fill={tw.color('orange600')} width={16} height={16} />
        <OrbidiText
          style={tw`text-orange600 font-700 text-[10px] uppercase`}
          text={t(
            `yourServices.subscriptionStatusLabel.${SubscriptionStatus.pending_cancellation}` as const,
          )}
        />
      </View>
    );
  return null;
};

export default StatusBadge;
