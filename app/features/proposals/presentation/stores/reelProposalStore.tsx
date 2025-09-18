import {create} from 'zustand';

export interface markerContent {
  start_second: number;
  end_second: number;
  content: string;
}
export interface markerType extends markerContent {
  id: string;
}

interface ReelProposalStore {
  markers: Array<markerType>;
  addMarker: (marker: markerContent) => void;
  updateMarkerContent: (id: string, content: string) => void;
  removeMarker: (id: string) => void;
  clearMarkers: () => void;
}

export const useReelProposalStore = create<ReelProposalStore>((set, _get) => ({
  markers: [],
  addMarker: marker => {
    const markerCount = _get().markers.length;
    const id = `${markerCount.toString()}-${marker.content.slice(3)}`;
    const newMarker = {...marker, id};

    const sortedMarkers = [..._get().markers, newMarker].sort(
      (a, b) => a.start_second - b.start_second,
    );
    set({markers: sortedMarkers});
  },
  updateMarkerContent: (id: string, content: string) => {
    const markers = _get().markers;
    const index = markers.findIndex(marker => marker.id === id);
    if (index > -1) {
      markers[index].content = content;
      set({markers});
    }
  },
  removeMarker: (id: string) => {
    const markers = _get().markers;
    const index = markers.findIndex(marker => marker.id === id);
    if (index > -1) {
      markers.splice(index, 1);
      set({markers});
    }
  },
  clearMarkers: () => {
    set({markers: []});
  },
}));
