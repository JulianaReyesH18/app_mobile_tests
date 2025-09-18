import AppBar from '@app/common/components/AppBar';
import FeedbackCounter from '@app/features/proposals/presentation/components/FeedbackCounter';
import React from 'react';
import {useProposalsStore} from '../stores/proposalStore';
import tw from 'styles';
import useProposalFeedbackInfo from '../hooks/useProposalFeedbackInfo';

type EditProposalHeaderProps = {
  title?: string;
};

const EditProposalHeader = ({title}: EditProposalHeaderProps) => {
  const {currentProposal} = useProposalsStore();
  const {limit, done} = useProposalFeedbackInfo({
    proposalId: currentProposal?.uuid,
  });
  return (
    <AppBar
      title={title || ''}
      leadingIcon="close"
      bottomComponent={<FeedbackCounter limit={limit} done={done} />}
      containerStyle={tw`py-2`}
    />
  );
};

export default EditProposalHeader;
