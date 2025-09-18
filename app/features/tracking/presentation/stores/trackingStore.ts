import {create} from 'zustand';
import {ProjectEntity} from '../../domain/entities/project';

type TrackingStoreState = {
  projects: ProjectEntity[] | null;
  currentProjectId: string | null;
};

type TrackingStoreActions = {
  setProjects: (projects: ProjectEntity[] | null) => void;
  setCurrentProject: (currentProject: string | null) => void;
};

const trackingStoreInitialState: TrackingStoreState = {
  projects: null,
  currentProjectId: null,
};

export const useTrackingStore = create<
  TrackingStoreState & TrackingStoreActions
>(set => ({
  ...trackingStoreInitialState,
  setProjects: (projects: ProjectEntity[] | null) => set(_ => ({projects})),
  setCurrentProject: (currentProjectId: string | null) =>
    set(_ => ({currentProjectId})),
}));
