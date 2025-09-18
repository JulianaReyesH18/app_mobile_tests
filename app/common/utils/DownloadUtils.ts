import {t} from 'i18next';
import {Platform, PermissionsAndroid, Alert} from 'react-native';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import RNFetchBlob from 'react-native-blob-util';

export type DownloadFile = {
  url: string;
  fileName: string;
};

/**
 * Downloads a file and saves it to the appropriate directory.
 * @param url - The URL of the file to download.
 * @param fileName - The name of the file (e.g., `example.pdf`).
 */
export const downloadFiles = async (
  files: DownloadFile[],
): Promise<boolean> => {
  try {
    const hasPermissions = await handleRequestPermissions();

    if (!hasPermissions) {
      Alert.alert(
        t('common.permissionDenied'),
        t('common.accessFilesRequired'),
      );
      return false;
    }

    for (const file of files) {
      if (Platform.OS === 'android') {
        await handleAndroidDownload(file.url, file.fileName);
      } else if (Platform.OS === 'ios') {
        await handleIOSDownload(file.url, file.fileName);
      }
    }

    return true;
  } catch (error) {
    return false;
  }
};

const handleRequestPermissions = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    return await requestAndroidPermissions();
  }
  return true;
};

// Android-specific download handler
const handleAndroidDownload = async (
  url: string,
  fileName: string,
): Promise<void> => {
  const dirs = RNFetchBlob.fs.dirs;
  const isPdf = fileName.split('.').pop() === 'pdf';

  const downloadFolder = isPdf ? dirs.LegacyDownloadDir : dirs.LegacyDCIMDir;

  let path = downloadFolder + '/' + fileName;
  await RNFetchBlob.config({
    fileCache: true,
    indicator: true,
    path: path,
    addAndroidDownloads: {
      useDownloadManager: true,
      notification: true,
      path: path,
    },
  }).fetch('GET', url);

  return;
};

// iOS-specific download handler
const handleIOSDownload = async (
  url: string,
  fileName: string,
): Promise<void> => {
  const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

  try {
    // Download the file
    const result = await RNFS.downloadFile({fromUrl: url, toFile: downloadPath})
      .promise;

    if (result.statusCode === 200) {
      // Open the file
      await Share.open({url: downloadPath});
    } else {
      throw new Error('Failed to download file');
    }
  } catch (error) {
    return;
  }
};

// Android permissions request
const requestAndroidPermissions = async (): Promise<boolean> => {
  const platformVersion = Platform.Version as number;

  if (platformVersion >= 33) {
    return true;
  } else {
    const writePermission = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    );
    return writePermission === PermissionsAndroid.RESULTS.GRANTED;
  }
};

const handleAndroidTemporaryMediaDownload = async (
  url: string,
  fileName: string,
): Promise<{path: string} | null> => {
  const downloadPath = `${RNFetchBlob.fs.dirs.CacheDir}/${fileName}`;
  try {
    const response = await RNFetchBlob.config({
      fileCache: true,
      indicator: true,
      path: downloadPath,
    }).fetch('GET', url);

    return {path: response.path()};
  } catch (e) {
    return null;
  }
};

const handleIOSTemporaryMediaDownload = async (
  url: string,
  fileName: string,
): Promise<{path: string} | null> => {
  const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

  try {
    const result = await RNFS.downloadFile({fromUrl: url, toFile: downloadPath})
      .promise;

    if (result.statusCode === 200) {
      return {path: downloadPath};
    } else {
      throw new Error('Failed to download file');
    }
  } catch (error) {
    return null;
  }
};

export const downloadTemporaryMediaFile = async (
  url: string,
  fileName: string,
): Promise<{path: string} | null> => {
  const hasPermissions = await handleRequestPermissions();

  if (!hasPermissions) {
    Alert.alert(t('common.permissionDenied'), t('common.accessFilesRequired'));
    return null;
  }

  if (Platform.OS === 'android') {
    return await handleAndroidTemporaryMediaDownload(url, fileName);
  } else if (Platform.OS === 'ios') {
    return await handleIOSTemporaryMediaDownload(url, fileName);
  }
  return null;
};

export const removeFileFromCache = async (path: string): Promise<void> => {
  if (Platform.OS === 'android') {
    await RNFetchBlob.fs.unlink(path);
  } else {
    await RNFS.unlink(path);
  }
};
