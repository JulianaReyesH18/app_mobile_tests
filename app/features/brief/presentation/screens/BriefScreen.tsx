import {SafeAreaView} from 'react-native';
import React, {useEffect, useRef} from 'react';
import tw from 'styles';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import BriefSection from '../components/BriefSection';
import {Provider as PaperProvider, DefaultTheme} from 'react-native-paper';
import {useBriefFlow} from '../hooks/useBriefFlow';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useBriefStore} from '../stores/briefStore';
import {useKeyboard} from '@app/common/hooks/useKeyboard';

const ANDROID_BOTTOM_PADDING = 16;
const ANDROID_TOP_PADDING = 16;

const BriefScreen = () => {
  const {bottom, top} = useSafeAreaInsets();
  const {trackEvent} = useEventTrack();
  const {selectedAccountUuid: accountUuid} = useAccountStore();
  const progressHasBeenRestored = useRef(false);

  const {
    currentSection,
    currentForm,
    isSectionIntro,
    goToNext,
    goToPrevious,
    reset,
  } = useBriefFlow();
  const {isCompleted, briefSections, setSectionIndex, setFormIndex} =
    useBriefStore();
  const {isKeyboardVisible} = useKeyboard({});

  useEffect(() => {
    return () => {
      if (!isCompleted) {
        trackEvent('brief.briefAbandoned', {
          brief_id: accountUuid,
          timestamp: new Date().toISOString(),
          step_position: currentForm?.id,
        });
      }

      progressHasBeenRestored.current = false;
      reset();
    };
  }, []);

  useEffect(() => {
    if (progressHasBeenRestored.current) {
      return;
    }

    const everySectionIsCompleted =
      briefSections.length > 0 &&
      briefSections.every(
        section => section.traceable === false || section.is_completed,
      );

    if (everySectionIsCompleted) {
      return;
    }

    if (briefSections.length > 0) {
      const incompleteSection = briefSections.findIndex(
        section => !section.is_completed,
      );

      if (incompleteSection !== -1) {
        setSectionIndex(incompleteSection);

        const incompleteForm = briefSections[
          incompleteSection
        ].forms?.findIndex(form => !form.is_completed);

        if (incompleteForm > 0) {
          setFormIndex(incompleteForm);
        }
      }

      progressHasBeenRestored.current = true;
    }
  }, [briefSections]);

  if (!currentSection) return null;

  return (
    <PaperProvider theme={DefaultTheme}>
      <SafeAreaView
        style={tw`flex-1 android:pb-[${
          bottom + (!isKeyboardVisible ? ANDROID_BOTTOM_PADDING : 0)
        }px] android:pt-[${top + ANDROID_TOP_PADDING}px]`}>
        <BriefSection
          currentSection={currentSection}
          currentForm={currentForm}
          isSectionIntro={isSectionIntro}
          goToNext={goToNext}
          goToPrevious={goToPrevious}
        />
      </SafeAreaView>
    </PaperProvider>
  );
};

export default BriefScreen;
