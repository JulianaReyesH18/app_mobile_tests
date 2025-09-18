import {useMutation} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import UpdateAccountLogoUseCase from '../../domain/use_cases/updateAccountLogoUseCase';

const updateAccountLogoUseCase = container.get<UpdateAccountLogoUseCase>(
  TYPES.UpdateAccountLogoUseCase,
);

export default function UseAccountManagement() {
  const updateAccountLogoMutation = useMutation({
    mutationFn: ({
      image,
      accountId,
      fileExtension,
    }: {
      image: string;
      accountId: string;
      fileExtension: string;
    }) => {
      return updateAccountLogoUseCase.execute({
        image,
        accountId,
        fileExtension,
      });
    },
  });

  return {updateAccountLogoMutation};
}
