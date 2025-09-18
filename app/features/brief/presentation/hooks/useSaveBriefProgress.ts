import {useCallback, useEffect, useRef} from 'react';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {SaveBriefProgressRequest} from '../../data/models/apiBrief';
import SaveBriefProgressUseCase from '../../use_cases/saveBriefProgressUseCase';
import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed} from '@app/common/resources/DataState';
import useBriefProgress from './useBriefProgress';
import useBrief from './useBrief';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const AUTO_SAVE_INTERVAL_IN_MS = 8000;

const saveBriefProgressUseCase = container.get<SaveBriefProgressUseCase>(
  TYPES.SaveBriefProgressUseCase,
);

export const useSaveBriefProgress = () => {
  const saveTimeoutRef = useRef<NodeJS.Timeout>();
  const {selectedAccountUuid: accountUuid} = useAccountStore();
  const {trackEvent} = useEventTrack();

  const queryClient = useQueryClient();
  const {mutateAsync: saveProgress, isPending: isSaving} = useMutation({
    mutationFn: async (params: SaveBriefProgressRequest) => {
      const result = await saveBriefProgressUseCase.execute(params);
      if (result instanceof DataFailed) {
        throw result;
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: useBriefProgress.getQueryKey('unit', accountUuid),
      });
    },
  });

  const scheduleSave = useCallback(
    (params: SaveBriefProgressRequest) => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      saveTimeoutRef.current = setTimeout(() => {
        saveProgress(params);
      }, AUTO_SAVE_INTERVAL_IN_MS);
    },
    [saveProgress],
  );

  const {mutateAsync: saveImmediately, isPending: isSavingImmediately} =
    useMutation({
      mutationFn: async (params: SaveBriefProgressRequest) => {
        if (saveTimeoutRef.current) {
          clearTimeout(saveTimeoutRef.current);
        }

        return await saveProgress(params);
      },
      onSuccess: (_, params) => {
        trackEvent('brief.briefFieldFilled', {
          brief_id: accountUuid,
          timestamp: new Date().toISOString(),
          fields: params.fields.map(field => field.id),
        });
        queryClient.invalidateQueries({
          queryKey: useBrief.getQueryKey(accountUuid),
        });
      },
    });

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  return {
    isSaving,
    scheduleSave,
    saveImmediately,
    isSavingImmediately,
  };
};
