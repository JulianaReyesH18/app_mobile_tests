import {TYPES, container} from '@app/common/inversify.config';
import {DataState, DataSuccess} from '@app/common/resources/DataState';
import {ProposalStateUpdateEntity} from '@app/features/proposals/domain/entities/ProposalStateUpdate';
import ApproveProposalUseCase, {
  ApproveProposalUseCaseParams,
} from '@app/features/proposals/domain/use_cases/approveProposalUseCase';
import DeclineProposalUseCase, {
  DeclineProposalUseCaseParams,
} from '@app/features/proposals/domain/use_cases/declineProposalUseCase';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ProposalConfigurationEntity} from '../../domain/entities/ProposalConfigurationEntity';
import {ProposalDiscardedEntity} from '../../domain/entities/ProposalDiscarded';
import ConfigureProposalUseCase, {
  ConfigureProposalUseCaseParams,
} from '../../domain/use_cases/configureProposalUseCase';
import ProposalsDeliverableUpdateUseCase, {
  ProposalsDeliverableUpdateUseCaseParams,
} from '../../domain/use_cases/proposalsDeliverableUpdateParamsUseCase';
import RequestChangesProposalUseCase, {
  RequestChangesProposalUseCaseParams,
} from '../../domain/use_cases/requestChangesProposalUseCase';
import RevertProposalUseCase, {
  RevertProposalUseCaseParams,
} from '../../domain/use_cases/revertProposalUseCase';
import {useActionsStore} from '@app/features/actions/presentation/stores/actionsStore';
import UpdateProposalStateUseCase, {
  UpdateProposalStateUseCaseParams,
} from '../../domain/use_cases/updateProposalStateUseCase';
import DeleteFeedbackUseCase, {
  DeleteFeedbackUseCaseParams,
} from '../../domain/use_cases/deleteFeedbackUseCase';
import {ApiDeleteFeedbackResponse} from '../../domain/entities/ProposalFeedbackConversation';

const approveProposalUseCase = container.get<ApproveProposalUseCase>(
  TYPES.ApproveProposalUseCase,
);
const updateProposalStateUseCase = container.get<UpdateProposalStateUseCase>(
  TYPES.UpdateProposalStateUseCase,
);
const deleteFeedbackUseCase = container.get<DeleteFeedbackUseCase>(
  TYPES.DeleteFeedbackUseCase,
);

const declineProposalUseCase = container.get<DeclineProposalUseCase>(
  TYPES.DeclineProposalUseCase,
);

const revertProposalUseCase = container.get<RevertProposalUseCase>(
  TYPES.RevertProposalUseCase,
);

const requestChangeProposalUseCase =
  container.get<RequestChangesProposalUseCase>(
    TYPES.RequestChangesProposalUseCase,
  );

const configureProposalUseCase = container.get<ConfigureProposalUseCase>(
  TYPES.ConfigureProposalUseCase,
);

const proposalsDeliverableUpdateUseCase =
  container.get<ProposalsDeliverableUpdateUseCase>(
    TYPES.ProposalsDeliverableUpdateUseCase,
  );

const postponeProposalUseCase =
  container.get<ProposalsDeliverableUpdateUseCase>(
    TYPES.PostponeProposalUseCase,
  );

export default function useProposalMutations() {
  const {
    declineProposal,
    approveProposal,
    updateProposalItem,
    setTappedCardUuid,
  } = useProposalsStore();
  const {revertProposalAction, undoRevertProposal} = useActionsStore();
  const queryClient = useQueryClient();

  const invalidateAllProposalQueries = () => {
    queryClient.invalidateQueries({queryKey: ['proposals']});
  };

  const invalidateLastActions = () => {
    queryClient.invalidateQueries({queryKey: ['lastActions', 'all']});
  };

  const approveProposalMutation = useMutation({
    mutationFn: (params: ApproveProposalUseCaseParams) =>
      approveProposalUseCase.execute(params),
    onSuccess: (data: DataState<ProposalStateUpdateEntity>) => {
      if (data instanceof DataSuccess) {
        invalidateLastActions();
        invalidateAllProposalQueries();

        const proposalId = data.data?.id;
        if (proposalId) {
          approveProposal(proposalId);
          setTappedCardUuid(null);
        }
      }
    },
  });

  const updateProposalStateMutation = useMutation({
    mutationFn: (params: UpdateProposalStateUseCaseParams) =>
      updateProposalStateUseCase.execute(params),
    onSuccess: (data: DataState<ProposalStateUpdateEntity>) => {
      if (data instanceof DataSuccess) {
        invalidateLastActions();
        invalidateAllProposalQueries();
      }
    },
  });

  const deleteFeedbackMutation = useMutation({
    mutationFn: (params: DeleteFeedbackUseCaseParams) =>
      deleteFeedbackUseCase.execute(params),
    onSuccess: (data: DataState<ApiDeleteFeedbackResponse>) => {
      if (data instanceof DataSuccess) {
        invalidateLastActions();
        invalidateAllProposalQueries();
      }
    },
  });

  const approveProposalWithoutCallback = useMutation({
    mutationFn: (params: ApproveProposalUseCaseParams) =>
      approveProposalUseCase.execute(params),
    onSuccess: () => {
      invalidateLastActions();
      invalidateAllProposalQueries();
    },
  });

  const declineProposalMutation = useMutation({
    mutationFn: (params: DeclineProposalUseCaseParams) =>
      declineProposalUseCase.execute(params),
    onSuccess: (data: DataState<ProposalDiscardedEntity>) => {
      const proposalId = data.data?.uuid;
      if (proposalId) {
        declineProposal(proposalId);
      }
    },
  });

  const revertProposalMutation = useMutation({
    mutationFn: (params: RevertProposalUseCaseParams) => {
      return revertProposalUseCase.execute({proposalUuid: params.proposalUuid});
    },
    onSuccess: () => {
      invalidateLastActions();
      invalidateAllProposalQueries();
    },
    onMutate: ({proposalUuid}) => {
      revertProposalAction(proposalUuid);
    },
    onError: () => {
      undoRevertProposal();
    },
  });

  const requestChangeProposalMutation = useMutation({
    mutationFn: (params: RequestChangesProposalUseCaseParams) =>
      requestChangeProposalUseCase.execute(params),
    onSuccess: () => {
      invalidateAllProposalQueries();
      invalidateLastActions();
    },
  });

  const configureProposalMutation = useMutation({
    mutationFn: (params: ConfigureProposalUseCaseParams) =>
      configureProposalUseCase.execute(params),
    onSuccess: (data: DataState<ProposalConfigurationEntity>) => {
      const proposalId = data.data?.uuid;
      if (proposalId) {
        updateProposalItem(data.data!);
      }
    },
  });

  const proposalsDeliverableUpdateMutation = useMutation({
    mutationFn: (params: ProposalsDeliverableUpdateUseCaseParams) => {
      params.body = params.body.map(item => {
        if (item.type === 'text') {
          return {
            ...item,
            content: item.content.trim(),
          };
        }
        return item;
      });

      return proposalsDeliverableUpdateUseCase.execute(params);
    },
    onSuccess: () => {
      invalidateAllProposalQueries();
    },
  });

  const postponeProposalMutation = useMutation({
    mutationFn: (params: ProposalsDeliverableUpdateUseCaseParams) =>
      postponeProposalUseCase.execute(params),
    onSuccess: () => {
      invalidateAllProposalQueries();
    },
  });

  return {
    approveProposalMutation,
    approveProposalWithoutCallback,
    declineProposalMutation,
    revertProposalMutation,
    requestChangeProposalMutation,
    configureProposalMutation,
    proposalsDeliverableUpdateMutation,
    postponeProposalMutation,
    updateProposalStateMutation,
    deleteFeedbackMutation,
  };
}
