import {create} from 'zustand';
import {
  GalleryCategory,
  GalleryFile,
  GallerySelectedMedia,
} from '@app/features/gallery/domain/entities/GalleryEntities';

interface GalleryStore {
  categories: GalleryCategory[] | null;
  setCategories: (categories: GalleryCategory[]) => void;
  galleryFiles: GalleryFile[] | null;
  setGalleryFiles: (galleryFiles: GalleryFile[]) => void;
  filter: string;
  setFilter: (filter: string) => void;
  selectedCategory: GalleryCategory | null;
  setSelectedCategory: (selectedCategory: GalleryCategory | null) => void;
  filesToUpload: GallerySelectedMedia[] | null;
  setFilesToUpload: (files: GallerySelectedMedia[] | null) => void;
  filesToUploadCategory: GalleryCategory | null;
  setFilesToUploadCategory: (category: GalleryCategory | null) => void;
  reset: () => void;
}

const initialState = {
  categories: [],
  galleryFiles: [],
  filter: '',
  selectedCategory: null,
  filesToUpload: null,
  filesToUploadCategory: null,
};

export const useGalleryStore = create<GalleryStore>(set => ({
  ...initialState,
  setCategories: (categories: GalleryCategory[]) => set(() => ({categories})),
  setGalleryFiles: (galleryFiles: GalleryFile[]) => set(() => ({galleryFiles})),
  setFilter: (filter: string) => set(() => ({filter})),
  setSelectedCategory: (selectedCategory: GalleryCategory | null) =>
    set(() => ({selectedCategory})),
  setFilesToUpload: (files: GallerySelectedMedia[] | null) =>
    set(() => ({filesToUpload: files})),
  setFilesToUploadCategory: (category: GalleryCategory | null) =>
    set(() => ({filesToUploadCategory: category})),
  reset: () => set(() => ({...initialState})),
}));
