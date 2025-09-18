import {TYPES, container} from '@app/common/inversify.config';
import {useLoadingStore} from '@app/common/stores/loadingStore';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import DeleteSessionUseCase from '@app/features/auth/domain/use_cases/deleteSessionUseCase';
import {
  AuthState,
  useAuthStore,
} from '@app/features/auth/presentation/stores/authStore';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {useTranslation} from 'react-i18next';
import {useGalleryStore} from '@app/features/gallery/presentation/stores/galleryStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

let deleteSessionUseCase = container.get<DeleteSessionUseCase>(
  TYPES.DeleteSessionUseCase,
);

export default function useLogout() {
  const {t} = useTranslation();
  const queryClient = useQueryClient();
  const {setAuthState, setAuthenticatedUser} = useAuthStore();
  const {setSelectedAccountUuid, setSupportAgent, setSelectedAccount} =
    useAccountStore();
  const {setUser} = useUserStore();
  const {reset: resetProposalsStore} = useProposalsStore();
  const {setLoading} = useLoadingStore();
  const {reset: resetGalleryStore} = useGalleryStore();
  const {resetUserProperties} = useEventTrack();
  const cleanStoreState = () => {
    setAuthenticatedUser(null);
    setUser(null);
    setSelectedAccountUuid(null);
    setSelectedAccount(null);
    setSupportAgent(null);
    resetProposalsStore();
    resetGalleryStore();
    queryClient.removeQueries({
      queryKey: ['myData'],
    });
    queryClient.removeQueries({
      queryKey: ['proposals', 'all'],
    });
    queryClient.removeQueries({
      queryKey: ['lastActions', 'all'],
    });
    queryClient.removeQueries({
      queryKey: ['summary'],
    });
    queryClient.removeQueries({
      queryKey: ['pendingNotifications'],
    });
    queryClient.removeQueries({
      queryKey: ['galleryFiles'],
    });
  };

  const logoutMutation = useMutation({
    mutationFn: () => deleteSessionUseCase.execute(),
    onMutate: () => {
      setLoading(true, t('auth.logginOut'));
    },
    onSuccess: () => {
      cleanStoreState();
      setAuthState(AuthState.UNAUTHENTICATED);
      resetUserProperties();
    },
    onSettled: () => {
      setLoading(false, undefined);
    },
  });

  return {logoutMutation};
}
