import {container, TYPES} from '@app/common/inversify.config';
import {getWeekData} from '@app/common/utils/CalendarUtils';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';
import GetProposalScheduleUseCase from '@app/features/proposals/domain/use_cases/getProposalsScheduleUseCase';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {endOfWeek, startOfWeek} from 'date-fns';
import {useEffect, useMemo, useState} from 'react';

const getProposalsScheduleUseCase = container.get<GetProposalScheduleUseCase>(
  TYPES.GetProposalScheduleUseCase,
);

const today = new Date();
const startDate = startOfWeek(today, {weekStartsOn: 1});
const endDate = endOfWeek(today, {weekStartsOn: 1});

export default function useProposalsSchedule() {
  const {selectedAccountUuid} = useAccountStore();

  const [proposalsSchedule, setProposalsSchedule] = useState<
    ProposalSchedule[] | null
  >();
  const getProposalsSchedule = async () => {
    const scheduleResponse = getProposalsScheduleUseCase.execute({
      startDate,
      endDate,
      accountUuid: selectedAccountUuid || '',
    });

    return (await scheduleResponse).data ?? [];
  };

  const widgetData = useMemo(() => {
    if (!proposalsSchedule) return;

    return getWeekData(proposalsSchedule);
  }, [proposalsSchedule]);

  // eslint-disable-next-line @tanstack/query/no-rest-destructuring
  const {data, ...query} = useQuery({
    queryKey: getQueryKey({accountId: selectedAccountUuid}),
    queryFn: () => getProposalsSchedule(),
    placeholderData: keepPreviousData,
    enabled: !!selectedAccountUuid,
  });

  useEffect(() => {
    setProposalsSchedule(data ?? []);
  }, [data, setProposalsSchedule]);

  return {
    proposalsSchedule,
    widgetData,
    ...query,
  };
}

const getQueryKey = ({accountId}: {accountId: string | null}) => [
  'scheduleProposals',
  accountId,
];

useProposalsSchedule.getQueryKey = getQueryKey;
