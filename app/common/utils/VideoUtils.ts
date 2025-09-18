export type VideoSize = 'reduced' | 'small' | 'medium' | 'original';

const VIDEO_SIZE_SUFIX: {[x in VideoSize]: string} = {
  reduced: '-reduced',
  small: '-small-preview',
  medium: '-medium-preview',
  original: '',
};

export const getOptimizedVideoUri = (mediaUri: string, size: VideoSize) => {
  const splittedUri = mediaUri?.split('.');
  const extension = splittedUri.slice(-1)[0];

  const videoSizeSuffix = VIDEO_SIZE_SUFIX[size];

  const urlWithSuffix = `${splittedUri
    .slice(0, -1)
    .join('.')}${videoSizeSuffix}.${extension}`;

  return urlWithSuffix;
};
