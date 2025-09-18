import {useContext} from 'react';

import {CompetitorsContext} from '@app/features/competitors/presentation/context/competitorsContext';

const useCompetitorsContext = () => {
  const context = useContext(CompetitorsContext);

  if (context === undefined) {
    throw new Error(
      'useCompetitorsContext must be used within a CompetitorsContextProvider',
    );
  }

  return context;
};

export {useCompetitorsContext};
