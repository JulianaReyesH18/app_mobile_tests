import OrbidiText from '@app/common/components/OrbidiText';
import NumberUtils from '@app/common/utils/NumberUtils';
import React from 'react';
import {View, Text} from 'react-native';
import tw from 'styles';
import StatusBadge from './StatusBadge';
import {
  SubscriptionFrequency,
  SubscriptionStatus,
} from '../../domain/entities/subscription';
import {useTranslation} from 'react-i18next';

type PricingCardProps = {
  planName: string;
  price: number;
  status: SubscriptionStatus;
  frequency: SubscriptionFrequency;
  textColor?: string;
};

const PricingCard = ({
  planName,
  price,
  frequency,
  status,
}: PricingCardProps) => {
  const {value: formattedPrice} = NumberUtils.formatCurrency(price ?? 0);
  const {t} = useTranslation();
  const isPendingCancellation = status === 'pending_cancellation';
  return (
    <View>
      <View
        style={tw`bg-lightBlue50 rounded-t-2xl px-4 py-3 ${
          isPendingCancellation ? 'flex-row justify-between' : ''
        }`}>
        <OrbidiText style={tw`text-xl font-bold`} text={planName} />
        <StatusBadge status={status} />
      </View>

      <View style={tw`bg-white rounded-b-2xl px-6 py-4`}>
        <View style={tw`flex-row items-end `}>
          <Text style={tw`text-black text-3xl font-bold`}>
            {formattedPrice}
          </Text>
          {frequency && (
            <OrbidiText
              text={`/${t(
                `yourServices.subscriptionFrequencyLabel.${frequency}`,
              )}`}
              style={tw`text-gray text-lg ml-1 mb-1 text-textSecondaryGray top-1 font-500`}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default PricingCard;
