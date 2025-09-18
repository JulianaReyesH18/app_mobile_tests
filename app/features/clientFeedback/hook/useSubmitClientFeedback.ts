import {useTranslation} from 'react-i18next';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {container, TYPES} from '@app/common/inversify.config';
import SubmitClientFeedbackUseCase, {
  SubmitClientFeedbackUseCaseParams,
} from '../domain/use_cases/submitClientFeedbackUseCase';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';

const submitClientFeedbackUseCase = container.get<SubmitClientFeedbackUseCase>(
  TYPES.SubmitClientFeedbackUseCase,
);

export const useSubmitClientFeedback = () => {
  const {showAlert} = userGlobalAlertStore();
  const {t} = useTranslation();
  const queryClient = useQueryClient();

  const submitFeedbackMutation = useMutation({
    mutationFn: (params: SubmitClientFeedbackUseCaseParams) =>
      submitClientFeedbackUseCase.execute({
        ...params,
      }),
  });

  const submitFeedback = (
    rating: number,
    feedback?: string,
    onSuccess?: () => void,
  ) => {
    submitFeedbackMutation.mutate(
      {
        rating: rating.toString(),
        feedback,
      },
      {
        onSuccess: () => {
          showAlert({
            showIcon: true,
            message: t('clientFeedback.success'),
            type: 'success',
          });
          queryClient.invalidateQueries({
            queryKey: ['showClientFeedback'],
          });
          onSuccess?.();
        },
        onError: () => {
          showAlert({
            showIcon: true,
            message: t('clientFeedback.error'),
            type: 'error',
          });
          onSuccess?.();
        },
      },
    );
  };

  return {
    submitFeedback,
    isSubmitting: submitFeedbackMutation.isPending,
    error: submitFeedbackMutation.error,
  };
};
