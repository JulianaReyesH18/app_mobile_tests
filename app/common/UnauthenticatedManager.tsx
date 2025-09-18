import LoginScreen from '@app/features/auth/presentation/screens/login/LoginScreen';
import VerifyAccountScreen from '@app/features/auth/presentation/screens/verify_account/VerifiyAccountScreen';
import useAppStorage, {
  AppStorageKeys,
  DeviceKnownTypes,
} from '@app/common/hooks/useAppStorage';

const UnauthenticatedManager = () => {
  const [knownDevice] = useAppStorage<string>(
    AppStorageKeys.IsKnownDevice,
    DeviceKnownTypes.Unknown,
  );

  return knownDevice === DeviceKnownTypes.Known ? (
    <LoginScreen />
  ) : (
    <VerifyAccountScreen />
  );
};

export default UnauthenticatedManager;
