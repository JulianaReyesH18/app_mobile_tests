import React from 'react';
import {View} from 'react-native';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import {style} from 'twrnc';
import {useHistoricalScoringStore} from '@app/features/competitors/presentation/stores/useHistoricalScoringStore';
import {DataType} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';

interface CustomLabelProps {
  currentValue: string;
  previousVal: string;
  color: string;
  isFirst: boolean;
  isLast: boolean;
  sufix?: string;
  canShowPlusSign?: boolean;
}

const CustomLabel: React.FC<CustomLabelProps> = ({
  currentValue,
  previousVal,
  color,
  isFirst,
  sufix,
  canShowPlusSign,
}) => {
  const {metric} = useHistoricalScoringStore();

  const margin = LABEL_MARGIN[metric];
  const marginStyle = isFirst ? tw`ml-10` : tw`-ml-${margin}`;
  const valueDifference = parseFloat(currentValue) - parseFloat(previousVal);

  const getIcon = () => {
    if (metric === 'evolution') {
      const isNegative = parseFloat(currentValue) < 0;
      const icon = isNegative ? '▼' : '▲';
      const iconColor = isNegative ? 'stateError' : 'stateSuccess';
      const plusPrefix = isNegative ? '' : '+';

      return {icon, iconColor, plusPrefix};
    } else {
      const hasGrown = valueDifference >= 0;
      return {
        icon: hasGrown ? '▲' : '▼',
        iconColor: hasGrown ? 'stateSuccess' : 'stateError',
        plusPrefix: hasGrown && canShowPlusSign ? '+' : '',
      };
    }
  };

  const {icon, iconColor, plusPrefix} = getIcon();
  const showTrendIcon = metric === 'evolution' || !isFirst;

  return (
    <View style={[marginStyle]}>
      <View
        style={[
          tw`flex-row bg-white py-1 px-2 rounded-full items-center justify-center gap-1 shadow-lg`,
          style({borderColor: color, borderWidth: 1}),
        ]}>
        {showTrendIcon && icon && (
          <OrbidiText
            text={icon}
            style={tw`text-xs font-geistSemiBold text-${iconColor}`}
          />
        )}
        <OrbidiText text={`${plusPrefix}${currentValue}`} style={tw`text-xs`} />
        {sufix && <OrbidiText text={sufix} style={tw`text-xs`} />}
      </View>
    </View>
  );
};

export default CustomLabel;

const LABEL_MARGIN: {[x in DataType]: number} = {
  evolution: 14,
  ratings: 14,
  scoring: 10,
};
