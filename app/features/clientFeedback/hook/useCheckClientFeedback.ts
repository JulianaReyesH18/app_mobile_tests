import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import CheckClientFeedbackUseCase from '../domain/use_cases/checkClientFeedbackUseCase';
import {CheckClientFeedbackResponse} from '../domain/entities/clientFeedback';

const checkClientFeedbackUseCase = container.get<CheckClientFeedbackUseCase>(
  TYPES.CheckClientFeedbackUseCase,
);

export const useCheckClientFeedback = () => {
  async function checkClientFeedback(): Promise<CheckClientFeedbackResponse | null> {
    const response = await checkClientFeedbackUseCase.execute();

    return response.data ?? null;
  }

  const {data, ...query} = useQuery<CheckClientFeedbackResponse | null>({
    queryKey: getQueryKey(),
    queryFn: checkClientFeedback,
    placeholderData: keepPreviousData,
  });

  const shownType = data?.type;
  const showClientFeedback = data?.display_form;
  const isRecurring = shownType === 'recurrent';

  return {
    showClientFeedback,
    isRecurring,
    shownType,
    ...query,
  };
};

const getQueryKey = () => ['showClientFeedback'];

useCheckClientFeedback.getQueryKey = getQueryKey;
