import {ApiBriefResponse} from '../models/apiBrief';

export const mockBrief: ApiBriefResponse = {
  version: 1,
  sections: [
    {
      id: 'SECTION_GENERAL_INFORMATION',
      title: 'Bienvenido a ORBIDI',
      description:
        'Configura tu cuenta en 5 minutos y ahorra más de una hora diaria en tu negocio',
      cta: 'Empezar',
      traceable: true,
      image: 'https://d1bakiihc026kq.cloudfront.net/brief/Brief1.png',

      forms: [
        {
          id: 'FORM_GENERAL_INFORMATION',
          title: 'Información General',
          fields: [
            {
              id: 'FIELD_COMPANY_NAME',
              label: 'Nombre Comercial',
              type: 'text',
              placeholder: 'Nombre de tu empresa',
              value: 'John Doe 23',
            },
            {
              id: 'FIELD_COUNTRY',
              label: 'País',
              type: 'address',
              placeholder: 'País...',
              value: '',
              options_type: 'countries',
            },
            {
              id: 'FIELD_BILLING_ADDRESS',
              label: 'Dirección de facturación',
              type: 'address',
              placeholder: 'Dirección...',
              value: '123 Main St',
              options_type: 'address',
            },
            {
              id: 'FIELD_BUSINESS_PHONE',
              label: 'Teléfono profesional',
              type: 'tel',
              placeholder: 'Teléfono Profesional...',
              value: '444444444444444',
            },
            {
              id: 'FIELD_BUSINESS_EMAIL',
              label: 'Correo electrónico profesional',
              type: 'email',
              placeholder: 'Correo electrónico Profesional...',
              value: 'gaston@gaston.com',
            },
            {
              id: 'FIELD_COMPANY_CATEGORY',
              label: 'Categoría de la empresa',
              type: 'select',
              options: [
                {
                  label: 'Comercio minorista',
                  value: 'Comercio minorista',
                },
                {
                  label: 'Servicios profesionales',
                  value: 'Servicios profesionales',
                },
                {
                  label: 'Alimentación',
                  value: 'Alimentación',
                },
                {
                  label: 'Salud',
                  value: 'Salud',
                },
                {
                  label: 'Construcción y reformas',
                  value: 'Construcción y reformas',
                },
                {
                  label: 'Educación',
                  value: 'Educación',
                },
                {
                  label: 'Transporte y logística',
                  value: 'Transporte y logística',
                },
                {
                  label: 'Estética y belleza',
                  value: 'Estética y belleza',
                },
                {
                  label: 'Ocio y entretenimiento',
                  value: 'Ocio y entretenimiento',
                },
              ],
              placeholder: 'Elige categoría',
              value: 'Ocio y entretenimiento',
            },
            {
              id: 'FIELD_COMPANY_SUBCATEGORY',
              label: 'Subcategoría de la empresa',
              type: 'select',
              isGrouped: true,
              source_value_field_id: 'FIELD_COMPANY_CATEGORY',
              options: [
                {
                  key: 'Comercio minorista',
                  values: [
                    {
                      label: 'Tienda de ropa y complementos',
                      value: 'Tienda de ropa y complementos',
                    },
                    {label: 'Zapatería', value: 'Zapatería'},
                    {
                      label: 'Tienda de electrónica/informática',
                      value: 'Tienda de electrónica/informática',
                    },
                    {
                      label: 'Tienda de regalos/decoración',
                      value: 'Tienda de regalos/decoración',
                    },
                    {label: 'Papelería/librería', value: 'Papelería/librería'},
                    {label: 'Tienda de deporte', value: 'Tienda de deporte'},
                    {label: 'Juguetería', value: 'Juguetería'},
                    {label: 'Floristería', value: 'Floristería'},
                    {label: 'Ferretería', value: 'Ferretería'},
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Servicios profesionales',
                  values: [
                    {
                      label: 'Asesoría fiscal/contable',
                      value: 'Asesoría fiscal/contable',
                    },
                    {
                      label: 'Consultoría empresarial/estratégica',
                      value: 'Consultoría empresarial/estratégica',
                    },
                    {
                      label: 'Abogado/gestoría legal',
                      value: 'Abogado/gestoría legal',
                    },
                    {label: 'Coaching/mentoring', value: 'Coaching/mentoring'},
                    {
                      label: 'Arquitectura/ingeniería',
                      value: 'Arquitectura/ingeniería',
                    },
                    {label: 'Psicología/terapia', value: 'Psicología/terapia'},
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Alimentación',
                  values: [
                    {label: 'Restaurante', value: 'Restaurante'},
                    {label: 'Comida rápida', value: 'Comida rápida'},
                    {label: 'Cafetería/bar', value: 'Cafetería/bar'},
                    {
                      label: 'Pastelería/panadería',
                      value: 'Pastelería/panadería',
                    },
                    {
                      label: 'Food truck/take away',
                      value: 'Food truck/take away',
                    },
                    {label: 'Delivery', value: 'Delivery'},
                    {label: 'Catering/eventos', value: 'Catering/eventos'},
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Salud',
                  values: [
                    {label: 'Clínica dental', value: 'Clínica dental'},
                    {label: 'Medicina estética', value: 'Medicina estética'},
                    {label: 'Fisioterapia', value: 'Fisioterapia'},
                    {label: 'Psicología', value: 'Psicología'},
                    {label: 'Podología', value: 'Podología'},
                    {
                      label: 'Nutrición/dietética',
                      value: 'Nutrición/dietética',
                    },
                    {label: 'Centro médico', value: 'Centro médico'},
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Construcción y reformas',
                  values: [
                    {
                      label: 'Reformas integrales',
                      value: 'Reformas integrales',
                    },
                    {
                      label: 'Fontanería/electricidad',
                      value: 'Fontanería/electricidad',
                    },
                    {label: 'Carpintería', value: 'Carpintería'},
                    {
                      label: 'Pintura y decoración',
                      value: 'Pintura y decoración',
                    },
                    {
                      label: 'Climatización/energía solar',
                      value: 'Climatización/energía solar',
                    },
                    {
                      label: 'Jardinería/paisajismo',
                      value: 'Jardinería/paisajismo',
                    },
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Educación (academias, formación)',
                  values: [
                    {
                      label: 'Academia de idiomas',
                      value: 'Academia de idiomas',
                    },
                    {label: 'Refuerzo escolar', value: 'Refuerzo escolar'},
                    {label: 'Formación técnica', value: 'Formación técnica'},
                    {
                      label: 'Escuela de arte/música',
                      value: 'Escuela de arte/música',
                    },
                    {label: 'Formación online', value: 'Formación online'},
                    {label: 'Oposiciones', value: 'Oposiciones'},
                    {
                      label: 'Desarrollo personal',
                      value: 'Desarrollo personal',
                    },
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Transporte y logística',
                  values: [
                    {
                      label: 'Mensajería/paquetería',
                      value: 'Mensajería/paquetería',
                    },
                    {
                      label: 'Transporte de mercancías',
                      value: 'Transporte de mercancías',
                    },
                    {
                      label: 'Transporte de personas',
                      value: 'Transporte de personas',
                    },
                    {label: 'Mudanzas', value: 'Mudanzas'},
                    {
                      label: 'Almacenaje/logística integral',
                      value: 'Almacenaje/logística integral',
                    },
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Estética y belleza',
                  values: [
                    {label: 'Peluquería', value: 'Peluquería'},
                    {label: 'Estética', value: 'Estética'},
                    {
                      label: 'Uñas/manicura/pedicura',
                      value: 'Uñas/manicura/pedicura',
                    },
                    {label: 'Barbería', value: 'Barbería'},
                    {label: 'Spa/masajes', value: 'Spa/masajes'},
                    {
                      label: 'Micropigmentación/cejas',
                      value: 'Micropigmentación/cejas',
                    },
                    {label: 'Depilación láser', value: 'Depilación láser'},
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
                {
                  key: 'Ocio y entretenimiento',
                  values: [
                    {
                      label: 'Eventos/celebraciones',
                      value: 'Eventos/celebraciones',
                    },
                    {label: 'Gimnasio/fitness', value: 'Gimnasio/fitness'},
                    {
                      label: 'Centro de yoga / meditación',
                      value: 'Centro de yoga / meditación',
                    },
                    {label: 'Escuela de baile', value: 'Escuela de baile'},
                    {label: 'Escape room', value: 'Escape room'},
                    {
                      label: 'Actividades infantiles',
                      value: 'Actividades infantiles',
                    },
                    {
                      label: 'Turismo/experiencias',
                      value: 'Turismo/experiencias',
                    },
                    {label: 'Salón recreativo', value: 'Salón recreativo'},
                    {
                      label: 'Otros',
                      value: 'Otros',
                    },
                  ],
                },
              ],
              placeholder: 'Elige subcategoría',
              value: 'Salón recreativo',
            },
          ],
          is_completed: false,
          cta: 'Siguiente',
        },
        {
          id: 'FORM_BUSINESS_LOCATION',
          title: '¿Dónde se encuentra tu negocio?',
          description:
            'Necesitamos saber este dato para analizar correctamente a la competencia.',
          cta: 'Siguiente',
          is_completed: false,
          fields: [
            {
              id: 'FIELD_SAME_AS_BILLING_ADDRESS',
              label: 'Misma dirección facturación',
              type: 'toggle',
            },
            {
              id: 'FIELD_LOCATION_COUNTRY',
              label: 'País',
              type: 'address',
              placeholder: 'País...',
              value: 'Argentina',
              options_type: 'countries',
            },
            {
              id: 'FIELD_LOCATION_ADDRESS',
              label: 'Dirección',
              type: 'address',
              placeholder: 'Dirección...',
              value: 'Barrio Santa Rosa',
              options_type: 'address',
            },
            {
              id: 'FIELD_IS_PHYSICAL_STORE',
              label: '¿Es un local físico?',
              type: 'toggle',
            },
          ],
        },
        {
          id: 'FORM_WEBSITE_INFO',
          title: '¿Tienes página web?',
          cta: 'Siguiente',
          required: {
            type: 'ALL',
          },
          description:
            '¿Actualmente tienes una página web? Si es así añade y nuestro sistemas la valorarán.',
          fields: [
            {
              id: 'FIELD_HAS_WEBSITE',
              label: 'Tengo página web',
              type: 'toggle',
            },
            {
              id: 'FIELD_WEBSITE_URL',
              label: '',
              type: 'icon-text',
              placeholder: 'www.',
              depends_on: ['FIELD_HAS_WEBSITE'],
              icon: 'https://d1bakiihc026kq.cloudfront.net/global.png',
              help_text: {
                title: 'Sin página web',
                description:
                  'Si actualmente no tienes una página web, nuestro equipo te propondrá una.',
                type: 'info',
              },
              rules: ['is_valid_website'],
            },
          ],
        },
        {
          id: 'FORM_SOCIAL_NETWORKS',
          cta: 'Siguiente',
          title: 'Añade tus redes sociales',
          description:
            'Escribe la dirección de las redes sociales que tengas. Nuestro sistema las detectará automáticamente.',
          required: {
            type: 'OR',
            fields: [
              'FIELD_INSTAGRAM_URL',
              'FIELD_FACEBOOK_URL',
              'FIELD_TIKTOK_URL',
              'FIELD_LINKEDIN_URL',
            ],
          },
          fields: [
            {
              id: 'FIELD_HAS_SOCIAL_NETWORKS',
              label: 'Tengo redes sociales',
              type: 'toggle',
            },
            {
              id: 'FIELD_INSTAGRAM_URL',
              label: '',
              type: 'icon-text',
              placeholder: 'instagram',
              icon: 'https://d1bakiihc026kq.cloudfront.net/Instagram.png',
              depends_on: ['FIELD_HAS_SOCIAL_NETWORKS'],
            },
            {
              id: 'FIELD_FACEBOOK_URL',
              label: '',
              type: 'icon-text',
              placeholder: 'facebook',
              icon: 'https://d1bakiihc026kq.cloudfront.net/Facebook.png',
              depends_on: ['FIELD_HAS_SOCIAL_NETWORKS'],
            },
            {
              id: 'FIELD_TIKTOK_URL',
              label: '',
              type: 'icon-text',
              placeholder: 'tiktok',
              icon: 'https://d1bakiihc026kq.cloudfront.net/TikTok.png',
              depends_on: ['FIELD_HAS_SOCIAL_NETWORKS'],
            },
            {
              id: 'FIELD_LINKEDIN_URL',
              label: '',
              type: 'icon-text',
              placeholder: 'linkedin',
              icon: 'https://d1bakiihc026kq.cloudfront.net/Linkedin.png',
              depends_on: ['FIELD_HAS_SOCIAL_NETWORKS'],
            },
          ],
        },
      ],
      is_completed: false,
    },
    {
      id: 'SECTION_INTRO_BUSINESS',
      title: '¡Hablemos de tu negocio!',
      description:
        'Sabemos que estos pasos son tediosos, pero cada respuesta nos ayuda a entender mejor tu negocio y reflejarlo através de tu contenido.',
      image: 'https://d1bakiihc026kq.cloudfront.net/brief/Brief2.png',
      cta: 'Siguiente',
      traceable: true,
      forms: [
        {
          id: 'FORM_ABOUT_BUSINESS',
          title: 'Hablemos sobre tu negocio.',
          description:
            'Cuéntanos:\n1. Historia: ¿Cómo comenzó tu proyecto y qué te motivó?\n2. Quién eres: ¿Qué te define como autónomo y pyme?',
          cta: 'Siguiente',
          required: {
            type: 'OR',
            fields: ['FIELD_LARGE_ANSWER', 'FIELD_AUDIO_BUSINESS'],
          },
          fields: [
            {
              id: 'FIELD_LARGE_ANSWER',
              label: '',
              type: 'textarea',
              placeholder: 'Escribe tu respuesta...',
            },
            {
              id: 'FIELD_AUDIO_BUSINESS',
              label: 'Explicanoslo a través de un mensaje de voz.',
              type: 'audio',
              placeholder: '',
            },
          ],
        },
        {
          id: 'FORM_PRODUCTS_SERVICES',
          title: 'Exploremos tus productos y servicios.',
          description:
            'Explícanos qué ofreces, qué los hace únicos y cómo benefician a tus clientes. ¡Queremos destacar lo mejor de tu negocio!',
          cta: 'Siguiente',
          required: {
            type: 'OR',
            fields: [
              'FIELD_PRODUCTS_SERVICES_ANSWER',
              'FIELD_PRODUCTS_SERVICES_AUDIO',
            ],
          },
          fields: [
            {
              id: 'FIELD_PRODUCTS_SERVICES_ANSWER',
              label: '',
              type: 'textarea',
              placeholder: 'Escribe tu respuesta...',
            },
            {
              id: 'FIELD_PRODUCTS_SERVICES_AUDIO',
              label: 'Explícanoslo a través de un mensaje de voz.',
              type: 'audio',
              placeholder: '',
            },
          ],
        },
        {
          id: 'FORM_TARGET_CUSTOMER',
          title: 'Analicemos quién es tu cliente objetivo.',
          description:
            'Cuéntanos a quién te diriges, su nivel de estudios, su situación económica, su género, su edad, sus necesidades y su contexto.',
          cta: 'Siguiente',
          required: {
            type: 'OR',
            fields: [
              'FIELD_TARGET_CUSTOMER_ANSWER',
              'FIELD_TARGET_CUSTOMER_AUDIO',
            ],
          },
          fields: [
            {
              id: 'FIELD_TARGET_CUSTOMER_ANSWER',
              label: '',
              type: 'textarea',
              placeholder: 'Escribe tu respuesta...',
              value: '',
            },
            {
              id: 'FIELD_TARGET_CUSTOMER_AUDIO',
              label: 'Explícanoslo a través de un mensaje de voz.',
              type: 'audio',
              placeholder: '',
              value: '',
            },
          ],
          is_completed: false,
        },
        {
          id: 'FORM_RELEVANT_DATES',
          title: '¿Cuáles son las fechas relevantes de tu negocio?',
          description:
            'Indícanos fechas importantes para tu marca, como lanzamientos, aniversarios, eventos o promociones especiales.',
          cta: 'Siguiente',
          fields: [
            {
              id: 'FIELD_RELEVANT_DATES_ANSWER',
              label: '',
              type: 'textarea',
              placeholder:
                "Por ejemplo, 'Aniversario de la empresa el 15 de marzo' o 'Lanzamiento de nuevo producto el 20 de mayo'. Escribe tu respuesta...",
            },
          ],
        },
      ],
      is_completed: false,
    },
    {
      id: 'SECTION_DIGITAL_IMAGE_INTRO',
      title: 'Construyamos tu imagen digital',
      description:
        'Ayúdanos a definir la identidad digital de tu marca. ¡Juntos crearemos una imagen única y consistente!',
      image: 'https://d1bakiihc026kq.cloudfront.net/brief/Brief3.png',
      cta: 'Siguiente',
      traceable: true,
      forms: [
        {
          id: 'FORM_COMMUNICATION_LANGUAGE',
          title: '¿En qué idioma te quieres comunicar con tus clientes?',
          description:
            'Indica el idioma principal que prefieres utilizar en tus comunicaciones con los clientes.',
          cta: 'Siguiente',
          required: 'FIELD_COMMUNICATION_LANGUAGE',
          fields: [
            {
              id: 'FIELD_COMMUNICATION_LANGUAGE',
              label: '',
              type: 'radiogroup',
              placeholder: '',
              options: [
                {
                  id: 'FIELD_OPTION_COMMUNICATION_LANGUAGE_SPANISH',
                  value: 'spanish',
                  label: 'Español',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_LANGUAGE_ENGLISH',
                  value: 'english',
                  label: 'Inglés',
                  span: 2,
                },
              ],
            },
          ],
        },
        {
          id: 'FORM_COMMUNICATION_STYLE',
          title: '¿Qué tipo de comunicación prefieres?',
          description:
            'Selecciona los 2 estilos ideales de comunicación, crearemos contenido en base a tus preferencias.',
          cta: 'Siguiente',
          required: 'FIELD_COMMUNICATION_STYLE',
          fields: [
            {
              id: 'FIELD_COMMUNICATION_STYLE',
              label: '',
              type: 'radiogrid',
              placeholder: '',
              max: 2,
              options: [
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_PROFESSIONAL',
                  value: 'professional',
                  label: 'Profesional',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_FRIENDLY',
                  value: 'friendly',
                  label: 'Amigable',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_EDUCATIONAL',
                  value: 'educational',
                  label: 'Educativo',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_INSPIRATIONAL',
                  value: 'inspirational',
                  label: 'Inspirador',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_TESTIMONIAL',
                  value: 'testimonial',
                  label: 'Testimonial',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_CREATIVE',
                  value: 'creative',
                  label: 'Creativo',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_INFORMAL',
                  value: 'informal',
                  label: 'Informal',
                  span: 2,
                },
                {
                  id: 'FIELD_OPTION_COMMUNICATION_STYLE_ELEGANT',
                  value: 'elegant',
                  label: 'Elegante',
                  span: 2,
                },
              ],
            },
          ],
        },
        {
          id: 'FORM_DESIGN_STYLE',
          title: '¿Qué estilo de diseño define mejor a tu negocio?',
          description:
            'Selecciona el estilo que mejor refleje tu identidad visual y la personalidad de tu marca.',
          cta: 'Siguiente',
          required: 'FIELD_DESIGN_STYLE',
          fields: [
            {
              id: 'FIELD_DESIGN_STYLE',
              label: '',
              type: 'radiogrid',
              placeholder: '',
              options: [
                {
                  id: 'FIELD_OPTION_DESIGN_STYLE_MINIMALIST',
                  value: 'minimalist',
                  label: 'Minimalista',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/style1.png',
                },
                {
                  id: 'FIELD_OPTION_DESIGN_STYLE_NATURAL',
                  value: 'natural',
                  label: 'Natural',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/style2.png',
                },
                {
                  id: 'FIELD_OPTION_DESIGN_STYLE_AESTHETIC',
                  value: 'aesthetic',
                  label: 'Aesthetic',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/style3.png',
                },
                {
                  id: 'FIELD_OPTION_DESIGN_STYLE_POP',
                  value: 'pop',
                  label: 'Pop',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/style4.png',
                },
                {
                  id: 'FIELD_OPTION_DESIGN_STYLE_MODERNO',
                  value: 'moderno',
                  label: 'Moderno',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/style5.png',
                },
                {
                  id: 'FIELD_OPTION_DESIGN_STYLE_VIBRANT',
                  value: 'vibrante',
                  label: 'Vibrante',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/style6.png',
                },
              ],
            },
          ],
        },
        {
          id: 'FORM_BUSINESS_COLORS',
          title: '¿Cuáles son los colores de tu negocio?',
          description: 'De izquierda a derecha por orden de importancia.',
          cta: 'Siguiente',
          required: 'FIELD_COLOR_LIST_PICKER',
          fields: [
            {
              id: 'FIELD_COLOR_LIST_PICKER',
              label: 'Nuestra recomendación',
              type: 'color-list-picker',
              min: 3,
              placeholder: '',
              options: [
                {
                  id: 'FIELD_OPTION_COLOR_LIST_PICKER_PRIMARY',
                  value: '#A09F59',
                  label: 'Primario',
                },
                {
                  id: 'FIELD_OPTION_COLOR_LIST_PICKER_SECONDARY',
                  value: '#585802',
                  label: 'Secundario',
                },
                {
                  id: 'FIELD_OPTION_COLOR_LIST_PICKER_ACCENT',
                  value: '#F7C376',
                  label: 'Tercero',
                },
                {
                  id: 'FIELD_OPTION_COLOR_LIST_PICKER_EMPTY',
                  value: '#999999',
                  label: 'Vacio',
                },
              ],
            },
          ],
        },
        {
          id: 'FORM_POST_CONTENT_STYLE',
          title: '¿Cómo prefieres mostrar el contenido de tus post?',
          description:
            'Selecciona el estilo de post que se adapte al contenido que quieres mostrar.',
          cta: 'Siguiente',
          required: 'FIELD_POST_CONTENT_STYLE',
          fields: [
            {
              id: 'FIELD_POST_CONTENT_STYLE',
              label: '',
              type: 'radiogrid',
              placeholder: '',
              options: [
                {
                  id: 'FIELD_OPTION_POST_CONTENT_STYLE_IMAGE_TEXT',
                  value: 'image_text',
                  label: 'Imagen + texto',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/post1.png',
                },
                {
                  id: 'FIELD_OPTION_POST_CONTENT_STYLE_IMAGE_ONLY',
                  value: 'image_only',
                  label: 'Solo imagen',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/post2.png',
                },
                {
                  id: 'FIELD_OPTION_POST_CONTENT_STYLE_ALTERNATE_BOTH',
                  value: 'alternate_both',
                  label: 'Alternar ambas',
                  span: 2,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/post3.png',
                },
              ],
            },
          ],
        },
        {
          id: 'FORM_FONT_STYLE',
          title: '¿Qué tipografía refleja mejor el estilo de tu negocio?',
          description:
            'Selecciona el estilo que mejor refleje tu identidad visual y la personalidad de tu marca.',
          cta: 'Siguiente',
          required: 'FIELD_FONT_STYLE',
          fields: [
            {
              id: 'FIELD_FONT_STYLE',
              label: '',
              type: 'radiogrid',
              placeholder: '',
              options: [
                {
                  id: 'FIELD_OPTION_FONT_STYLE_SANS',
                  value: 'sans',
                  label: 'Sans',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/font1.png',
                },
                {
                  id: 'FIELD_OPTION_FONT_STYLE_SERIF',
                  value: 'serif',
                  label: 'Serif',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/font2.png',
                },
                {
                  id: 'FIELD_OPTION_FONT_STYLE_CURSIVE',
                  value: 'cursive',
                  label: 'Cursivas',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/font3.png',
                },
                {
                  id: 'FIELD_OPTION_FONT_STYLE_HANDWRITTEN',
                  value: 'handwritten',
                  label: 'Manuscritas',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/font4.png',
                },
                {
                  id: 'FIELD_OPTION_FONT_STYLE_DECORATIVE',
                  value: 'decorative',
                  label: 'Decorativas',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/font5.png',
                },
                {
                  id: 'FIELD_OPTION_FONT_STYLE_KIDS',
                  value: 'kids',
                  label: 'Infantiles',
                  span: 1,
                  cover:
                    'https://orbidi-app-assets.s3.eu-west-2.amazonaws.com/brief/font6.png',
                },
              ],
            },
          ],
        },
        {
          id: 'FORM_KEYWORDS',
          title: 'Menciona 4 palabras clave que representen tu negocio',
          description:
            'Estas palabras serán con las que tus clientes te encontrarán en internet.',
          cta: 'Siguiente',
          required: 'FIELD_KEYWORDS_TAGS_INPUT',
          fields: [
            {
              id: 'FIELD_KEYWORDS_TAGS_INPUT',
              label: '',
              type: 'tags-input',
              placeholder: '',
              min: 4,
              options: [
                {
                  id: 'CONSULTORIA_DE_NEGOCIOS_EN_ESTADOS_UNIDOS',
                  label: 'Consultoría de negocios en Estados Unidos',
                  value: 'Consultoría de negocios en Estados Unidos',
                },
                {
                  id: 'ASESORIA_COMERCIAL_EEUU',
                  label: 'Asesoría comercial EEUU',
                  value: 'Asesoría comercial EEUU',
                },
                {
                  id: 'SERVICIOS_DE_CONSULTORIA_EMPRESARIAL_USA',
                  label: 'Servicios de consultoría empresarial USA',
                  value: 'Servicios de consultoría empresarial USA',
                },
                {
                  id: 'EXPERTOS_CONSULTORIA_PYMES_ESTADOS_UNIDOS',
                  label: 'Expertos consultoría PYMES Estados Unidos',
                  value: 'Expertos consultoría PYMES Estados Unidos',
                },
                {
                  id: 'MEJORES_CONSULTORIAS_DE_NEGOCIOS_EN_EEUU',
                  label: 'Mejores consultorías de negocios en EEUU',
                  value: 'Mejores consultorías de negocios en EEUU',
                },
              ],
            },
          ],
        },
        {
          id: 'FORM_BRAND_MATERIAL',
          title: '¿Tienes material de tu identidad de marca?',
          description:
            'En caso de que tengas manual de marca, logotipo o archivos que creas que nos puedan ayudar mejor a conocer tu identidad, ¡compártelos con nosotros!',
          cta: 'Siguiente',
          fields: [
            {
              id: 'FIELD_HAS_BRAND_MATERIAL',
              label: 'Tengo material de identidad de marca',
              type: 'toggle',
              value: true,
            },
            {
              id: 'FIELD_BRAND_MATERIAL',
              label: '',
              type: 'file-input',
              depends_on: ['FIELD_HAS_BRAND_MATERIAL'],
              value: [
                {
                  url: 'https://yasuo-prodline-media-storer.s3.amazonaws.com/account/31513bec-7395-4684-9dba-c1581daa5716/gallery/a209fcda-cb38-4836-af63-bb7648707180/category/my_identity/Brief2.png',
                  name: 'Brief2.png',
                  size: 214341,
                  extension: 'png',
                },
                {
                  url: 'https://yasuo-prodline-media-storer.s3.amazonaws.com/account/31513bec-7395-4684-9dba-c1581daa5716/gallery/a209fcda-cb38-4836-af63-bb7648707180/category/my_identity/style5.png',
                  name: 'style5.png',
                  size: 228552,
                  extension: 'png',
                },
              ],
            },
          ],
          is_completed: true,
        },
      ],
      is_completed: false,
    },
    {
      id: 'SECTION_THANK_YOU',
      title: '¡Gracias por tu tiempo e información!',
      traceable: false,
      description:
        'Estamos emocionados de trabajar contigo y ayudar a que tu negocio crezca.',
      image: 'https://d1bakiihc026kq.cloudfront.net/brief/thank_you.png',
      cta: 'Finalizar',
      forms: [],
    },
  ],
};
