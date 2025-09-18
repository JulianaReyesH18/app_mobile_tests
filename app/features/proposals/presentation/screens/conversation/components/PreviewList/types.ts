import {AllowedExtension} from '@app/common/utils/FileUtils';

export interface SelectedMedia {
  fileExtension: AllowedExtension;
  filePath: string;
  name: string;
  thumbnailUrl?: string;
}

export interface FileMedia extends SelectedMedia {
  size: number;
}

export type Media = SelectedMedia & FileMedia;

export interface FeedbackMedia {
  gallery: SelectedMedia[] | null;
  file: FileMedia[] | null;
  audio: SelectedMedia | null;
}

export interface PreviewListProps {
  selectedMedia: Media[];
  removeMediaItem: (id: string, type: 'gallery' | 'file') => void;
}

export interface PreviewItemProps {
  thumbnailUrl?: string;
  onRemove: (id: string) => void;
  fileName: string;
}

export interface FilePreviewItemProps extends PreviewItemProps {
  fileExtension: AllowedExtension;
  size: number;
}
