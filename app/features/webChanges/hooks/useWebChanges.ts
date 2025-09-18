import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {container, TYPES} from '@app/common/inversify.config';
import {StackNavigation} from '@app/common/navigation/types';
import {DataSuccess} from '@app/common/resources/DataState';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {PlanName} from '@app/features/subscription/domain/entities/subscription';
import useSubscriptionDetails from '@app/features/subscription/presentation/hooks/useSubscriptionDetails';
import NotifyWebChangesUseCase, {
  NotifyWebChangesUseCaseParams,
} from '@app/features/accounts/domain/use_cases/notifyWebChangesUseCase';
import {useNavigation} from '@react-navigation/native';
import {useMutation} from '@tanstack/react-query';
import {useTranslation} from 'react-i18next';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';

const notifyWebChangesUseCase = container.get<NotifyWebChangesUseCase>(
  TYPES.NotifyWebChangesUseCase,
);

const WebChangesAllowedPlans = [PlanName.AVANZADO, PlanName.TURBO];

export default function useWebChanges() {
  const {navigate} = useNavigation<StackNavigation>();
  const {showAlert} = userGlobalAlertStore();
  const {selectedAccount} = useSelectedAccount();
  const {data, isPendingToCancel} = useSubscriptionDetails();
  const hasSubscription = selectedAccount?.hasActiveSub || false;
  const {enableWebChangesRequestApp} = useEnableFeatures();
  const hasAccess =
    WebChangesAllowedPlans.includes(data?.plan_name as PlanName) &&
    hasSubscription &&
    !isPendingToCancel &&
    enableWebChangesRequestApp;

  const notifyWebChangesMutation = useMutation({
    mutationFn: (params: NotifyWebChangesUseCaseParams) =>
      notifyWebChangesUseCase.execute(params),
  });
  const {t} = useTranslation();

  const handleNotifyWebChanges = () => {
    notifyWebChangesMutation.mutate(
      {accountUuid: selectedAccount?.uuid || ''},
      {
        onSuccess: dataMutation => {
          if (dataMutation instanceof DataSuccess) {
            navigate(ScreenRouteConstants.WebChangesRequestScreen, {
              hasAccess,
            });
            return;
          }
          showAlert({
            showIcon: true,
            message: t('webChanges.notification.error'),
            type: 'error',
          });
        },
      },
    );
  };

  return {hasAccess, notifyWebChangesMutation, handleNotifyWebChanges};
}
