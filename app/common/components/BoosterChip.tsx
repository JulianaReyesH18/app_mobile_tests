import {View, Text} from 'react-native';
import React, {createElement} from 'react';
import tw from 'styles';
import {
  ProposalBoosters,
  ProposalBoosterType,
} from '@app/features/proposals/domain/entities/Proposal';
import AdsIcon from './icons/AdsIcon';

type ColorType = 'light' | 'dark';

interface BoosterChipProps {
  boosterType: ProposalBoosterType;
  isActive: boolean;
  color?: ColorType;
  containerStyle?: string;
  labelStyle?: string;
  iconSize?: number;
}

type BoosterConfig = {
  label: string;
  icon: React.ComponentType<{fill: string; width: number; height: number}>;
  background: Record<ColorType, string>;
  labelColor: Record<ColorType, string>;
};

const boosterConfigs: Record<string, BoosterConfig> = {
  premium: {
    label: ProposalBoosters.ADS,
    icon: AdsIcon,
    background: {
      light: 'booster-ads-background-light',
      dark: 'booster-ads-background-dark',
    },
    labelColor: {
      light: 'booster-ads-background-dark',
      dark: 'white',
    },
  },
};

const defaultContainerStyle = 'h-5 py-0.5 px-1 gap-1';
const defaultLabelStyle = 'text-xs';
const defaultIconSize = 12;

const BoosterChip = ({
  boosterType,
  isActive = false,
  color = 'light',
  containerStyle = defaultContainerStyle,
  labelStyle = defaultLabelStyle,
  iconSize = defaultIconSize,
}: BoosterChipProps) => {
  if (!isActive) return null;

  const boosterConfig = boosterConfigs[boosterType];

  const backgroundColor = boosterConfig.background[color];
  const labelColor = boosterConfig.labelColor[color];

  const Icon = createElement(boosterConfig.icon, {
    fill: tw.color(labelColor) || 'transparent',
    width: iconSize,
    height: iconSize,
  });

  return (
    <View
      style={tw`items-center justify-center flex-row text-titlePrimary rounded-2 bg-${backgroundColor} overflow-hidden gap-1 px-1 py-0.5 ${containerStyle}`}>
      {Icon}
      <Text
        style={tw`text-titlePrimary font-geistMedium text-${labelColor} ${labelStyle}`}>
        {boosterConfig.label}
      </Text>
    </View>
  );
};

export default BoosterChip;
