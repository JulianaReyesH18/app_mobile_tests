import RNFS from 'react-native-fs';

export type Response = {
  uri: string;
  width: number;
  height: number;
};

interface UseCropImageProps {
  handleUploadLogo: (encodedImage: string, imageExtension: string) => void;
}
const useCropImage = ({handleUploadLogo}: UseCropImageProps) => {
  const handleOnCropImage = (res: Response) => {
    RNFS.readFile(res.uri, 'base64').then(encodedImage => {
      const imageExtension = res.uri.split('.').pop();
      handleUploadLogo(encodedImage, imageExtension || '');
    });
  };

  return {
    handleOnCropImage,
  };
};

export default useCropImage;
