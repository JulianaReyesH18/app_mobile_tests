import React from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import tw from 'styles';
import {useTranslation} from 'react-i18next';

import {CARD_CONTENT_HEIGHT_PX} from './ProposalCard/constants';

import RefreshOrangeIcon from '@app/common/components/icons/RefreshOrangeIcon';
import LikeIcon from '@app/common/components/icons/LikeIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import {usePlacementProposalContentContext} from '../hooks/usePlacementProposalContext';

type ProposalGesture = 'left' | 'right' | 'top';

interface OverlayProps {
  style?: string;
  gesture: ProposalGesture;
}

type OverlayConfig = {
  [key in ProposalGesture]: {
    gradientStart: string;
    gradientEnd: string;
    iconSource?: string;
  };
};

const OVERLAY_CONFIG: OverlayConfig = {
  left: {
    gradientStart: 'overlayDeclineProposalGradientStart',
    gradientEnd: 'overlayDeclineProposalGradientEnd',
  },
  right: {
    gradientStart: 'overlayAcceptProposalGradientStart',
    gradientEnd: 'overlayAcceptProposalGradientEnd',
    iconSource: 'check-circle-outline',
  },
  top: {
    gradientStart: 'overlaySkipProposalGradientStart',
    gradientEnd: 'overlaySkipProposalGradientEnd',
  },
};

export default function ProposalsCardStackOverlay({
  style = '',
  gesture,
}: OverlayProps) {
  const {t} = useTranslation();
  const gradientStart = tw.color(OVERLAY_CONFIG[gesture].gradientStart)!;
  const gradientEnd = tw.color(OVERLAY_CONFIG[gesture].gradientEnd)!;
  const isTop = gesture === 'top';
  const isLeft = gesture === 'left';
  const contentAlignment = isTop ? '' : `items-${isLeft ? 'end' : 'start'}`;
  const {heightCard} = usePlacementProposalContentContext();

  const renderTopContent = () => {
    return (
      <View style={tw`flex-1 items-start justify-end mx-7 my-6`}>
        <OrbidiText
          style={tw`w-28 text-left font-geistSemiBold text-white`}
          numberOfLines={2}>
          {t('proposals.changeProposal.nextProposal')}
        </OrbidiText>
      </View>
    );
  };

  const renderSideContent = () => {
    return (
      <View style={tw`items-${isLeft ? 'end' : 'start'} p-6`}>
        <View
          style={tw`h-16 w-16 border-white border rounded-full justify-center items-center`}>
          {isLeft ? (
            <RefreshOrangeIcon color={'white'} />
          ) : (
            <LikeIcon color={'white'} height={28} width={28} />
          )}
        </View>
        <OrbidiText
          style={tw`w-28 text-${
            isLeft ? 'right' : 'left'
          } font-bold text-white`}
          numberOfLines={2}>
          {isLeft
            ? t('proposals.changeProposal.requestChanges')
            : t('proposals.changeProposal.approveProposal')}
        </OrbidiText>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={[gradientStart, gradientEnd]}
      style={tw`h-[${heightCard}px] rounded-4 ${style}  ${contentAlignment}`}
      start={{x: 0, y: 1}}
      end={{x: 0, y: 1}}>
      {isTop ? renderTopContent() : renderSideContent()}
    </LinearGradient>
  );
}
