import {TYPES, container} from '@app/common/inversify.config';
import GetMyDataUseCase from '@app/features/users/domain/use_cases/getMyDataUseCase';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {useQuery} from '@tanstack/react-query';
import {useEffect} from 'react';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const getMyDataUseCase = container.get<GetMyDataUseCase>(
  TYPES.GetMyDataUseCase,
);

export default function useMyData() {
  const {user, setUser} = useUserStore();
  const {setUserProperties} = useEventTrack();

  const {data, ...query} = useQuery({
    queryKey: getQueryKey(),
    queryFn: async () => await getMyDataUseCase.execute(),
    throwOnError: true,
  });

  useEffect(() => {
    const userData = data?.data;

    if (userData) {
      setUser(userData);
      setUserProperties({
        email: userData.email,
        userId: userData.id,
      });
    }
  }, [data?.data]);

  return {user, ...query};
}

const getQueryKey = () => ['myData'];

useMyData.getQueryKey = getQueryKey;
