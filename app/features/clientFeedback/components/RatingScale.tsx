import React from 'react';
import {View, Pressable} from 'react-native';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';

interface RatingScaleProps {
  rating: number | null;
  onRatingChange: (rating: number) => void;
}

export const RatingScale: React.FC<RatingScaleProps> = ({
  rating,
  onRatingChange,
}) => {
  const {t} = useTranslation();

  return (
    <View style={tw`mb-6`}>
      <OrbidiText
        text={t('clientFeedback.ratingQuestion')}
        style={tw`text-base font-geistMedium leading-5 mb-4`}
      />
      <View style={tw`flex-row flex-wrap justify-between`}>
        {Array.from({length: 10}, (_, index) => {
          const number = index + 1;
          const isSelected = rating === number;
          return (
            <Pressable
              key={number}
              style={tw`w-[18%] py-3 rounded-xl items-center justify-center mb-4 ${
                isSelected
                  ? 'bg-clientFeedbackBlue border border-bgInteractive'
                  : 'bg-white border border-textInputBorder'
              }`}
              onPress={() => onRatingChange(number)}>
              <OrbidiText
                text={number.toString()}
                style={tw`text-base font-geistMedium ${
                  isSelected ? 'text-black' : 'text-textPrimary'
                }`}
              />
            </Pressable>
          );
        })}
      </View>
      <View style={tw`flex-row justify-end`}>
        <OrbidiText
          text={t('clientFeedback.ratingScale')}
          style={tw`text-xs text-textSoft`}
        />
      </View>
    </View>
  );
};
