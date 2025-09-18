import React from 'react';
import AiIcon from '@app/common/components/icons/AiIcon';
import HomeSectionTitle from '@app/features/home/presentation/components/HomeSectionTitle';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import useAllProposals from '@app/features/proposals/presentation/hooks/useAllProposals';
import {
  AppTabNavigation,
  AppTabRouteConstants,
} from '@app/common/navigation/app_tab_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';

const ProposalsSectionTitle = () => {
  const {t} = useTranslation();
  const {setTappedCardUuid} = useProposalsStore();
  const {proposalsCount, hasProposals} = useAllProposals();
  const {navigate} = useNavigation<AppTabNavigation & StackNavigation>();

  const handleNavigateToAllProposals = () => {
    setTappedCardUuid(null);
    navigate(AppTabRouteConstants.Proposals);
  };

  return (
    <HomeSectionTitle
      icon={<AiIcon fill={tw.color('stateFeature')} />}
      title={`${t('home.proposals')} (${proposalsCount})`}
      enableMore={hasProposals}
      onMorePress={handleNavigateToAllProposals}
    />
  );
};

export default ProposalsSectionTitle;
