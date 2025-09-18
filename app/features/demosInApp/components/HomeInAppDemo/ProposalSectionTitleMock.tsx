import React from 'react';
import AiIcon from '@app/common/components/icons/AiIcon';
import HomeSectionTitle from '@app/features/home/presentation/components/HomeSectionTitle';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import {ProposalsDemoStepMock} from './constants';

const ProposalsSectionTitleMock = () => {
  const {t} = useTranslation();
  const proposals = ProposalsDemoStepMock;
  const proposalsCount = proposals.length;

  return (
    <HomeSectionTitle
      icon={<AiIcon fill={tw.color('stateFeature')} />}
      title={`${t('home.proposals')} (${proposalsCount})`}
      enableMore={true}
      onMorePress={() => {}}
    />
  );
};

export default ProposalsSectionTitleMock;
