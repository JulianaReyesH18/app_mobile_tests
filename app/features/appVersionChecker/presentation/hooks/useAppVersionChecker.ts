import {TYPES, container} from '@app/common/inversify.config';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import GetCurrentStoreAppVersionUseCase from '../../domain/use_cases/getCurrentStoreAppVersion';
import {useAppVersionCheckerStore} from '../stores/appVersionCheckerStore';
import {useEffect} from 'react';
import {getUpdateState} from '@app/common/utils/AppVersionCheckerUtils';

const getCurrentStoreAppVersionUseCase =
  container.get<GetCurrentStoreAppVersionUseCase>(
    TYPES.GetCurrentStoreAppVersionUseCase,
  );

export default function useAppVersionChecker() {
  const {setUpdateState, updateState, skipped} = useAppVersionCheckerStore();

  async function getCurrentStoreAppVersion() {
    const currentStoreAppVersion =
      await getCurrentStoreAppVersionUseCase.execute();

    return currentStoreAppVersion.data;
  }

  const {data} = useQuery({
    queryKey: ['currentStoreAppVersion'],
    queryFn: () => getCurrentStoreAppVersion(),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    const updateStateResult = getUpdateState(data);
    setUpdateState(updateStateResult);
  }, [data]);

  return {updateState, skipped};
}
