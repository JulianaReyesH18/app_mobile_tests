import {ApiResponseErrors} from '@app/common/constants/apiConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataSuccess} from '@app/common/resources/DataState';
import {AuthenticatedUserEntity} from '@app/features/auth/domain/entities/authenticatedUser';
import {LoginUseCase} from '@app/features/auth/domain/use_cases/loginUseCaseInterface';
import SaveSessionUseCase from '@app/features/auth/domain/use_cases/saveSessionUseCase';
import {
  AuthState,
  useAuthStore,
} from '@app/features/auth/presentation/stores/authStore';
import {useNetInfo} from '@react-native-community/netinfo';
import {useMutation} from '@tanstack/react-query';
import AuthenticationUtils from '@app/common/utils/AuthenticationUtils';

const loginUseCase = container.get<LoginUseCase>(TYPES.LoginUseCase);
let saveSessionUseCase = container.get<SaveSessionUseCase>(
  TYPES.SaveSessionUseCase,
);

export default function useLogin() {
  const {setAuthState, setAuthenticatedUser, setError} = useAuthStore();
  const {trackEvent, setUserProperties} = useEventTrack();
  const {isConnected} = useNetInfo();

  const loginMutation = useMutation({
    mutationFn: async ({
      phone,
      password,
    }: {
      phone: string;
      password: string;
    }) => {
      return await loginUseCase.execute({phone, password});
    },
    onMutate: () => {
      setError('');
      setAuthState(AuthState.AUTHENTICATING);
    },
    onSuccess: async (data, variables) => {
      if (data instanceof DataSuccess) {
        const authenticatedUser: AuthenticatedUserEntity =
          data.data as AuthenticatedUserEntity;
        let saveSessionResult = await saveSessionUseCase.execute(
          authenticatedUser,
        );

        if (saveSessionResult) {
          const tokenPayload = AuthenticationUtils.getTokenPayload(
            authenticatedUser.access,
          );
          const userId = tokenPayload?.user_id;

          userId &&
            setUserProperties({
              userId,
              phoneNumber: variables.phone,
            });

          trackEvent('login.success');
          setAuthenticatedUser(authenticatedUser);
          setAuthState(AuthState.AUTHENTICATED);
          return true;
        }
      }

      setAuthenticatedUser(null);
      setError(data.error ?? '');
      setAuthState(AuthState.UNAUTHENTICATED);

      if (data instanceof DataFailed) {
        const isCredentialsError =
          data.error === ApiResponseErrors.Unauthorized;
        const isNetworkError = !isConnected;

        if (isCredentialsError) trackEvent('login.credentialsError');
        else if (isNetworkError) trackEvent('login.networkError');
      }

      return false;
    },
  });

  return {loginMutation};
}
