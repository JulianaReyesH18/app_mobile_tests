import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useEnableFeatures from './hooks/useEnableFeatures';
import {useBriefStore} from '@app/features/brief/presentation/stores/briefStore';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import useAppStorage, {AppStorageKeys} from './hooks/useAppStorage';
import {DemoStorageValue} from '@app/features/demosInApp/constants/steps';
import BriefOnboardingScreen from '../features/home/presentation/screens/BriefOnboardingScreen';
import AppTabNavigation from './navigation/app_tab_navigator/AppTabNavigation';
import VideoTutorialStackNavigator from './navigation/vide_tutorial_navigator/VideoTutorialStackNavigator';
import LoadingIndicator from './components/LoadingIndicator';
import {useTranslation} from 'react-i18next';

const AuthenticatedNavigator = () => {
  const {isCompleted} = useBriefStore();
  const {selectedAccount} = useSelectedAccount();
  const {enableInAppBrief, enableVideoOnboarding} = useEnableFeatures();
  const {user, isLoading: isLoadingUserData} = useMyData();
  const {t} = useTranslation();
  const [hasCompletedOnboardingVideos] = useAppStorage<DemoStorageValue>(
    AppStorageKeys.HasCompletedOnboardingVideos,
    {},
  );
  const hasBriefCompleted = selectedAccount?.hasBriefCompleted ?? true;
  const shouldShowBriefOnboarding =
    enableInAppBrief && !hasBriefCompleted && !isCompleted;

  const userHasSeenVideoTutorial = user
    ? hasCompletedOnboardingVideos[user.id]
    : false;

  const isVideoOnboardingConfigLoading = enableVideoOnboarding === -1;

  if (isVideoOnboardingConfigLoading || isLoadingUserData) {
    return <LoadingIndicator text={t('common.loading')} />;
  }

  const isVideoOnboardingEnabled = enableVideoOnboarding === 1;
  if (isVideoOnboardingEnabled && !userHasSeenVideoTutorial) {
    return <VideoTutorialStackNavigator />;
  } else if (shouldShowBriefOnboarding) {
    return <BriefOnboardingScreen />;
  } else {
    return <AppTabNavigation />;
  }
};

export default AuthenticatedNavigator;
