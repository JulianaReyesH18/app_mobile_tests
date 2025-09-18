import RNFetchBlob from 'react-native-blob-util';
import {
  Asset,
  ImageLibraryOptions,
  ImagePickerResponse,
  launchImageLibrary,
} from 'react-native-image-picker';
import {types} from 'react-native-document-picker';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';

export const Allowed_Image_Extensions = ['jpg', 'png'];
export const Allowed_Video_Extensions = ['mp4', 'mov'];
export const Allowed_Document_Extensions = [
  'docx',
  'doc',
  'pdf',
  'xlsx',
  'pptx',
];

export const Allowed_GalleryMedia_Extensions = [types.images, types.video];

export const Allowed_GalleryFile_Extensions = [types.pdf];
export const Allowed_BriefFileUpload_Extensions = [types.pdf, types.images];

export type AllowedExtension =
  | (typeof Allowed_Image_Extensions)[number]
  | (typeof Allowed_Video_Extensions)[number]
  | (typeof Allowed_Document_Extensions)[number];

// Type guard for image extensions
export const isImageExtension = (
  ext: AllowedExtension,
): ext is (typeof Allowed_Image_Extensions)[number] => {
  return Allowed_Image_Extensions.includes(ext);
};

// Type guard for video extensions
export const isVideoExtension = (
  ext: AllowedExtension,
): ext is (typeof Allowed_Video_Extensions)[number] => {
  return Allowed_Video_Extensions.includes(ext);
};

export const isFileExtension = (
  ext: AllowedExtension,
): ext is (typeof Allowed_Document_Extensions)[number] => {
  return Allowed_Document_Extensions.includes(ext);
};

// Map document extensions to UTI (Uniform Type Identifier)
export const docExtensionsToUtiMap = Allowed_Document_Extensions.map(
  extension => types[extension as keyof typeof types],
);

export const Maximum_Documents_Size = 5 * 1024 * 1024;
export const Maximum_Image_Size = 5 * 1024 * 1024;
export const Maximum_Video_Size = 5 * 1024 * 1024;

interface ValidateFileSizeParams {
  filePath: string;
  maxSize: number;
}

interface ValidateFileParams {
  asset: Asset;
  maximumSize: number;
  allowedExtensions: string[];
}

const SIZE_UNITS = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];

class FileUtils {
  static verifyFileExtension({
    filename,
    extensions,
  }: {
    filename: string;
    extensions: string[];
  }): boolean {
    const fileExtension = filename.split('.').pop();
    return extensions.includes(fileExtension || '');
  }

  static async validateFileSize({
    filePath,
    maxSize,
  }: ValidateFileSizeParams): Promise<boolean> {
    try {
      const stats = await RNFetchBlob.fs.stat(filePath);
      return stats.size <= maxSize;
    } catch (error) {
      return false;
    }
  }

  static async openMediaPicker(
    options: ImageLibraryOptions,
  ): Promise<ImagePickerResponse | null> {
    try {
      const libraryResult = await launchImageLibrary(options);
      return libraryResult;
    } catch (error) {
      return null;
    }
  }
  public static async validateFile({
    asset,
    maximumSize,
    allowedExtensions,
  }: ValidateFileParams): Promise<boolean> {
    try {
      const fileSize = asset?.fileSize || Infinity;
      if (fileSize > maximumSize) {
        console.log(`File size exceeded: ${asset.fileName}`);
        return false;
      }

      const extensionAllowed = FileUtils.verifyFileExtension({
        filename: asset.fileName || '',
        extensions: allowedExtensions,
      });

      if (!extensionAllowed) {
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error validating file:', error);
      return false;
    }
  }

  public static byteToMB(byte: number): number {
    return byte / (1024 * 1024);
  }

  public static bytesForHuman(bytes: number, decimals: number = 2): string {
    if (bytes === 0) return `0 ${SIZE_UNITS[0]}`;

    const factor = 1024;
    const exponent = Math.floor(Math.log(bytes) / Math.log(factor));
    const size = bytes / Math.pow(factor, exponent);

    return `${parseFloat(size.toFixed(decimals))} ${SIZE_UNITS[exponent]}`;
  }

  public static sanitizeFilename(filename: string) {
    // Normaliza el nombre de archivo y elimina diacríticos
    const normalized = filename
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      // Reemplaza caracteres no permitidos con un guion bajo
      .replace(/[^a-zA-Z0-9.\-_]+/g, '_')
      // Elimina espacios adicionales al principio y al final
      .trim();

    return normalized;
  }

  public static handleOpenFile = async (
    fileUrl: string,
    fileName: string,
    errorCallback?: (error: unknown) => void,
  ) => {
    try {
      const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
      await RNFS.downloadFile({
        fromUrl: fileUrl,
        toFile: filePath,
      }).promise;

      await FileViewer.open(filePath, {showOpenWithDialog: false});
    } catch (error) {
      console.error('Error handling file:', error);
      errorCallback?.(error);
    }
  };

  public static getAbbreviatedFilename = (
    url: string,
    charactersDisplay = 15,
  ) => {
    const filename = url.split('/').pop() || '';
    const lastDotIndex = filename.lastIndexOf('.');
    const name =
      lastDotIndex === -1 ? filename : filename.slice(0, lastDotIndex);
    const extension = lastDotIndex === -1 ? '' : filename.slice(lastDotIndex);
    const truncatedName =
      name.length > charactersDisplay
        ? `${name.slice(0, charactersDisplay)}..`
        : name;
    return `${truncatedName}${extension}`;
  };
}

export default FileUtils;
