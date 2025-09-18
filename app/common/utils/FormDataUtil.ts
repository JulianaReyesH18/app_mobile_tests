import {SelectedMedia} from '@app/features/proposals/presentation/screens/conversation/components/PreviewList/types';
import {Platform} from 'react-native';

const MIME_TYPES: Record<string, string> = {
  //Video mime types
  mp4: 'video/mp4',
  mov: 'video/quicktime',
  //Document mime types
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  doc: 'application/msword',
  pdf: 'application/pdf',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  //Image mime types
  jpg: 'image/jpeg',
  png: 'image/png',
  //Audio mime types
  m4a: 'audio/aac',
  mp3: 'audio/mp3',
};

class FormDataUtil {
  static buildFormData = ({
    attachments,
    message,
    categoryUuid,
  }: {
    attachments?: SelectedMedia[];
    message?: string;
    categoryUuid?: string;
  }): FormData => {
    const formData = new FormData();
    if (message) {
      formData.append('message', message);
    }

    if (categoryUuid) {
      formData.append('category', categoryUuid);
    }

    if (attachments && attachments.length > 0) {
      attachments.forEach((attachment, index) => {
        const mimeType =
          MIME_TYPES[attachment.fileExtension] ||
          `application/${attachment.fileExtension}`;

        const isAndroid = Platform.OS === 'android';

        let filePath = attachment.filePath;
        if (attachment.fileExtension === 'pdf') {
          if (isAndroid) {
            filePath = filePath.startsWith('content://')
              ? filePath
              : `content://${filePath}`;
          } else {
            filePath = filePath.startsWith('file:///')
              ? filePath
              : `file:///${filePath}`;
          }
        } else {
          filePath = filePath.startsWith('file:///')
            ? filePath
            : `file:///${filePath}`;
        }

        formData.append(`file-${index}`, {
          uri: filePath,
          type: mimeType,
          name: attachment.name,
        });
      });
    }

    return formData;
  };

  static getMimeType = (fileExtension: string) => {
    return MIME_TYPES[fileExtension] || `application/${fileExtension}`;
  };
}

export default FormDataUtil;
