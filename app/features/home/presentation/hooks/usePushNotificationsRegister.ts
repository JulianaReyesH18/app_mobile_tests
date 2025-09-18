import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {container, TYPES} from '@app/common/inversify.config';
import {DataState, DataFailed} from '@app/common/resources/DataState';
import DeviceTokenUpdate from '@app/common/utils/PushNotification/domain/entities/DeviceTokenUpdate';
import DeviceTokenRepository from '@app/common/utils/PushNotification/domain/repositories/deviceTokenRepository';
import SaveDeviceTokenUseCase, {
  UpdateDeviceTokenUseCaseProps,
} from '@app/common/utils/PushNotification/use_cases/saveDeviceTokenUseCase';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {getMessaging} from '@react-native-firebase/messaging';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {useEffect} from 'react';
import usePushNotificationActions from './usePushNotificationsActions';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

const deviceTokenRepository = container.get<DeviceTokenRepository>(
  TYPES.DeviceTokenRepository,
);
const saveDeviceTokenUseCase = container.get<SaveDeviceTokenUseCase>(
  TYPES.SaveDeviceTokenUseCase,
);

const usePushNotificationRegister = () => {
  const {user} = useUserStore();
  const {selectedAccountUuid} = useAccountStore();
  const queryClient = useQueryClient();
  const {subscribeToTopicMutation} = usePushNotificationActions();
  const [notificationToken, setNotificationToken] = useAppStorage<string>(
    AppStorageKeys.FcmToken,
    '',
  );
  const saveDeviceTokenMutation = useMutation<
    DataState<DeviceTokenUpdate>,
    DataFailed,
    UpdateDeviceTokenUseCaseProps,
    unknown
  >({
    mutationFn: (params: UpdateDeviceTokenUseCaseProps) => {
      return saveDeviceTokenUseCase.execute({
        userId: params.userId,
        deviceToken: params.deviceToken,
      });
    },
  });

  const getPushNotificationTokenQuery = useQuery({
    queryKey: ['pushNotificationToken'],
    queryFn: () => deviceTokenRepository.requestToken(),
    placeholderData: keepPreviousData,
    enabled: !!user?.id,
  });

  const setupDeviceToken = () => {
    const fetchedFcmToken = getPushNotificationTokenQuery.data?.data;
    const shouldSaveToken =
      !!fetchedFcmToken &&
      fetchedFcmToken !== notificationToken &&
      saveDeviceTokenMutation.isIdle;
    if (shouldSaveToken) {
      saveDeviceTokenMutation.mutate(
        {
          userId: user?.id || '',
          deviceToken: fetchedFcmToken,
        },
        {
          onSuccess: () => {
            setNotificationToken(fetchedFcmToken);
            subscribeToTopicMutation.mutate(
              {topic: user?.id || ''},
              {
                onSuccess: () => {
                  subscribeToTopicMutation.mutate({
                    topic: selectedAccountUuid || '',
                  });
                },
              },
            );
          },
        },
      );
    }
  };

  const refreshToken = (token: string) => {
    saveDeviceTokenMutation.mutate(
      {
        userId: user?.id || '',
        deviceToken: token,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ['pushNotificationToken'],
          });
          setNotificationToken(token);
        },
      },
    );
  };

  useEffect(() => {
    if (getPushNotificationTokenQuery.isSuccess && user?.id) {
      setupDeviceToken();
    }

    return getMessaging().onTokenRefresh(refreshToken);
  }, [
    getPushNotificationTokenQuery.data?.data,
    notificationToken,
    saveDeviceTokenMutation.isIdle,
    user?.id,
  ]);

  return {
    refreshToken,
    getPushNotificationTokenQuery,
  };
};

export default usePushNotificationRegister;
