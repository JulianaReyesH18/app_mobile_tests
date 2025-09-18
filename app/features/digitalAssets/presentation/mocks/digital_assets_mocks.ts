import {ImageSourcePropType} from 'react-native';
import {
  AssetType,
  AssetStatus,
  DigitalAssetDetailEntity,
  DigitalAssetSectionType,
} from '../../domain/entities';

type AssetData = {
  iconPath: ImageSourcePropType;
  title: string;
  status: AssetStatus;
  assetType: AssetType;
};

export const ASSSETS_MOCK: AssetData[] = [
  {
    iconPath: require('assets/icons/web-icon.png'),
    title: 'Web',
    status: AssetStatus.ACTIVE,
    assetType: AssetType.WEB,
  },

  {
    iconPath: require('assets/icons/mobile-icon.png'),
    title: 'RRSS',
    status: AssetStatus.CONNECTED,
    assetType: AssetType.SOCIAL_MEDIA,
  },

  {
    iconPath: require('assets/icons/seo-icon.png'),
    title: 'SEO',
    status: AssetStatus.CONNECTED,
    assetType: AssetType.SEO,
  },
  {
    iconPath: require('assets/icons/google-mb-icon.png'),
    title: 'Google MyBusiness',
    status: AssetStatus.CONNECTED,
    assetType: AssetType.GOOGLE_MY_BUSINESS,
  },
];

const WEB_DETAIL_MOCK: DigitalAssetDetailEntity = {
  id: '1',
  type: AssetType.WEB,
  name: 'Mi sitio web',
  state: AssetStatus.ACTIVE,
  sections: [
    {
      section_type: DigitalAssetSectionType.SUMMARY,
      title: {
        main: 'Mi sitio web',
      },
      preview: {
        url: 'https://www.figma.com/file/MxipJAbGP403TzfmoGj82t/image/06274857488b7b24e2acee89b301a12eb528ebd2',
        type: 'image',
        action: {
          label: 'Solicitar cambios',
          deeplink: '',
        },
      },
      data: [
        {
          label: 'Libre de malware',
          value: true,
          type: 'boolean',
        },
        {
          label: 'Fecha de última actualización',
          value: new Date('2025-06-19').toISOString(),
          type: 'date',
        },
        {
          label: 'Fecha última copia de seguridad',
          value: new Date('2025-06-24').toISOString(),
          type: 'date',
        },
      ],
    },
    {
      section_type: DigitalAssetSectionType.ACTIONS,
      title: {
        main: 'Acciones',
      },
      actions: [
        {
          text: 'Solicitar cambios',
        },
        {
          text: 'Solicitar cambios',
        },
      ],
    },
    {
      section_type: DigitalAssetSectionType.FAQS,
      title: {
        main: 'FAQs',
      },
      data: [
        '¿Cómo puedo cambiar la contraseña?',
        '¿Cómo puedo solicitar una copia de seguridad?',
        '¿Cómo puedo solicitar cambios?',
      ],
    },
  ],
};

const SOCIAL_MEDIA_DETAIL_MOCK: DigitalAssetDetailEntity = {
  id: '2',
  type: AssetType.SOCIAL_MEDIA,
  name: 'Instagram Profile',
  state: AssetStatus.CONNECTED,
  sections: [
    {
      section_type: DigitalAssetSectionType.SUMMARY_SHORT,
      title: {
        sub: 'Instagram',
        main: '@Bakery.santcu',
      },
      data: [
        {
          label: 'Fecha última actividad',
          value: new Date('2025-06-19').toISOString(),
          type: 'date',
        },
        {
          label: 'Fecha próxima actividad',
          value: new Date('2025-06-24').toISOString(),
          type: 'date',
        },
      ],
    },
    {
      section_type: DigitalAssetSectionType.ACTIONS,
      title: {
        main: 'Acciones',
      },
      actions: [
        {
          text: 'Ir a propuestas',
        },
        {
          text: 'Ir a comentarios y reseñas',
        },
      ],
    },
    {
      section_type: DigitalAssetSectionType.FAQS,
      title: {
        main: 'FAQs',
      },
      data: [
        '¿Cómo puedo conectar Facebook?',
        '¿Cómo puedo conectar Instagram?',
        '¿Cómo puedo conectar TikTok?',
      ],
    },
  ],
};

const SEO_DETAIL_MOCK: DigitalAssetDetailEntity = {
  id: '3',
  type: AssetType.SEO,
  name: 'SEO',
  state: AssetStatus.CONNECTED,
  sections: [
    {
      section_type: DigitalAssetSectionType.DATA_LIST,
      title: {
        main: 'SEO',
      },
      data: [
        {
          label: 'Fecha última actualización',
          value: new Date('2025-06-19').toISOString(),
          type: 'date',
        },
        {
          label: 'Fecha próxima actualización',
          value: new Date('2025-06-24').toISOString(),
          type: 'date',
        },
      ],
    },
    {
      section_type: DigitalAssetSectionType.ACTIONS,
      title: {
        main: 'Acciones',
      },
      actions: [
        {
          text: 'Ir a propuestas',
        },
        {
          text: 'Editar palabras clave',
        },
      ],
    },
    {
      section_type: DigitalAssetSectionType.FAQS,
      title: {
        main: 'FAQs',
      },
      data: ['¿Que es SEO?', '¿Como funciona el SEO?', '¿Que es un ranking?'],
    },
  ],
};

const GOOGLE_MY_BUSINESS_DETAIL_MOCK: DigitalAssetDetailEntity = {
  id: '3',
  type: AssetType.GOOGLE_MY_BUSINESS,
  name: 'Google My Business',
  state: AssetStatus.ACTIVE,
  sections: [
    {
      section_type: DigitalAssetSectionType.SUMMARY_SHORT,
      title: {
        main: 'backerysantcu@gmail.com',
        sub: 'GMB',
      },
      data: [
        {
          label: 'Fecha última actualización',
          value: new Date('2025-06-19').toISOString(),
          type: 'date',
        },
        {
          label: 'Fecha próxima actualización',
          value: new Date('2025-06-24').toISOString(),
          type: 'date',
        },
      ],
    },
    {
      section_type: DigitalAssetSectionType.ACTIONS,
      title: {
        main: 'Acciones',
      },
      actions: [
        {
          text: 'Ir a propuestas',
        },
      ],
    },
  ],
};

export const mockDigitalAssetDetails = {
  [AssetType.WEB]: WEB_DETAIL_MOCK,
  [AssetType.SOCIAL_MEDIA]: SOCIAL_MEDIA_DETAIL_MOCK,
  [AssetType.SEO]: SEO_DETAIL_MOCK,
  [AssetType.GOOGLE_MY_BUSINESS]: GOOGLE_MY_BUSINESS_DETAIL_MOCK,
};
