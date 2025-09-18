import {ProposalScreenContentContextValue} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/types';
import {createContext, useContext} from 'react';

const ProposalContentContext = createContext<ProposalScreenContentContextValue>(
  {
    contentContext: null,
    setScreenContentContext: () => {},
  },
);

const useProposalContentContext = () => {
  const context = useContext(ProposalContentContext);

  if (context === undefined) {
    throw new Error(
      'useProposalContentContext must be used within a ProposalContentContext',
    );
  }
  return context;
};

export {ProposalContentContext, useProposalContentContext};
