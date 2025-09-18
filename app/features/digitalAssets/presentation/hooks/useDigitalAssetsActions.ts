import {AssetType} from '@app/features/digitalAssets/domain/entities';
import {ActionButtonType} from '../components/types';

export const useDigitalAssetsActions = () => {
  const getActions = (
    assetType: keyof typeof AssetType,
  ): ActionButtonType[] => {
    switch (assetType) {
      case 'WEB':
        return [
          {
            text: 'Solicitar cambios web',
            onPress: () => null,
          },
          {
            text: 'Solicitar asistencia',
            onPress: () => null,
          },
        ];

      case 'SOCIAL_MEDIA':
        return [
          {
            text: 'Ir a propuestas',
            onPress: () => null,
          },
          {
            text: 'Ir a comentarios y reseñas',
            onPress: () => null,
          },
        ];

      case 'SEO':
        return [
          {
            text: 'Escanear antivirus',
            onPress: () => null,
          },
          {
            text: 'Ir a mi email',
            onPress: () => {
              console.log('Opening email app...');
            },
          },
        ];

      default:
        return [];
    }
  };

  const getFaqItems = (
    assetType: keyof typeof AssetType,
  ): ActionButtonType[] => {
    switch (assetType) {
      case 'WEB':
        return [
          {
            text: '¿Ejemplo de pregunta?',
            onPress: () => null,
          },
          {
            text: '¿Ejemplo de pregunta?',
            onPress: () => null,
          },
        ];
      default:
        return [];
    }
  };

  return {getActions, getFaqItems};
};
