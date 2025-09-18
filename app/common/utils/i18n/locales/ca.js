import {
  ProposalMode,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import {ProjectType} from '@app/features/tracking/domain/entities/project';
import {VerificationCodeChannel} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {ErrorCode} from '@app/common/resources/DataState';
import {PlatformNamesEnum} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {
  SubscriptionFrequency,
  SubscriptionStatus,
} from '@app/features/subscription/domain/entities/subscription';
import {CancellationReasons} from '../../../../features/subscription/presentation/components/CancelSubscription/Steps/CancelFormStep';
import {
  AssetStatus,
  AssetType,
} from '@app/features/digitalAssets/domain/entities';

export default {
  welcome: {
    slides: [
      {
        title: 'Impulsa la teva presència en línia!',
        description:
          'Revisa propostes de màrqueting amb la mateixa facilitat amb què gaudeixes d’un cafè. Simple, ràpid i efectiu, per impulsar el teu negoci i presència en línia sense complicacions.',
      },
      {
        title: 'Personalitza el teu contingut al màxim',
        description:
          'Decideix què necessites i quan ho necessites. Nosaltres ens encarreguem de la resta perquè tu et centris en l’important: fer créixer el teu negoci.',
      },
    ],
    nextButton: {
      lastSlide: 'Començar',
      next: 'Següent',
    },
  },
  auth: {
    input: {
      emailLabel: 'Correu electrònic',
      phoneLabel: 'Telèfon',
      emailPlaceholder: 'Escriu el teu correu electrònic',
      phonePlaceholder: 'Escriu el teu telèfon',
      emailError: 'Si us plau, introdueix un correu electrònic vàlid',
      passwordLabel: 'Contrasenya',
      passwordPlaceholder: '',
      passwordError: 'La contrasenya ha de tenir almenys 6 caràcters',
      phoneHelperText: '☝ Assegura’t que sigui el correcte.',
    },
    forgotPassword: {
      title: 'He oblidat la meva contrasenya',
      message:
        'No et preocupis 😊, t’enviarem un codi de verificació al teu telèfon per {{channel}} 📲 perquè puguis recuperar el teu compte 🔐.',
      submitButton: 'Enviar codi',
      error: 'Error en enviar el codi de verificació',
      channelOptionMessageWsp: 'Vols rebre el teu codi per Whatsapp?',
      channelOptionMessageSms: 'Vols rebre el teu codi per SMS?',
    },
    login: {
      title: 'Accés',
      credentialsError: '☹️ Ups! Dades incorrectes. Torna a intentar-ho.',
      success: '🌟 Prepara’t per a l’increïble. Enlairament imminent! 🚀',
      userNotFoundError: 'Usuari no trobat',
      defaultError:
        'No s’ha pogut iniciar sessió. Comprova la teva connexió a internet i torna a intentar-ho.',
      signUpButton: 'No tens compte? Registra’t',
      forgotPasswordButton: 'He oblidat la meva contrasenya',
      submitButton: 'Accedir',
      dividerText: 'O',
      loading: 'Accedint...',
      googleButton: 'Accedir amb Google',
      facebookButton: 'Accedir amb Facebook',
      loadingYourAccount: 'Carregant el teu compte',
      analyzingCompetitors: 'Analitzant competidors',
    },
    logout: 'Tancar sessió',
    logginOut: 'Tancant sessió...',
    verifyAccount: {
      title: 'Verifica el teu compte',
      message: 'T’hem enviat un codi de 6 dígits al teu compte',
      validateCode: 'Validar codi',
      inputTitle: 'Escriu el codi rebut',
      havenotReceived: 'No he rebut el codi{{seconds}}',
      wrongCode: 'Codi incorrecte',
      requestNewCodeNotification: 'T’hem enviat un nou codi',
      verifyMyAccount: 'Verificar el meu compte',
      login: 'Iniciar sessió',
      verifyingAccount: 'Verificant compte...',
      requestCode: 'Sol·licitar codi',
    },
    changePassword: {
      title: 'Canviar contrasenya',
      message:
        'Introdueix la teva nova contrasenya i confirma-la per canviar la teva contrasenya actual.',
      newPassword: 'Nova contrasenya',
      repeatPassword: 'Repetir contrasenya',
      passwordLengthError:
        'La contrasenya ha de tenir almenys {{length}} caràcters',
      passwordMatchError: 'La teva contrasenya no coincideix.',
      passwordValidationError:
        'La contrasenya ha de tenir almenys una majúscula',
      success: 'Contrasenya canviada correctament',
      error: 'Error en canviar la contrasenya',
    },
    createPassword: {
      title: 'Crea la teva contrasenya',
      password: 'Contrasenya',
      reestablish: {
        success: 'La teva contrasenya s’ha restablert.',
      },
      repeatPassword: 'Repeteix la contrasenya',
      passwordValidationText: '🧐 Ha de contenir almenys 6 lletres i un número',
      success: 'Contrasenya creada correctament',
      error: 'Error en crear la contrasenya',
      finishButtonText: 'Finalitzar el meu registre',
    },
    otpCode: {
      title: 'Verifica el teu codi',
      submitButton: 'Verificar el meu codi',
      codeExpiredOrNotWorking: 'El teu codi ha caducat o no funciona?',
      resendCode: {
        title: 'Nou codi de verificació',
        message:
          'El teu codi de verificació de compte ha caducat o no funciona? Tria com vols rebre el nou codi:',
        '[VerificationCodeChannel.SMS]': 'Enviar per SMS',
        '[VerificationCodeChannel.WHATSAPP]': 'Enviar per WhatsApp',
        expiredCode: '☝ El teu codi ha caducat.',
        error: '☝ El teu codi és incorrecte.',
      },
      sendCodeModal: {
        title: 'Sol·licitar codi',
        message: 'On vols rebre el teu codi?',
      },

      invalidCode: '☝ El teu codi és incorrecte.',
      timeLimit:
        'Codi enviat a {{channel}}! Podràs sol·licitar-ne un de nou en {{time}} min',
      message: {
        [VerificationCodeChannel.SMS]: 'Hem enviat un codi de 6 dígits a ',
        [VerificationCodeChannel.WHATSAPP]:
          'Hem enviat un codi de 6 dígits al teu WhatsApp ',
      },
      channel: {
        [VerificationCodeChannel.SMS]: 'SMS',
        [VerificationCodeChannel.WHATSAPP]: 'WhatsApp',
      },
      send: 'Enviar',
      resend: 'Sol·licitar un nou codi',
      sentMessageConfirmation:
        '📲 T’hem enviat un codi de 6 dígits al teu {{channel}}',
    },
  },
  proposals: {
    loading: 'Carregant propostes...',
    title: 'Propostes',
    history: 'història',
    pendingProposals: 'Propostes pendents',
    itemTitle: 'Story',
    itemFrom: {
      [ProposalType.INFO]: 'Informació de:',
      [ProposalType.INPUT]: 'Sol·licitud de:',
      [ProposalType.CHOICE]: 'Proposta de:',
      default: 'Proposta de:',
    },
    cardLink: {
      pdf: 'Veure informe',
      external: 'Veure article',
      default: 'Més informació',
    },
    pendingToComment: 'Pendent de comentaris',
    scheduleButton: 'Programar',
    completeButton: 'Completar',
    acceptButton: 'Acceptar',
    historyButton: 'Historial',
    moreInfo: 'Més informació',
    edit: 'Editar',
    timeToExpire: {
      remainingTimeLabel: 'La proposta expira en:',
      buttomSheet: {
        title: 'Temps d’expiració',
        subtitle: '✨ No perdis aquesta oportunitat! ✨',
        body: 'La nostra proposta estarà disponible només fins a l’hora de publicació predefinida. ⏰ No deixis passar el temps, actua ara mateix, abans que expiri. ⌛️\n\nEl nostre equip de producció està preparat i esperant per treballar amb tu. 💪🚀',
      },
    },
    list: {
      emptyDescription:
        'Tot a punt! No hi ha més propostes disponibles, torna demà o parla amb la Maria si necessites alguna cosa.',
      emptyTitle: 'Sense propostes',
      emptyButton: 'Tornar a l’inici',
    },
    home: {
      more: 'Més',
      itemTime: 'Avui, 16.00h',
      itemDescription: 'Nova obertura de la nostra botiga a Móstoles no et...',
      emptyTitle: 'No tens propostes',
      emptyDescription:
        'Estem treballant en les teves propostes, aviat estaran disponibles.',
      title: 'Propostes pendents',
    },
    actions: {
      shareTitle: 'Compartir a',
      postTimeTitle: 'Hora de publicació',
      postTimeDescription: '16.00h, Dijous 23',
      advancedSettingsTitle: 'Configuració avançada',
      advancedSettingsDescription: 'Configurar',
      statusTitle: 'Estat',
      postAt: 'Publica a',
    },
    notification: {
      success: '🎉 Proposta acceptada!',
      discardedSuccess: 'Proposta descartada correctament.',
    },
    captionButton: 'Caption',
    captionTitle: {
      [ProposalMode.SINGLE_MULTIMEDIA_POST]: 'Caption',
      [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: 'Caption',
      default: 'Detalls',
    },
    captionContent:
      '🔥 Heu vist el nou model que tenim disponible? Heritage Shoes es renova i ara tens',
    preview: 'Previsualització',
    previewExample: 'Exemple de previsualització a',
    typeMessage: 'Escriu el teu missatge',
    sendMessagePlaceholder: 'Enviar missatge',
    viewProposal: {
      headerTitle: 'Previsualització',
      finishButton: 'Publicar',
      uploadImageButton: 'Pujar imatges',
      publishButton: 'Publicar',
      editTextButton: 'Editar text',
      saveTextButton: 'Desar text',
      musicActionButton: {
        title: 'Música',
        callToActionText: 'Afegir',
      },
      locationActionButton: {
        title: 'Ubicació',
        callToActionText: 'Afegir',
      },
      videoAdjustmentsActionButton: {
        title: 'Ajustar vídeo',
        callToActionText: 'Editar',
      },
      editCaptionHeaderTitle: 'Editar caption',
      editCaptionUpdateButton: 'Actualitzar',
      uploadImage: {
        previewHeaderTitle: 'Previsualització',
        previewCardCTADescription:
          'Selecciona de la teva biblioteca el fitxer...',
        previewCardLike: 'Agradat a |Maria, Luis i altres',
        previewCardShowComments: 'Veure {{commentCount}} comentaris',
      },
      fileScreen: {
        title: 'Veure document',
      },
      urlScreen: {
        title: 'Més informació',
      },
      preview: 'Previsualització',
    },
    changeProposal: {
      markEditImageButton: 'Marcar canvis',
      requestDescriptionTextInput: 'Què hauria de canviar {{owner}}?',
      textInputChangesPlaceholder:
        'Ex.: M’agradaria posar una foto més divertida',
      sendRequestButton: 'Enviar canvis',
      requestChangesTitle: 'Sol·licitar canvis a {{owner}}',
      feedback: {
        limitReached:
          'S’han realitzat {{count}} iteracions per a aquesta proposta, no tens més iteracions.',
        buyMore: 'Comprar iteracions',
      },
      successRequestNotificationTitle: '✍️ Canvis sol·licitats!',
      sucessUploadImageNotificationTitle: 'Els teus canvis s’han desat',
      saveImageButton: 'Desar',
      successCaptionUpdate: 'Descripció actualitzada correctament',
      errorRequestNotificationTitle: 'Error en enviar la sol·licitud',
      sucessSaveEditedImage: 'Imatge desada correctament',
      requestChanges: 'Sol·licitar canvis',
      yesDiscard: 'Sí, descartar',
      changesRequiredForThisProposal:
        'Canvis necessaris per a aquesta proposta',
      restoreProposal: 'Restaurar proposta',
      restoreProposalDescription:
        'Estàs segur que vols restaurar aquesta proposta?',
      disabledRestoreInQueueProposal:
        'No és possible restaurar aquesta proposta. \n\nEl nostre equip ja la té en la cua de publicació i aviat serà publicada.',
      disabledRestorePublishedProposal:
        'No és possible restaurar aquesta proposta, ja està publicada. \n\n✨ Si t’encanta i la vols tornar a tenir disponible el mes vinent... Te la podem tornar a oferir! 🎉',
      yesRestore: 'Sí, restaurar',
      restoreProposalSuccess: '♻️ Proposta restaurada amb èxit!',
      restoreProposalError: 'Error en restaurar la proposta',
      changeCaptionPlaceholder: 'Escriu el nou caption',
      successAddVideoMarkerNotification:
        'Marcador de vídeo afegit correctament',
      changeDescriptionTextInputPlaceholder: 'Escriu els teus comentaris aquí',
      describeRequestDescription:
        'Escriu què t’agradaria canviar en el vídeo dins del segon {{timestamp}}',
      writeHerePlaceholder: 'Escriu aquí...',
      sendButton: 'Enviar',
      videoMarkersScreenTitlte: 'Marcar canvis',
      addVideoMarkerButton: 'Afegir marcador',
      preview: 'Previsualització',
      previewProposalExampleDescription:
        'Exemple de previsualització a {{platform}}',
      videoClip: 'Clip de vídeo',
      addChange: 'Afegir canvi',
      addAnotherChange: 'Afegir un altre canvi',
      videoSettings: 'Configuració del vídeo',
      changeNumber: 'Canvi {{number}}:',
      confirmRequestChangesTitle: 'Vols enviar canvis?',
      confirmRequestChanges:
        'Estàs segur que vols sol·licitar canvis d’aquesta publicació?\n\nRecorda que ja has sol·licitat {{requested}} de {{total}} canvis.',
      confirmChangesWarning:
        'Hola {{owner}}!\n\nRecorda que si fas clic al botó <1>Confirmar</1> gastaràs una sol·licitud de canvi.\n\nEl nostre equip revisarà les teves necessitats i t’enviarà els canvis pertinents en les pròximes hores.',
      seeChangeHistory: 'Veure historial de canvis',
      outOfFeedbacks:
        'Ja has esgotat totes les sol·licituds de canvi que inclou el teu pla. Què vols fer?',
      requestReview: 'Sol·licitar revisió',
      approveProposal: 'Aprovar proposta',
      nextProposal: 'Propera proposta',
      moveArrowsToLimitSeconds: 'Mou les fletxes per limitar els segons',
      confirmModalScreen: {
        title: 'Vols sol·licitar canvis?',
        description:
          "Demana'm els canvis que necessitis, intenta ser el més específic i clar possible. D'aquesta manera em asseguro d'oferir-te els millors resultats. \n\nRecorda que disposes de {{total}} sol·licituds i amb aquesta sol·licitud portes {{requested}}/{{total}} canvis.",
      },
    },
    conversation: {
      headerTitle: 'Canvis sol·licitats',
      now: 'Ara',
      messagePlaceholder: 'Escriu aquí la teva pregunta...',
      reviewChanges: 'Revisar canvis',
      loadingConversation: 'Carregant conversa...',
      aiAgentName: 'Diana',
      aiAgentDescription: 'Assistent de contingut',
      openFileError: 'Error en obrir el fitxer: {{error}}',
      validations: {
        fileLimitExceeded: {
          title: 'Error',
          description: 'Heu excedit el límit de {{limit}} adjunts per missatge',
        },
        fileSizeExceeded: {
          title: 'Error',
          description: 'Un o més fitxers són massa grans. El límit és de 5 MB.',
        },
        fileExtensionInvalid: {
          title: 'Error',
          description: 'Un o més fitxers tenen una extensió no vàlida.',
        },
      },
      contextualMenu: {
        addImageVideo: 'Afegeix fotos i vídeos',
        takePhoto: 'Fes una foto',
        addFile: 'Adjunta fitxers',
      },
      sendMessageFailed:
        "Alguns dels teus arxius són d'un tipus no suportat o pesen més de 5 MB",
      changeRequestSuccess: {
        title: 'Canvis rebuts',
        message:
          'Aplicarem els canvis i els compartirem amb tu en un termini de 48/72 hores.',
      },
      discardChangeRequestNoFeedback: {
        cancelButtonText: 'Cancel·lar sol·licitud',
        agreeButtonText: 'Continuar amb la sol·licitud',
        title: 'No vols fer cap canvi?',
        description:
          'Per ajustar la proposta necessito que em comptis breument el que busques. Si prefereixes cancel·lar, la teva sol·licitud tornarà a estar disponible amb les altres.',
      },
      discardChangeRequestIncompleteFeedback: {
        cancelButtonText: 'Finalitzar sol·licitud',
        agreeButtonText: 'Continuar amb canvis',
        title: 'Vols finalitzar la sol·licitud?',
        description:
          "Tinc algunes preguntes per concretar els teus canvis. Si prefereixes tancar ja, l'enviaré amb el que m'has indicat fins ara.",
      },
    },
    errors: {
      noProposal: 'Proposta no trobada',
      updateCaption: 'S’ha produït un error en actualitzar la descripció',
    },
    updatePublishDate: {
      publicationDate: 'Data de publicació',
      publicationTime: 'Hora de publicació',
      publicationDateDescription:
        'Selecciona l’horari en què vols publicar el contingut, Orbidi et recomana un horari específic basat en les seves dades i intel·ligència artificial.',
      dateLabel: 'Data',
      timeLabel: 'Hora',
      selectRecommended: 'Seleccionar recomanat',
      successNotification: '✏️ Data i hora de publicació actualitzades!',
      errorNotification: 'Error en actualitzar la data de publicació',
    },
    status: {
      approved: 'Aprovada',
      published: 'Publicada',
      rejected: 'Rebutjada',
      discarded: 'Descartada',
      expired: 'Expirada',
      pendingToApplyChanges: 'Sol·licitud de canvis',
      inProgress: 'Esperant canvis',
    },
    mode: {
      singleMultimediaPost: 'Post',
      multipleMultimediaPost: 'Carrusel',
      stories: 'Story',
      singleVideoPost: 'Reel',
      article: 'Article',
      pdf: 'PDF',
      info: 'Informació',
      external: 'Extern',
    },
    titles: {
      newModeOnPlatform: 'Nou {{mode}} a {{platform}}',
    },
    cardStackFooter: {
      external_url: {
        title: 'Acció informativa',
        description:
          'Et mostrem aquesta proposta a manera informativa, l’acció s’executarà automàticament, no cal que facis res.',
      },
      pdf: {
        title: 'Revisa el document',
        description:
          'Aquesta proposta requereix que revisis el document enviat i l’acceptis.',
      },
    },
    actionDetails: {
      lastFeedback: {
        default:
          'Aquí tens els meus comentaris sobre la proposta, revisa’ls si us plau.',
      },
      previewTitle: 'Proposta',
      seeChangesHistory: 'Veure historial de canvis',
      lastActions: {
        title: 'Histoire',
        storyProposalCaption: 'Nova història a Instagram',
        filterTabs: {
          all: 'Totes',
          changes: 'Canvis',
          approved: 'Aprovades',
          published: 'Publicades',
          inQueue: 'En cua',
          expired: 'Expirades',
        },
        publishDateLabel: 'Publicació: ',
        statusToLabelMap: {
          '[ProposalState.TASK_PENDING_TO_DEPLOY]': 'En cua',
        },
        changes: '{{feedback_done}}/{{feedback_limit}} Canvis',
        releaseAt: 'Publica a {{day}} de {{month}}',
        expired: 'Expirar el {{day}} de {{month}}',
      },
      loadingPreview: 'Carregant previsualització...',
      dateFormattedDDMH: '{{dayOfWeek}} de {{month}} a les {{hour}}h',
      dateFormattedDH: '{{dayOfWeek}} {{day}}, a les {{hour}}h',
      dateFormattedDMT: '{{day}} de {{month}} a les {{hour}}h',
      dateFormattedHDMY:
        '{{hour}}h, {{dayOfWeek}} {{day}} de {{month}} {{year}}',
      dateFormattedDMYH:
        '{{dayOfWeek}} {{day}} de {{month}}, {{year}} {{hour}}h',
      dateFormattedHDM: '{{hour}}h, {{day}} {{month}}',
      downloadContentByType: {
        [ProposalMode.SINGLE_MULTIMEDIA_POST]: 'Descarregar post',
        [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: 'Descarregar contingut',
        [ProposalMode.STORIES]: 'Descarregar Story',
        [ProposalMode.SINGLE_VIDEO_POST]: 'Descarregar Reel',
        [ProposalMode.EXTERNAL]: 'Descarregar contingut',
        default: 'Descarregar contingut',
      },
      copyTexts: 'Copiar textos',
      downloadContentSuccess: 'Contingut descarregat correctament',
      downloadContentError: 'Error en descarregar el contingut',
    },
    postponeProposal: {
      title: 'Recordar sol·licitud',
      descriptionTime: 'Quant temps vols posposar la sol·licitud d’informació?',
      descriptionConsideration:
        'Tingues en compte que podries passar-te de termini.',
      actionButtons: {
        'postpone-next-week': 'Pròxima setmana',
        'postpone-five-days': 'Recordar en 5 dies',
        'postpone-two-days': 'Recordar en 2 dies',
        'postpone-tomorrow': 'Recordar demà',
      },
    },
    gestureSuggestions: {
      title: 'Com funciona?',
      swipeLeftLabel: 'Canviar',
      swipeRightLabel: 'Aprovar',
      swipeBottomLabel: 'Veure següent',
    },
    demo: {
      approve: {
        title: 'Aprovar proposta',
        description:
          'Desliza la tarjeta a la dreta per aprovar la proposta i programar-la per una data de publicació concreta.',
      },
      requestChanges: {
        title: 'Sol·licitar canvis',
        description:
          "Desliza cap a l'esquerra per sol·licitar canvis o fer suggeriments per aquesta proposta, es iniciarà un chat on podràs especificar les teves peticions.",
      },
      skip: {
        title: 'Ometre proposta',
        description:
          'Si no estàs segur de què fer amb les propostes, desliza cap avall per passar a la següent proposta i gestionar-la més tard.',
      },
      schedule: {
        title: 'Escull quan publicar',
        description:
          "Selecciona el dia i l'hora de la publicació per que es publiqui automàticament.",
      },
      edit: {
        title: 'Edita el contingut',
        description:
          'Pulsa el botó "editar" o la imatge, per poder personalitzar la teva proposta.',
      },
      mock: {
        instagramPost: {
          title: "Post d'Instagram",
        },
      },
    },
  },
  videoTutorial: {
    title: 'Descobreix el que ORBIDI pot fer per tu',
    description:
      'Estalvia temps i potencia la teva presència digital amb el teu agent de màrqueting a la butxaca.',
  },
  home: {
    lastAtions: 'Activitat recent',
    tracking: 'Seguiment',
    proposals: 'Propostes',
    seeMore: 'Més',
    navigation: {
      proposals: 'Propostes',
    },
    menu: {
      proposals: 'Propostes',
      tracking: 'Seguiment',
      logout: 'Tancar sessió',
      lastActions: 'Últimes acc.',
      title: 'Menú',
      uploadLogo: 'Pujar logotip',
      yourServices: 'Els teus serveis',
      myServices: 'Els meus serveis',
      yourDigitalIdentity: 'Identitat digital',
      myIdentity: 'La meva identitat',
      settings: 'Configuració',
      requestWebChanges: 'Sol·licitar Canvis Web',
      webChanges: 'Canvis web',
      gallery: 'Galeria',
      competitors: 'Competidors',
    },

    personalAgent: {
      title: 'Agent personal',
      description:
        'Contacta amb el teu agent personal per ajudar-te en tot el que necessitis. 🤍',
    },
    digitalIdentity: 'Identitat digital',
    typeFormBanner: {
      title: 'Tasca pendent',
      description: "Tens pendent realitzar el formulari d'iniciació.",
    },
    homeDemo: {
      firstSteps: {
        title: 'Primers passos',
        description:
          "Et guiem en els teus primers passos. Completa aquest tutorial per conèixer millor el funcionament general de l'App d'ORBIDI.",
      },
      proposals: {
        title: 'Propostes',
        description:
          "En aquest bloc disposaràs d'un resum de totes les teves propostes pendents. Per acceptar-les o demanar canvis, hauràs d'accedir-hi pulsant-les.",
      },
      scheduleButton: {
        title: 'Calendari',
        description:
          'Al calendari podràs visualitzar totes les propostes acceptades i programades.',
      },
      scheduleWidget: {
        title: 'Calendari',
        description:
          'Al bloc superior disposes del resum setmanal de totes les teves accions calendaritzades per la qual cosa també pots accedir al calendari general.',
      },
      menu: {
        title: 'Menú',
        description:
          "Desplega el Menú per poder accedir a totes les funcionalitats principals de l'App.",
      },
      gallery: {
        title: 'Galeria',
        description:
          'Podràs compartir-nos arxius, vídeos i imatges, perquè puguem crear propostes personalitzades amb el teu propi contingut.',
      },
      actions: {
        skip: 'Ometre',
        previous: 'Anterior',
        next: 'Si, comencem!',
        nextStep: 'Següent pas',
        finish: 'Finalitzar',
      },
    },
  },
  digitalIdentity: {
    fields: {
      businessInfo: {
        title: 'Negoci',
        email: 'Correu electrònic',
        website: 'Pàgina web',
        facebook: 'Facebook',
        instagram: 'Instagram',
        phone: 'Telèfon',
        address: 'Direcció completa',
        workingHours: 'Horaris',
        category: 'Categoria de negoci',
        productsOrServices: 'Productes i Serveis',
        strategy: 'Estratègia',
        objectives: 'Què vull aconseguir?',
        businessContext: 'Context del negoci',
        importantConsiderations: 'Consideracions importants',
      },
      communication: {
        title: 'Comunicació',
        brandingFiles: 'Arxius de marca',
        tone: 'To',
        typography: 'Tipografia',
        colors: 'Colors',
        contents: 'Continguts',
        callToAction: 'Crida a l’acció',
        languages: 'Idiomes',
        commentResponse: 'Resposta a comentaris',
        favoriteEmojis: 'Emojis favorits',
      },
      targetAudience: {
        title: 'Públic Objectiu',
        influenceArea: "Àrea d'influència",
        ageRanges: 'Edat',
        genders: 'Gènere',
        maritalStatuses: 'Estat civil',
        educationalLevels: 'Nivell educatiu',
        incomeLevels: 'Ingressos',
        occupations: 'Ocupació',
        interestsBehaviors: 'Interessos i Comportament',
        sectorIndustry: 'Sector o Indústria',
        customerJourneyCycle: 'Cicle de vida del client',
        communicationChannels: 'Canals de comunicació preferits',
        geographicalBehaviors: 'Comportament geogràfic',
        devices: 'Dispositius',
        technologicalKnowledge: 'Coneixement tecnològic',
      },
    },
    nonSelected: 'No seleccionat',
    manualResponse: 'Resposta manual',
    positives: 'Positius',
    neutrals: 'Neutres',
    negatives: 'Negatius',
    noResponses: 'No hi ha respostes',
    none: 'Cap',
    noLinks: 'No hi ha enllaços',
    linkToGoogleDrive: 'Enllaç a Google Drive',
    selectedItems: 'elements seleccionats',
  },
  account: {
    editLogo: {
      uploadLogoTitle: 'Puja un logotip',
      uploadLogoDescription:
        'Selecciona el fitxer de la teva biblioteca. JPG o PNG, màxim 5 MB i 720 x 720 px.',
      loadImageButton: 'Carregar imatge',
      changeLogoButton: 'Canviar logotip',
      cropLogoTitle: 'Retallar',
      finishEditLogoButton: 'Finalitzar',
      notifications: {
        uploadLogoError: 'Error en pujar el logotip',
        uploadLogoSuccess: 'Canvi realitzat amb èxit',
      },
    },
  },
  common: {
    skip: 'Ometre',
    instagram: 'Instagram',
    hello: 'Hola',
    select: 'Seleccionar',
    seeMore: 'Més',
    seeDetails: 'Veure detalls',
    goBack: 'Tornar enrere',
    undo: 'Desfer',
    discoverButton: 'Descobrir!',
    numbers: {
      1: 'Primer',
      2: 'Segon',
      3: 'Tercer',
      4: 'Quart',
      5: 'Cinquè',
      6: 'Sisè',
      7: 'Setè',
      8: 'Vuitè',
      9: 'Novè',
      10: 'Desè',
    },
    change: 'Canvi',
    last: 'Últim',
    of: 'de',
    cancel: 'Cancel·lar',
    finish: 'Finalitzar',
    confirm: 'Confirmar',
    loading: 'Carregant...',
    agree: "D'acord",
    iLoveIt: "M'encanta!",
    locale: {
      locale: {
        key: 'ca',
        locale: 'ca-ES',
      },
    },
    you: 'Tu',
    textCopiedToClipboard: 'Text copiat al porta-retalls',
    mediaType: {
      img: 'Imatge',
      video: 'Vídeo',
      pdf: 'PDF',
    },
    permissionDenied: 'Permís denegat',
    accessFilesRequired: 'Es requereix accés a fitxers',
    microphonePermissionDenied:
      'Necessitem permís per utilitzar el teu micròfon. Si us plau, habilita-ho a la configuració del teu dispositiu.',
    openSettings: 'Obrir configuració',
  },
  time: {
    secondsAgo: 'fa {{count}} segons',
    minutesAgo: 'fa {{count}} minuts',
    hoursAgo: 'fa {{count}} hores',
    yesterdayAt: 'Ahir a les {{time}}',
    daysAgo: 'fa {{count}} dies',
  },
  tracking: {
    home: {
      title: 'Seguiment',
      generalStatusHeader: 'Estat general',
      projectLabel: {
        [ProjectType.WEB]: 'La teva web',
        [ProjectType.ECOM]: 'La teva botiga en línia',
        [ProjectType.SOCIAL_MEDIA]: 'Les teves xarxes socials',
        [ProjectType.SEO]: 'El teu posicionament',
        [ProjectType.ANALYTICS]: 'La teva analítica web',
        [ProjectType.PROCEDURE]: 'El teu Kit Digital',
        [ProjectType.DESKTOP]: 'El teu ordinador',
      },
      projectStatusLabel: {
        completed: 'Completat',
        pending: 'Tens una acció pendent',
        blocked: 'Tens una acció urgent',
        inactive: 'No actiu',
        in_progress: 'En progrés',
        waiting: 'En espera',
      },
      projectSupportTextWaitingStatus:
        'El Govern ha d’aprovar la teva subvenció de {{projects}}',
    },
    details: {
      title: 'Seguiment',
      termsAndConditionsLinkLabel: 'Veure termes i condicions del Kit Digital',
    },
    projectStatus: {
      completed: 'Completat',
      pending: 'Tens una acció pendent',
      blocked: 'Tens una acció urgent',
      inactive: 'No actiu',
      in_progress: 'En progrés',
      waiting: 'En espera',
    },
    status: 'Estat',
    title: 'Seguiment',
    loading: {
      projectDetails: 'Carregant detalls del projecte...',
    },
  },
  competitors: {
    title: 'Competidors',
    myData: 'Les meves dades',
    myCompetitors: 'Els meus competidors',
    editCompetitorsButton: 'Editar competidors',
    addCompetitorsButton: 'Afegeix competidors',
    addCompetitorsDescription:
      'Afegiu els vostres competidors perquè puguem analitzar les seves dades i vosaltres us pugueu comparar amb ells i millorar les vostres estratègies.',
    readyText: 'Llest',
    loadingCompetitors:
      'Estem processant la informació dels vostres competidors... ',
    analysingYourCompetitors: 'Analitzant els vostres competidors',
    analysingCompetitors: 'Analitzant competidors',
    configureCompetitors: 'Configura els vostres competidors',
    analyzingYourData: 'Analitzant les vostres dades',
    configure: 'Configura',
    dataNotFound: "No s'han trobat dade",
    competitorNotFound: "No s'ha trobat el competidor",
    errorCompetitors: 'Error a les dades del competidor',
    failedData: 'No podem analitzar les vostres dades',
    contact: 'Contacte',
    contactUs:
      "Poseu-vos en contacte amb l'atenció al client d'ORBIDI per resoldre el problema i utilitzar aquesta funcionalitat.",
    contactOrbidi: 'Poseu-vos en contacte amb ORBIDI',
    addCompetitors: {
      choiceBusinessType: "Trieu el tipus d'empresa",
      physical: 'Físic (adreça de Google Maps)',
      online: 'En línia (URL web)',
      description:
        "Copieu l'enllaç de l'empresa física a Google Maps o compartiu l'enllaç web amb nosaltres si és una empresa en línia.",
      addLinkGoogleMaps: 'Afegiu un enllaç de Google Maps',
      addLinkWebsite: 'Afegiu un enllaç web',
      writeDirection: "Escrigueu l'adreça",
      googleSteps: {
        step1: '1. Obriu Google Maps al vostre mòbil.',
        step2: "2. Cerqueu l'adreça o l'enllaç que voleu afegir.",
        step3: "3. Feu clic a Comparteix i seleccioneu Copia l'enllaç.",
        step4: '4. Torneu a aquesta pantalla i enganxeu-lo al camp.',
      },
      copyAndPasteGoogle: "Copia l'enllaç a Google Maps.",
      copyAndPaste: "Copia i enganxa l'enllaç web.(URL)",
      add: 'Afegeix',
    },
    editCompetitors: {
      notifyWhenAvailable: 'Notifica’m quan estigui disponible!',
      beTheFirst: 'Sigues el primer a activar aquesta funcionalitat!',
      workingHard:
        'Estem treballant durament perquè estigui llesta molt aviat.',
    },
    navigation: {
      progress: 'El teu progrés',
      competitorsMap: 'Mapa de competència',
    },
    dialogModal: {
      title: 'Elimina competidor',
      message:
        'Estàs segur que vols eliminar <bold> "{{name}}" </bold> de la teva llista de competidors?',
      cancel: 'Cancel·la',
      confirm: 'Sí, elimina',
    },
  },
  error: {
    [ErrorCode.USER_ALREADY_VERIFIED]:
      "L'usuari ja ha estat verificat. Inicia sessió",
    [ErrorCode.USER_NOT_FOUND]: 'Usuari no trobat',
    [ErrorCode.INVALID_CODE]: '☝ El teu codi és incorrecte.',
    [ErrorCode.CODE_NOT_FOUND]: '☝ El teu codi és incorrecte.',
    [ErrorCode.CODE_EXPIRED]: '☝ El teu codi ha caducat.',
    fallbackTitle: 'Nau avariada!',
    fallbackDescription: 'El capità de la nau ja està solucionant el problema.',
    fallbackAction: {
      goHome: "Tornar a l'inici",
      retry: 'Reintentar',
    },
  },
  yourServices: {
    title: 'Els teus serveis',
    section: {
      includedInPlan: 'Inclòs al teu pla:',
      accelerateYourOnlinePresence: 'Accelera la teva presència en línia',
      support: 'Suport',
      button: {
        requestActivation: 'Sol·licitar activació',
        whatsappNotInstalled:
          'WhatsApp no està instal·lat en aquest dispositiu',
        messageDefaultOpenWhatsApp:
          'Hola, estic interessat a millorar el meu màrqueting amb ',
        messageDefaultSupport: 'Hola, necessito ajuda amb el meu compte ',
      },
      status: {
        active: 'Actiu',
        inactive: 'Inactiu',
      },
    },
    cancellationFlow: {
      requestCancellationTitle: 'Sol·licitar la cancel·lació',
      requestCancellationButton: 'Sol·licitar la cancel·lació',
      confirmRequestCancellationMessage:
        'La teva sol·licitud de cancel·lació està pendent de revisió. El nostre equip es posarà en contacte amb tu en un termini de 24 hores per atendre la teva sol·licitud.',
      goBack: 'Torna enrere',
      continue: 'Continua',
      sendRequest: 'Enviar sol·licitud de cancel·lació',
      needHelp: 'Necessites ajuda? Contacta amb orbidi@support.com',
      steps: {
        alertStep: {
          message:
            "El nostre equip creatiu treballa amb setmanes d'antelació en el teu contingut. Requerim un preavís de 20 dies per evitar la facturació de treballs ja en curs.",
        },
        confirmStep: {
          title: "Perdràs l'accés a:",
          services: {
            existPlan: [
              'Hosting del teu lloc web',
              'Serveis de mailing',
              'Suport tècnic',
            ],
            essentialPlan: [
              'El teu equip creatiu',
              'Propostes de contingut personalitzades',
              'Suport prioritari',
              'Documents mensuals d’estratègia SEO',
            ],
          },
        },
      },
      feedbackDialog: {
        title: 'Sol·licitud rebuda',
        description:
          'Apreciem els vostres comentaris per ajudar-nos a millorar el nostre servei.',
      },
      form: {
        title: 'Per què vols cancel·lar?',
        message:
          'Valorem els teus comentaris per ajudar-nos a millorar el nostre servei.',
        reasonLabel: 'Selecciona una raó',
        reasonPlaceholder: 'Selecciona...',
        moreInfoLabel: "Explica'ns més (opcional)",
        moreInfoPlaceholder: 'Escriu aquí',
        reasons: {
          [CancellationReasons.TOO_EXPENSIVE]: 'Massa car',
          [CancellationReasons.NO_VALUE]: 'No veig el valor',
          [CancellationReasons.BUSINESS_CLOSED]: 'Negoci tancat/en pausa',
          [CancellationReasons.FOUND_OTHER_PROVIDER]:
            'He trobat un altre proveïdor',
          [CancellationReasons.DISSATISFIED]: 'Insatisfet amb el servei',
          [CancellationReasons.OTHER]: 'Altres',
        },
      },
      subscriptionStatusLabel: {
        [SubscriptionStatus.pending_cancellation]: 'Pendent de cancel·lació',
      },
      subscriptionFrequencyLabel: {
        [SubscriptionFrequency.daily]: 'dia',
        [SubscriptionFrequency.monthly]: 'mes',
        [SubscriptionFrequency.semestral]: 'semestre',
        [SubscriptionFrequency.trimestral]: 'trimestre',
        [SubscriptionFrequency.weekly]: 'setmana',
        [SubscriptionFrequency.yearly]: 'any',
        [SubscriptionFrequency.one_time]: 'única',
      },
    },
  },
  settings: {
    title: 'Configuració',
    description: "Administra i organitza els permisos d'accés de la teva app.",
    section: {
      socialMedia: {
        title: 'ACCÉS A XARXES SOCIALS',
      },
    },
  },
  gallery: {
    title: 'Galeria',
    emptyState: {
      title: 'Carpeta buida',
      description:
        'Comparteix-nos arxius per poder crear contingut més personalitzat.',
    },
    preview: {
      title: 'Previsualització',
    },
    delete: {
      title: 'Eliminar arxiu',
      message: 'Estàs segur que vols eliminar aquest arxiu?',
      cancel: 'Cancel·lar',
      confirm: 'Sí, eliminar arxiu',
    },
    validations: {
      fileLimitExceeded: {
        title: 'Error',
        description: "Has superat el límit màxim d'arxius permesos (${limit}).",
      },
      fileSizeExceeded: {
        title: 'Error',
        description: 'Un o més fitxers són massa grans. El límit és de 5 MB.',
      },
      sendMessageFailed:
        "Alguns dels teus arxius són d'un tipus no suportat o pesen més de 5 MB",
      deleteFileSuccess: 'Fitxer eliminat correctament.',
      deleteFileError: 'Error en eliminar el fitxer.',
    },
    selectCategory: {
      title: 'Selecciona categoria',
      confirm: 'Afegir arxiu',
    },
    addNew: {
      button: 'Afegir',
      addPicturesOrVideos: 'Afegir fotos o vídeos',
      addFiles: 'Afegir arxius',
      loading: 'Carregant arxius...',
      success: 'Arxius carregats correctament a la galeria.',
    },
    homeBanner: {
      title: 'Comparteix-nos el teu contingut!',
      description:
        'Recorda compartir el teu contingut per poder generar propostes més personalitzades.',
    },
    demo: {
      addContent: {
        title: 'Afegir contingut',
        description: 'Pulsa el botó "+" per pujar fotos, vídeos o arxius.',
      },
      categories: {
        title: 'Categories',
        description:
          'Organitza el teu contingut per categories. Desliza cap a la dreta i esquerra per veure-les totes.',
      },
      selectCategory: {
        title: 'Seleccionar categoria',
        description:
          'Escull on guardar el teu contingut. Així sempre estarà ordenat.',
      },
    },
  },
  inbox: {
    title: 'Missatges',
    section: {
      title: 'Connecta amb la teva audiència!',
      description:
        'Per gestionar la comunicació amb els teus clients a Google, Facebook i Instagram des d’un sol lloc, necessitem els teus permisos.',
    },
    connectWebview: {
      loading: 'Carregant...',
    },
    filter: {
      all: 'Tots',
      facebook: 'Facebook',
      instagram: 'Instagram',
      google: 'Google',
      filterBy: 'Filtrar per',
      notAnswered: 'Sense resposta',
      button: 'Filtrar',
    },
    comments: {
      status: {
        positive: 'Positiu',
        negative: 'Negatiu',
        neutral: 'Neutre',
      },
      thisWeek: 'Aquesta setmana',
    },
    autoResponse: 'Resposta automàtica',
    responseReview: 'Respon a la ressenya',
    list: {
      emptyTitle: 'Safata buida',
      emptyDescription: 'No tens cap missatge a la safata',
    },
  },
  socialMediaConnectScreen: {
    messages: {
      connection: {
        success: {
          title: 'Connectat amb {{companyName}}',
          message:
            'Ja estàs connectat amb {{platformName}}, les teves converses es carregaran aquí en breu.',
        },
        error: {
          title: 'Error en connectar amb {{companyName}}',
          message:
            "No s'ha pogut connectar amb {{platformName}}. Si us plau, torna a intentar-ho.",
        },
      },
      disconnect: {
        success: {
          title: 'Desconnectar de {{companyName}}',
          message: 'Ja no estàs connectat a {{platformName}}.',
        },
        error: {
          title: 'Error al desconnectar amb {{companyName}}',
          message:
            "No s'ha pogut desconnectar de {{platformName}}. Si us plau, intenta-ho de nou.",
        },
      },
    },
    platform: {
      actions: {
        connect: 'Connectar amb {{socialMediaNames}}',
        disconnect: 'Desconnectar {{socialMediaNames}}',
      },
    },
    instagram: {
      actions: {
        connect: 'Connectar amb Instagram',
        disconnect: 'Desconnectar Instagram',
      },
    },
    google: {
      actions: {
        connect: 'Connectar de Google Empresa',
        disconnect: 'Desconnectar de Google Empresa',
      },
    },
    socialAuth: {
      loading: 'Carregant...',
    },
    bottomSheet: {
      title: 'Desconnectar',
      description: 'Estàs segur que vols desconnectar {{socialMediaName}}?',
      confirm: 'Vull desconnectar',
      cancel: 'Cancel·lar',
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

    filter: {
      all: 'Tots',
      facebook: 'Facebook',
      instagram: 'Instagram',
      google: 'Google',
      filterBy: 'Filtrar per',
      notAnswered: 'Sense resposta',
      button: 'Filtrar',
    },

    comments: {
      status: {
        positive: 'Positiu',
        negative: 'Negatiu',
        neutral: 'Neutre',
      },
      thisWeek: 'Aquesta setmana',
    },
  },
  update: {
    title: 'Prepara la teva nau espacial!',
    description:
      'Actualitza ara i experimenta millores sorprenents que et posaran en òrbita.',
    updateNowButton: "Actualitza ara i enlaira't!",
    laterButton: 'Més tard',
  },
  proposalsSchedule: {
    title: 'Agenda de publicacions',
    widget: {
      title: 'Accions programades',
    },
    bottomSheet: {
      title: '{{weekDay}} {{monthDay}} de {{month}}',
      empty: 'No hi ha propostes programades per a aquest dia',
    },
    months: {
      1: 'Gener',
      2: 'Febrer',
      3: 'Març',
      4: 'Abril',
      5: 'Maig',
      6: 'Juny',
      7: 'Juliol',
      8: 'Agost',
      9: 'Setembre',
      10: 'Octubre',
      11: 'Novembre',
      12: 'Desembre',
    },
    weekDays: {
      0: {
        short: 'Dl',
        long: 'Dilluns',
      },
      1: {
        short: 'Dt',
        long: 'Dimarts',
      },
      2: {
        short: 'Dc',
        long: 'Dimecres',
      },
      3: {
        short: 'Dj',
        long: 'Dijous',
      },
      4: {
        short: 'Dv',
        long: 'Divendres',
      },
      5: {
        short: 'Ds',
        long: 'Dissabte',
      },
      6: {
        short: 'Dg',
        long: 'Diumenge',
      },
    },
  },
  notificationCenter: {
    title: 'Notificacions',
    list: {
      labels: {
        today: 'Avui',
        last_seven_days: 'Ultimem 7 dies',
        last_thirty_days: 'Ultimem 30 dies',
      },
      item: {
        now: 'Ara',
      },
    },
  },
  webChanges: {
    bottomSheet: {
      title: 'Canvis web',
      description: 'Necessites fer canvis a la teva web?',
      requestButton: 'Sol·licitar canvis',
      cancelButton: 'Cancel·lar',
      needsAdvancedPlan: {
        title: 'Canvis web',
        description:
          "Millora el teu pla per poder sol·licitar canvis a la web. Sol·licita informació i t'explicarem les avantatges dels nostres plans.",
        requestInfo: 'Sol·licitar informació',
      },
    },
    requestSuccess: {
      title: 'Sol·licitud rebuda!',
      description:
        'Hem rebut la teva sol·licitud de canvis per a la web correctament. Rebràs un correu electrònic en les <bold>pròximes 24/72h</bold>.',
      finishButton: 'Finalitzar',
    },
    requestInfo: {
      title: 'Informació sol·licitada!',
      description:
        "Hem rebut la teva petició d'informació sobre els nostres plans. Un dels nostres agents es posarà en contacte amb tu.",
    },
    notification: {
      infoRequested:
        'Informació sol·licitada. Ens posarem en contacte amb tu aviat.',
      error: 'Error en sol·licitar canvis web',
    },
  },
  brief: {
    summaryTitle: 'Coneguem-nos més a fons.',
    summaryDescription:
      'Defineix la personalitat que reflecteix la teva marca, els teus serveis i clients.',
    completeButton: 'Completar',
    tagSelectableList: {
      addNewTagButton: {
        label: 'Afegir',
        dialog: {
          title: 'Crea la teva paraula clau',
          placeholder: 'Escriu...',
          confirm: 'Afegir',
        },
      },
    },
    colorPicker: {
      bottomSheet: {
        title: 'Selector de color',
        deleteButton: 'Eliminar color',
        addButton: 'Afegir',
      },
    },
    uploadFile: {
      label: 'Pujar fitxer',
      help: 'Selecciona el fitxer de la teva biblioteca...',
      validations: {
        fileLimitExceeded: {
          title: 'Error',
          description: 'Heu excedit el límit de {{limit}} adjunts per missatge',
        },
        fileSizeExceeded: {
          title: 'Error',
          description: 'Un o més fitxers són massa grans. El límit és de 5 MB.',
        },
        fileExtensionInvalid: {
          title: 'Error',
          description: 'Un o més fitxers tenen una extensió no vàlida.',
        },
      },
    },
    audio: {
      messageSentFeedback:
        "T'has deixat alguna cosa? Elimina la gravació anterior o afegeix més informació per escrit.",
      error: "Hi ha hagut un error en carregar l'arxiu d'àudio",
    },
    search: {
      use: 'Utilitzar',
    },
    errors: {
      required: 'Aquest camp és obligatori',
      selectOne: 'Selecciona una opció',
      selectAtLeastOne: 'Selecciona almenys una opció',
      selectAtLeastColors: 'Selecciona almenys {{count}} colors',
      selectAtLeastOneFile: 'Selecciona almenys un fitxer',
      saving: 'Error en desar els canvis',
      phone: 'Número de telèfon invàlid',
      email: 'Correu electrònic invàlid',
      website: 'Format d’URL invàlid',
      atLeastOneField: 'Omple almenys un dels camps',
      selectAtLeastThreeColors: 'Selecciona almenys {{count}} colors',
      selectAtLeastOptions: 'Selecciona almenys {{count}} opcions',
    },
  },
  clientFeedback: {
    title: 'La teva opinió ens importa',
    ratingQuestion: 'Amb quina probabilitat recomanaries els nostres serveis?',
    ratingScale: '1 (Res probable) - 10 (Molt probable)',
    moreInfoLabel: "Explica'ns més (opcional)",
    placeholder: 'Escriu el teu comentari aquí...',
    submitButton: 'Enviar',
    success: 'Gràcies per la teva opinió!',
    error: 'Error en enviar la teva opinió. Si us plau, torna-ho a provar.',
  },
  digitalAssets: {
    title: 'Actius digitals',
    status: {
      [AssetStatus.ACTIVE]: 'Actiu',
      [AssetStatus.CONNECTED]: 'Connectat',
      [AssetStatus.INACTIVE]: 'Inactiu',
      [AssetStatus.DISCONNECTED]: 'Desconnectat',
    },
    digitalIdentity: {
      title: 'Identitat digital',
      edit: 'Editar',
    },
    gallery: {
      title: 'La meva \ngaleria',
      files: '{{count}} fitxer',
      files_plural: '{{count}} fitxers',
    },
    detail: {
      [AssetType.WEB]: {
        title: 'Web',
      },
      [AssetType.SOCIAL_MEDIA]: {
        title: 'Xarxes socials',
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
        omit: 'Ometre',
        previous: 'Anterior',
        next: 'Següent pas',
        finish: 'Finalitzar',
      },
    },
  },
};
