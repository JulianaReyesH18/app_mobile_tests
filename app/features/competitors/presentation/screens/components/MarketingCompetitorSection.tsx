import React, {memo, useMemo} from 'react';
import {View} from 'react-native';
import tw from 'styles';

import {MarketingRankingType} from '@app/features/competitors/domain/entities/competitors';
import OrbidiText from '@app/common/components/OrbidiText';

import ComputerIcon from '@app/common/components/icons/ComputerIcon';
import LikeWIthDarkSleeveIcon from '@app/common/components/icons/LikeWIthDarkSleeveIcon';
import SearchThinIcon from '@app/common/components/icons/SearchThinIcon';
import GoogleEmptyIcon from '@app/common/components/icons/GoogleEmptyIcon';

import {useColors} from '@app/common/hooks/useColors';

interface MarketingCardProps {
  withMarginRight?: boolean;
  title: string;
  percent?: number;
  icon: React.ReactNode;
}

const MarketingCard = memo(
  ({withMarginRight = true, title, percent, icon}: MarketingCardProps) => {
    const color = useColors({num: percent});
    return (
      <View
        style={tw`flex-1 bg-white rounded-lg shadow-md justify-center items-center  py-3 ${
          !withMarginRight ? '' : 'mr-3'
        }`}>
        {icon}
        <OrbidiText text={title} style={tw`my-1 text-4`} />
        <View style={tw`bg-${color} rounded-full px-3`}>
          <OrbidiText
            text={`${percent === undefined ? '--' : percent.toFixed(0)} %`}
            style={tw`font-geistSemiBold text-3.5 text-white`}
          />
        </View>
      </View>
    );
  },
);

const MarketingCompetitorSection = ({
  values,
}: {
  values: MarketingRankingType[];
}) => {
  const {webPercentage, rrssPercentage, seoPercentage, gmbPercentage} =
    useMemo(() => {
      const dic: Record<string, number> = {};
      values?.forEach(item => {
        dic[item.class] = Number(item.value);
      });

      return {
        webPercentage: dic.WEB,
        rrssPercentage: dic.RRSS,
        seoPercentage: dic.SEO,
        gmbPercentage: dic.GMB,
      };
    }, [values]);

  return (
    <View style={tw`flex-row mt-3`}>
      <MarketingCard
        title={'WEB'}
        percent={webPercentage}
        icon={<ComputerIcon height={25} width={25} />}
      />
      <MarketingCard
        title={'RRSS'}
        percent={rrssPercentage}
        icon={<LikeWIthDarkSleeveIcon height={25} width={24} />}
      />
      <MarketingCard
        title={'SEO'}
        percent={seoPercentage}
        icon={<SearchThinIcon height={25} width={24} />}
      />
      <MarketingCard
        title={'GMB'}
        percent={gmbPercentage}
        icon={<GoogleEmptyIcon height={25} width={24} />}
        withMarginRight={false}
      />
    </View>
  );
};

export default MarketingCompetitorSection;
