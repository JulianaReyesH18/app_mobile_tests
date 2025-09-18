import {
  FileMedia,
  SelectedMedia,
} from '@app/features/proposals/presentation/screens/conversation/components/PreviewList/types';
import {BriefBrandFilesValues} from '@app/features/brief/domain/entities/brief';
import FileUtils from './FileUtils';

export const getLastExtension = (filename: string): string => {
  const regex1 = RegExp(/\.([^.]+)$/);
  const match = regex1.exec(filename);
  return match ? match[1] : '';
};

export const mapPickerResponse = async (
  assets: any[],
): Promise<SelectedMedia[]> => {
  return Promise.all(
    (assets || []).map(async item => {
      const fileExtension = getLastExtension(item.fileName);

      return {
        fileExtension: fileExtension,
        filePath: item.uri || '',
        name: FileUtils.sanitizeFilename(item.fileName as string),
      };
    }),
  );
};

export const mapDocumentResponse = (files: any[]): FileMedia[] => {
  return files.map(file => ({
    fileExtension: getLastExtension(file.name),
    filePath: file.uri,
    name: file.name as string,
    size: file.size || 0,
  }));
};

export const mapBriefDocumentResponse = (
  files: any[],
): BriefBrandFilesValues[] => {
  return files.map(file => ({
    extension: getLastExtension(file.name),
    url: file.uri,
    name: file.name as string,
    size: file.size ?? 0,
  }));
};

export type ImageSize = 'small' | 'medium' | 'large' | 'original';

const IMAGE_SIZE_SUFIX: {[x in ImageSize]: string} = {
  small: '-small-thumbnail',
  medium: '-medium-thumbnail',
  large: '-full-hd',
  original: '',
};

export const getOptimizedImageUri = (uri: string, size: ImageSize): string => {
  const splittedUri = uri?.split('.');
  const extension = splittedUri.slice(-1)[0];

  const imageSizeSuffix = IMAGE_SIZE_SUFIX[size];

  const urlWithSuffix = `${splittedUri
    .slice(0, -1)
    .join('.')}${imageSizeSuffix}.${extension}`;

  return urlWithSuffix;
};
