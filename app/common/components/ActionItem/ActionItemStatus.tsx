import {View} from 'react-native';
import React from 'react';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';
import {t} from 'i18next';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import RefreshIcon from '../icons/RefreshIcon';
import OrbidiText from '../OrbidiText';
import QueueIcon from '../icons/QueueIcon';
import PlanetIcon from '../icons/PlanetIcon';
import ChronometerSimpleIcon from '../icons/ChronometerSimpleIcon';

interface ActionItemStatusProps {
  taskState: string;
}

export default function ActionItemStatus({taskState}: ActionItemStatusProps) {
  const {statusText, statusColor, IconComponent} = (() => {
    switch (taskState) {
      case ProposalState.TASK_APPROVED:
        return {
          statusText: t('proposals.status.approved'),
          statusColor: 'stateSuccess',
          IconComponent: (
            <Icon
              source={require('@assets/icons/bx-like.png')}
              size={16}
              color={tw.color('stateSuccess')}
            />
          ),
        };
      case ProposalState.TASK_DEPLOYED:
        return {
          statusText: t('proposals.status.published'),
          statusColor: 'stateSuccess',
          IconComponent: <PlanetIcon color={tw.color('stateSuccess')} />,
        };
      case ProposalState.TASK_PENDING_TO_APPLY_CHANGES:
        return {
          statusText: t('proposals.status.pendingToApplyChanges'),
          statusColor: 'pending-background',
          IconComponent: (
            <RefreshIcon
              color={tw.color('pending-background')}
              width={16}
              height={16}
            />
          ),
        };
      case ProposalState.TASK_DECLINED:
        return {
          statusText: t('proposals.status.rejected'),
          statusColor: 'stateError',
          IconComponent: null,
        };
      case ProposalState.TASK_DISCARDED:
        return {
          statusText: t('proposals.status.expired'),
          statusColor: 'textSub',
          IconComponent: <ChronometerSimpleIcon />,
        };
      case ProposalState.TASK_PENDING_TO_DEPLOY:
        return {
          statusText: t(
            'proposals.actionDetails.lastActions.statusToLabelMap.TASK_PENDING_TO_DEPLOY',
          ),
          statusColor: 'textPrimary',
          IconComponent: <QueueIcon />,
        };
      default:
        return {
          statusText: '',
          statusColor: 'gray',
          IconComponent: null,
        };
    }
  })();

  return (
    <View style={tw`flex-row items-center gap-1`}>
      {IconComponent}
      <OrbidiText
        text={statusText}
        style={tw`text-${statusColor} font-500 text-12px`}
      />
    </View>
  );
}
