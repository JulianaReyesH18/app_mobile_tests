import {VerificationCodeChannel} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {
  ProposalMode,
  ProposalState,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import {ProjectType} from '@app/features/tracking/domain/entities/project';
import {ErrorCode} from '@app/common/resources/DataState';
import {PlatformNamesEnum} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {
  SubscriptionFrequency,
  SubscriptionStatus,
} from '@app/features/subscription/domain/entities/subscription';
import {CancellationReasons} from '@app/features/subscription/presentation/components/CancelSubscription/Steps/CancelFormStep';
import {
  AssetStatus,
  AssetType,
} from '@app/features/digitalAssets/domain/entities';

export default {
  welcome: {
    slides: [
      {
        title: '¡Impulsa tu presencia online!',
        description:
          'Revisa propuestas de marketing con la misma facilidad con la que disfrutas un café. Simple, rápido y efectivo, para impulsar tu negocio y presencia online sin complicaciones.',
      },
      {
        title: 'Personaliza tu contenido al máximo',
        description:
          'Decide qué necesitas y cuándo lo necesitas. Nosotros nos encargamos del resto para que tú te enfoques en lo importante: hacer crecer tu negocio.',
      },
    ],
    nextButton: {
      lastSlide: 'Comenzar',
      next: 'Siguiente',
    },
  },
  auth: {
    input: {
      emailLabel: 'Email',
      phoneLabel: 'Teléfono',
      emailPlaceholder: 'Escribe tu email',
      phonePlaceholder: 'Escribe tu telefono',
      emailError: 'Por favor, ingrese un email válido',
      passwordLabel: 'Contraseña',
      passwordPlaceholder: '',
      passwordError: 'La contraseña debe tener al menos 6 caracteres',
      phoneHelperText: '☝ Asegúrate de que sea el correcto.',
    },
    forgotPassword: {
      title: 'Olvidé mi contraseña',
      message:
        'No te preocupes 😊, te enviaremos un código de verificación a tu teléfono por {{channel}} 📲 para que puedas recuperar tu cuenta 🔐.',
      submitButton: 'Enviar código',
      error: 'Error al enviar el código de verificación',
      channelOptionMessageWsp: '¿Quieres recibir tu código por Whatsapp?',
      channelOptionMessageSms: '¿Quieres recibir tu código por SMS?',
    },
    login: {
      title: 'Acceso',
      credentialsError: '☹️ ¡Ups! Datos incorrectos. Vuelve a intentarlo.',
      success: '🌟 Prepárate para lo increíble. ¡Despegamos! 🚀',
      userNotFoundError: 'Usuario no encontrado',
      defaultError:
        'No se pudo iniciar sesión. Comprueba tu conexión a internet y vuelve a intentarlo.',
      signUpButton: '¿No tienes cuenta? Regístrate',
      forgotPasswordButton: 'Olvidé mi contraseña',
      submitButton: 'Acceder',
      dividerText: 'O',
      loading: 'Accediendo...',
      googleButton: 'Acceder con Google',
      facebookButton: 'Acceder con Facebook',
      loadingYourAccount: 'Cargando tu cuenta',
      analyzingCompetitors: 'Analizando competidores',
    },
    logout: 'Cerrar sesión',
    logginOut: 'Cerrando sesión...',
    verifyAccount: {
      title: 'Verifica tu cuenta',
      message: 'Te hemos enviado un código de 6 dígitos a tu cuenta',
      validateCode: 'Validar código',
      inputTitle: 'Escribe el código recibido',
      havenotReceived: 'No he recibido el código{{seconds}}',
      wrongCode: 'Código incorrecto',
      requestNewCodeNotification: 'Te hemos enviado un nuevo código',
      verifyMyAccount: 'Verificar mi cuenta',
      login: 'Iniciar sesión',
      verifyingAccount: 'Verificando cuenta...',
      requestCode: 'Solicitar código',
    },
    changePassword: {
      title: 'Cambiar contraseña',
      message:
        'Introduce tu nueva contraseña y confírmala para cambiar tu contraseña actual.',
      newPassword: 'Nueva contraseña',
      repeatPassword: 'Repetir contraseña',
      passwordLengthError:
        'La contraseña debe tener al menos {{length}} caracteres',
      passwordMatchError: 'Tu contraseña no coincide.',
      passwordValidationError:
        'La contraseña debe tener al menos una mayúscula',
      success: 'Contraseña cambiada correctamente',
      error: 'Error al cambiar la contraseña',
    },
    createPassword: {
      title: 'Crea tu contraseña',
      password: 'Contraseña',
      reestablish: {
        success: 'Tu contraseña se ha restablecido.',
      },
      repeatPassword: 'Repite la contraseña',
      passwordValidationText: '🧐 Debe contener al menos 6 letras y un número',
      success: 'Contraseña creada correctamente',
      error: 'Error al crear la contraseña',
      finishButtonText: 'Finalizar mi registro',
    },
    otpCode: {
      title: 'Verifica tu código',
      submitButton: 'Verificar mi código',
      codeExpiredOrNotWorking: '¿Tu código ha caducado o no funciona?',
      resendCode: {
        title: 'Nuevo código de verificación',
        message:
          '¿Tu código de verificación de cuenta ha caducado o no funciona? Elije cómo deseas obtener tu nuevo código:',
        [VerificationCodeChannel.SMS]: 'Enviar por SMS',
        [VerificationCodeChannel.WHATSAPP]: 'Enviar por WhatsApp',
      },
      sendCodeModal: {
        title: 'Solicitar código',
        message: '¿Dónde deseas recibir tu códígo?',
      },
      invalidCode: '☝ Tu código es incorrecto.',
      timeLimit:
        '¡Código enviado a {{channel}}! Podrás solicitar uno nuevo en {{time}} min',
      message: {
        [VerificationCodeChannel.SMS]:
          '¡Hemos enviado un código de 6 dígitos a ',
        [VerificationCodeChannel.WHATSAPP]:
          '¡Hemos enviado un código de 6 dígitos a tu WhatsApp ',
      },
      channel: {
        [VerificationCodeChannel.SMS]: 'SMS',
        [VerificationCodeChannel.WHATSAPP]: 'WhatsApp',
      },
      send: 'Enviar',
      resend: 'Solicitar nuevo código',
      sentMessageConfirmation:
        '📲 Te hemos enviado un código de 6 dígitos a tu {{channel}}',
    },
  },
  proposals: {
    loading: 'Cargando propuestas...',
    title: 'Propuestas',
    history: 'Historial',
    pendingProposals: 'Propuestas pendientes',
    itemTitle: 'Story',
    itemFrom: {
      [ProposalType.INFO]: 'Información de:',
      [ProposalType.INPUT]: 'Solicitud de:',
      [ProposalType.CHOICE]: 'Propuesta de:',
      default: 'Propuesta de:',
    },
    cardLink: {
      pdf: 'Ver informe',
      external: 'Ver artículo',
      default: 'Más información',
    },
    pendingToComment: 'Pendiente por comentarios',
    scheduleButton: 'Programar',
    completeButton: 'Completar',
    acceptButton: 'Aceptar',
    historyButton: 'Historial',
    moreInfo: 'Más información',
    edit: 'Editar',
    timeToExpire: {
      remainingTimeLabel: 'La propuesta expira en:',
      buttomSheet: {
        title: 'Tiempo de expiración',
        subtitle: '✨ ¡No pierdas esta oportunidad! ✨',
        body: 'Esta propuesta solo estará disponible hasta un máximo de 24 horas antes de la fecha de publicación predefinida. ⏰ ¡No dejes que el tiempo se agote! ⌛️\n\nActúa ahora y aprovecha antes de que expire. 💪🚀',
      },
    },
    list: {
      emptyDescription:
        '¡Todo listo! no hay más propuestas disponibles, vuelve mañana o habla con María si necesitas algo.',
      emptyTitle: 'Sin propuestas',
      emptyButton: 'Volver al inicio',
    },
    home: {
      more: 'Más',
      itemTime: 'Hoy, 16.00h',
      itemDescription: 'Nueva apertura de nuestra tienda en Móstoles no te...',
      emptyTitle: 'No tienes propuestas',
      emptyDescription:
        'Estamos trabajando en tus propuestas, pronto estarán disponibles.',
      title: 'Propuestas pendientes',
      menu: 'Menú',
    },
    actions: {
      shareTitle: 'Compartir en',
      postTimeTitle: 'Hora publicación',
      postTimeDescription: '16.00h, Jueves 23',
      advancedSettingsTitle: 'Ajustes avanzados',
      advancedSettingsDescription: 'Configurar',
      statusTitle: 'Estado',
      postAt: 'Publicar en',
    },
    notification: {
      success: '🎉  ¡Propuesta aceptada!',
      discardedSuccess: 'Propuesta descartada correctamente.',
    },
    captionButton: 'Caption',
    captionTitle: {
      [ProposalMode.SINGLE_MULTIMEDIA_POST]: 'Caption',
      [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: 'Caption',
      default: 'Detalles',
    },
    captionContent:
      '🔥 ¿Habéis visto el nuevo modelo que tenemos disponible? Heritage Shoes se renueva y ahora tienes',
    preview: 'Vista previa',
    previewExample: 'Ejemplo de previsualización en',
    typeMessage: 'Escribe tu mensaje',
    sendMessagePlaceholder: 'Enviar mensaje',
    viewProposal: {
      headerTitle: 'Vista previa',
      finishButton: 'Publicar',
      uploadImageButton: 'Subir imagenes',
      publishButton: 'Publicar',
      editTextButton: 'Editar texto',
      saveTextButton: 'Guardar texto',
      musicActionButton: {
        title: 'Música',
        callToActionText: 'Añadir',
      },
      locationActionButton: {
        title: 'Localización',
        callToActionText: 'Añadir',
      },
      videoAdjustmentsActionButton: {
        title: 'Ajustar video',
        callToActionText: 'Editar',
      },
      editCaptionHeaderTitle: 'Editar caption',
      editCaptionUpdateButton: 'Actualizar',
      uploadImage: {
        previewHeaderTitle: 'Previsualización',
        previewCardCTADescription: 'Selecciona de tu biblioteca el archivo...',
        previewCardLike: 'Le gusta a |Maria, Luis y otros',
        previewCardShowComments: 'Ver {{commentCount}} comentarioss',
      },
      fileScreen: {
        title: 'Ver documento',
      },
      urlScreen: {
        title: 'Más información',
      },
      preview: 'Vista previa',
    },
    changeProposal: {
      markEditImageButton: 'Marcar cambios',
      requestDescriptionTextInput: '¿Que tendría que cambiar {{owner}}?',
      textInputChangesPlaceholder:
        'Ejem: Me gustaría poner otra foto mas divertida',
      sendRequestButton: 'Enviar cambios',
      requestChangesTitle: 'Solicitar cambios a {{owner}}',
      feedback: {
        limitReached:
          'Se han realizado {{count}} iteraciones para esta propuesta, no te quedan iteraciones.',
        buyMore: 'Comprar iteraciones',
      },
      successRequestNotificationTitle: '✍️ ¡Cambios solicitados!',
      sucessUploadImageNotificationTitle: 'Tus cambios han sido guardados',
      saveImageButton: 'Guardar',
      successCaptionUpdate: 'Descripción actualizada correctamente',
      errorRequestNotificationTitle: 'Error al enviar la solicitud',
      changesRequiredForThisProposal: 'Cambios requeridos para esta propuesta',
      sucessSaveEditedImage: 'Imagen guardada correctamente',
      requestChanges: 'Solicitar cambios',
      yesDiscard: 'Sí, descartar',
      restoreProposal: 'Restaurar propuesta',
      restoreProposalDescription:
        '¿Estás seguro que deseas restaurar esta propuesta?',
      disabledRestoreInQueueProposal:
        'No es posible restaurar esta propuesta. \n\nNuestro equipo ya la tiene en la cola de publicación y en breve será publicada.',
      disabledRestorePublishedProposal:
        'No es posible rerstaurar esta propuesta, ya está publicada. \n\n✨ Sí te encanta y quieres volver a disponer de ella el mes que viene...¡Te la podemos volver a ofrecer! 🎉',
      yesRestore: 'Sí, restaurar',
      restoreProposalSuccess: '♻️ ¡Propuesta restaurada con éxito!',
      restoreProposalError: 'Error al restaurar la propuesta',
      changeCaptionPlaceholder: 'Escribe el nuevo caption',
      successAddVideoMarkerNotification:
        'Marcador de video añadido correctamente',
      changeDescriptionTextInputPlaceholder: 'Escribe tus comentarios aquí',
      describeRequestDescription:
        'Escribe que te gustaría cambiar en el video dentro del segundo {{timestamp}}',
      writeHerePlaceholder: 'Escribe aquí...',
      sendButton: 'Enviar',
      videoMarkersScreenTitlte: 'Marcar cambios',
      addVideoMarkerButton: 'Añadir marcador',
      preview: 'Previsualizacion',
      previewProposalExampleDescription:
        'Ejemplo de previsualizacion en {{platform}}',
      videoClip: 'Clip de video',
      addChange: 'Añadir cambio',
      addAnotherChange: 'Añadir otro cambio',
      videoSettings: 'Ajustes de video',
      changeNumber: 'Cambio {{number}}:',
      confirmRequestChangesTitle: '¿Deseas enviar cambios?',
      confirmRequestChanges:
        '¿Estás seguro que deseas solicitar cambios de esta publicación?\n\nRecuerda que has solicitado ya {{requested}} de {{total}} cambios.',
      confirmChangesWarning:
        '¡Hola {{owner}}!\n\nRecuerda que si pulsas el botón <1>Confirmar</1> gastarás una solicitud de cambio.\n\nNuestro equipo revisará tus necesidades y te enviará los cambios oportunos en las próximas horas.',
      seeChangeHistory: 'Ver historial de cambios',
      outOfFeedbacks:
        'Ya has agotado todas las solicitudes de cambio que incluye tu plan. ¿Qué quieres hacer?',
      requestReview: 'Solicitar revisión',
      approveProposal: 'Aprobar propuesta',
      nextProposal: 'Siguiente propuesta',
      moveArrowsToLimitSeconds: 'Mueve las flechas para acotar los segundos',
      confirmModalScreen: {
        title: '¿Quieres solicitar cambios?',
        description:
          'Pídeme los cambios que necesites, intenta ser lo más específico y claro posible. De este modo me aseguro de ofrecerte los mejores resultados. \n\nRecuerda que dispones de {{total}} solicitudes y con esta solicitud llevas {{requested}}/{{total}} cambios.',
      },
    },
    conversation: {
      headerTitle: 'Cambios solicitados',
      now: 'Ahora',
      messagePlaceholder: 'Escribe aquí tu pregunta...',
      reviewChanges: 'Revisar cambios',
      loadingConversation: 'Cargando conversación...',
      aiAgentName: 'Diana',
      aiAgentDescription: 'Asistente de contenido',
      openFileError: 'Error al abrir el archivo: {{error}}',
      validations: {
        fileLimitExceeded: {
          title: 'Error',
          description:
            'Has excedido el límite de {{limit}} adjuntos por mensaje.',
        },
        fileSizeExceeded: {
          title: 'Error',
          description:
            'Uno o mas archivos son demasiado grandes. El límite es de 5MB.',
        },
        fileExtensionInvalid: {
          title: 'Error',
          description: 'Uno o mas archivos tienen una extensión no válida.',
        },
      },
      contextualMenu: {
        addImageVideo: 'Adjuntar fotos y videos',
        takePhoto: 'Hacer una foto',
        addFile: 'Adjuntar archivos',
      },
      sendMessageFailed:
        'Alguno de tus archivos es de un tipo no soportado o pesa mas de 5 mb',
      changeRequestSuccess: {
        title: 'Cambios recibidos',
        message:
          'Aplicaremos los cambios y los compartiremos contigo en un plazo de 48/72 horas.',
      },
      discardChangeRequestNoFeedback: {
        cancelButtonText: 'Cancelar solicitud',
        agreeButtonText: 'Continuar con la solicitud',
        title: '¿No quieres hacer ningún cambio?',
        description:
          'Para ajustar la propuesta necesito que me cuentes brevemente lo que buscas. Si prefieres cancelar, tu solicitud volverá a estar disponible con las demás.',
      },
      discardChangeRequestIncompleteFeedback: {
        cancelButtonText: 'Finalizar solicitud',
        agreeButtonText: 'Seguir con cambios',
        title: '¿Quieres finalizar la solicitud?',
        description:
          'Tengo algunas preguntas para concretar tus cambios. Si prefieres cerrar ya, la enviaré con lo que me indicaste hasta ahora.',
      },
    },
    errors: {
      noProposal: 'Propuesta no encontrada',
      updateCaption: 'Ocurrió un error al actualizar la descripción',
    },
    updatePublishDate: {
      publicationDate: 'Fecha publicación',
      publicationTime: 'Hora publicación',
      publicationDateDescription:
        'Selecciona el horario al que quieres publicar el contenido, Orbidi te recomienda un horario específico en base a sus datos e inteligencia artificial.',
      dateLabel: 'Fecha',
      timeLabel: 'Hora',
      selectRecommended: 'Seleccionar recomendado',
      successNotification: '✏️ ¡Fecha y hora de publicación actualizada!',
      errorNotification: 'Error al actualizar la fecha de publicación',
      publishDateTimeMustBeAfterNHours:
        'Por favor, selecciona una fecha y hora superior a {{hours}} horas.',
    },
    status: {
      approved: 'Aprobada',
      published: 'Publicada',
      rejected: 'Rechazado',
      discarded: 'Descartado',
      expired: 'Expirada',
      pendingToApplyChanges: 'Solicitud de cambios',
      inProgress: 'Esperando cambios',
    },
    mode: {
      singleMultimediaPost: 'Post',
      multipleMultimediaPost: 'Carrusel',
      stories: 'Story',
      singleVideoPost: 'Reel',
      article: 'Artículo',
      pdf: 'PDF',
      info: 'Información',
      external: 'Externo',
    },
    titles: {
      newModeOnPlatform: 'Nuevo {{mode}} en {{platform}}',
    },
    cardStackFooter: {
      external_url: {
        title: 'Acción informativa',
        description:
          'Te mostramos esta propuesta a modo informativo, la acción se ejecutará automáticamente no tienes que hacer nada.',
      },
      pdf: {
        title: 'Revisa el documento',
        description:
          'Esta propuesta requiere que revises el documento enviado y sea aceptado.',
      },
    },
    actionDetails: {
      lastFeedback: {
        default:
          'Aquí estan mis comentarios sobre la propuesta, revisalos por favor.',
      },
      previewTitle: 'Propuesta',
      seeChangesHistory: 'Ver historial de cambios',
      lastActions: {
        title: 'Historial',
        storyProposalCaption: 'Nueva historia en Instagram',
        filterTabs: {
          all: 'Todas',
          changes: 'Cambios',
          approved: 'Aprobadas',
          published: 'Publicadas',
          inQueue: 'En cola',
          expired: 'Expiradas',
        },
        publishDateLabel: 'Publicación: ',
        statusToLabelMap: {
          [ProposalState.TASK_PENDING_TO_DEPLOY]: 'En cola',
        },
        changes: '{{feedback_done}}/{{feedback_limit}} Cambios',
        releaseAt: 'Publicada el {{day}} de {{month}}',
        expired: 'Expiró el {{day}} de {{month}}',
      },
      loadingPreview: 'Cargando previsualización ...',
      dateFormattedDDMH: '{{dayOfWeek}} de {{month}} a las {{hour}}h',
      dateFormattedDH: '{{dayOfWeek}} {{day}}, a las {{hour}}h',
      dateFormattedDMT: '{{day}} de {{month}} a las {{hour}}h',
      dateFormattedHDMY:
        '{{hour}}h, {{dayOfWeek}} {{day}} de {{month}} {{year}}',
      dateFormattedDMYH:
        '{{dayOfWeek}} {{day}} de {{month}}, {{year}} {{hour}}h',
      dateFormattedHDM: '{{hour}}h, {{day}} {{month}}',
      downloadContentByType: {
        [ProposalMode.SINGLE_MULTIMEDIA_POST]: 'Descargar {{type}}',
        [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: 'Descargar contenido',
        [ProposalMode.STORIES]: 'Descargar Story',
        [ProposalMode.SINGLE_VIDEO_POST]: 'Descargar Reel',
        [ProposalMode.EXTERNAL]: 'Descargar PDF',
        default: 'Descargar contenido',
      },
      copyTexts: 'Copiar textos',
      downloadContentSuccess: 'Contenido descargado correctamente',
      downloadContentError: 'Error al descargar el contenido',
    },
    postponeProposal: {
      title: 'Recordar solicitud',
      descriptionTime:
        '¿Cuanto tiempo deseas posponer la solicitud de información?',
      descriptionConsideration: 'Ten en cuenta que te podrías pasar de plazo.',
      actionButtons: {
        'postpone-next-week': 'Próxima semana',
        'postpone-five-days': 'Recordar en 5 días',
        'postpone-two-days': 'Recordar en 2 días',
        'postpone-tomorrow': 'Recordar mañana',
      },
    },
    gestureSuggestions: {
      title: '¿Cómo funciona?',
      swipeLeftLabel: 'Cambiar',
      swipeRightLabel: 'Aprobar',
      swipeBottomLabel: 'Ver siguiente',
    },
    demo: {
      approve: {
        title: 'Aprobar propuesta',
        description:
          'Desliza la tarjeta a la derecha para aprobar la propuesta y programarla para una fecha concreta de publicación.',
      },
      requestChanges: {
        title: 'Pedir un cambio',
        description:
          'Desliza hacia la izquierda para pedir un cambio o hacer sugerencias de esa misma propuesta, se iniciará un chat donde podrás especificar tus peticiones.',
      },
      skip: {
        title: 'Saltar propuesta',
        description:
          'Si no estás seguro de que hacer con la propuestas, desliza hacia abajo para pasar de propuesta y gestionarla más tarde.',
      },
      schedule: {
        title: 'Elige cuándo publicar',
        description:
          'Selecciona el día y la hora de la publicación para que se publique automáticamente.',
      },
      edit: {
        title: 'Edita el contenido',
        description:
          'Pulsa el botón “editar” o pulsa la imagen, para poder personalizar tu propuesta.',
      },
      mock: {
        instagramPost: {
          title: 'Post de Instagram',
        },
      },
    },
  },
  videoTutorial: {
    title: 'Descubre lo que ORBIDI puede hacer por ti',
    description:
      'Ahorra tiempo y potencia tu presencia digital con tu agente de marketing en el bolsillo.',
  },
  home: {
    lastAtions: 'Actividad reciente',
    tracking: 'Seguimiento',
    proposals: 'Propuestas',
    seeMore: 'Más',
    navigation: {
      proposals: 'Propuestas',
    },
    menu: {
      proposals: 'Propuestas',
      tracking: 'Seguimiento',
      logout: 'Cerrar sesión',
      lastActions: 'Ultimas acc.',
      title: 'Menú',
      uploadLogo: 'Subir logo',
      yourServices: 'Tus servicios',
      myServices: 'Mis servicios',
      yourDigitalIdentity: 'Identidad digital',
      myIdentity: 'Mi identidad',
      settings: 'Ajustes',
      requestWebChanges: 'Solicitar Cambios Web',
      webChanges: 'Cambios web',
      gallery: 'Galería',
      competitors: 'Competidores',
    },
    personalAgent: {
      title: 'Agente personal',
      description:
        'Contacta con tu agente personal para ayudarte en todo lo que necesites. 🤍',
    },
    digitalIdentity: 'Identidad digital',
    typeFormBanner: {
      title: 'Tarea pendiente',
      description: 'Tienes pendiente realizar el formulario de iniciación.',
    },
    homeDemo: {
      firstSteps: {
        title: 'Primeros pasos',
        description:
          'Te guiamos en tus primeros pasos. Completa este tutorial para conocer mejor el funcionamiento general de la App de ORBIDI.',
      },
      proposals: {
        title: 'Propuestas',
        description:
          'En este bloque dispondrás de un resumen de todas tus propuestas pendientes. Para aceptarlas o pedir cambios, deberás acceder a ellas pulsándolas.',
      },
      scheduleButton: {
        title: 'Calendario',
        description:
          'En el calendario podrás visualizar todas las propuestas aceptadas y programadas.',
      },
      scheduleWidget: {
        title: 'Calendario',
        description:
          'En el bloque superior dispones del resumen semanal de todas tus acciones calendarizadas por el cuál también puedes acceder al calendario general.',
      },
      menu: {
        title: 'Menú',
        description:
          'Despliega el Menú para poder acceder a todas las funcionalidades principales de la App.',
      },
      gallery: {
        title: 'Galería',
        description:
          'Podrás compartirnos archivos, vídeos e imágenes, para que podamos crear propuestas personalizadas con tu propio contenido.',
      },
      actions: {
        skip: 'Omitir',
        previous: 'Anterior',
        next: 'Si, ¡Empecemos!',
        nextStep: 'Siguiente paso',
        finish: 'Finalizar',
      },
    },
  },
  digitalIdentity: {
    fields: {
      businessInfo: {
        title: 'Negocio',
        email: 'Email',
        website: 'Página web',
        facebook: 'Facebook',
        instagram: 'Instagram',
        phone: 'Teléfono',
        address: 'Dirección completa',
        workingHours: 'Horarios',
        category: 'Categoría de negocio',
        productsOrServices: 'Productos y Servicios',
        strategy: 'Estrategia',
        objectives: '¿Qué quiero conseguir?',
        businessContext: 'Contexto del negocio',
        importantConsiderations: 'Consideraciones importantes',
      },
      communication: {
        title: 'Comunicación',
        brandingFiles: 'Archivos branding',
        tone: 'Tono',
        typography: 'Tipografía',
        colors: 'Colores',
        contents: 'Contenidos',
        callToAction: 'Llamada a la acción',
        languages: 'Idiomas',
        commentResponse: 'Respuesta a comentarios',
        favoriteEmojis: 'Emojis favoritos',
      },
      targetAudience: {
        title: 'Público Objetivo',
        influenceArea: 'Área de influencia',
        ageRanges: 'Edades',
        genders: 'Género',
        maritalStatuses: 'Estado civil',
        educationalLevels: 'Nivel educativo',
        incomeLevels: 'Ingresos',
        occupations: 'Ocupación',
        interestsBehaviors: 'Intereses y Comportamiento',
        sectorIndustry: 'Sector o Industria',
        customerJourneyCycle: 'Ciclo de vida del cliente',
        communicationChannels: 'Canales de comunicación preferidos',
        geographicalBehaviors: 'Comportamiento geográfico',
        devices: 'Dispositivos',
        technologicalKnowledge: 'Conocimiento tecnológico',
      },
    },
    nonSelected: 'No seleccionado',
    manualResponse: 'Respuesta manual',
    positives: 'Positivos',
    neutrals: 'Neutros',
    negatives: 'Negativos',
    noResponses: 'No hay respuestas',
    none: 'Ninguno',
    noLinks: 'No hay links',
    linkToGoogleDrive: 'Link a Google Drive',
    selectedItems: 'items seleccionados',
  },
  account: {
    editLogo: {
      uploadLogoTitle: 'Sube un logotipo',
      uploadLogoDescription:
        ' Selecciona el archivo en tu biblioteca. JPG o PNG, máximo 5 MB y 720 x 720 px.',
      loadImageButton: 'Cargar imágen',
      changeLogoButton: 'Cambiar logo',
      cropLogoTitle: 'Recortar',
      finishEditLogoButton: 'Finalizar',
      notifications: {
        uploadLogoError: 'Error al subir el logo',
        uploadLogoSuccess: 'Cambio exitoso',
      },
    },
  },
  common: {
    skip: 'Saltar',
    instagram: 'Instagram',
    hello: 'Hola',
    select: 'Seleccionar',
    seeMore: 'Más',
    seeDetails: 'Ver detalles',
    goBack: 'Volver atrás',
    undo: 'Deshacer',
    discoverButton: '¡Descubrir!',
    numbers: {
      1: 'Primer',
      2: 'Segundo',
      3: 'Tercero',
      4: 'Cuarto',
      5: 'Quinto',
      6: 'Sexto',
      7: 'Séptimo',
      8: 'Octavo',
      9: 'Noveno',
      10: 'Décimo',
    },
    change: 'Cambio',
    last: 'Último',
    of: 'de',
    cancel: 'Cancelar',
    finish: 'Finalizar',
    confirm: 'Confirmar',
    loading: 'Cargando...',
    agree: 'De acuerdo',
    iLoveIt: '¡Me encanta!',
    locale: {
      locale: {
        key: 'es',
        locale: 'es-ES',
      },
    },
    you: 'Tú',
    textCopiedToClipboard: 'Texto copiado al portapapeles',
    mediaType: {
      img: 'Imagen',
      video: 'Vídeo',
      pdf: 'PDF',
    },
    permissionDenied: 'Permiso denegado',
    accessFilesRequired: 'Se requiere acceso a los archivos',
    microphonePermissionDenied:
      'Necesitamos permiso para usar tu micrófono. Habilitalo en la configuración de tu dispositivo.',
    openSettings: 'Abrir configuración',
  },
  time: {
    secondsAgo: 'hace {{count}} segundos',
    minutesAgo: 'hace {{count}} minutos',
    hoursAgo: 'hace {{count}} horas',
    yesterdayAt: 'Ayer a las {{time}}',
    daysAgo: 'hace {{count}} días',
  },
  tracking: {
    home: {
      projectLabel: {
        [ProjectType.WEB]: 'Tu web',
        [ProjectType.ECOM]: 'Tu tienda online',
        [ProjectType.SOCIAL_MEDIA]: 'Tus redes sociales',
        [ProjectType.SEO]: 'Tu posicionamiento',
        [ProjectType.ANALYTICS]: 'Tu analitica web',
        [ProjectType.PROCEDURE]: 'Tu Kit Digital',
        [ProjectType.DESKTOP]: 'Tu ordenador',
      },
      projectStatusLabel: {
        completed: 'Completado',
        pending: 'Tienes una acción pendiente',
        blocked: 'Tienes una acción urgente',
        inactive: 'No activo',
        in_progress: 'En progreso',
        waiting: 'En espera',
      },
      projectSupportTextWaitingStatus:
        'El Gobierno debe aprobar tu subvención de {{projects}}',
    },
    details: {
      title: 'Seguimiento',
      termsAndConditionsLinkLabel: 'Ver términos y condiciones del Kit Digital',
    },
    projectStatus: {
      completed: 'Completado',
      pending: 'Tienes una acción pendiente',
      blocked: 'Tienes una acción urgente',
      inactive: 'No activo',
      in_progress: 'En progreso',
      waiting: 'En espera',
    },
    status: 'Estado',
    loading: {
      projectDetails: 'Cargando detalles del proyecto...',
    },
  },
  competitors: {
    title: 'Competidores',
    myData: 'Mis datos',
    myCompetitors: 'Mis competidores',
    noCompetitorsTitle: 'Tu progreso',
    editCompetitorsButton: 'Editar competidores',
    addCompetitorsButton: 'Añadir competidores',
    addCompetitorsDescription:
      'Añade tus competidores para que podamos analizar sus datos y te puedas comparar con ellos y mejorar tus estrategias.',
    readyText: 'Listo',
    loadingCompetitors:
      'Estamos procesando la información de tus competidores...',
    analysingYourCompetitors: 'Analizando tus competidores',
    analysingCompetitors: 'Analizando competidores',
    configureCompetitors: 'Configura tus competidores',
    analizingYourData: 'Analizando tus datos',
    configure: 'Configura',
    dataNotFound: 'Datos no encontrados',
    competitorNotFound: 'Competidor no encontrado',
    errorCompetitors: 'Error datos competidores',
    failedData: 'No podemos analizar tus datos',
    contact: 'Contactar',
    contactUs:
      'Ponte en contacto con atención al cliente de ORBIDI para poder resolver el problema y usar esta funcionalidad.',
    contactOrbidi: 'Contactar con ORBIDI',
    addCompetitors: {
      choiceBusinessType: 'Elige tipo de negocio',
      fisico: 'Fisico (dirección Google Maps)',
      online: 'Online (URL de la web)',
      description:
        'Copia el enlace del negocio físico en Google Maps o bien compártenos el enlace de la web en caso de ser un negocio online.',
      addLinkGoogleMaps: 'Añadir enlace Google Maps',
      addLinkWebsite: 'Añadir enlace de la web',
      writeDirection: 'Escribe la dirección',
      googleSteps: {
        step1: '1. Abre Google Maps en tu movíl.',
        step2: '2. Busca la dirección o lgar que quieras añadir.',
        step3: '3. Pulsa en Compartir y slecciona Copiar enlace.',
        step4: '4. Vuelve a esta pantalla y pégalo en el campo.',
      },
      copyAndPasteGoogle: 'Copia el enlace en Google Maps.',
      copyAndPaste: 'Copia y pega el enlace de la web.(URL)',
      add: 'Añadir',
    },
    editCompetitors: {
      notifyWhenAvailable: '¡Notifícame cuando esté disponible!',
      beTheFirst: '¡Sé el primero en activar esta funcionalidad!',
      workingHard: 'Estamos trabajando duro para que esté lista muy pronto.',
    },
    navigation: {
      progress: 'Tu progreso',
      competitorsMap: 'Mapa de competencia',
    },
    scoringType: {
      scoring: 'Puntuación',
      evolution: 'Evolución',
      ratings: 'Valoraciones',
    },
    updateIn: 'Actualización en {{time}}',
    filters: {
      title: '¿Qué deseas ver?',
      confirmButton: 'Filtrar',
    },
    weekLabel: 'Sema {{week}} - {{date}}',
    dialogModal: {
      title: 'Eliminar competidor',
      message:
        '¿Estás seguro que deseas eliminar <bold> "{{name}}" </bold> de tu lista de competidores?',
      cancel: 'Cancelar',
      confirm: 'Sí, eliminar',
    },
  },
  error: {
    [ErrorCode.USER_ALREADY_VERIFIED]:
      'El usuario ya ha sido verificado. Inicia sesión',
    [ErrorCode.USER_NOT_FOUND]: 'Usuario no encontrado',
    [ErrorCode.INVALID_CODE]: '☝ Tu código es incorrecto.',
    [ErrorCode.CODE_NOT_FOUND]: '☝ Tu código es incorrecto.',
    [ErrorCode.CODE_EXPIRED]: '☝ Tu código ha caducado.',
    fallbackTitle: '¡Nave averiada!',
    fallbackDescription:
      'El capitán de la nave ya está solucionando el problema.',
    fallbackAction: {
      goHome: 'Volver al inicio',
      retry: 'Reintentar',
    },
  },
  yourServices: {
    title: 'Tus servicios',
    section: {
      includedInPlan: 'El plan incluye:',
      accelerateYourOnlinePresence: 'Acelera tu presencia online',
      support: 'Soporte',
      button: {
        requestActivation: 'Solicitar activación',
        whatsappNotInstalled: 'WhatsApp no está instalado en este dispositivo',
        messageDefaultOpenWhatsApp:
          'Hola estoy interesado en en mejorar mi marketing con ',
        messageDefaultSupport: 'Hola, necesito ayuda con mi cuenta ',
      },
      status: {
        active: 'Activa',
        inactive: 'Inactivo',
      },
    },
    cancellationFlow: {
      requestCancellationTitle: 'Solicitar Cancelación',
      requestCancellationButton: 'Solicitar Cancelación',
      confirmRequestCancellationMessage:
        'Tu solicitud de cancelación está pendiente de revisión. Nuestro equipo contactará contigo en un plazo de 24 horas para tratar tu solicitud',
      goBack: 'Volver atrás',
      continue: 'Continuar',
      sendRequest: 'Enviar solicitud de cancelación',
      needHelp: 'Necesitas asistencia? Contacta con orbidi@support.com',
      steps: {
        alertStep: {
          message:
            'Nuestro equipo creativo trabaja con semanas de antelación en tu contenido. Requerimos un preaviso de 20 días para evitar la facturación de trabajos ya en curso.',
        },
        confirmStep: {
          title: 'Perderás el acceso a:',
          services: {
            existPlan: [
              'Hosting de tu pagina web',
              'Servicios de mailing',
              'Soporte técnico',
            ],
            essentialPlan: [
              'Su equipo creativo',
              'Propuestas de contenido personalizadas',
              'Soporte prioritario',
              'Documentos mensuales de estrategia SEO',
            ],
          },
        },
      },
      feedbackDialog: {
        title: 'Solicitud recibida',
        description:
          'Valoramos sus comentarios para ayudarnos a mejorar nuestro servicio.',
      },
      form: {
        title: 'Por qué quieres cancelar?',
        message:
          'Valoramos sus comentarios para ayudarnos a mejorar nuestro servicio.',
        reasonLabel: 'Selecciona una razón',
        reasonPlaceholder: 'Selecciona...',
        moreInfoLabel: 'Cuéntanos más (opcional)',
        moreInfoPlaceholder: 'Escribe aquí',
        reasons: {
          [CancellationReasons.TOO_EXPENSIVE]: 'Demasiado caro',
          [CancellationReasons.NO_VALUE]: 'No veo el valor',
          [CancellationReasons.BUSINESS_CLOSED]: 'Negocio cerrado/en pausa',
          [CancellationReasons.FOUND_OTHER_PROVIDER]: 'Encontré otro proveedor',
          [CancellationReasons.DISSATISFIED]: 'Descontento con el servicio',
          [CancellationReasons.OTHER]: 'Otro',
        },
      },
    },
    subscriptionStatusLabel: {
      [SubscriptionStatus.pending_cancellation]: 'Pendiente de cancelación',
    },
    subscriptionFrequencyLabel: {
      [SubscriptionFrequency.daily]: 'diario',
      [SubscriptionFrequency.monthly]: 'mes',
      [SubscriptionFrequency.semestral]: 'semestre',
      [SubscriptionFrequency.trimestral]: 'trimestre',
      [SubscriptionFrequency.weekly]: 'semana',
      [SubscriptionFrequency.yearly]: 'año',
      [SubscriptionFrequency.one_time]: 'única',
    },
  },
  settings: {
    title: 'Ajustes',
    description: 'Administra y organiza los permisos de acceso de tu app.',
    section: {
      socialMedia: {
        title: 'ACCESO A REDES SOCIALES',
      },
    },
  },
  gallery: {
    title: 'Galería',
    emptyState: {
      title: 'Carpeta vacía',
      description:
        'Compártenos archivos para poder crear contenido más personalizado.',
    },
    preview: {
      title: 'Vista previa',
    },
    delete: {
      title: 'Eliminar archivo',
      message: '¿Estás seguro que deseas eliminar este archivo?',
      cancel: 'Cancelar',
      confirm: 'Sí, eliminar archivo',
    },
    selectCategory: {
      title: 'Selecciona categoría',
      confirm: 'Añadir archivo',
    },
    validations: {
      fileLimitExceeded: {
        title: 'Error',
        description:
          'Has excedido el límite máximo de archivos permitidos (${limit}).',
      },
      fileSizeExceeded: {
        title: 'Error',
        description:
          'Uno o mas archivos son demasiado grandes. El límite es de 5MB.',
      },
      sendMessageFailed:
        'Alguno de tus archivos es de un tipo no soportado o pesa mas de 5 mb',
      deleteFileSuccess: 'Archivo eliminado correctamente.',
      deleteFileError: 'Error al eliminar el archivo.',
    },
    addNew: {
      button: 'Añadir',
      addPicturesOrVideos: 'Añadir fotos o videos',
      addFiles: 'Añadir archivos',
      loading: 'Subiendo archivos...',
      success: 'Archivos subidos correctamente a la galería.',
    },
    homeBanner: {
      title: '¡Compártenos tu contenido!',
      description:
        'Recuerda compartir tu contenido para poder generar propuestas más personalizadas.',
    },
    demo: {
      addContent: {
        title: 'Añadir contenido',
        description: 'Pulsa el botón "+" para subir fotos, vídeos o archivos.',
      },
      categories: {
        title: 'Carpetas',
        description:
          'Organiza tu contenido por categorías. Desliza hacia la derecha y izquierda para ver todas.',
      },
      selectCategory: {
        title: 'Seleccionar carpeta',
        description:
          'Elige dónde guardar tu contenido. Así lo tendrás siempre organizado.',
      },
    },
  },
  inbox: {
    title: 'Mensajes',
    section: {
      title: '¡Conecta con tu audiencia!',
      description:
        'Para gestionar la comunicación con tus clientes en Google, Facebook e Instagram desde un solo lugar, necesitamos tus permisos.',
    },
    connectWebview: {
      loading: 'Cargando...',
    },
    filter: {
      all: 'Todos',
      facebook: 'Facebook',
      instagram: 'Instagram',
      google: 'Google',
      filterBy: 'Filtrar por',
      notAnswered: 'Sin contestar',
      button: 'Filtrar',
    },
    comments: {
      status: {
        positive: 'Positivo',
        negative: 'Negativo',
        neutral: 'Neutro',
      },
      thisWeek: 'Esta semana',
    },
    autoResponse: 'Auto-responder',
    responseReview: 'Responder a la reseña',
    list: {
      emptyTitle: 'Bandeja vacía',
      emptyDescription: 'No tienes ningún mensaje en la bandeja',
    },
  },
  socialMediaConnectScreen: {
    messages: {
      connection: {
        success: {
          title: 'Conectado con {{companyName}}',
          message:
            'Ya estas conectado con {{platformName}}, tus conversaciones se cargarán aquí en breve.',
        },
        error: {
          title: 'Error al conectar con {{companyName}}',
          message:
            'No se pudo conectar con {{platformName}}. Por favor, inténtalo de nuevo.',
        },
      },
      disconnect: {
        success: {
          title: 'Desconectar de {{companyName}}',
          message: 'Ya no estas conectado a {{platformName}}.',
        },
        error: {
          title: 'Error al desconectar con {{companyName}}',
          message:
            'No se pudo desconectar de {{platformName}}. Por favor, inténtalo de nuevo.',
        },
      },
    },
    platform: {
      actions: {
        connect: 'Conectar con {{socialMediaNames}}',
        disconnect: 'Desconectar {{socialMediaNames}}',
      },
    },
    socialAuth: {
      loading: 'Cargando...',
    },
    bottomSheet: {
      title: 'Desconectar',
      description: 'Estas seguro que deseas desconectar {{socialMediaName}}',
      confirm: 'Quiero desconectar',
      cancel: 'Cancelar',
    },
    companyNames: {
      GOOGLE_MY_BUSINESS: 'Google',
      INSTAGRAM: 'Meta',
      FACEBOOK: 'Meta',
    },
    socialMediaNames: {
      [PlatformNamesEnum.INSTAGRAM]: 'Instagram',
      [PlatformNamesEnum.GOOGLE_MY_BUSINESS]: 'Google Empresa',
      [PlatformNamesEnum.FACEBOOK]: 'Facebook',
    },
  },
  update: {
    title: '¡Prepara tu nave espacial!',
    description:
      'Actualiza ahora y experimenta mejoras sorprendentes que te pondrán en órbita.',
    updateNowButton: '¡Actualiza ahora y despega!',
    laterButton: 'Más tarde',
  },
  proposalsSchedule: {
    title: 'Agenda de publicaciones',
    widget: {
      title: 'Acciones programadas',
    },
    bottomSheet: {
      title: '{{weekDay}} {{monthDay}} de {{month}}',
      empty: 'No hay propuestas para este día',
    },
    hi: 'Hola',
    months: {
      1: 'Enero',
      2: 'Febrero',
      3: 'Marzo',
      4: 'Abril',
      5: 'Mayo',
      6: 'Junio',
      7: 'Julio',
      8: 'Agosto',
      9: 'Septiembre',
      10: 'Octubre',
      11: 'Noviembre',
      12: 'Diciembre',
    },
    weekDays: {
      0: {
        short: 'L',
        long: 'Lunes',
      },
      1: {
        short: 'M',
        long: 'Martes',
      },
      2: {
        short: 'X',
        long: 'Miercoles',
      },
      3: {
        short: 'J',
        long: 'Jueves',
      },
      4: {
        short: 'V',
        long: 'Viernes',
      },
      5: {
        short: 'S',
        long: 'Sábado',
      },
      6: {
        short: 'D',
        long: 'Domingo',
      },
    },
  },
  notificationCenter: {
    title: 'Notificaciones',
    list: {
      labels: {
        today: 'Hoy',
        last_seven_days: 'Últimos 7 días',
        last_thirty_days: 'Últimos 30 días',
      },
      item: {
        now: 'Ahora',
      },
    },
  },
  webChanges: {
    bottomSheet: {
      title: 'Cambios web',
      description: '¿Necesitas hacer cambios en tu web?',
      requestButton: 'Solicitar cambios',
      cancelButton: 'Cancelar',
      needsAdvancedPlan: {
        title: 'Cambios web',
        description:
          'Mejora tu plan para poder solicitar cambios en la web. Solicita información y te contaremos las ventajas de nuestros planes.',
        requestInfo: 'Solicitar información',
      },
    },
    requestSuccess: {
      title: '¡Solicitud recibida!',
      description:
        'Hemos recibido tu solicitud de cambios para la web correctamente.\n\nRecibirás un correo electrónico en las <bold>próximas 24/72h</bold>.',
      finishButton: 'Finalizar',
    },
    requestInfo: {
      title: '¡Información solicitada!',
      description:
        'Hemos recibido tu petición de información sobre nuestros planes. Uno de nuestros agentes se pondrá en contacto contigo.',
    },
    notification: {
      infoRequested:
        'Información solicitada. Nos pondremos en contacto contigo en breve.',
      error: 'Error al solicitar cambios web',
    },
  },
  brief: {
    summaryTitle: 'Conozcámonos más a fondo.',
    summaryDescription:
      'Define la personalidad que refleja tu marca, tus servicios y clientes.',
    completeButton: 'Completar',
    tagSelectableList: {
      addNewTagButton: {
        label: 'Añadir',
        dialog: {
          title: 'Crea tu palabra clave',
          placeholder: 'Escribe...',
          confirm: 'Añadir',
        },
      },
    },
    colorPicker: {
      bottomSheet: {
        title: 'Selector de color',
        deleteButton: 'Eliminar color',
        addButton: 'Añadir',
      },
    },
    fileUpload: {
      label: 'Subir archivo',
      help: 'Selecciona de tu biblioteca el archivo...',
      validations: {
        fileLimitExceeded: {
          title: 'Error',
          description:
            'Has excedido el límite de {{limit}} adjuntos por mensaje.',
        },
        fileSizeExceeded: {
          title: 'Error',
          description:
            'Uno o mas archivos son demasiado grandes. El límite es de 5MB.',
        },
        fileExtensionInvalid: {
          title: 'Error',
          description: 'Uno o mas archivos tienen una extensión no válida.',
        },
      },
    },
    audio: {
      messageSentFeedback:
        '¿Te has dejado algo? Elimina la grabación anterior o añade más información por escrito.',
      error: 'Ha ocurrido un error al cargar el archivo de audio',
    },
    search: {
      use: 'Usar',
    },
    errors: {
      required: 'Este campo es obligatorio',
      selectOne: 'Selecciona una opción',
      selectAtLeastOne: 'Selecciona al menos una opción',
      selectAtLeastColors: 'Selecciona al menos {{count}} colores',
      selectAtLeastOneFile: 'Selecciona al menos un archivo',
      saving: 'Error al guardar los cambios',
      phone: 'Número de teléfono inválido',
      email: 'Email invalido',
      website: 'Formato url inválido',
      atLeastOneField: 'Completa al menos uno de los campos',
      selectAtLeastThreeColors: 'Selecciona al menos {{count}} colores',
      selectAtLeastOptions: 'Selecciona al menos {{count}} opciones',
    },
  },
  clientFeedback: {
    title: 'Tu opinión nos importa',
    ratingQuestion:
      '¿Con cuánta probabilidad recomendarías nuestros servicios?',
    ratingScale: '1 (Nada probable) - 10 (Muy probable)',
    moreInfoLabel: 'Cuéntanos más (opcional)',
    placeholder: 'Escribe tu comentario aquí...',
    submitButton: 'Enviar',
    success: '¡Gracias por tu opinión!',
    error: 'Error al enviar tu opinión. Por favor, inténtalo de nuevo.',
  },
  digitalAssets: {
    title: 'Activos digitales',
    status: {
      [AssetStatus.ACTIVE]: 'Activo',
      [AssetStatus.CONNECTED]: 'Conectado',
      [AssetStatus.INACTIVE]: 'Inactivo',
      [AssetStatus.DISCONNECTED]: 'Desconectado',
    },
    digitalIdentity: {
      title: 'Tu identidad digital',
      edit: 'Editar',
    },
    gallery: {
      title: 'Mi \nGalería',
      files: '{{count}} archivo',
      files_plural: '{{count}} archivos',
    },
    detail: {
      [AssetType.WEB]: {
        title: 'Web',
      },
      [AssetType.SOCIAL_MEDIA]: {
        title: 'Redes sociales',
      },
      [AssetType.SEO]: {
        title: 'SEO',
      },
      [AssetType.GOOGLE_MY_BUSINESS]: {
        title: 'Google MyBusiness',
      },
    },
  },
  inAppDemo: {
    tooltip: {
      default: {
        title: 'TUTORIAL',
        omit: 'Omitir',
        previous: 'Anterior',
        next: 'Siguiente paso',
        finish: 'Finalizar',
      },
    },
  },
};
