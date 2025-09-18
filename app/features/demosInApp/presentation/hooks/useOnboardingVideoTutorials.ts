import {useQuery} from '@tanstack/react-query';
import {container, TYPES} from '@app/common/inversify.config';
import {GetOnboardingVideoTutorialsUseCase} from '../../domain/use_cases/getOnboardingVideoTutorialsUseCase';
import {VideoTutorial} from '../../domain/entities/videoTutorial';

export function useOnboardingVideoTutorials() {
  const {data, isLoading, error} = useQuery<VideoTutorial[], Error>({
    queryKey: ['onboardingVideoTutorials'],
    queryFn: async () => {
      const useCase = container.get<GetOnboardingVideoTutorialsUseCase>(
        TYPES.GetOnboardingVideoTutorialsUseCase,
      );
      const result = await useCase.execute();
      if ('data' in result && result.data) {
        return result.data;
      }
      throw new Error('No se pudieron obtener los tutoriales');
    },
  });

  return {
    loading: isLoading,
    error,
    tutorials: data,
  };
}
