import {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import {ProposalStackNavigation} from '@app/common/navigation/proposal_stack_navigator/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import useBrief from './useBrief';
import {useBriefStore} from '../stores/briefStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useSubscriptionDetails from '@app/features/subscription/presentation/hooks/useSubscriptionDetails';
import {useQueryClient} from '@tanstack/react-query';
import useBriefProgress from './useBriefProgress';
import useAppStorage, {
  AppStorageKeys,
  UserStorageValue,
} from '@app/common/hooks/useAppStorage';

export const useBriefFlow = () => {
  const navigation = useNavigation<ProposalStackNavigation & StackNavigation>();
  const {
    isCompleted,
    sectionIndex,
    formIndex,
    setSectionIndex,
    setFormIndex,
    setIsCompleted,
    setBriefSections,
  } = useBriefStore();
  const {briefSections, isFirstTime} = useBrief();
  const {trackEvent} = useEventTrack();
  const {selectedAccount} = useSelectedAccount();
  const {data} = useSubscriptionDetails();
  const queryClient = useQueryClient();
  const [hasCompletedBrief, setHasCompletedBrief] =
    useAppStorage<UserStorageValue>(AppStorageKeys.HasCompletedBrief, {});
  const userHasCompletedBrief = selectedAccount
    ? hasCompletedBrief[selectedAccount?.uuid]
    : false;
  const [isFirstTimeBriefLocalStorage, setIsFirstTimeBriefLocalStorage] =
    useAppStorage<UserStorageValue>(AppStorageKeys.IsFirstTimeBrief, {});
  const isUsersFirstTimeBrief = selectedAccount
    ? isFirstTimeBriefLocalStorage[selectedAccount?.uuid]
    : false;

  useEffect(() => {
    if (isCompleted) {
      !userHasCompletedBrief &&
        trackEvent('brief.briefCompleted', {
          brief_id: selectedAccount?.uuid,
          timestamp: new Date().toISOString(),
          user_plan: data?.plan_name,
        });

      queryClient.invalidateQueries({
        queryKey: useBriefProgress.getQueryKey(
          'section',
          selectedAccount?.uuid ?? null,
        ),
      });

      navigation.reset({
        index: 0,
        routes: [{name: ScreenRouteConstants.AppTabNavigation}],
      });
    }
  }, [isCompleted, navigation, selectedAccount?.uuid]);

  useEffect(() => {
    if (isFirstTime && !isUsersFirstTimeBrief) {
      trackEvent('brief.briefStarted', {
        brief_id: selectedAccount?.uuid,
        timestamp: new Date().toISOString(),
        user_plan: data?.plan_name,
      });

      selectedAccount &&
        setIsFirstTimeBriefLocalStorage({[selectedAccount?.uuid]: true});
    }

    if (!isFirstTime && briefSections.length > 0) {
      trackEvent('brief.briefReturnedLater', {
        brief_id: selectedAccount?.uuid,
        timestamp: new Date().toISOString(),
        step_position: currentForm?.id,
      });
    }
  }, [isFirstTime, selectedAccount?.uuid, data?.plan_name]);

  const currentSection = briefSections[sectionIndex];
  const currentForm =
    formIndex !== null && currentSection
      ? currentSection.forms[formIndex]
      : null;
  const isSectionIntro = formIndex === null;
  const isFirstSection = sectionIndex === 0;

  const reset = () => {
    queryClient.invalidateQueries({
      queryKey: useBriefProgress.getQueryKey(
        'section',
        selectedAccount?.uuid ?? null,
      ),
    });
    setSectionIndex(0);
    setFormIndex(null);
    setIsCompleted(false);
    setBriefSections([]);
  };

  const goToPrevious = () => {
    if (isSectionIntro) {
      if (isFirstSection) {
        navigation.goBack();
      }

      const previousSectionIndex = sectionIndex - 1;
      const previousSection = briefSections[previousSectionIndex];
      const previousSectionLastFormIndex = previousSection?.forms.length - 1;

      setSectionIndex(previousSectionIndex);
      setFormIndex(previousSectionLastFormIndex);
      return;
    }

    const isFirstForm = formIndex === 0;
    if (isFirstForm) {
      setFormIndex(null);
      return;
    }

    setFormIndex(formIndex - 1);
  };

  const goToNext = () => {
    const forms = briefSections[sectionIndex].forms ?? [];
    const sections = briefSections ?? [];
    const isLastSection = sectionIndex === sections.length - 1;

    if (isLastSection) {
      setIsCompleted(true);

      selectedAccount && setHasCompletedBrief({[selectedAccount?.uuid]: true});

      return;
    }

    if (isSectionIntro) {
      setFormIndex(0);
      return;
    }

    if (formIndex !== null && formIndex < forms.length - 1) {
      setFormIndex(formIndex + 1);
      return;
    }

    if (sectionIndex < sections.length - 1) {
      setSectionIndex(sectionIndex + 1);
      setFormIndex(null);
      return;
    }

    reset();
  };

  return {
    currentSection,
    currentForm,
    isSectionIntro,
    goToNext,
    goToPrevious,
    reset,
  };
};
