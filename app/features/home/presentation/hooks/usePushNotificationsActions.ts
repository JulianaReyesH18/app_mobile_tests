import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {container, TYPES} from '@app/common/inversify.config';
import {DataState, DataFailed} from '@app/common/resources/DataState';
import DeviceTokenUpdate from '@app/common/utils/PushNotification/domain/entities/DeviceTokenUpdate';
import RemoveDeviceTokenUseCase from '@app/common/utils/PushNotification/use_cases/removeDeviceTokenUseCase';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {useMutation} from '@tanstack/react-query';
import SubscribeToTopicUseCase from '@app/common/utils/PushNotification/use_cases/subscribeToTopicUseCase';

const removeDeviceTokenUseCase = container.get<RemoveDeviceTokenUseCase>(
  TYPES.RemoveDeviceTokenUseCase,
);
const subscribeToTopicUseCase = container.get<SubscribeToTopicUseCase>(
  TYPES.SubscribeToTopicUseCase,
);

const usePushNotificationActions = () => {
  const {user} = useUserStore();
  const [_, setNotificationToken] = useAppStorage<string>(
    AppStorageKeys.FcmToken,
    '',
  );
  const removeDeviceSubscriptionMutation = useMutation<
    DataState<DeviceTokenUpdate>,
    DataFailed,
    {deviceToken: string},
    unknown
  >({
    mutationFn: async ({deviceToken}: {deviceToken: string}) => {
      return await removeDeviceTokenUseCase.execute({
        userId: user?.id || '',
        deviceToken: deviceToken,
      });
    },
    mutationKey: ['removeDeviceSubscription'],
    onSuccess: () => {
      setNotificationToken('');
    },
  });

  const subscribeToTopicMutation = useMutation<
    DataState<DeviceTokenUpdate>,
    DataFailed,
    {topic: string},
    unknown
  >({
    mutationFn: ({topic}: {topic: string}) => {
      return subscribeToTopicUseCase.execute({
        userId: user?.id || '',
        topic,
      });
    },
  });

  return {
    removeDeviceSubscriptionMutation,
    subscribeToTopicMutation,
  };
};

export default usePushNotificationActions;
