import {TYPES, container} from '@app/common/inversify.config';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {useEffect} from 'react';
import GetDigitalIdentityUseCase from '../../domain/use_cases/getDigitalIdentityUseCase';
import {useDigitalIdentityStore} from '../stores/digitalIdentityStore';

const getDigitalIdentityUseCase = container.get<GetDigitalIdentityUseCase>(
  TYPES.GetDigitalIdentityUseCase,
);

export default function useDigitalIdentity(accountId: string) {
  const {digitalIdentity, setDigitalIdentity} = useDigitalIdentityStore();

  async function getDigitalIdentity(accountId: string) {
    const proposalsResponse = await getDigitalIdentityUseCase.execute({
      accountId,
    });

    return proposalsResponse.data;
  }

  const {data, ...query} = useQuery({
    queryKey: ['digitalIdentity', accountId],
    queryFn: () => getDigitalIdentity(accountId),
    placeholderData: keepPreviousData,
    enabled: !!accountId,
  });

  useEffect(() => {
    setDigitalIdentity(data ?? null);
  }, [data]);

  return {digitalIdentity, ...query};
}
