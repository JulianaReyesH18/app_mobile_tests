import OrbidiText from '@app/common/components/OrbidiText';
import NumberUtils from '@app/common/utils/NumberUtils';
import {View} from 'react-native';
import tw from 'styles';

interface ProjectPriceTagProps {
  price: number | null;
  priceWithoutDiscount: number | null;
}

export default function ProjectPriceTag({
  price,
  priceWithoutDiscount,
}: Readonly<ProjectPriceTagProps>) {
  if (price === null) return null;

  const {withoutCurrency: formattedPrice, symbol} = NumberUtils.formatCurrency(
    price ?? 0,
  );

  const {value: formattedPriceWithoutDiscount} = NumberUtils.formatCurrency(
    priceWithoutDiscount ?? 0,
  );

  const showPriceWithoutDiscount = priceWithoutDiscount !== null;

  return (
    <View style={tw`flex items-start justify-end relative h-10 min-w-10`}>
      <View
        style={tw`bg-stateSuccess items-center justify-center rounded-sm px-2`}>
        <OrbidiText
          style={{
            ...tw`text-5 font-geistBold text-white`,
          }}>
          {formattedPrice}
          <OrbidiText style={tw`text-3 font-geistBold text-white`}>
            {symbol}
          </OrbidiText>
        </OrbidiText>
      </View>
      {showPriceWithoutDiscount && (
        <View
          style={tw`absolute top-1.5 right--1 py-0.5 px-0.5 bg-white border rounded-sm`}>
          <OrbidiText
            style={tw`text-2.5 leading-1 h-2.2 font-geistLight line-through text-textPrimary`}>
            {formattedPriceWithoutDiscount}
          </OrbidiText>
        </View>
      )}
    </View>
  );
}
