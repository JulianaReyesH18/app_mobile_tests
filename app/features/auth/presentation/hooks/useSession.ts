import {container, TYPES} from '@app/common/inversify.config';
import GetSessionUseCase from '@app/features/auth/domain/use_cases/getSessionUseCase';
import {
  AuthState,
  useAuthStore,
} from '@app/features/auth/presentation/stores/authStore';
import {useMutation} from '@tanstack/react-query';

const getSessionUseCase = container.get<GetSessionUseCase>(
  TYPES.GetSessionUseCase,
);

export default function useSession() {
  const {setAuthState, setAuthenticatedUser} = useAuthStore();

  const handleOnError = () => {
    setAuthenticatedUser(null);
    setAuthState(AuthState.UNAUTHENTICATED);
  };

  const mutation = useMutation({
    mutationKey: ['session'],
    mutationFn: () => getSessionUseCase.execute(),
    onMutate: () => {
      setAuthState(AuthState.AUTHENTICATING);
    },
    onSuccess: data => {
      if (!data) {
        handleOnError();
        return;
      }

      setAuthenticatedUser(data);
      setAuthState(AuthState.AUTHENTICATED);
    },
    onError: handleOnError,
  });

  return mutation;
}
