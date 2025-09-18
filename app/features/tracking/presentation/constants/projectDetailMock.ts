import {ProjectType} from '@app/features/tracking/domain/entities/project';
import {ProjectDetailEntity} from '@app/features/tracking/domain/entities/projectDetail';

export const projectMock: ProjectDetailEntity = {
  type: ProjectType.WEB,
  status: 'completed',
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  stepper_list: [
    {
      id: 1,
      name: '1. Bienvenida',
      status: 'completed',
      metadata: {
        video_url:
          'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
      groups: [
        {
          id: '1',
          name: 'Documentación inicial',
          type: 'info',
          status: 'completed',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          steps: [
            {
              id: '1',
              status: 'completed',
              name: 'Orden de confirmación de proyecto',
            },
            {
              id: '2',
              name: 'Responsabilidad voluntaria',
              status: 'completed',
            },
            {
              id: '3',
              name: 'Indice de actividad económica',
              status: 'completed',
            },
          ],
        },
        {
          name: 'Accesos',
          id: '2',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'info',
        },
        {
          name: 'Briefing',
          id: '3',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'info',
        },
        {
          name: 'Presentación trámite',
          id: '4',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'info',
        },
      ],
    },
    {
      id: 2,
      name: '2. Propuesta de diseño',
      status: 'blocked',
      metadata: {
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        video_url:
          'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      },
      groups: [
        {
          id: '1',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          name: 'Accesos',
          type: 'info',
          status: 'completed',
        },
        {
          name: 'Presentación 1',
          id: '2',
          metadata: {
            action_name: 'Aplicar cambios',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'action',
          steps: [
            {
              id: '1',
              name: 'Entrega de presentación',
              status: 'completed',
            },
            {
              id: '2',
              name: 'Modificaciones',
              status: 'completed',
            },
          ],
        },
        {
          name: 'Tramitación',
          id: '3',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'blocked',
          type: 'info',
          steps: [
            {
              id: '1',
              name: 'Documentos adicionales requeridos',
              status: 'blocked',
            },
            {
              id: '2',
              name: 'Documentos adicionales entregados',
              status: 'inactive',
            },
          ],
        },
        {
          name: 'Publicación temporal',
          id: '4',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'info',
          media: {
            type: 'image',
            url: 'https://www.orbidi.com/wp-content/uploads/2021/06/Orbidi-Logo-1.png',
          },
        },
        {
          name: 'Presentación 2',
          id: '5',
          metadata: {
            action_name: 'Aplicar cambios',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'action',
          steps: [
            {
              id: '1',
              name: 'Entrega de presentación',
              status: 'completed',
            },
            {
              id: '2',
              name: 'Modificaciones',
              status: 'completed',
            },
          ],
        },
        {
          name: 'Acuerdo oficial',
          id: '6',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'info',
        },
      ],
    },
    {
      id: 3,
      name: '3. Web implementada',
      status: 'pending',
      metadata: {
        video_url:
          'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
      groups: [
        {
          id: '1',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          name: 'Publicación web',
          type: 'info',
          status: 'completed',
          media: {
            type: 'image',
            url: 'https://www.orbidi.com/wp-content/uploads/2021/06/Orbidi-Logo-1.png',
          },
        },
        {
          id: '2',
          name: 'Presentación 3',
          metadata: {
            action_name: 'Aplicar cambios',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'completed',
          type: 'action',
          steps: [
            {
              id: '1',
              name: 'Entrega de presentación',
              status: 'completed',
            },
            {
              id: '2',
              name: 'Modificaciones',
              status: 'completed',
            },
          ],
        },
        {
          id: '3',
          name: 'Memoria 1',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'pending',
          type: 'info',
          steps: [
            {
              id: '1',
              name: 'Presentación',
              status: 'completed',
            },
            {
              id: '2',
              name: 'Subsanación',
              status: 'completed',
            },
            {
              id: '3',
              name: 'Aprobación',
              status: 'pending',
            },
          ],
        },
      ],
    },
    {
      id: 4,
      name: '4. Soporte',
      status: 'inactive',
      metadata: {
        video_url:
          'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      },
      groups: [
        {
          id: '1',
          name: 'Academy',
          metadata: {
            action_name: 'Academy Access',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'inactive',
          type: 'action',
        },
        {
          id: '2',
          name: 'Soporte 24/7',
          metadata: {
            action_name: 'Soporte',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'inactive',
          type: 'action',
        },
        {
          id: '3',
          name: 'Memoria 2',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'inactive',
          type: 'info',
          steps: [
            {
              id: '1',
              name: 'Presentación',
              status: 'inactive',
            },
            {
              id: '2',
              name: 'Subsanación',
              status: 'inactive',
            },
            {
              id: '3',
              name: 'Aprobación',
              status: 'inactive',
            },
          ],
        },
      ],
    },
    {
      id: 5,
      name: '5. Soporte',
      status: 'inactive',
      metadata: {
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        video_url:
          'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      },
      groups: [
        {
          id: '1',
          name: 'Academy',
          metadata: {
            action_name: 'Academy Access',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          media: {
            type: 'external_url',
            url: 'https://orbidi.com',
            label: 'Academy Access',
          },
          status: 'inactive',
          type: 'action',
        },
        {
          id: '2',
          name: 'Soporte 24/7',
          metadata: {
            action_name: 'Soporte',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          media: {
            type: 'external_url',
            url: 'https://orbidi.com',
            label: 'Soporte 24/7',
          },
          status: 'inactive',
          type: 'action',
        },
        {
          id: '3',
          name: 'Memoria 2',
          metadata: {
            action_name: '',
            description: 'Lorem ipsum dolor sit amet, consectetur',
          },
          status: 'inactive',
          type: 'info',
          steps: [
            {
              id: '1',
              name: 'Presentación',
              status: 'inactive',
            },
            {
              id: '2',
              name: 'Subsanación',
              status: 'inactive',
            },
            {
              id: '3',
              name: 'Aprobación',
              status: 'inactive',
            },
          ],
        },
      ],
    },
  ],
};
