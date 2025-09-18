import {
  ProposalMode,
  ProposalState,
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
        title: 'Boost your online presence!',
        description:
          'Review marketing proposals as easily as you enjoy a coffee. Simple, quick, and effective, to boost your business and online presence without hassle.',
      },
      {
        title: 'Customize your content to the maximum',
        description:
          "Decide what you need and when you need it. We take care of the rest so you can focus on what's important: growing your business.",
      },
    ],
    nextButton: {
      lastSlide: 'Start',
      next: 'Next',
    },
  },
  auth: {
    input: {
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      emailPlaceholder: 'Write your email',
      phonePlaceholder: 'Write your phone number',
      emailError: 'Please enter a valid email',
      passwordLabel: 'Password',
      passwordPlaceholder: '',
      passwordError: 'Password must be at least 6 characters long',
      phoneHelperText: '☝ Make sure it is the right one.',
    },
    forgotPassword: {
      title: 'Forgot my password',
      message:
        "Don't worry 😊, we will send a verification code to your phone via {{channel}} 📲 so you can recover your account 🔐.",
      submitButton: 'Send code',
      error: 'Error sending code',
      channelOptionMessageWsp: 'Do you want to receive your code by WhatsApp?',
      channelOptionMessageSms: 'Do you want to receive your code by SMS?',
    },
    login: {
      title: 'Login',
      credentialsError: '☹️ Oops! Incorrect data. Please try again.',
      success: "🌟 Get ready for the incredible. We're taking off! 🚀",
      userNotFoundError: 'User not found',
      defaultError:
        'Login failed. Check your internet connection and try again.',
      signUpButton: "Don't have an account? Sign up",
      forgotPasswordButton: 'I forgot my password',
      submitButton: 'Login',
      dividerText: 'Or',
      loading: 'Logging in...',
      googleButton: 'Login with Google',
      facebookButton: 'Login with Facebook',
      loadingYourAccount: 'Loading your account',
      analyzingCompetitors: 'Analyzing competitors',
    },
    logout: 'Log out',
    logginOut: 'Logging out...',
    verifyAccount: {
      title: 'Verify your account',
      message: 'We have sent you a 6-digit code to your account',
      validateCode: 'Validate code',
      inputTitle: 'Write the code received',
      havenotReceived: 'I have not received the code{{seconds}}',
      wrongCode: 'The code is invalid',
      requestNewCodeNotification: 'We have sent you a new code',
      verifyMyAccount: 'Verify my account',
      login: 'Login',
      verifyingAccount: 'Verifying account...',
      requestCode: 'Request code',
    },
    changePassword: {
      title: 'Change password',
      message:
        'Enter your new password and confirm it to change your current password.',
      newPassword: 'New password',
      repeatPassword: 'Repeat password',
      passwordLengthError:
        'Password must be at least {{length}} characters long',
      passwordMatchError: 'Passwords do not match',
      passwordValidationError:
        'Password must have at least one uppercase letter',
      success: 'Password changed successfully',
      error: 'Error changing password',
    },
    createPassword: {
      title: 'Create your password',
      password: 'Password',
      repeatPassword: 'Repeat the password',
      passwordValidationText:
        '🧐 It must contain at least 6 letters and one number',
      reestablish: {
        success: 'Your password has been reset.',
      },
      success: 'Password created successfully',
      error: 'Error creating password',
      finishButtonText: 'Finish registration',
    },
    otpCode: {
      title: 'Verify your code',
      submitButton: 'Verify my code',
      codeExpiredOrNotWorking: 'Code expired or not working?',
      resendCode: {
        title: 'New verification code',
        message:
          "Has your account verification code expired or isn't working? Choose how you'd like to receive your new code:",
        [VerificationCodeChannel.SMS]: 'Send by SMS',
        [VerificationCodeChannel.WHATSAPP]: 'Send by WhatsApp',
        expiredCode: '☝ Your code has expired.',
        error: '☝ Your code is incorrect.',
      },
      sendCodeModal: {
        title: 'Request code',
        message: 'Where do you want to receive your code?',
      },
      invalidCode: '☝ Invalid code',
      timeLimit:
        'Code sent to {{channel}}! Wait {{time}} minutes to request a new one.',
      message: {
        [VerificationCodeChannel.SMS]: 'We have sent a 6 digit code to ',
        [VerificationCodeChannel.WHATSAPP]:
          'We have sent a 6 digit code to your WhatsApp ',
      },
      channel: {
        [VerificationCodeChannel.SMS]: 'SMS',
        [VerificationCodeChannel.WHATSAPP]: 'WhatsApp',
      },
      send: 'Send',
      resend: 'Request new code',
      sentMessageConfirmation:
        '📲 We have sent a 6-digit code through {{channel}}',
    },
  },
  proposals: {
    loading: 'Loading proposals...',
    title: 'Proposals',
    history: 'History',
    pendingProposals: 'Pending proposals',
    itemTitle: 'Story',
    itemFrom: {
      [ProposalType.INFO]: 'Information from:',
      [ProposalType.INPUT]: 'Request from:',
      [ProposalType.CHOICE]: 'Proposal from:',
      default: 'Proposal from:',
    },
    cardLink: {
      pdf: 'See report',
      external: 'See articule',
      default: 'More information',
    },
    pendingToComment: 'Pending to comment',
    scheduleButton: 'Schedule',
    completeButton: 'Complete',
    acceptButton: 'Accept',
    historyButton: 'History',
    moreInfo: 'More info',
    edit: 'Edit',

    timeToExpire: {
      remainingTimeLabel: 'This proposal expires in:',
      buttomSheet: {
        title: 'Expiry time',
        subtitle: '✨ Do not lose this opportunity! ✨',
        body: "This proposal will only be available up to a maximum of 24 hours before the predefined publication date. ⏰ Don't let time run out! ⌛️\n\nAct now and take advantage before it expires. 💪🚀",
      },
    },
    list: {
      emptyDescription:
        'All set! There are no more proposals available, come back tomorrow or talk to Maria if you need something.',
      emptyTitle: 'There are no proposals left',
      emptyButton: 'Go to the home page',
    },
    home: {
      more: 'See proposals',
      itemTime: 'Today, 4:00 PM',
      itemDescription: 'New opening of our store in Móstoles do not...',
      emptyTitle: "You don't have any proposals yet",
      emptyDescription:
        'We are working on your proposals, they will be available soon.',
      title: 'Pending proposals',
    },
    actions: {
      shareTitle: 'Share on',
      postTimeTitle: 'Post time',
      postTimeDescription: '4:00 PM, Thursday 23',
      advancedSettingsTitle: 'Advanced settings',
      advancedSettingsDescription: 'Configure',
      statusTitle: 'Status',
      postAt: 'Post at',
    },
    notification: {
      success: '🎉 Proposal accepted!',
      discardedSuccess: 'Proposal discarded successfully.',
    },
    captionButton: 'Caption',
    captionTitle: {
      [ProposalMode.SINGLE_MULTIMEDIA_POST]: 'Caption',
      [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: 'Caption',
      default: 'Details',
    },
    captionContent:
      '🔥 Have you seen the new model we have available? Heritage Shoes is renewed and now you have',
    preview: 'Preview',
    previewExample: 'Preview example in',
    typeMessage: 'Type your message',
    sendMessagePlaceholder: 'Send message',
    viewProposal: {
      headerTitle: 'Preview',
      finishButton: 'Finish',
      uploadImageButton: 'Upload images',
      publishButton: 'Publish',
      editTextButton: 'Edit text',
      saveTextButton: 'Save text',
      musicActionButton: {
        title: 'Music',
        callToActionText: 'Add',
      },
      locationActionButton: {
        title: 'Location',
        callToActionText: 'Add',
      },
      videoAdjustmentsActionButton: {
        title: 'Adjust video',
        callToActionText: 'Edit',
      },
      editCaptionHeaderTitle: 'Edit caption',
      editCaptionUpdateButton: 'Update',
      uploadImage: {
        previewHeaderTitle: 'Preview',
        previewCardCTADescription: 'Select the file from your library...',
        previewCardLike: 'Liked by |Mary, John and others',
        previewCardShowComments: 'Show {{commentCount}} comments',
      },
      fileScreen: {
        title: 'View document',
      },
      urlScreen: {
        title: 'More information',
      },
      preview: 'Preview',
    },
    changeProposal: {
      markEditImageButton: 'Mark changes',
      requestDescriptionTextInput: 'What should {{owner}} change?',
      textInputChangesPlaceholder: 'P.e I would like to use a funnier photo',
      sendRequestButton: 'Send changes',
      requestChangesTitle: 'Request changes to {{owner}}',
      feedback: {
        limitReached:
          'You have reached {{count}} change requests for this proposal, you ran out of iterations.',
        buyMore: 'Buy iterations',
      },
      successRequestNotificationTitle: '✍️ Changes requested!',
      sucessUploadImageNotificationTitle: 'Your changes have been saved',
      saveImageButton: 'Save',
      successCaptionUpdate: 'Caption updated successfully',
      errorRequestNotificationTitle: 'Error sending change request',
      sucessSaveEditedImage: 'Image saved successfully',
      requestChanges: 'Request changes',
      yesDiscard: 'Yes, discard',
      changesRequiredForThisProposal: 'Changes required for this proposal',
      restoreProposal: 'Restore proposal',
      restoreProposalDescription:
        'Are you sure you want to restore this proposal?',
      disabledRestoreInQueueProposal:
        'It is not possible to restore this proposal. \n\nOur team already has it in the publishing queue, and it will be published shortly.',
      disabledRestorePublishedProposal:
        'It is not possible to restore this proposal, it is already published. \n\n✨ If you love it and want to have it again next month... We can offer it to you again! 🎉',
      yesRestore: 'Yes, restore',
      restoreProposalSuccess: '♻️ Proposal successfully restored!',
      restoreProposalError: 'Error restoring proposal',
      changeCaptionPlaceholder: 'Write the new caption',
      successAddVideoMarkerNotification: 'Video marker added successfully',
      changeDescriptionTextInputPlaceholder: 'Write your comments here',
      describeRequestDescription:
        'Type in what you would like to change in the video on second {{timestamp}}',
      writeHerePlaceholder: 'Write here...',
      sendButton: 'Send',
      videoMarkersScreenTitlte: 'Mark changes',
      addVideoMarkerButton: 'Add marker',
      preview: 'Preview',
      previewProposalExampleDescription: 'Example of preview on {{platform}}',
      videoClip: 'Video clip',
      addChange: 'Add change',
      addAnotherChange: 'Add another change',
      videoSettings: 'Video settings',
      changeNumber: 'Change {{number}}:',
      confirmRequestChangesTitle: 'Do you wish to send changes?',
      confirmRequestChanges:
        'Are you sure you want to request changes for this proposal?\n\nRemember you have already requested {{requested}} of {{total}} available changes.',
      confirmChangesWarning:
        'Hi, {{owner}}!\n\nRemember if you press the <1>Confirm</1> button you will use one of your changes request.\n\nOur team will review your needs and they will send you the appropriate changes in the next few hours.',
      seeChangeHistory: 'See change history',
      outOfFeedbacks:
        'You have used all the change request available on your subscription. What do you wish to do?',
      requestReview: 'Request review',
      approveProposal: 'Approve proposal',
      nextProposal: 'Next proposal',
      moveArrowsToLimitSeconds: 'Move the arrows to the limit seconds',
      confirmModalScreen: {
        title: 'Do you want to request changes?',
        description:
          'Ask me for the changes you need, try to be as specific and clear as possible. This way I ensure I offer you the best results. \n\nRemember that you have {{total}} requests and with this request you have {{requested}}/{{total}} changes.',
      },
    },
    conversation: {
      headerTitle: 'Requested changes',
      now: 'Now',
      messagePlaceholder: 'Write your question here...',
      reviewChanges: 'Review changes',
      loadingConversation: 'Loading conversation...',
      aiAgentName: 'Diana',
      aiAgentDescription: 'Content Assistant',
      openFileError: 'Error opening file: {{error}}',
      validations: {
        fileLimitExceeded: {
          title: 'Error',
          description:
            'You have exceeded the limit of {{limit}} attachments per message.',
        },
        fileSizeExceeded: {
          title: 'Error',
          description: 'One or more files are too large. The limit is 5MB.',
        },
        fileExtensionInvalid: {
          title: 'Error',
          description: 'One or more files have an invalid extension.',
        },
      },
      contextualMenu: {
        addImageVideo: 'Add photos and videos',
        takePhoto: 'Take a phto',
        addFile: 'Attach files',
      },
      sendMessageFailed:
        'Some of your files are of an unsupported type or are larger than 5 MB',
      changeRequestSuccess: {
        title: 'Changes received',
        message:
          'We will apply the changes and share them with you within 48/72 hours.',
      },
      discardChangeRequestNoFeedback: {
        cancelButtonText: 'Cancel request',
        agreeButtonText: 'Continue with the request',
        title: "Don't you want to make any changes?",
        description:
          'To adjust the proposal, I need you to briefly tell me what you are looking for. If you prefer to cancel, your request will be available again with the others.',
      },
      discardChangeRequestIncompleteFeedback: {
        cancelButtonText: 'Finish request',
        agreeButtonText: 'Continue with changes',
        title: 'Do you want to finish the request?',
        description:
          'I have some questions to specify your changes. If you prefer to close now, I will send it with what you have indicated to me so far.',
      },
    },
    errors: {
      noProposal: 'Proposal not found',
      updateCaption: 'Error updating caption',
    },
    updatePublishDate: {
      publicationDate: 'Publication date',
      publicationTime: 'Publication time',
      publicationDateDescription:
        'Select the time you want to publish the content, Orbidi recommends a specific time based on its data and artificial intelligence.',
      dateLabel: 'Date',
      timeLabel: 'Time',
      selectRecommended: 'Select recommended',
      successNotification: '✏️ Publication date and time updated!',
      errorNotification: 'Error updating publication date',
      publishDateTimeMustBeAfterNHours:
        'Please select a date and time at least {{hours}} hours from now',
    },
    status: {
      approved: 'Approved',
      published: 'Published',
      rejected: 'Rejected',
      discarded: 'Discarded',
      expired: 'Expired',
      pendingToApplyChanges: 'Change request',
      inProgress: 'Wating for changes',
    },
    mode: {
      singleMultimediaPost: 'Post',
      multipleMultimediaPost: 'Carousel',
      stories: 'Stories',
      singleVideoPost: 'Reel',
      article: 'Article',
      info: 'Information',
      external: 'External',
    },
    titles: {
      newModeOnPlatform: 'New {{mode}} on {{platform}}',
    },
    cardStackFooter: {
      external_url: {
        title: 'Information action',
        description:
          'We are showing you this proposal just to inform you. The action will be automatically done and you do not need to do anything else.',
      },
      pdf: {
        title: 'Review document',
        description:
          'This proposal needs you to check the sent document and accept it',
      },
    },
    actionDetails: {
      lastFeedback: {
        default: 'Please check my last comments on this proposal.',
      },
      previewTitle: 'Proposal',
      seeChangesHistory: 'See changes history',
      lastActions: {
        title: 'History',
        storyProposalCaption: 'New story on Instagram',
        filterTabs: {
          all: 'All',
          changes: 'Changes',
          approved: 'Approved',
          published: 'Published',
          inQueue: 'In queue',
          expired: 'Expired',
        },
        publishDateLabel: 'Publication: ',
        statusToLabelMap: {
          [ProposalState.TASK_PENDING_TO_DEPLOY]: 'In queue',
        },
        changes: '{{feedback_done}}/{{feedback_limit}} Changes',
        releaseAt: 'Publish at {{day}} of {{month}}',
        expired: 'Expired on {{day}} of {{month}}',
      },
      loadingPreview: 'Loading preview...',
      dateFormattedDDMH: '{{dayOfWeek}} of {{month}} at {{hour}}h',
      dateFormattedDH: '{{dayOfWeek}} {{day}}, at {{hour}}h',
      dateFormattedDMT: '{{day}} of {{month}} at {{hour}}h',
      dateFormattedHDMY:
        '{{hour}}h, {{dayOfWeek}} {{day}} of {{month}} {{year}}',
      dateFormattedDMYH:
        '{{dayOfWeek}} {{day}} of {{month}}, {{year}} {{hour}}h',
      dateFormattedHDM: '{{hour}}h, {{day}} {{month}}',
      downloadContentByType: {
        [ProposalMode.SINGLE_MULTIMEDIA_POST]: 'Download media',
        [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: 'Download content',
        [ProposalMode.STORIES]: 'Download Story',
        [ProposalMode.SINGLE_VIDEO_POST]: 'Download Reel',
        [ProposalMode.EXTERNAL]: 'Download PDF',
        default: 'Download content',
      },
      copyTexts: 'Copy texts',
      downloadContentSuccess: 'Content downloaded successfully',
      downloadContentError: 'Error downloading content',
    },
    postponeProposal: {
      title: 'Remind request',
      descriptionTime:
        'How long do you want to postpone the information request?',
      descriptionConsideration: 'Be mindful that you could miss the deadline. ',
      actionButtons: {
        'postpone-next-week': 'Next week',
        'postpone-five-days': 'Remind me in 5 days',
        'postpone-two-days': 'Remind me in 2 days',
        'postpone-tomorrow': 'Remind me tomorrow',
      },
    },
    gestureSuggestions: {
      title: 'How does it work?',
      swipeLeftLabel: 'Change',
      swipeRightLabel: 'Approve',
      swipeBottomLabel: 'See next',
    },
    demo: {
      approve: {
        title: 'Approve proposal',
        description:
          'Swipe the card to the right to approve the proposal and schedule it for a specific publication date.',
      },
      requestChanges: {
        title: 'Request changes',
        description:
          'Swipe to the left to request changes or make suggestions for this proposal, a chat will be started where you can specify your requests.',
      },
      skip: {
        title: 'Skip proposal',
        description:
          'If you are not sure what to do with the proposals, swipe down to pass to the next proposal and manage it later.',
      },
      schedule: {
        title: 'Choose when to publish',
        description:
          'Select the date and time of the publication to be published automatically.',
      },
      edit: {
        title: 'Edit content',
        description:
          'Tap the "edit" button or the image to personalize your proposal.',
      },
      mock: {
        instagramPost: {
          title: 'Instagram post',
        },
      },
    },
  },
  videoTutorial: {
    title: 'Discover what ORBIDI can do for you',
    description:
      'Save time and boost your digital presence with your marketing agent in your pocket.',
  },
  home: {
    lastAtions: 'Recent activity',
    tracking: 'Tracking',
    seeMore: 'More',
    proposals: 'Proposals',
    navigation: {
      proposals: 'Proposals',
    },
    menu: {
      proposals: 'Proposals',
      tracking: 'Tracking',
      logout: 'Logout',
      lastActions: 'Last actions',
      title: 'Menu',
      uploadLogo: 'Upload logo',
      yourServices: 'Your services',
      myServices: 'My services',
      yourDigitalIdentity: 'Digital identity',
      myIdentity: 'My identity',
      settings: 'Settings',
      requestWebChanges: 'Request Web Changes',
      webChanges: 'Web changes',
      gallery: 'Gallery',
      competitors: 'Competitors',
    },
    personalAgent: {
      title: 'Personal agent',
      description:
        'Contact your personal agent to help you with everything you need.🤍',
    },
    digitalIdentity: 'Digital identity',
    typeFormBanner: {
      title: 'Pending task',
      description: 'You still have to complete the initiation form.',
    },
    homeDemo: {
      firstSteps: {
        title: 'First steps',
        description:
          'We guide you through your first steps. Complete this tutorial to better understand the general operation of the ORBIDI App.',
      },
      proposals: {
        title: 'Proposals',
        description:
          'In this block you will have a summary of all your pending proposals. To accept them or request changes, you will need to access them by tapping them.',
      },
      scheduleButton: {
        title: 'Calendar',
        description:
          'In the calendar you can view all accepted and scheduled proposals.',
      },
      scheduleWidget: {
        title: 'Calendar',
        description:
          'In the upper block you have the weekly summary of all your scheduled actions through which you can also access the general calendar.',
      },
      menu: {
        title: 'Menu',
        description:
          'Deploy the Menu to access all the main functionalities of the App.',
      },
      gallery: {
        title: 'Gallery',
        description:
          'You can share files, videos and images with us, so we can create personalized proposals with your own content.',
      },
      actions: {
        skip: 'Skip',
        previous: 'Previous',
        next: "Yes, let's start!",
        nextStep: 'Next step',
        finish: 'Finish',
      },
    },
  },
  digitalIdentity: {
    fields: {
      businessInfo: {
        title: 'Business',
        email: 'Email',
        website: 'Website',
        facebook: 'Facebook',
        instagram: 'Instagram',
        phone: 'Phone',
        address: 'Full Address',
        workingHours: 'Working Hours',
        category: 'Business Category',
        productsOrServices: 'Products and Services',
        strategy: 'Strategy',
        objectives: 'What Do I Want to Achieve?',
        businessContext: 'Business Context',
        importantConsiderations: 'Important Considerations',
      },
      communication: {
        title: 'Communication',
        brandingFiles: 'Branding Files',
        tone: 'Tone',
        typography: 'Typography',
        colors: 'Colors',
        contents: 'Contents',
        callToAction: 'Call to Action',
        languages: 'Languages',
        commentResponse: 'Comment Response',
        favoriteEmojis: 'Favorite Emojis',
      },
      targetAudience: {
        title: 'Target Audience',
        influenceArea: 'Area of Influence',
        ageRanges: 'Age Ranges',
        genders: 'Genders',
        maritalStatuses: 'Marital Statuses',
        educationalLevels: 'Educational Levels',
        incomeLevels: 'Income Levels',
        occupations: 'Occupations',
        interestsBehaviors: 'Interests and Behaviors',
        sectorIndustry: 'Sector or Industry',
        customerJourneyCycle: 'Customer Journey Cycle',
        communicationChannels: 'Preferred Communication Channels',
        geographicalBehaviors: 'Geographical Behavior',
        devices: 'Devices',
        technologicalKnowledge: 'Technological Knowledge',
      },
    },
    nonSelected: 'Not Selected',
    manualResponse: 'Manual Response',
    positives: 'Positives',
    neutrals: 'Neutrals',
    negatives: 'Negatives',
    noResponses: 'No Responses',
    none: 'None',
    noLinks: 'No Links',
    linkToGoogleDrive: 'Link to Google Drive',
    selectedItems: 'Selected Items',
  },
  account: {
    editLogo: {
      uploadLogoTitle: 'Upload a logo',
      uploadLogoDescription:
        'Select the file in your library. JPG or PNG, maximum 5 MB and 720 x 720 px.',
      loadImageButton: 'Upload image',
      changeLogoButton: 'Change logo',
      cropLogoTitle: 'Crop',
      finishEditLogoButton: 'Finish',
      notifications: {
        uploadLogoError: 'Error uploading logo',
        uploadLogoSuccess: 'Sucessful change',
      },
    },
  },
  common: {
    skip: 'Skip',
    instagram: 'Instagram',
    hello: 'Hello',
    select: 'Select',
    seeMore: 'See more',
    seeDetails: 'See details',
    goBack: 'Go back',
    undo: 'Undo',
    discoverButton: 'Discover!',
    numbers: {
      1: 'First',
      2: 'Second',
      3: 'Third',
      4: 'Fourth',
      5: 'Fifth',
      6: 'Sixth',
      7: 'Seventh',
      8: 'Eighth',
      9: 'Ninth',
      10: 'Tenth',
    },
    change: 'Change',
    last: 'Last',
    of: 'of',
    cancel: 'Cancel',
    confirm: 'Confirm',
    loading: 'Loading...',
    agree: 'Agree',
    iLoveIt: 'I love it!',
    locale: {
      locale: {
        key: 'en',
        locale: 'en-US',
      },
    },
    you: 'You',
    textCopiedToClipboard: 'Text copied to clipboard',
    mediaType: {
      img: 'Image',
      video: 'Video',
      pdf: 'PDF',
    },
    permissionDenied: 'Permission denied',
    accessFilesRequired: 'We need access to your files to continue',
    microphonePermissionDenied:
      'We need permission to use your microphone. Please enable it in your device settings.',
    openSettings: 'Open settings',
  },
  time: {
    secondsAgo: '{{count}} sec. ago',
    minutesAgo: '{{count}} min. ago',
    hoursAgo: '{{count}} hours ago',
    yesterdayAt: 'Yesterday at {{time}}',
    daysAgo: '{{count}} days ago',
  },
  tracking: {
    home: {
      title: 'Tracking',
      generalStatusHeader: 'General status',
      projectLabel: {
        [ProjectType.WEB]: 'Web',
        [ProjectType.ECOM]: 'Ecommerce',
        [ProjectType.SOCIAL_MEDIA]: 'Social media',
        [ProjectType.SEO]: 'SEO',
        [ProjectType.ANALYTICS]: 'Web analytics',
        [ProjectType.PROCEDURE]: 'Procedure',
        [ProjectType.DESKTOP]: 'Desktop',
      },
      projectStatusLabel: {
        completed: 'Completed',
        pending: 'You have a pending action',
        blocked: 'You have an urgent action',
        inactive: 'Inactive',
        in_progress: 'In progress',
        waiting: 'Waiting',
      },
      projectSupportTextWaitingStatus:
        'The government must approve your {{projects}} grant',
    },
    details: {
      termsAndConditionsLinkLabel:
        'See terms and conditions of the Digital Kit',
    },
    projectStatus: {
      completed: 'Completed',
      pending: 'You have a pending action',
      blocked: 'You have an urgent action',
      inactive: 'Inactive',
      in_progress: 'In progress',
      waiting: 'Waiting',
    },
    status: 'Status',
    title: 'Tracking',
    loading: {
      projectDetails: 'Loading project details...',
    },
  },
  competitors: {
    title: 'Competitors',
    myData: 'My data',
    myCompetitors: 'My competitors',
    noCompetitorsTitle: 'Your progress',
    editCompetitorsButton: 'Edit competitors',
    addCompetitorsButton: 'Add competitors',
    addCompetitorsDescription:
      'Add your competitors so we can analyze their data and you can compare yourself to them and improve your strategies.',
    readyText: 'Ready',
    loadingCompetitors:
      'We are processing the information of your competitors... ',
    analysingYourCompetitors: 'Analyzing your competitors',
    analysingCompetitors: 'Analyzing competitors',
    configureCompetitors: 'Configure your competitors',
    analyzingYourData: 'Analyzing your data',
    configure: 'Configure',
    dataNotFound: 'Data not found',
    competitorNotFound: 'Competitor not found',
    errorCompetitors: 'Error competitor data',
    failedData: 'We cannot analyze your data',
    contact: 'Contact',
    contactUs:
      'Contact ORBIDI customer support to solve the problem and use this functionality. ',
    contactOrbidi: 'Contact ORBIDI',
    addCompetitors: {
      choiceBusinessType: 'Choose business type',
      physical: 'Physical (Google Maps address)',
      online: 'Online (Web URL)',
      description:
        'Copy the physical business link on Google Maps or share the web link with us if it is an online business.',
      addLinkGoogleMaps: 'Add Google Maps link',
      addLinkWebsite: 'Add web link',
      writeDirection: 'Write the address',
      googleSteps: {
        step1: '1. Open Google Maps on your mobile.',
        step2: '2. Search for the address or link you want to add.',
        step3: '3. Click on Share and select Copy link.',
        step4: '4. Return to this screen and paste it into the field.',
      },
      copyAndPasteGoogle: 'Copy the link to Google Maps.',
      copyAndPaste: 'Copy and paste the web link.(URL)',
      add: 'Add',
    },
    editCompetitors: {
      notifyWhenAvailable: "Notify me when it's available",
      beTheFirst: 'Be the first to activate this feature!',
      workingHard: 'We are working hard to have it ready very soon.',
    },
    navigation: {
      progress: 'Your progress',
      competitorsMap: 'Competitors map',
    },
    scoringType: {
      scoring: 'Scoring',
      evolution: 'Evolution',
      ratings: 'Ratings',
    },
    updateIn: 'Update in {{time}}',
    filters: {
      title: 'What would you like to see?',
      confirmButton: 'Filter',
    },
    weekLabel: 'Week {{week}} - {{date}}',
    dialogModal: {
      title: 'Remove competitor',
      message:
        'Are you sure you want to remove <bold> "{{name}}" </bold> from your competitor list?',
      cancel: 'Cancel',
      confirm: 'Yes, remove',
    },
  },
  error: {
    [ErrorCode.USER_ALREADY_VERIFIED]: 'User already verified. Please login.',
    [ErrorCode.USER_NOT_FOUND]: 'User not found',
    [ErrorCode.INVALID_CODE]: '☝ Your code is incorrect',
    [ErrorCode.CODE_NOT_FOUND]: 'Code not found',
    [ErrorCode.CODE_EXPIRED]: '☝ Your code has expired',
    fallbackTitle: 'Ship damaged!',
    fallbackDescription: "The ship's captain is already fixing the problem.",
    fallbackAction: {
      goHome: 'Return to home screen',
      retry: 'Retry',
    },
  },
  yourServices: {
    title: 'Your services',
    section: {
      includedInPlan: 'Included in your plan:',
      accelerateYourOnlinePresence: 'Accelerate your online presence',
      support: 'Support',
      button: {
        requestActivation: 'Request activation',
        whatsappNotInstalled: 'WhatsApp is not installed on this device',
        messageDefaultOpenWhatsApp:
          'Hello, I am interested in improving my marketing with ',
        messageDefaultSupport: 'Hi I need help with my account ',
      },
      status: {
        active: 'Active',
        inactive: 'Inactive',
      },
    },
    cancellationFlow: {
      requestCancellationTitle: 'Request Cancellation',
      requestCancellationButton: 'Request Cancellation',
      confirmRequestCancellationMessage:
        'Your cancellation request is pending review. Our team will contact you within 24 hours to address your request.',
      goBack: 'Go back',
      continue: 'Continue',
      sendRequest: 'Submit cancellation request',
      needHelp: 'Need help? Contact orbidi@support.com',
      steps: {
        alertStep: {
          message:
            'Our creative team works weeks in advance on your content. We require a 20-day notice to avoid being billed for work already in progress.',
        },
        confirmStep: {
          title: "You'll lose access to:",
          services: {
            existPlan: [
              'Hosting for your website',
              'Mailing services',
              'Technical support',
            ],
            essentialPlan: [
              'Your creative team',
              'Personalized content proposals',
              'Priority support',
              'Monthly SEO strategy documents',
            ],
          },
        },
      },
      feedbackDialog: {
        title: 'Request received',
        description: 'We value your feedback to help us improve our service.',
      },
      form: {
        title: 'Why do you want to cancel?',
        message: 'We value your feedback to help us improve our service.',
        reasonLabel: 'Select a reason',
        reasonPlaceholder: 'Select...',
        moreInfoLabel: 'Tell us more (optional)',
        moreInfoPlaceholder: 'Write here',
        reasons: {
          [CancellationReasons.TOO_EXPENSIVE]: 'Too expensive',
          [CancellationReasons.NO_VALUE]: 'Not value perceived',
          [CancellationReasons.BUSINESS_CLOSED]: 'Business closed/on pause',
          [CancellationReasons.FOUND_OTHER_PROVIDER]: 'Found another provider',
          [CancellationReasons.DISSATISFIED]: 'Dissatisfied with the service',
          [CancellationReasons.OTHER]: 'Other',
        },
      },
    },
    subscriptionStatusLabel: {
      [SubscriptionStatus.pending_cancellation]: 'Pending cancellation',
    },
    subscriptionFrequencyLabel: {
      [SubscriptionFrequency.daily]: 'day',
      [SubscriptionFrequency.monthly]: 'month',
      [SubscriptionFrequency.semestral]: 'semester',
      [SubscriptionFrequency.trimestral]: 'quarter',
      [SubscriptionFrequency.weekly]: 'week',
      [SubscriptionFrequency.yearly]: 'year',
      [SubscriptionFrequency.one_time]: 'one-time',
    },
  },
  settings: {
    title: 'Settings',
    description: 'Manage and organize the access permissions of your app.',
    section: {
      socialMedia: {
        title: 'SOCIAL MEDIA ACCESS',
      },
    },
  },
  gallery: {
    title: 'Gallery',
    emptyState: {
      title: 'Empty folder',
      description:
        'Share files with us so we can create more personalized content.',
    },
    preview: {
      title: 'Preview',
    },
    delete: {
      title: 'Delete file',
      message: 'Are you sure you want to delete this file?',
      cancel: 'Cancel',
      confirm: 'Yes, delete file',
    },
    validations: {
      fileLimitExceeded: {
        title: 'Error',
        description: 'You have exceeded the maximum allowed files (${limit}).',
      },
      fileSizeExceeded: {
        title: 'Error',
        description: 'One or more files are too large. The limit is 5MB.',
      },
      sendMessageFailed:
        'Some of your files are of an unsupported type or are larger than 5 MB',
      deleteFileSuccess: 'File deleted successfully.',
      deleteFileError: 'Error deleting the file.',
    },
    selectCategory: {
      title: 'Select category',
      confirm: 'Add file',
    },
    addNew: {
      button: 'Add',
      addPicturesOrVideos: 'Add pictures or videos',
      addFiles: 'Add files',
      loading: 'Uploading files...',
      success: 'Files uploaded successfully to the gallery.',
    },
    homeBanner: {
      title: 'Share your content with us!',
      description:
        'Remember to share your content so we can generate more personalized proposals.',
    },
    demo: {
      addContent: {
        title: 'Add content',
        description: 'Tap the "+" button to upload photos, videos or files.',
      },
      categories: {
        title: 'Categories',
        description:
          'Organize your content by categories. Slide left and right to view all of them.',
      },
      selectCategory: {
        title: 'Select category',
        description:
          'Choose where to save your content. So you will always have it organized.',
      },
    },
  },
  inbox: {
    title: 'Messages',
    section: {
      title: 'Connect with your audience!',
      description:
        'To manage communication with your customers on Google, Facebook and Instagram from one place, we need your permissions.',
    },
    connectWebview: {
      loading: 'Loading...',
    },
    filter: {
      all: 'All',
      facebook: 'Facebook',
      instagram: 'Instagram',
      google: 'Google',
      filterBy: 'Filter by',
      notAnswered: 'Unanswered',
      button: 'Filter',
    },
    comments: {
      status: {
        positive: 'Positive',
        negative: 'Negative',
        neutral: 'Neutral',
      },
      thisWeek: 'This Week',
    },
    autoResponse: 'Auto-response',
    responseReview: 'Respond to the review',
    list: {
      emptyTitle: 'Empty inbox',
      emptyDescription: 'You have no messages in your inbox',
    },
  },
  socialMediaConnectScreen: {
    messages: {
      connection: {
        success: {
          title: 'Connected with {{companyName}}',
          message: 'You have successfully connected with {{platformName}}',
        },
        error: {
          title: 'Error connecting with {{companyName}}',
          message:
            'There was an error connecting with {{platformName}}. Please try again.',
        },
      },
      disconnect: {
        success: {
          title: 'Disconnected with {{companyName}}',
          message: 'You have successfully disconnected with {{platformName}}',
        },
        error: {
          title: 'Error disconnecting with {{companyName}}',
          message:
            'There was an error disconnecting with {{platformName}}. Please try again.',
        },
      },
    },
    platform: {
      actions: {
        connect: 'Connect with {{socialMediaNames}}',
        disconnect: 'Disconnect {{socialMediaNames}}',
      },
    },
    socialAuth: {
      loading: 'Loading...',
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
      [PlatformNamesEnum.GOOGLE_MY_BUSINESS]: 'Google My Business',
      [PlatformNamesEnum.FACEBOOK]: 'Facebook',
    },
    filter: {
      all: 'All',
      facebook: 'Facebook',
      instagram: 'Instagram',
      google: 'Google',
      filterBy: 'Filter by',
      notAnswered: 'Not answered',
      button: 'Filter',
    },
    comments: {
      status: {
        positive: 'Positive',
        negative: 'Negative',
        neutral: 'Neutral',
      },
      thisWeek: 'This week',
    },
  },
  update: {
    title: 'Prepare your spaceship!',
    description:
      'Upgrade now and experience amazing improvements that will send you into orbit.',
    updateNowButton: 'Update now and take off!',
    laterButton: 'Update later',
  },
  proposalsSchedule: {
    title: 'Posts schedule',
    widget: {
      title: 'Scheduled actions',
    },
    bottomSheet: {
      title: '{{weekDay}} {{monthDay}} of {{month}}',
      empty: 'There are no proposals scheduled for this day',
    },
    months: {
      1: 'January',
      2: 'February',
      3: 'March',
      4: 'April',
      5: 'May',
      6: 'June',
      7: 'July',
      8: 'August',
      9: 'September',
      10: 'October',
      11: 'November',
      12: 'December',
    },
    weekDays: {
      0: {
        short: 'M',
        long: 'Monday',
      },
      1: {
        short: 'T',
        long: 'Tuesday',
      },
      2: {
        short: 'W',
        long: 'Wednesday',
      },
      3: {
        short: 'T',
        long: 'Thursday',
      },
      4: {
        short: 'F',
        long: 'Friday',
      },
      5: {
        short: 'S',
        long: 'Saturday',
      },
      6: {
        short: 'S',
        long: 'Sunday',
      },
    },
  },
  notificationCenter: {
    title: 'Notifications',
    list: {
      labels: {
        today: 'Today',
        last_seven_days: 'Last 7 days',
        last_thirty_days: 'Last 30 days',
      },
      item: {
        now: 'Now',
      },
    },
  },
  webChanges: {
    bottomSheet: {
      title: 'Web Changes',
      description: 'Do you need to make changes to your website?',
      requestButton: 'Request Changes',
      cancelButton: 'Cancel',
      needsAdvancedPlan: {
        title: 'Web Changes',
        description:
          "Upgrade your plan to request web changes. Request information and we'll tell you about the advantages of our plans.",
        requestInfo: 'Request Information',
      },
    },
    requestSuccess: {
      title: 'Request received!',
      description:
        'We have received your change request for the website correctly.\n\nYou will receive an email within the <bold>next 24/72h</bold>.',
      finishButton: 'Finish',
    },
    requestInfo: {
      title: 'Information requested!',
      description:
        'We have received your request for information about our plans. One of our agents will contact you.',
    },
    notification: {
      infoRequested: 'Information requested. We will contact you shortly.',
      error: 'Error requesting web changes',
    },
  },
  brief: {
    summaryTitle: "Let's get to know each other better.",
    summaryDescription:
      'Define the personality that reflects your brand, your services and customers.',
    completeButton: 'Complete',
    tagSelectableList: {
      addNewTagButton: {
        label: 'Add',
        dialog: {
          title: 'Create your keyword',
          placeholder: 'Write...',
          confirm: 'Add',
        },
      },
    },
    colorPicker: {
      bottomSheet: {
        title: 'Color picker',
        deleteButton: 'Delete color',
        addButton: 'Add',
      },
    },
    uploadFile: {
      label: 'Upload file',
      help: 'Select the file from your library...',
      validations: {
        fileLimitExceeded: {
          title: 'Error',
          description:
            'You have exceeded the limit of {{limit}} attachments per message.',
        },
        fileSizeExceeded: {
          title: 'Error',
          description: 'One or more files are too large. The limit is 5MB.',
        },
        fileExtensionInvalid: {
          title: 'Error',
          description: 'One or more files have an invalid extension.',
        },
      },
    },
    audio: {
      messageSentFeedback:
        'Did you forget something? Delete the previous recording or add more information in writing.',
      error: 'There was an error loading the audio file',
    },
    search: {
      use: 'Use',
    },
    errors: {
      required: 'This field is required',
      selectOne: 'Select an option',
      selectAtLeastOne: 'Select at least one option',
      selectAtLeastColors: 'Select at least {{count}} colors',
      selectAtLeastOneFile: 'Select at least one file',
      saving: 'Error saving changes',
      phone: 'Invalid phone number',
      email: 'Invalid email',
      website: 'Invalid URL format',
      atLeastOneField: 'Fill in at least one field',
      selectAtLeastThreeColors: 'Select at least {{count}} colors',
      selectAtLeastOptions: 'Select at least {{count}} options',
    },
  },
  clientFeedback: {
    title: 'Your opinion matters to us',
    ratingQuestion: 'How likely are you to recommend our services?',
    ratingScale: '1 (Not likely) - 10 (Very likely)',
    moreInfoLabel: 'Tell us more (optional)',
    placeholder: 'Write your comment here...',
    submitButton: 'Send',
    success: 'Thank you for your feedback!',
    error: 'Error sending your feedback. Please try again.',
  },
  digitalAssets: {
    title: 'Digital Assets',
    status: {
      [AssetStatus.ACTIVE]: 'Active',
      [AssetStatus.CONNECTED]: 'Connected',
      [AssetStatus.INACTIVE]: 'Inactive',
      [AssetStatus.DISCONNECTED]: 'Disconnected',
    },
    digitalIdentity: {
      title: 'Digital identity',
      edit: 'Edit',
    },
    gallery: {
      title: 'My \nGallery',
      files: '{{count}} file',
      files_plural: '{{count}} files',
    },
    detail: {
      [AssetType.WEB]: {
        title: 'Web',
      },
      [AssetType.SOCIAL_MEDIA]: {
        title: 'Social media',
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
        omit: 'Skip',
        previous: 'Previous',
        next: 'Next step',
        finish: 'Finish',
      },
    },
  },
};
