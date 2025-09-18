import {NavigationProp} from '@react-navigation/native';
import {GalleryFile} from '@app/features/gallery/domain/entities/GalleryEntities';

enum GalleryScreenRouteConstants {
  GalleryGridScreen = 'GalleryGridScreen',
  GalleryPreviewScreen = 'GalleryPreviewScreen',
}

export type GalleryStackParamList = {
  readonly GalleryGridScreen: undefined;
  readonly GalleryPreviewScreen: {
    readonly file: GalleryFile;
  };
};

export type GalleryStackNavigation = NavigationProp<GalleryStackParamList>;

export default GalleryScreenRouteConstants;
