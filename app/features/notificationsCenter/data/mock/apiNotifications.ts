import {
  ApiNotificationsReadResponse,
  ApiNotificationsResponse,
  ApiPendingNotificationResponse,
} from '../models/apiNotifications';

export const PendingNotificationsMock: ApiPendingNotificationResponse = {
  pending_notifications: 10,
};

export const ApiNotificationsReadResponseMock: ApiNotificationsReadResponse = {
  message: 'Notifications read',
};

export const ApiNotificationsMock: ApiNotificationsResponse = {
  results: [
    {
      createdAt: 1742575500,
      id: '0',
      content:
        'Esta propuesta de reel para Instagram. está a punto de expirar.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-all-proposals',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/19/09/14/ai-generated-9480246_960_720.jpg',
    },
    {
      createdAt: 1742574900,
      id: '1',
      content:
        'Tienes noticias nuevas sobre nuestra App. ¡Ya puedes disfrutar del nuevo calendario!',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-proposal/view-proposal-screen/63a77038-e765-4ada-9ff6-429cbfc45838',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/19/13/51/ai-generated-9480760_1280.jpg',
    },
    {
      createdAt: 1742574900,
      id: '1',
      content:
        'Tienes noticias nuevas sobre nuestra App. ¡Ya puedes disfrutar del nuevo calendario!',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-proposal/',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/19/13/51/ai-generated-9480760_1280.jpg',
    },
    {
      createdAt: 1742566500,
      id: '2',
      content: 'Tu post de Instagram ya se ha publicado.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-proposal/view-conversation-screen/63a77038-e765-4ada-9ff6-429cbfc45838',
      },
      imageUrl: 'image_url_3',
    },
    {
      createdAt: 1742564640,
      id: '3',
      content: 'Tu post de Instagram ya se ha publicado.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-all-proposals',
      },
      imageUrl: 'image_url_4',
    },
    {
      createdAt: 1742553840,
      id: '4',
      content: 'Tu post de Instagram ya se ha publicado.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-all-proposals',
      },
      imageUrl: 'image_url_5',
    },
    {
      createdAt: 1742482800,
      id: '5',
      content: 'Tu post de Instagram ya se ha publicado.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-all-proposals',
      },
      imageUrl: 'image_url_6',
    },
    {
      createdAt: 1742513400,
      id: '6',
      content: 'Tu post de Instagram ya se ha publicado.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-all-proposals',
      },
      imageUrl: 'image_url_7',
    },
    {
      createdAt: 1739740806,
      id: '7',
      content: 'Tu post de Instagram ya se ha publicado.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-all-proposals',
      },
      imageUrl: 'image_url_8',
    },
    {
      createdAt: 1740055500,
      id: '8',
      content: 'Tu post de Instagram ya se ha publicado.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-all-proposals',
      },
      imageUrl: 'image_url_9',
    },
  ],
  total: 30,
  current_page: 1,
  has_next: true,
  has_previous: false,
  total_pages: 3,
};

export const ApiNotificationsMockPage2: ApiNotificationsResponse = {
  results: [
    // ...ApiNotificationsMock.results,
    {
      createdAt: 1739740800,
      id: '9',
      content: 'Tu historias de Instagram ha recibido 150 nuevos likes.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-proposal/63a77038-e765-4ada-9ff6-429cbfc45839',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/19/13/52/ai-generated-9480767_1280.jpg',
    },
    {
      createdAt: 1739654400,
      id: '10',
      content: 'Nuevo mensaje en la conversación sobre tu última propuesta.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-conversation/63a77038-e765-4ada-9ff6-429cbfc45840',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/18/09/04/ai-generated-9477714_1280.jpg',
    },
    {
      createdAt: 1739568000,
      id: '11',
      content: 'Recordatorio: Tu reunión con el equipo es en 1 hora.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-calendar',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/17/13/03/ai-generated-9475900_1280.jpg',
    },
    {
      createdAt: 1739481600,
      id: '12',
      content: 'Tu publicación ha sido compartida por 5 usuarios.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-proposal/63a77038-e765-4ada-9ff6-429cbfc45841',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/19/13/52/ai-generated-9480764_1280.jpg',
    },
    {
      createdAt: 1739395200,
      id: '13',
      content: 'Nuevo comentario en tu última publicación.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-comments/63a77038-e765-4ada-9ff6-429cbfc45842',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/19/09/14/ai-generated-9480260_1280.jpg',
    },
    {
      createdAt: 1739308800,
      id: '14',
      content: 'Has recibido una nueva propuesta de colaboración.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-proposal/63a77038-e765-4ada-9ff6-429cbfc45843',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/17/13/03/ai-generated-9475889_1280.jpg',
    },
    {
      createdAt: 1739222400,
      id: '15',
      content: 'Recordatorio: Pago pendiente por tu última factura.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-billing',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/19/18/22/ai-generated-9481264_1280.jpg',
    },
    {
      createdAt: 1739136000,
      id: '16',
      content: 'Tu campaña ha alcanzado el 75% de su objetivo.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-campaign/63a77038-e765-4ada-9ff6-429cbfc45844',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/18/09/04/ai-generated-9477709_1280.jpg',
    },
    {
      createdAt: 1739049600,
      id: '17',
      content: 'Nuevo seguidor: @creativestudio ha empezado a seguirte.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-profile/creativestudio',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/03/15/13/36/ai-generated-9472257_1280.jpg',
    },
    {
      createdAt: 1738963200,
      id: '18',
      content: 'Actualización disponible: Versión 2.3.0 con nuevas funciones.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-app-update',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/07/30/08/21/street-6509043_1280.jpg',
    },
  ],
  total: 30,
  current_page: 2,
  has_next: true,
  has_previous: true,
  total_pages: 3,
};

export const ApiNotificationsMockPage3: ApiNotificationsResponse = {
  results: [
    // ...ApiNotificationsMock.results,
    // ...ApiNotificationsMockPage2.results,
    {
      createdAt: 1738876800,
      id: '19',
      content: 'Tu evento "Lanzamiento de Producto" comienza mañana.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-event/63a77038-e765-4ada-9ff6-429cbfc45845',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/01/26/09/47/street-5950957_1280.jpg',
    },
    {
      createdAt: 1738790400,
      id: '20',
      content:
        'Encuesta completada: Resultados disponibles para tu última campaña.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-survey/63a77038-e765-4ada-9ff6-429cbfc45846',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2020/02/12/18/57/architecture-4843615_1280.jpg',
    },
    {
      createdAt: 1738704000,
      id: '21',
      content: 'Nuevo mensaje directo de @marketingpro.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-message/marketingpro',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2017/08/04/11/49/person-2579938_1280.jpg',
    },
    {
      createdAt: 1738617600,
      id: '22',
      content: 'Tu solicitud de verificación ha sido aprobada.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-verification',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2017/03/27/13/52/person-2178868_1280.jpg',
    },
    {
      createdAt: 1738531200,
      id: '23',
      content: 'Recordatorio: Completa tu perfil para mejor recomendaciones.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-profile/edit',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2024/01/07/10/56/belem-tower-8492812_1280.jpg',
    },
    {
      createdAt: 1738444800,
      id: '24',
      content: 'Nuevo informe de analíticas disponible para tu cuenta.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-analytics',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2020/03/20/09/38/subway-stairs-4950141_1280.jpg',
    },
    {
      createdAt: 1738358400,
      id: '25',
      content: 'Oferta especial: 20% de descuento en tu próxima campaña.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-offer/20percent',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/08/20/15/54/skyscraper-6560768_1280.jpg',
    },
    {
      createdAt: 1738272000,
      id: '26',
      content: 'Tu contenido ha sido destacado en la sección de exploración.',
      status: 'READ',
      action: {
        type: 'deeplink',
        value:
          'orbidi-app://view-highlight/63a77038-e765-4ada-9ff6-429cbfc45847',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2025/04/06/14/20/ai-generated-9507183_1280.jpg',
    },
    {
      createdAt: 1738185600,
      id: '27',
      content: 'Recordatorio: Tu suscripción premium renovará en 3 días.',
      status: 'SENT',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-subscription',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2021/12/02/19/14/elephant-6841179_1280.jpg',
    },
    {
      createdAt: 1738099200,
      id: '28',
      content: 'Nuevo badge desbloqueado: "Creador Top del Mes".',
      status: 'READ',
      action: {
        type: 'deeplink',
        value: 'orbidi-app://view-badges',
      },
      imageUrl:
        'https://cdn.pixabay.com/photo/2017/02/21/05/14/seattle-2084690_1280.jpg',
    },
  ],
  total: 30,
  current_page: 3,
  has_next: false,
  has_previous: true,
  total_pages: 3,
};
