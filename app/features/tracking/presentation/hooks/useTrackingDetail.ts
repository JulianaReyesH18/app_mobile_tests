import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useTrackingStore} from '../stores/trackingStore';
import GetProjectDetailUseCaseImpl from '@app/features/tracking/domain/use_cases/getProjectDetailUseCase';
import {DataFailed} from '@app/common/resources/DataState';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

const getProjectDetailUseCase = container.get<GetProjectDetailUseCaseImpl>(
  TYPES.GetProjectDetailUseCase,
);

export default function useTrackingDetail() {
  const {currentProjectId, projects} = useTrackingStore();
  const {selectedAccount} = useAccountStore();

  async function getProjectDetail() {
    if (!currentProjectId || !selectedAccount?.businessCid) return null;

    const currentProject = projects?.find(
      project => project.id === currentProjectId,
    );

    if (!currentProject) return null;

    const projectsResponse = await getProjectDetailUseCase.execute({
      projectId: currentProjectId as string,
      projectType: currentProject?.type,
      cid: selectedAccount.businessCid,
    });

    if (projectsResponse instanceof DataFailed) {
      throw projectsResponse;
    }

    return projectsResponse.data;
  }

  const query = useQuery({
    queryKey: [
      'projects',
      {projectId: currentProjectId, cid: selectedAccount?.businessCid},
    ],
    queryFn: () => getProjectDetail(),
    placeholderData: keepPreviousData,
  });

  return {project: query.data, ...query};
}
