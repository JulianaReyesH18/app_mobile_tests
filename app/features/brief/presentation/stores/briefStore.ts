import {create} from 'zustand';
import {
  BriefBrandFilesValues,
  BriefSection,
} from '@app/features/brief/domain/entities/brief';
import {IWaveformRef} from '@simform_solutions/react-native-audio-waveform';

interface BriefStore {
  briefCountryCode: string;
  briefSections: BriefSection[];
  briefBrandFiles: BriefBrandFilesValues[];
  audioPlayerRef: React.RefObject<IWaveformRef> | null;
  audioRecorderRef: React.RefObject<IWaveformRef> | null;
  isCompleted: boolean;
  sectionIndex: number;
  formIndex: number | null;
  setAudioPlayerRef: (
    audioPlayerRef: React.RefObject<IWaveformRef> | null,
  ) => void;
  setAudioRecorderRef: (
    audioRecorderRef: React.RefObject<IWaveformRef> | null,
  ) => void;
  setBrandFiles: (briefBrandFiles: BriefBrandFilesValues[]) => void;
  clearBrandFiles: () => void;
  deleteBrandFile: (indexToDelete: number) => void;
  setBriefSections: (briefSections: BriefSection[]) => void;
  setIsCompleted: (isCompleted: boolean) => void;
  setSectionIndex: (sectionIndex: number) => void;
  setFormIndex: (formIndex: number | null) => void;
  setBriefCountryCode: (briefCountryCode: string) => void;
}

const initialState = {
  briefCountryCode: 'es',
  briefBrandFiles: [],
  briefSections: [],
  isCompleted: false,
  sectionIndex: 0,
  formIndex: null,
  audioPlayerRef: null,
  audioRecorderRef: null,
};

export const useBriefStore = create<BriefStore>(set => ({
  ...initialState,
  setSectionIndex: (sectionIndex: number) => set(() => ({sectionIndex})),
  setFormIndex: (formIndex: number | null) => set(() => ({formIndex})),
  setBrandFiles: (briefBrandFiles: BriefBrandFilesValues[]) =>
    set(state => ({
      briefBrandFiles: [...state.briefBrandFiles, ...briefBrandFiles],
    })),
  clearBrandFiles: () =>
    set(() => ({
      briefBrandFiles: [],
    })),
  deleteBrandFile: indexToDelete =>
    set(state => ({
      briefBrandFiles: state.briefBrandFiles.filter(
        (_, i) => i !== indexToDelete,
      ),
    })),
  setBriefSections: (briefSections: BriefSection[]) =>
    set(() => ({briefSections})),
  setIsCompleted: (isCompleted: boolean) => set(() => ({isCompleted})),
  setAudioPlayerRef: audioPlayerRef => set({audioPlayerRef}),
  setAudioRecorderRef: audioRecorderRef => set({audioRecorderRef}),
  setBriefCountryCode: (briefCountryCode: string) =>
    set(() => ({briefCountryCode})),
}));
