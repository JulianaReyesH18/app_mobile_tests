import React, {memo, useMemo} from 'react';
import {
  Image,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {Shadow} from 'react-native-shadow-2';
import tw from 'styles';
import {useTranslation} from 'react-i18next';

import ProposalUtils from '@app/common/utils/ProposalUtils';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {ProposalActionEntity} from '@app/features/actions/domain/entities/Action';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import OrbidiText from '../OrbidiText';
import ActionItemModeChip from './ActionItemModeChip';
import BoosterChip from '@app/common/components/BoosterChip';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import OptimizedVideo from '../OptimizedVideo';
import ArrowUpIcon from '@common/components/icons/ArrowUpIcon';
import {FilterType} from '@app/features/actions/presentation/stores/actionsStore';

interface ActionItemProps {
  action: ProposalActionEntity;
  onPress?: () => void;
  disabled?: boolean;
  pausedVideo?: boolean;
  currentFilter?: FilterType;
  showOpenActionBtn?: boolean;
  showActionName?: boolean;
  actionDescription?: React.ReactNode;
  shadowContainerStyle?: StyleProp<ViewStyle>;
  innerContainerStyle?: StyleProp<ViewStyle>;
  counter?: React.ReactNode;
}

const ActionItem = ({
  action,
  onPress,
  disabled,
  pausedVideo = false,
  currentFilter,
  showOpenActionBtn = true,
  showActionName = true,
  actionDescription,
  shadowContainerStyle,
  innerContainerStyle,
  counter,
}: ActionItemProps) => {
  const {t} = useTranslation();
  const {enablePremiumProposals} = useEnableFeatures();
  const image = ProposalUtils.getMainImage(action.attachments, true);
  const video = ProposalUtils.getMainVideo(action.attachments);
  const showPremiumTag =
    (enablePremiumProposals as boolean) && !!action?.is_premium;

  const card = () => {
    if (image) return <ImageCard uri={image} />;
    if (video) return <VideoCard uri={video} pausedVideo={pausedVideo} />;
    return null;
  };

  const defaultActionDescription = useMemo(() => {
    const {feedback_limit, feedback_done, release_date, due_date} = action;

    if (!currentFilter || currentFilter === FilterType.APPROVED) {
      return DateTimeUtils.formatDateProposal({
        date: !release_date ? '' : String(release_date),
        order: 'DMT',
        t,
      });
    }
    if (currentFilter === FilterType.CHANGES) {
      return t('proposals.actionDetails.lastActions.changes', {
        feedback_limit,
        feedback_done,
      });
    }
    if (currentFilter === FilterType.PUBLISHED) {
      return DateTimeUtils.formatDateProposal({
        date: !release_date ? '' : String(release_date),
        order: 'PUBLISHED',
        t,
      });
    }
    if (currentFilter === FilterType.EXPIRED) {
      return DateTimeUtils.formatDateProposal({
        date: !due_date ? '' : String(due_date),
        order: 'EXPIRED',
        t,
      });
    }
    return '';
  }, [action, currentFilter, t]);

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={tw`opacity-${disabled ? '20' : '100'} px-1`}>
      <Shadow
        distance={2}
        startColor={'#03071214'}
        offset={[0.5, 0.5]}
        style={tw`w-full`}
        containerStyle={shadowContainerStyle}>
        <View
          style={[
            tw`w-full items-center bg-white py-2 px-3 rounded-lg flex-row`,
            innerContainerStyle,
          ]}>
          <View style={tw`h-18 w-15 rounded-lg`}>{card()}</View>
          <View style={tw`ml-4 w-8/12`}>
            <View style={tw`flex-row items-center gap-2`}>
              <View style={tw`rounded-2 justify-center`}>
                <Image
                  source={ProposalUtils.getPlatformIcon(
                    action as unknown as ProposalEntity,
                  )}
                  style={{width: 19, height: 19}}
                />
              </View>
              <ActionItemModeChip action={action} hideIcon />
              <BoosterChip
                isActive={showPremiumTag}
                boosterType="premium"
                color="light"
              />
              {counter}
            </View>
            <View style={tw`flex-1 items-start`}>
              <View style={tw`h-1`} />
              {showActionName && (
                <OrbidiText
                  style={tw`text-formLabel-color font-geistSemiBold`}
                  numberOfLines={1}
                  text={action?.name}
                />
              )}

              {actionDescription || (
                <OrbidiText style={tw`text-textSoft text-12px`}>
                  {`${defaultActionDescription}`}
                </OrbidiText>
              )}
            </View>
          </View>
          {showOpenActionBtn && (
            <View style={tw`items-end ml-3 flex-1`}>
              <View
                style={tw`items-center justify-center border-textInputPlaceholderTextColor border rounded-full p-3`}>
                <ArrowUpIcon />
              </View>
            </View>
          )}
        </View>
      </Shadow>
    </TouchableOpacity>
  );
};

const VideoCard = ({uri, pausedVideo}: {uri: string; pausedVideo: boolean}) => {
  return (
    <View style={tw`h-18 w-15 rounded-lg overflow-hidden`}>
      <OptimizedVideo
        source={uri}
        style={tw`h-18 w-15 rounded-lg`}
        resizeMode="cover"
        paused={pausedVideo}
        muted
        size="small"
      />
    </View>
  );
};

const ImageCard = ({uri}: {uri: string}) => {
  return <Image style={tw`h-18 w-15 rounded-lg`} source={{uri}} />;
};

export default memo(ActionItem);
