import {downloadTemporaryMediaFile} from '@app/common/utils/DownloadUtils';
import {Platform} from 'react-native';
import PdfThumbnail from 'react-native-pdf-thumbnail';

export const getPdfThumbnailFromUrl = async (
  url: string,
  fileName: string,
  page: number = 0,
) => {
  let pdfSource = url;
  try {
    if (Platform.OS === 'android') {
      const filePath = await downloadTemporaryMediaFile(url, fileName);

      if (filePath?.path) {
        pdfSource = filePath?.path;
      }
    }

    const {uri} = await PdfThumbnail.generate(pdfSource, page);

    return uri;
  } catch (error) {
    console.error('Error generating PDF thumbnail:', error);
  }
};
