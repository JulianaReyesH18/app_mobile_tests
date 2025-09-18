import {Image} from 'react-native';

export function getImageAspectRatio(imageUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!imageUrl) {
      reject(new Error('No image URL provided'));
      return;
    }

    Image.getSize(
      imageUrl,
      (width, height) => {
        resolve(`${width}/${height}`);
      },
      error => {
        reject(error);
      },
    );
  });
}
