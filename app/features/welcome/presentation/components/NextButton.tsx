import PrimaryButton from '@app/common/components/PrimaryButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {type StackNavigation} from '@app/common/navigation/types';
import {useWelcomeStore} from '@app/features/welcome/presentation/stores/welcomeStore';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

const NextButton = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<StackNavigation>();

  const {slides, currentSlide, setCurrentSlide} = useWelcomeStore();
  const {trackEvent} = useEventTrack();

  const isLastSlide = currentSlide === slides.length - 1;
  const text: string = isLastSlide
    ? t('welcome.nextButton.lastSlide')
    : t('welcome.nextButton.next');

  const handlePress = () => {
    if (isLastSlide) {
      trackEvent('welcome.startButtonClicked');
      navigation.navigate(ScreenRouteConstants.AuthScreenManager);
    } else {
      trackEvent('welcome.nextButtonClicked');
      setCurrentSlide(currentSlide + 1);
    }
  };

  return <PrimaryButton text={text} onPress={handlePress} />;
};

export default NextButton;
