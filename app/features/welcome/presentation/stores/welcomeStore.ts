import {WelcomeSlide} from '@app/features/welcome/domain/entities/WelcomeSlide';
import {t} from 'i18next';
import {create} from 'zustand';

interface WelcomeStore {
  currentSlide: number;
  slides: WelcomeSlide[];
  setCurrentSlide: (slide: number) => void;
}

export const useWelcomeStore = create<WelcomeStore>(set => ({
  currentSlide: 0,
  slides: [
    {
      id: 1,
      title: t('welcome.slides.0.title'),
      description: t('welcome.slides.0.description'),
      image: require('@assets/images/welcome-image-1.png'),
    },
    {
      id: 2,
      title: t('welcome.slides.1.title'),
      description: t('welcome.slides.1.description'),
      image: require('@assets/images/welcome-image-2.png'),
    },
  ],
  setCurrentSlide: (value: number) => set(() => ({currentSlide: value})),
}));
