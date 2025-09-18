import {TYPES, container} from '@app/common/inversify.config';
import {useMutation} from '@tanstack/react-query';
import CreatePasswordUseCase from '../../domain/use_cases/createPasswordUseCase';
import RequestPasswordResetCodeUseCase from '../../domain/use_cases/requestPasswordResetCodeUseCase';
import ResetPasswordUseCase from '../../domain/use_cases/resetPasswordUseCase';
import ValidatePasswordResetCodeUseCase from '../../domain/use_cases/validatePasswordResetCodeUseCase';
import {DataSuccess} from '@app/common/resources/DataState';
import {AuthenticatedUserEntity} from '@app/features/auth/domain/entities/authenticatedUser';
import {
  AuthState,
  useAuthStore,
} from '@app/features/auth/presentation/stores/authStore';
import SaveSessionUseCase from '@app/features/auth/domain/use_cases/saveSessionUseCase';

const requestPasswordResetUseCase =
  container.get<RequestPasswordResetCodeUseCase>(
    TYPES.RequestPasswordResetCodeUseCase,
  );

const validatePasswordResetUseCase =
  container.get<ValidatePasswordResetCodeUseCase>(
    TYPES.ValidatePasswordResetCodeUseCase,
  );

const resetPasswordUseCase = container.get<ResetPasswordUseCase>(
  TYPES.ResetPasswordUseCase,
);

const createPasswordUseCase = container.get<CreatePasswordUseCase>(
  TYPES.CreatePasswordUseCase,
);

const saveSessionUseCase = container.get<SaveSessionUseCase>(
  TYPES.SaveSessionUseCase,
);

export default function usePasswordReset() {
  const {setAuthState, setAuthenticatedUser, setError} = useAuthStore();
  const requestPasswordResetMutation = useMutation({
    mutationFn: async ({email}: {email: string}) => {
      return await requestPasswordResetUseCase.execute({email});
    },
  });

  const validatePasswordResetCodeMutation = useMutation({
    mutationFn: async ({code}: {code: number}) => {
      return await validatePasswordResetUseCase.execute({code});
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async ({
      password,
      token,
    }: {
      password: string;
      token: string;
    }) => {
      return await resetPasswordUseCase.execute({password, token});
    },
  });

  const createPasswordMutation = useMutation({
    mutationFn: async ({
      password,
      token,
      shouldSaveSession,
    }: {
      password: string;
      token: string;
      shouldSaveSession?: boolean;
    }) => {
      return {
        results: await createPasswordUseCase.execute({password, token}),
        shouldSaveSession,
      };
    },
    onSuccess: async successData => {
      if (successData.results instanceof DataSuccess) {
        const authenticatedUser: AuthenticatedUserEntity = successData.results
          .data as AuthenticatedUserEntity;

        if (successData.shouldSaveSession) {
          let saveSessionResult = await saveSessionUseCase.execute(
            authenticatedUser,
          );

          if (saveSessionResult) {
            setAuthenticatedUser(authenticatedUser);
            setAuthState(AuthState.AUTHENTICATED);
            return true;
          }
        }
      }

      setAuthenticatedUser(null);
      setError(successData.results.error ?? '');
      setAuthState(AuthState.UNAUTHENTICATED);

      return false;
    },
  });

  return {
    requestPasswordResetMutation,
    validatePasswordResetCodeMutation,
    resetPasswordMutation,
    createPasswordMutation,
  };
}
