import {TYPES, container} from '@app/common/inversify.config';
import AddCompetitorsUseCase from '@app/features/competitors/domain/use_cases/addCompetitorUseCase';
import {useMutation} from '@tanstack/react-query';

const addCompetitorUseCase = container.get<AddCompetitorsUseCase>(
  TYPES.AddCompetitorsUseCase,
);

interface UseAddCompetitorProps {
  universalId: string;
  competitorUrl: string;
}

const useAddCompetitor = () => {
  const addCompetitorMutation = useMutation({
    mutationFn: async ({universalId, competitorUrl}: UseAddCompetitorProps) => {
      return await addCompetitorUseCase.execute({universalId, competitorUrl});
    },
  });

  return {addCompetitorMutation};
};

export default useAddCompetitor;
