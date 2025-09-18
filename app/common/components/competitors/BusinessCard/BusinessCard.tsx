import React, {useMemo} from 'react';
import {Icon} from 'react-native-paper';
import {View, Image} from 'react-native';
import tw from 'styles';

import {WeekDiffType} from '@app/features/competitors/domain/entities/competitors';

import OrbidiText from '@app/common/components/OrbidiText';
import StarIcon from '@common/components/icons/StarIcon';
import {DeleteBusinessButton} from '@common/components/competitors/BusinessCard/components/DeleteBusinessButton';

import {useColors} from '@common/hooks/useColors';

interface BusinessCardProps {
  name: string;
  weekDiffType?: WeekDiffType;
  weekDiff?: string;
  score?: string;
  children?: React.ReactNode;
  businessLogo?: string;
  showRating?: boolean;
  rating?: string;
  edit?: boolean;
  onDelete?: () => void;
  hideScore?: boolean;
}

const BusinessCard = ({
  name,
  weekDiffType,
  weekDiff,
  score,
  children,
  businessLogo,
  showRating,
  rating,
  edit = false,
  onDelete,
  hideScore = false,
}: BusinessCardProps) => {
  const {trendColor, trendIconRotation} = useMemo(() => {
    return {
      trendColor:
        weekDiffType === undefined
          ? 'emptyGray'
          : weekDiffType === 'increase'
          ? 'stateSuccess'
          : 'stateError',
      trendIconRotation:
        weekDiffType === 'increase' || weekDiffType === undefined
          ? '0deg'
          : '180deg',
    };
  }, [weekDiffType]);
  const color = useColors({
    num: rating === undefined ? rating : Number(rating),
    isRating: showRating,
  });
  const scoreColor = useColors({
    num: score === undefined ? score : Number(score),
    isRating: showRating,
  });

  return (
    <View
      style={tw`flex-row justify-between items-center bg-white px-3 rounded-lg shadow-md min-h-21 ${
        !children ? '' : 'py-4'
      }`}>
      <View style={tw`flex-1  items-start`}>
        <View style={tw`flex-row items-center justify-center`}>
          {businessLogo && (
            <Image
              source={{uri: businessLogo}}
              style={tw`w-50px h-50px rounded-full mr-3`}
            />
          )}
          <OrbidiText
            text={name}
            style={tw`flex-1 text-black text-base font-geistMedium`}
            numberOfLines={2}
          />
        </View>
        {children && children}
      </View>
      {!hideScore && !edit && !showRating && (
        <View style={tw`items-center ml-4`}>
          <View
            style={tw`bg-${scoreColor} items-center rounded pt-1.5 pb-1 w-13`}>
            <OrbidiText
              text={score || '--'}
              style={tw`text-white text-6 font-geistBold`}
            />
          </View>
          <View style={tw`flex-row items-center mt-1 ml-auto`}>
            <View style={[{transform: [{rotate: trendIconRotation}]}]}>
              <Icon source="triangle" size={9} color={tw.color(trendColor)} />
            </View>
            <OrbidiText
              text={
                weekDiff === undefined ? '-- %' : `+${Number(weekDiff) * 100}%`
              }
              style={tw`text-textSub font-geistSemiBold text-11px ${
                weekDiff === undefined ? 'text-textSub' : ''
              }`}
            />
          </View>
        </View>
      )}
      {!edit && showRating && rating && (
        <View
          style={tw`bg-${color} flex-row justify-center items-center px-2 py-1 rounded-lg`}>
          <StarIcon fill={tw.color('white')} />
          <OrbidiText
            text={Number(rating).toFixed(1)}
            style={tw`text-textSub font-geistSemiBold text-4 ml-1 text-white`}
          />
        </View>
      )}
      {edit && onDelete && (
        <View style={tw`flex-row justify-center items-center`}>
          <DeleteBusinessButton name={name} onDelete={onDelete} />
        </View>
      )}
    </View>
  );
};

export default BusinessCard;
