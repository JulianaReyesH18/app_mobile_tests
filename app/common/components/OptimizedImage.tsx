import {useState} from 'react';

import {
  Image,
  ImageErrorEventData,
  ImageProps,
  NativeSyntheticEvent,
} from 'react-native';
import {getOptimizedImageUri, ImageSize} from '../utils/mediaUtils';

interface OptimizedVideoProps {
  size?: ImageSize;
  source: string;
}

export default function OptimizedImage({
  size = 'large',
  source,
  onError,
  ...rest
}: Readonly<OptimizedVideoProps & Omit<ImageProps, 'source'>>) {
  const [error, setError] = useState<boolean>(false);

  const optimizedVideoUri = getOptimizedImageUri(source, size);

  const handleError = (e: NativeSyntheticEvent<ImageErrorEventData>) => {
    onError?.(e);
    setError(true);
  };

  return (
    <Image
      source={{uri: error ? source : optimizedVideoUri}}
      onError={handleError}
      {...rest}
    />
  );
}
