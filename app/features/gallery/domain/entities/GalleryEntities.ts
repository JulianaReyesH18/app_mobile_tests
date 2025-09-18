import {AllowedExtension} from '@app/common/utils/FileUtils';

export interface GalleryFile {
  uuid: string;
  content: string;
  type: 'img' | 'video' | 'pdf';
}

export interface GalleryCategory {
  uuid: string;
  name: string;
}

export interface GallerySelectedMedia {
  fileExtension: AllowedExtension;
  filePath: string;
  name: string;
  thumbnailUrl?: string;
}

export interface GalleryFileMedia extends GallerySelectedMedia {
  size: number;
}

export type GalleryMedia = GallerySelectedMedia & GalleryFileMedia;
