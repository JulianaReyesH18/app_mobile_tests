import {useContext} from 'react';

import {PlacementProposalContext} from '@app/features/proposals/presentation/context/placementProposalContext';

const usePlacementProposalContentContext = () => {
  const context = useContext(PlacementProposalContext);

  if (context === undefined) {
    throw new Error(
      'usePlacementProposalContentContext must be used within a PlacementProposalContextProvider',
    );
  }

  return context;
};

export {usePlacementProposalContentContext};
