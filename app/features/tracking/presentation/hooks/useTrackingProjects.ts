import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useEffect} from 'react';
import {useTrackingStore} from '../stores/trackingStore';
import GetAllProjectsUseCaseImpl from '../../domain/use_cases/getAllProjectsUseCase';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

const getAllProjectsUseCase = container.get<GetAllProjectsUseCaseImpl>(
  TYPES.GetAllProjectsUseCaseImpl,
);

export default function useTrackingProjects() {
  const {projects, setProjects} = useTrackingStore();
  const {selectedAccount} = useAccountStore();

  async function getAllProjects() {
    if (!selectedAccount) return [];

    const projectsResponse = await getAllProjectsUseCase.execute({
      cid: selectedAccount?.businessCid!,
    });

    return projectsResponse.data ?? [];
  }

  const {data, ...query} = useQuery({
    queryKey: getQueryKey({
      businessCid: selectedAccount?.businessCid,
    }),
    queryFn: () => getAllProjects(),
    placeholderData: keepPreviousData,
    enabled: !!selectedAccount && !!selectedAccount?.businessCid,
    throwOnError: true,
  });

  const hasProjects = (projects?.length ?? 0) > 0;

  useEffect(() => {
    setProjects(data ?? []);
  }, [data]);

  return {hasProjects, projects, ...query};
}

const getQueryKey = ({
  businessCid,
}: {
  businessCid: string | null | undefined;
}) => ['projects', 'all', businessCid];

useTrackingProjects.getQueryKey = getQueryKey;
