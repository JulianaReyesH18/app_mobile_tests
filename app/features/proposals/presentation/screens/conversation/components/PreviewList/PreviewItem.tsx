import React from 'react';
import {isImageExtension, isVideoExtension} from '@app/common/utils/FileUtils';
import VideoPreview from './VideoPreview';
import ImagePreview from './ImagePreview';
import FilePreview from './FilePreview';
import {Media} from './types';

interface PreviewItemProps extends Media {
  onRemove: (name: string, type: 'gallery' | 'file') => void;
}

const PreviewItem: React.FC<PreviewItemProps> = ({
  fileExtension,
  filePath,
  name,
  size,
  onRemove,
}) => {
  if (isImageExtension(fileExtension)) {
    return (
      <ImagePreview
        thumbnailUrl={filePath}
        fileName={name}
        onRemove={() => onRemove(name, 'gallery')}
      />
    );
  }

  if (isVideoExtension(fileExtension)) {
    return (
      <VideoPreview
        thumbnailUrl={filePath}
        fileName={name}
        onRemove={() => onRemove(name, 'gallery')}
      />
    );
  }

  return (
    <FilePreview
      thumbnailUrl={filePath}
      fileName={name}
      onRemove={() => onRemove(name, 'file')}
      fileExtension={fileExtension}
      size={size}
    />
  );
};

export default PreviewItem;
