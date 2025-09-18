import {TYPES, container} from '@app/common/inversify.config';
import RemoveCompetitorsUseCase from '@app/features/competitors/domain/use_cases/removeCompetitorUseCase';
import {useMutation} from '@tanstack/react-query';

const removeCompetitorUseCase = container.get<RemoveCompetitorsUseCase>(
  TYPES.RemoveCompetitorsUseCase,
);

interface UseRemoveCompetitorProps {
  universalId: string;
  competitorId: string;
}

const useRemoveCompetitor = () => {
  const removeCompetitorMutation = useMutation({
    mutationFn: async ({
      universalId,
      competitorId,
    }: UseRemoveCompetitorProps) => {
      return await removeCompetitorUseCase.execute({universalId, competitorId});
    },
  });

  return {removeCompetitorMutation};
};

export default useRemoveCompetitor;
