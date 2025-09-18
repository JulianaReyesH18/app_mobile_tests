import {TourStepConfig} from '@app/features/demosInApp/constants/steps';
import {t} from 'i18next';

export const GALLERY_TOUR_STEPS = {
  ADD_CONTENT: 'add_content',
  CATEGORIES: 'categories',
  SELECT_CATEGORY: 'select_category',
} as const;

export const GALLERY_TOUR_STEP_CONFIG: TourStepConfig[] = [
  {
    name: GALLERY_TOUR_STEPS.ADD_CONTENT,
    title: t('gallery.demo.addContent.title'),
    description: t('gallery.demo.addContent.description'),
    order: 1,
    backdropEnabled: false,
  },
  {
    name: GALLERY_TOUR_STEPS.CATEGORIES,
    title: t('gallery.demo.categories.title'),
    description: t('gallery.demo.categories.description'),
    order: 2,
    backdropEnabled: false,
  },
  {
    name: GALLERY_TOUR_STEPS.SELECT_CATEGORY,
    title: t('gallery.demo.selectCategory.title'),
    description: t('gallery.demo.selectCategory.description'),
    order: 3,
    backdropEnabled: false,
  },
];
