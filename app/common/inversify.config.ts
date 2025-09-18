import 'reflect-metadata';
import {Container} from 'inversify';
import LocalAccountDataSourceImpl from '@app/features/accounts/data/data_sources/LocalAccountDataSourceImpl';
import {RemoteAccountDataSourceImpl} from '@app/features/accounts/data/data_sources/RemoteAccountDataSourceImpl';
import AccountRepositoryImpl from '@app/features/accounts/data/repositories/AccountRepositoryImpl';
import AccountDataSource from '@app/features/accounts/domain/data_sources/AccountDataSource';
import RemoteAccountDataSource from '@app/features/accounts/domain/data_sources/RemoteAccountDataSource';
import AccountRepository from '@app/features/accounts/domain/repositories/AccountRepository';
import GetSelectedAccountUseCase from '@app/features/accounts/domain/use_cases/getSelectedAccountUseCase';
import RemoveSelectedAccountUseCase from '@app/features/accounts/domain/use_cases/removeSelectedAccountUseCase';
import SaveSelectedAccountUseCase from '@app/features/accounts/domain/use_cases/saveSelectedAccountUseCase';
import UpdateAccountLogoUseCase from '@app/features/accounts/domain/use_cases/updateAccountLogoUseCase';
import {ApiActionsDataSourceImpl} from '@app/features/actions/data/data_sources/apiActionsDataSourceImpl';
import ActionsRepositoryImpl from '@app/features/actions/data/repositories/ActionsRepositoryImpl';
import ActionsDataSource from '@app/features/actions/domain/data_sources/ActionsDataSource';
import ActionsRepository from '@app/features/actions/domain/repositories/ActionsRepository';
import GetLastActionsUseCase from '@app/features/actions/domain/use_cases/getLastActionsUseCase';
import {ApiAuthDataSourceImpl} from '@app/features/auth/data/data_sources/apiAuthDataSourceImpl';
import {KeychainAuthDataSourceImpl} from '@app/features/auth/data/data_sources/keychainDataSourceImpl';
import {VerificationCodeDataSourceImpl} from '@app/features/auth/data/data_sources/verificationCodeDataSourceImpl';
import {AuthRepositoryImpl} from '@app/features/auth/data/repositories/authRepositoryImpl';
import {SessionRepositoryImpl} from '@app/features/auth/data/repositories/sessionRepositoryImpl';
import {VerificationCodeRepositoryImpl} from '@app/features/auth/data/repositories/verificationCodeRepositoryImpl';
import {AuthDataSource} from '@app/features/auth/domain/data_sources/authDataSource';
import {SessionDataSource} from '@app/features/auth/domain/data_sources/sessionDataSource';
import {VerificationCodeDataSource} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {AuthRepository} from '@app/features/auth/domain/repositories/authRepository';
import {SessionRepository} from '@app/features/auth/domain/repositories/sessionRepository';
import {VerificationCodeRepository} from '@app/features/auth/domain/repositories/validationCodeRepository';
import CreatePasswordUseCase from '@app/features/auth/domain/use_cases/createPasswordUseCase';
import DeleteSessionUseCase from '@app/features/auth/domain/use_cases/deleteSessionUseCase';
import GetSessionUseCase from '@app/features/auth/domain/use_cases/getSessionUseCase';
import LoginUseCaseImpl from '@app/features/auth/domain/use_cases/loginUseCase';
import {LoginUseCase} from '@app/features/auth/domain/use_cases/loginUseCaseInterface';
import RefreshTokenUseCase from '@app/features/auth/domain/use_cases/refreshTokenUseCase';
import RequestOtpWithPhoneUseCase from '@app/features/auth/domain/use_cases/requestOtpWithPhoneUseCase';
import RequestPasswordResetCodeUseCase from '@app/features/auth/domain/use_cases/requestPasswordResetCodeUseCase';
import ResetPasswordUseCase from '@app/features/auth/domain/use_cases/resetPasswordUseCase';
import SaveSessionUseCase from '@app/features/auth/domain/use_cases/saveSessionUseCase';
import ValidateOtpUseCase from '@app/features/auth/domain/use_cases/validateOtpUseCase';
import ValidatePasswordResetCodeUseCase from '@app/features/auth/domain/use_cases/validatePasswordResetCodeUseCase';
import VerifyAccountUseCase from '@app/features/auth/domain/use_cases/verifyAccountIUseCase';
import ApiDigitalIdentityDataSourceImpl from '@app/features/digitalIdentity/data/data_sources/apiDigitalIdentityDataSourceImpl';
import DigitalIdentityRepositoryImpl from '@app/features/digitalIdentity/data/repositories/digitalIdentityRepositoryImpl';
import {DigitalIdentityDataSource} from '@app/features/digitalIdentity/domain/data_sources/digitalIdentityDataSource';
import {DigitalIdentityRepository} from '@app/features/digitalIdentity/domain/repositories/digitalIdentityRepository';
import GetDigitalIdentityUseCase from '@app/features/digitalIdentity/domain/use_cases/getDigitalIdentityUseCase';
import {ApiProposalsConversationDataSourceImpl} from '@app/features/proposals/data/data_sources/apiProposalsConversationDataSourceImpl';
import {ApiProposalsDataSourceImpl} from '@app/features/proposals/data/data_sources/apiProposalsDataSourceImpl';
import {ProposalConversationRepositoryImpl} from '@app/features/proposals/data/repositories/proposalConversationRepositoryImpl';
import {ProposalRepositoryImpl} from '@app/features/proposals/data/repositories/proposalRepositoryImpl';
import {ProposalConversationDataSource} from '@app/features/proposals/domain/data_sources/proposalConversationDataSource';
import {ProposalsDataSource} from '@app/features/proposals/domain/data_sources/proposalsDataSource';
import {ProposalRepository} from '@app/features/proposals/domain/repositories/ProposalRepository';
import {ProposalConversationRepository} from '@app/features/proposals/domain/repositories/proposalConversationRepository';
import ApproveProposalUseCase from '@app/features/proposals/domain/use_cases/approveProposalUseCase';
import UpdateProposalStateUseCase from '@app/features/proposals/domain/use_cases/updateProposalStateUseCase';
import ConfigureProposalUseCase from '@app/features/proposals/domain/use_cases/configureProposalUseCase';
import DeclineProposalUseCase from '@app/features/proposals/domain/use_cases/declineProposalUseCase';
import GetAccountProposalsUseCase from '@app/features/proposals/domain/use_cases/getAccountProposalsUseCase';
import GetPendingFeedbackProposalCountUseCase from '@app/features/proposals/domain/use_cases/getPendingFeedbackCount';
import GetPendingProposalCountUseCase from '@app/features/proposals/domain/use_cases/getPendingProposalsCountUseCase';
import GetProposalByIdUseCase from '@app/features/proposals/domain/use_cases/getProposalByIdUseCase';
import GetProposalConversationUseCase from '@app/features/proposals/domain/use_cases/getProposalConversationUseCase';
import GetProposalFeedbackInfoUseCase from '@app/features/proposals/domain/use_cases/getProposalFeedbackInfoUseCase';
import ToggleProposalConversationUseCase from '@app/features/proposals/domain/use_cases/toggleProposalConversationUseCase';
import PostponeProposalUseCase from '@app/features/proposals/domain/use_cases/postponeProposalUseCase';
import ProposalsDeliverableUpdateUseCase from '@app/features/proposals/domain/use_cases/proposalsDeliverableUpdateParamsUseCase';
import RequestChangesProposalUseCase from '@app/features/proposals/domain/use_cases/requestChangesProposalUseCase';
import RevertProposalUseCase from '@app/features/proposals/domain/use_cases/revertProposalUseCase';
import SendProposalMessageUseCase from '@app/features/proposals/domain/use_cases/sendProposalMessageUseCase';
import {SubscriptionDataSourceImpl} from '@app/features/subscription/data/data_sources/subscriptionDataSourceImpl';
import {SubscriptionRepositoryImpl} from '@app/features/subscription/data/repositories/subscriptionRepositoryImpl';
import {SubscriptionDataSource} from '@app/features/subscription/domain/data_sources/subscriptionDataSource';
import {SubscriptionRepository} from '@app/features/subscription/domain/repositories/subscriptionRepository';
import GetAccountServicesUseCase from '@app/features/subscription/domain/use_cases/getAccountServicesUseCase';
import {ProjectDataSourceImpl} from '@app/features/tracking/data/data_sources/projectDataSourceImpl';
import {ProjectRepositoryImpl} from '@app/features/tracking/data/repositories/projectRepositoryImpl';
import {DigitalAssetsDataSourceImpl} from '@app/features/digitalAssets/data/data_sources/digitalAssetsDataSourceImpl';
import {DigitalAssetsRepositoryImpl} from '@app/features/digitalAssets/data/repositories/digitalAssetsRepositoryImpl';
import {ProjectDataSource} from '@app/features/tracking/domain/data_sources/projectDataSource';
import {ProjectRepository} from '@app/features/tracking/domain/repositories/projectRepository';
import {DigitalAssetsDataSource} from '@app/features/digitalAssets/domain/data_sources/digitalAssetsDataSource';
import {DigitalAssetsRepository} from '@app/features/digitalAssets/domain/repositories/digitalAssetsRepository';
import GetWebDigitalAssetUseCase from '@app/features/digitalAssets/domain/use_cases/getWebDigitalAssetUseCase';
import GetSocialMediaDigitalAssetUseCase from '@app/features/digitalAssets/domain/use_cases/getSocialMediaDigitalAssetUseCase';
import GetSeoDigitalAssetUseCase from '@app/features/digitalAssets/domain/use_cases/getSeoDigitalAssetUseCase';
import GetGmbDigitalAssetUseCase from '@app/features/digitalAssets/domain/use_cases/getGmbDigitalAssetUseCase';
import GetAllProjectsUseCaseImpl from '@app/features/tracking/domain/use_cases/getAllProjectsUseCase';
import GetProjectDetailUseCaseImpl from '@app/features/tracking/domain/use_cases/getProjectDetailUseCase';
import ApiUserDataSourceImpl from '@app/features/users/data/data_sources/ApiUserDataSourceImpl';
import UserRepositoryImpl from '@app/features/users/data/repositories/UserRepositoryImpl';
import UserDataSource from '@app/features/users/domain/data_sources/UserDataSource';
import UserRepository from '@app/features/users/domain/repositories/UserRepository';
import GetMyDataUseCase from '@app/features/users/domain/use_cases/getMyDataUseCase';
import {AuthTokenManagementService} from './services/AuthTokenManagementService';
import AmplitudeEventTrackerImpl, {
  EventTrackerManager,
} from './utils/AmplitudeManager';
import {InboxDataSource} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import {InboxRepositoryImpl} from '@app/features/inbox/data/repositories/inboxRepositoryImpl';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {InboxDataSourceImpl} from '@app/features/inbox/data/data_sources/inboxDataSourceImpl';
import GetCommentsPlatformUseCase from '@app/features/inbox/domain/use_cases/getCommentsPlatformUseCase';
import GetSummaryPlatformUseCase from '@app/features/inbox/domain/use_cases/getSummaryPlatformUseCase';
import SetCommentPlatformStatusUseCase from '@app/features/inbox/domain/use_cases/setCommentPlatformStatusUseCase';
import GetCommentsPlatformByIdUseCase from '@app/features/inbox/domain/use_cases/getCommentsPlatformByIdUseCase';
import SetCommentPlatformUseCase from '@app/features/inbox/domain/use_cases/setCommentPlatformUseCase';
import {CompetitorsDataSource} from '@app/features/competitors/domain/data_sources/competitorsDataSource';
import ApiCompetitorsDataSourceImpl from '@app/features/competitors/data/data_sources/apiCompetitorsDataSourceImpl';
import {CompetitorsRepository} from '@app/features/competitors/domain/repositories/competitorsRepository';
import CompetitorsRepositoryImpl from '@app/features/competitors/data/repositories/competitorsRepositoryImpl';
import GetSupportAgentUseCase from '@app/features/tracking/domain/use_cases/getSupportAgentUseCase';
import ApiAppVersionCheckerDataSourceImpl from '@app/features/appVersionChecker/data/data_sources/apiAppVersionCheckerDataSourceImpl';
import {AppVersionCheckerDataSource} from '@app/features/appVersionChecker/domain/data_sources/appVersionCheckerDataSource';
import {AppVersionCheckerRepository} from '@app/features/appVersionChecker/domain/repositories/appVersionCheckerRepository';
import AppVersionCheckerRepositoryImpl from '@app/features/appVersionChecker/data/repositories/appVersionCheckerRepositoryImpl';
import GetCurrentStoreAppVersionUseCase from '@app/features/appVersionChecker/domain/use_cases/getCurrentStoreAppVersion';
import GetHistoricalScoringUseCase from '@app/features/competitors/domain/use_cases/getHistoricalScoringUseCase';
import GetCompetitorsUseCase from '@app/features/competitors/domain/use_cases/getCompetitorsUseCase';
import AddCompetitorsUseCase from '@app/features/competitors/domain/use_cases/addCompetitorUseCase';
import RemoveCompetitorsUseCase from '@app/features/competitors/domain/use_cases/removeCompetitorUseCase';
import GetCompetitorSummaryUseCase from '@app/features/competitors/domain/use_cases/getCompetitorSummaryUseCase';
import {DeviceRegisterDataSource} from './utils/PushNotification/domain/data_sources/DeviceRegisterDataSource';
import DeviceTokenDataSource from './utils/PushNotification/domain/data_sources/deviceTokenDataSource';
import DeviceTokenDataSourceImpl from './utils/PushNotification/data/data_sources/deviceTokenDataSourceImpl';
import DeviceTokenRepository from './utils/PushNotification/domain/repositories/deviceTokenRepository';
import DeviceTokenRepositoryImpl from './utils/PushNotification/data/repositories/deviceTokenRepositoryImpl';
import HandleNotificationPermissionUseCase from './utils/PushNotification/use_cases/handleUserPermissionUseCase';
import DeviceRegisterRepository from './utils/PushNotification/domain/repositories/DeviceRegisterRepository';
import DeviceRegisterDataSourceImpl from './utils/PushNotification/data/data_sources/deviceRegisterDataSourceImpl';
import DeviceRegisterRepositoryImpl from './utils/PushNotification/data/repositories/deviceRegisterRepositoryImpl';
import DeleteGoogleAccountPlatformUseCase from '@app/features/inbox/domain/use_cases/deleteGoogleAccountPlatformUseCase';
import SaveDeviceTokenUseCase from './utils/PushNotification/use_cases/saveDeviceTokenUseCase';
import RemoveDeviceTokenUseCase from './utils/PushNotification/use_cases/RemoveDeviceTokenUseCase';
import {PermissionsManager} from './utils/PushNotification/domain/contracts/PermissionManager';
import {PermissionsManagerImpl} from './utils/PushNotification/data/platform/PermissionManagerImpl';
import SubscribeToTopicUseCase from './utils/PushNotification/use_cases/subscribeToTopicUseCase';
import {ProposalScheduleRepositoryImpl} from '../features/proposals/data/repositories/proposalsScheduleRepositoryImpl';
import {ProposalsScheduleDataSource} from '../features/proposals/domain/data_sources/proposalsScheduleDataSource';
import {ProposalScheduleRepository} from '../features/proposals/domain/repositories/proposalsScheduleRepository';
import GetProposalScheduleUseCase from '../features/proposals/domain/use_cases/getProposalsScheduleUseCase';
import {ApiProposalsScheduleDataSourceImpl} from '../features/proposals/data/data_sources/apiProposalsScheduleDataSourceImpl';
import DeleteInstagramAccountPlatformUseCase from '../features/inbox/domain/use_cases/deleteInstagramAccountPlatformUseCase';
import DeleteSocialAccountUseCase from '../features/inbox/domain/use_cases/deleteSocialAccountUseCase';
import {NotificationsDataSource} from '@app/features/notificationsCenter/domain/data_sources/notificationsDataSource';
import ApiNotificationsDataSourceImpl from '@app/features/notificationsCenter/data/data_sources/apiNotificationsDataSourceImpl';
import NotificationsRepositoryImpl from '@app/features/notificationsCenter/data/repositories/notificationsRepositoryImpl';
import {NotificationsRepository} from '@app/features/notificationsCenter/domain/repositories/notificationsRepository';
import GetNotificationsUseCase from '@app/features/notificationsCenter/use_cases/getNotificationsUseCase';
import GetPendingNotificationsUseCase from '@app/features/notificationsCenter/use_cases/getPendingNotificationsUseCase';
import SetNotificationsReadUseCase from '@app/features/notificationsCenter/use_cases/setNotificationReadUseCase';
import CancelSubscriptionUseCase from '../features/subscription/domain/use_cases/cancelSubscriptionUseCase';
import {GalleryRepository} from '@app/features/gallery/domain/repositories/galleryRepository';
import GalleryRepositoryImpl from '@app/features/gallery/data/repositories/galleryRepositoryImpl';
import GetGalleryCategoriesUseCase from '@app/features/gallery/use_cases/getGalleryCategoriesUseCase';
import GetGalleryFilesUseCase from '@app/features/gallery/use_cases/getGalleryFilesUseCase';
import DeleteGalleryFilesUseCase from '@app/features/gallery/use_cases/deleteGalleryFilesUseCase';
import SaveGalleryFilesUseCase from '@app/features/gallery/use_cases/saveGalleryFilesUseCase';
import {GalleryDataSource} from '@app/features/gallery/domain/data_sources/galleryDataSource';
import ApiGalleryDataSourceImpl from '@app/features/gallery/data/data_sources/apiGalleryDataSourceImpl';
import NotifyWebChangesUseCase from '@app/features/accounts/domain/use_cases/notifyWebChangesUseCase';
import BriefRepository from '@app/features/brief/domain/repositories/briefRepository';
import BriefRepositoryImpl from '@app/features/brief/data/repositories/briefRepositoryImpl';
import GetBriefUseCase from '@app/features/brief/use_cases/getBriefUseCase';
import SaveBriefProgressUseCase from '@app/features/brief/use_cases/saveBriefProgressUseCase';
import GetBriefProgressUseCase from '@app/features/brief/use_cases/getBriefProgress';
import BriefDataSource from '@app/features/brief/domain/data_sources/briefDataSource';
import ApiBriefDataSourceImpl from '@app/features/brief/data/data_sources/apiBriefDataSourceImpl';
import {DemosInAppDataSource} from '@app/features/demosInApp/domain/data_sources/demosInAppDataSource';
import {ApiDemosInAppDataSourceImpl} from '@app/features/demosInApp/data/data_sources/apiDemosInAppDataSourceImpl';
import {DemosInAppRepository} from '@app/features/demosInApp/domain/repositories/demosInAppRepository';
import {DemosInAppRepositoryImpl} from '@app/features/demosInApp/data/repositories/demosInAppRepositoryImpl';
import {GetOnboardingVideoTutorialsUseCase} from '@app/features/demosInApp/domain/use_cases/getOnboardingVideoTutorialsUseCase';
import GetBriefAddressSuggestionsUseCase from '@app/features/brief/use_cases/getBriefAddressSuggestionsUseCase';
import ApiClientFeedbackDataSourceImpl from '@app/features/clientFeedback/data/data_sources/apiClientFeedbackDataSourceImpl';
import ClientFeedbackRepositoryImpl from '@app/features/clientFeedback/data/repositories/clientFeedbackRepositoryImpl';
import {ClientFeedbackDataSource} from '@app/features/clientFeedback/domain/data_sources/clientFeedbackDataSource';
import {ClientFeedbackRepository} from '@app/features/clientFeedback/domain/repositories/clientFeedbackRepository';
import SubmitClientFeedbackUseCase from '@app/features/clientFeedback/domain/use_cases/submitClientFeedbackUseCase';
import CheckClientFeedbackUseCase from '@app/features/clientFeedback/domain/use_cases/checkClientFeedbackUseCase';
import GetBriefCountriesSuggestionsUseCase from '@app/features/brief/use_cases/getBriefCountriesSuggestionsUseCase';
import DeleteFeedbackUseCase from '@app/features/proposals/domain/use_cases/deleteFeedbackUseCase';

const TYPES = {
  // [ DataSources ]
  AuthDataSource: Symbol.for('AuthDataSource'),
  SessionDataSource: Symbol.for('SessionDataSource'),
  UserDataSource: Symbol.for('UserDataSource'),
  ProposalsDataSource: Symbol.for('ProposalsDataSource'),
  ProposalConversationDataSource: Symbol.for('ProposalConversationsDataSource'),
  ProposalScheduleDataSource: Symbol.for('ProposalScheduleDataSource'),
  AccountDataSource: Symbol.for('AccountDataSource'),
  ActionsDataSource: Symbol.for('ActionsDataSource'),
  VerificationCodeDataSource: Symbol.for('VerificationCodeDataSource'),
  ProjectDataSource: Symbol.for('ProjectDataSource'),
  RemoteAccountDataSource: Symbol.for('RemoteAccountDataSource'),
  SubscriptionDataSource: Symbol.for('SubscriptionDataSource'),
  DigitalIdentityDataSource: Symbol.for('DigitalIdentityDataSource'),
  InboxDataSource: Symbol.for('InboxDataSource'),
  CompetitorsDataSource: Symbol.for('CompetitorsDataSource'),
  AppVersionCheckerDataSource: Symbol.for('AppVersionCheckerDataSource'),
  DeviceRegisterDataSource: Symbol.for('DeviceRegisterDataSource'),
  DeviceTokenDataSource: Symbol.for('DeviceTokenDataSource'),
  NotificationsDataSource: Symbol.for('NotificationsDataSource'),
  GalleryDataSource: Symbol.for('GalleryDataSource'),
  BriefDataSource: Symbol.for('BriefDataSource'),
  DemosInAppDataSource: Symbol.for('DemosInAppDataSource'),
  ClientFeedbackDataSource: Symbol.for('ClientFeedbackDataSource'),
  DigitalAssetsDataSource: Symbol.for('DigitalAssetsDataSource'),

  // [ Repositories ]
  AuthRepository: Symbol.for('AuthRepository'),
  SessionRepository: Symbol.for('SessionRepository'),
  UserRepository: Symbol.for('UserRepository'),
  AccountRepository: Symbol.for('AccountRepository'),
  ProposalRepository: Symbol.for('ProposalRepository'),
  ProposalConversationRepository: Symbol.for('ProposalConversationRepository'),
  ProposalScheduleRepository: Symbol.for('ProposalScheduleRepository'),
  ActionsRepository: Symbol.for('ActionsRepository'),
  VerificationCodeRepository: Symbol.for('VerificationCodeRepository'),
  ProjectRepository: Symbol.for('ProjectRepository'),
  SubscriptionRepository: Symbol.for('SubscriptionRepository'),
  DigitalIdentityRepository: Symbol.for('DigitalIdentityRepository'),
  InboxRepository: Symbol.for('InboxRepository'),
  CompetitorsRepository: Symbol.for('CompetitorsRepository'),
  AppVersionCheckerRepository: Symbol.for('AppVersionCheckerRepository'),
  DeviceRegisterRepository: Symbol.for('DeviceRegisterRepository'),
  DeviceTokenRepository: Symbol.for('DeviceTokenRepository'),
  NotificationsRepository: Symbol.for('NotificationsRepository'),
  GalleryRepository: Symbol.for('GalleryRepository'),
  BriefRepository: Symbol.for('BriefRepository'),
  DemosInAppRepository: Symbol.for('DemosInAppRepository'),
  ClientFeedbackRepository: Symbol.for('ClientFeedbackRepository'),
  DigitalAssetsRepository: Symbol.for('DigitalAssetsRepository'),

  // [ UseCases ]
  LoginUseCase: Symbol.for('LoginUseCase'),
  SaveSessionUseCase: Symbol.for('SaveSessionUseCase'),
  GetSessionUseCase: Symbol.for('GetSessionUseCase'),
  DeleteSessionUseCase: Symbol.for('DeleteSessionUseCase'),
  RefreshTokenUseCase: Symbol.for('RefreshTokenUseCase'),
  GetMyDataUseCase: Symbol.for('GetMyDataUseCase'),
  NotifyWebChangesUseCase: Symbol.for('NotifyWebChangesUseCase'),
  SaveSelectedAccountUseCase: Symbol.for('SaveSelectedAccountUseCase'),
  GetSelectedAccountUseCase: Symbol.for('GetSelectedAccountUseCase'),
  RemoveSelectedAccountUseCase: Symbol.for('RemoveSelectedAccountUseCase'),
  GetAccountProposalsUseCase: Symbol.for('GetAccountProposalsUseCase'),
  AddCompetitorsUseCase: Symbol.for('AddCompetitorsUseCase'),
  RemoveCompetitorsUseCase: Symbol.for('RemoveCompetitorsUseCase'),
  GetCompetitorsUseCase: Symbol.for('GetCompetitorsUseCase'),
  GetCompetitorSummaryUseCase: Symbol.for('GetCompetitorSummaryUseCase'),
  ApproveProposalUseCase: Symbol.for('ApproveProposalUseCase'),
  UpdateProposalStateUseCase: Symbol.for('UpdateProposalStateUseCase'),
  DeleteFeedbackUseCase: Symbol.for('DeleteFeedbackUseCase'),
  DeclineProposalUseCase: Symbol.for('DeclineProposalUseCase'),
  RequestChangesProposalUseCase: Symbol.for('RequestChangesProposalUseCase'),
  GetProposalFeedbackInfoUseCase: Symbol.for('GetProposalFeedbackInfoUseCase'),
  ConfigureProposalUseCase: Symbol.for('ConfigureProposalUseCase'),
  ProposalsDeliverableUpdateUseCase: Symbol.for(
    'ProposalsDeliverableUpdateUseCase',
  ),
  PostponeProposalUseCase: Symbol.for('PostponeProposalUseCase'),
  GetProposalConversationUseCase: Symbol.for('GetProposalConversationUseCase'),
  ToggleProposalConversationUseCase: Symbol.for(
    'ToggleProposalConversationUseCase',
  ),
  SendProposalMessageUseCase: Symbol.for('SendProposalMessageUseCase'),
  GetLastActionsUseCase: Symbol.for('GetLastActionsUseCase'),
  GetProposalByIdUseCase: Symbol.for('GetProposalByIdUseCase'),
  RevertProposalUseCase: Symbol.for('RevertProposalUseCase'),
  RequestPasswordResetCodeUseCase: Symbol.for(
    'RequestPasswordResetCodeUseCase',
  ),
  ValidatePasswordResetCodeUseCase: Symbol.for(
    'ValidatePasswordResetCodeUseCase',
  ),
  ResetPasswordUseCase: Symbol.for('ResetPasswordUseCase'),
  GetAllProjectsUseCaseImpl: Symbol.for('GetAllProjectsUseCaseImpl'),
  GetProjectDetailUseCase: Symbol.for('GetProjectDetailUseCase'),
  GetPendingProposalCountUseCase: Symbol.for('GetPendingProposalCountUseCase'),
  GetPendingFeedbackProposalCountUseCase: Symbol.for(
    'GetPendingFeedbackProposalCountUseCase',
  ),
  CreatePasswordUseCase: Symbol.for('CreatePasswordUseCase'),
  VerifyAccountUseCase: Symbol.for('VerifyAccountUseCase'),
  RequestOtpWithPhoneUseCase: Symbol.for('RequestOtpWithPhoneUseCase'),
  ValidateOtpUseCase: Symbol.for('ValidateOtpUseCase'),
  GetSupportAgentUseCase: Symbol.for('GetSupportAgentUseCase'),
  UpdateAccountLogoUseCase: Symbol.for('UpdateAccountLogoUseCase'),
  GetAccountServicesUseCase: Symbol.for('GetAccountServicesUseCase'),
  CancelSubscriptionUseCase: Symbol.for('CancelSubscriptionUseCase'),
  GetDigitalIdentityUseCase: Symbol.for('GetDigitalIdentityUseCase'),

  GetCommentsPlatformUseCase: Symbol.for('GetCommentsPlatformUseCase'),
  GetSummaryPlatformUseCase: Symbol.for('GetSummaryPlatformUseCase'),
  SetCommentPlatformStatusUseCase: Symbol.for(
    'SetCommentPlatformStatusUseCase',
  ),
  GetCommentsPlatformByIdUseCase: Symbol.for('GetCommentsPlatformByIdUseCase'),
  SetCommentPlatformUseCase: Symbol.for('SetCommentPlatformUseCase'),
  GetHistoricalScoringUseCase: Symbol.for('GetHistoricalScoringUseCase'),
  GetCurrentStoreAppVersionUseCase: Symbol.for(
    'GetCurrentStoreAppVersionUseCase',
  ),
  HandleNotificationPermissionUseCase: Symbol.for(
    'HandleNotificationPermissionUseCase',
  ),
  DeleteGoogleAccountPlatformUseCase: Symbol.for(
    'DeleteGoogleAccountPlatformUseCase',
  ),
  DeleteInstagramAccountPlatformUseCase: Symbol.for(
    'DeleteInstagramAccountPlatformUseCase',
  ),
  DeleteSocialAccountUseCase: Symbol.for('DeleteSocialAccountUseCase'),
  SaveDeviceTokenUseCase: Symbol.for('SaveDeviceTokenUseCase'),
  RemoveDeviceTokenUseCase: Symbol.for('RemoveDeviceTokenUseCase'),
  SubscribeToTopicUseCase: Symbol.for('SubscribeToTopicUseCase'),
  GetProposalScheduleUseCase: Symbol.for('GetProposalScheduleUseCase'),
  GetNotificationsUseCase: Symbol.for('GetNotificationsUseCase'),
  GetPendingNotificationsUseCase: Symbol.for('GetPendingNotificationsUseCase'),
  SetNotificationsReadUseCase: Symbol.for('SetNotificationsReadUseCase'),
  GetGalleryCategoriesUseCase: Symbol.for('GetGalleryCategoriesUseCase'),
  GetGalleryFilesUseCase: Symbol.for('GetGalleryFilesUseCase'),
  DeleteGalleryFilesUseCase: Symbol.for('DeleteGalleryFilesUseCase'),
  SaveGalleryFilesUseCase: Symbol.for('SaveGalleryFilesUseCase'),
  GetBriefUseCase: Symbol.for('GetBriefUseCase'),
  SaveBriefProgressUseCase: Symbol.for('SaveBriefProgressUseCase'),
  GetBriefProgressUseCase: Symbol.for('GetBriefProgressUseCase'),
  GetOnboardingVideoTutorialsUseCase: Symbol.for(
    'GetOnboardingVideoTutorialsUseCase',
  ),
  GetBriefAddressSuggestionsUseCase: Symbol.for(
    'GetBriefAddressSuggestionsUseCase',
  ),
  SubmitClientFeedbackUseCase: Symbol.for('SubmitClientFeedbackUseCase'),
  CheckClientFeedbackUseCase: Symbol.for('CheckClientFeedbackUseCase'),
  GetBriefCountriesSuggestionsUseCase: Symbol.for(
    'GetBriefCountriesSuggestionsUseCase',
  ),
  GetWebDigitalAssetUseCase: Symbol.for('GetWebDigitalAssetUseCase'),
  GetSocialMediaDigitalAssetUseCase: Symbol.for(
    'GetSocialMediaDigitalAssetUseCase',
  ),
  GetSeoDigitalAssetUseCase: Symbol.for('GetSeoDigitalAssetUseCase'),
  GetGmbDigitalAssetUseCase: Symbol.for('GetGmbDigitalAssetUseCase'),

  // [ Services ]
  AuthTokenManagementService: Symbol.for('AuthTokenManagementService'),
  AmplitudeEventTrackerImpl: Symbol.for('AmplitudeEventTrackerImpl'),
  PermissionsManager: Symbol.for('PermissionsManager'),
};

var container = new Container();

// [ DataSources ]
container.bind<AuthDataSource>(TYPES.AuthDataSource).to(ApiAuthDataSourceImpl);
container
  .bind<SessionDataSource>(TYPES.SessionDataSource)
  .to(KeychainAuthDataSourceImpl);
container.bind<UserDataSource>(TYPES.UserDataSource).to(ApiUserDataSourceImpl);
container
  .bind<ProposalsDataSource>(TYPES.ProposalsDataSource)
  .to(ApiProposalsDataSourceImpl);
container
  .bind<AccountDataSource>(TYPES.AccountDataSource)
  .to(LocalAccountDataSourceImpl);
container
  .bind<ProposalConversationDataSource>(TYPES.ProposalConversationDataSource)
  .to(ApiProposalsConversationDataSourceImpl);
container
  .bind<ProposalsScheduleDataSource>(TYPES.ProposalScheduleDataSource)
  .to(ApiProposalsScheduleDataSourceImpl);
container
  .bind<ActionsDataSource>(TYPES.ActionsDataSource)
  .to(ApiActionsDataSourceImpl);
container
  .bind<VerificationCodeDataSource>(TYPES.VerificationCodeDataSource)
  .to(VerificationCodeDataSourceImpl);
container
  .bind<RemoteAccountDataSource>(TYPES.RemoteAccountDataSource)
  .to(RemoteAccountDataSourceImpl);
container
  .bind<SubscriptionDataSource>(TYPES.SubscriptionDataSource)
  .to(SubscriptionDataSourceImpl);
container
  .bind<DigitalIdentityDataSource>(TYPES.DigitalIdentityDataSource)
  .to(ApiDigitalIdentityDataSourceImpl);
container.bind<InboxDataSource>(TYPES.InboxDataSource).to(InboxDataSourceImpl);
container
  .bind<CompetitorsDataSource>(TYPES.CompetitorsDataSource)
  .to(ApiCompetitorsDataSourceImpl);
container
  .bind<AppVersionCheckerDataSource>(TYPES.AppVersionCheckerDataSource)
  .to(ApiAppVersionCheckerDataSourceImpl);
container
  .bind<DeviceRegisterDataSource>(TYPES.DeviceRegisterDataSource)
  .to(DeviceRegisterDataSourceImpl);
container
  .bind<DeviceTokenDataSource>(TYPES.DeviceTokenDataSource)
  .to(DeviceTokenDataSourceImpl);
container
  .bind<NotificationsDataSource>(TYPES.NotificationsDataSource)
  .to(ApiNotificationsDataSourceImpl);
container
  .bind<NotificationsRepository>(TYPES.NotificationsRepository)
  .to(NotificationsRepositoryImpl);
container
  .bind<GalleryDataSource>(TYPES.GalleryDataSource)
  .to(ApiGalleryDataSourceImpl);
container
  .bind<GalleryRepository>(TYPES.GalleryRepository)
  .to(GalleryRepositoryImpl);
container
  .bind<BriefDataSource>(TYPES.BriefDataSource)
  .to(ApiBriefDataSourceImpl);
container
  .bind<DemosInAppDataSource>(TYPES.DemosInAppDataSource)
  .to(ApiDemosInAppDataSourceImpl);
container
  .bind<ClientFeedbackDataSource>(TYPES.ClientFeedbackDataSource)
  .to(ApiClientFeedbackDataSourceImpl);
container
  .bind<DigitalAssetsDataSource>(TYPES.DigitalAssetsDataSource)
  .to(DigitalAssetsDataSourceImpl);

// [ Repositories ]
container.bind<AuthRepository>(TYPES.AuthRepository).to(AuthRepositoryImpl);
container
  .bind<SessionRepository>(TYPES.SessionRepository)
  .to(SessionRepositoryImpl);
container.bind<UserRepository>(TYPES.UserRepository).to(UserRepositoryImpl);
container
  .bind<AccountRepository>(TYPES.AccountRepository)
  .to(AccountRepositoryImpl);
container
  .bind<ProposalRepository>(TYPES.ProposalRepository)
  .to(ProposalRepositoryImpl);
container
  .bind<ProposalConversationRepository>(TYPES.ProposalConversationRepository)
  .to(ProposalConversationRepositoryImpl);
container
  .bind<ProposalScheduleRepository>(TYPES.ProposalScheduleRepository)
  .to(ProposalScheduleRepositoryImpl);
container
  .bind<ActionsRepository>(TYPES.ActionsRepository)
  .to(ActionsRepositoryImpl);
container
  .bind<VerificationCodeRepository>(TYPES.VerificationCodeRepository)
  .to(VerificationCodeRepositoryImpl);
container
  .bind<ProjectRepository>(TYPES.ProjectRepository)
  .to(ProjectRepositoryImpl);
container
  .bind<ProjectDataSource>(TYPES.ProjectDataSource)
  .to(ProjectDataSourceImpl);
container
  .bind<SubscriptionRepository>(TYPES.SubscriptionRepository)
  .to(SubscriptionRepositoryImpl);
container
  .bind<DigitalIdentityRepository>(TYPES.DigitalIdentityRepository)
  .to(DigitalIdentityRepositoryImpl);
container.bind<InboxRepository>(TYPES.InboxRepository).to(InboxRepositoryImpl);
container
  .bind<CompetitorsRepository>(TYPES.CompetitorsRepository)
  .to(CompetitorsRepositoryImpl);
container
  .bind<AppVersionCheckerRepository>(TYPES.AppVersionCheckerRepository)
  .to(AppVersionCheckerRepositoryImpl);
container
  .bind<DeviceRegisterRepository>(TYPES.DeviceRegisterRepository)
  .to(DeviceRegisterRepositoryImpl);
container
  .bind<DeviceTokenRepository>(TYPES.DeviceTokenRepository)
  .to(DeviceTokenRepositoryImpl);
container.bind<BriefRepository>(TYPES.BriefRepository).to(BriefRepositoryImpl);
container
  .bind<DemosInAppRepository>(TYPES.DemosInAppRepository)
  .to(DemosInAppRepositoryImpl);
container
  .bind<ClientFeedbackRepository>(TYPES.ClientFeedbackRepository)
  .to(ClientFeedbackRepositoryImpl);
container
  .bind<DigitalAssetsRepository>(TYPES.DigitalAssetsRepository)
  .to(DigitalAssetsRepositoryImpl);

// [ UseCases ]
container.bind<LoginUseCase>(TYPES.LoginUseCase).to(LoginUseCaseImpl);
container
  .bind<SaveSessionUseCase>(TYPES.SaveSessionUseCase)
  .to(SaveSessionUseCase);
container
  .bind<GetSessionUseCase>(TYPES.GetSessionUseCase)
  .to(GetSessionUseCase);
container
  .bind<DeleteSessionUseCase>(TYPES.DeleteSessionUseCase)
  .to(DeleteSessionUseCase);
container
  .bind<RefreshTokenUseCase>(TYPES.RefreshTokenUseCase)
  .to(RefreshTokenUseCase);
container.bind<GetMyDataUseCase>(TYPES.GetMyDataUseCase).to(GetMyDataUseCase);
container
  .bind<NotifyWebChangesUseCase>(TYPES.NotifyWebChangesUseCase)
  .to(NotifyWebChangesUseCase);
container
  .bind<SaveSelectedAccountUseCase>(TYPES.SaveSelectedAccountUseCase)
  .to(SaveSelectedAccountUseCase);
container
  .bind<GetSelectedAccountUseCase>(TYPES.GetSelectedAccountUseCase)
  .to(GetSelectedAccountUseCase);
container
  .bind<RemoveSelectedAccountUseCase>(TYPES.RemoveSelectedAccountUseCase)
  .to(RemoveSelectedAccountUseCase);
container
  .bind<GetAccountProposalsUseCase>(TYPES.GetAccountProposalsUseCase)
  .to(GetAccountProposalsUseCase);
container
  .bind<GetCompetitorsUseCase>(TYPES.GetCompetitorsUseCase)
  .to(GetCompetitorsUseCase);
container
  .bind<AddCompetitorsUseCase>(TYPES.AddCompetitorsUseCase)
  .to(AddCompetitorsUseCase);
container
  .bind<RemoveCompetitorsUseCase>(TYPES.RemoveCompetitorsUseCase)
  .to(RemoveCompetitorsUseCase);
container
  .bind<GetCompetitorSummaryUseCase>(TYPES.GetCompetitorSummaryUseCase)
  .to(GetCompetitorSummaryUseCase);
container
  .bind<ApproveProposalUseCase>(TYPES.ApproveProposalUseCase)
  .to(ApproveProposalUseCase);
container
  .bind<UpdateProposalStateUseCase>(TYPES.UpdateProposalStateUseCase)
  .to(UpdateProposalStateUseCase);
container
  .bind<DeleteFeedbackUseCase>(TYPES.DeleteFeedbackUseCase)
  .to(DeleteFeedbackUseCase);
container
  .bind<DeclineProposalUseCase>(TYPES.DeclineProposalUseCase)
  .to(DeclineProposalUseCase);
container
  .bind<RequestChangesProposalUseCase>(TYPES.RequestChangesProposalUseCase)
  .to(RequestChangesProposalUseCase);
container
  .bind<GetProposalFeedbackInfoUseCase>(TYPES.GetProposalFeedbackInfoUseCase)
  .to(GetProposalFeedbackInfoUseCase);
container
  .bind<ConfigureProposalUseCase>(TYPES.ConfigureProposalUseCase)
  .to(ConfigureProposalUseCase);
container
  .bind<ProposalsDeliverableUpdateUseCase>(
    TYPES.ProposalsDeliverableUpdateUseCase,
  )
  .to(ProposalsDeliverableUpdateUseCase);
container
  .bind<PostponeProposalUseCase>(TYPES.PostponeProposalUseCase)
  .to(PostponeProposalUseCase);
container
  .bind<GetProposalConversationUseCase>(TYPES.GetProposalConversationUseCase)
  .to(GetProposalConversationUseCase);
container
  .bind<ToggleProposalConversationUseCase>(
    TYPES.ToggleProposalConversationUseCase,
  )
  .to(ToggleProposalConversationUseCase);
container
  .bind<SendProposalMessageUseCase>(TYPES.SendProposalMessageUseCase)
  .to(SendProposalMessageUseCase);
container
  .bind<GetLastActionsUseCase>(TYPES.GetLastActionsUseCase)
  .to(GetLastActionsUseCase);
container
  .bind<GetProposalByIdUseCase>(TYPES.GetProposalByIdUseCase)
  .to(GetProposalByIdUseCase);
container
  .bind<RevertProposalUseCase>(TYPES.RevertProposalUseCase)
  .to(RevertProposalUseCase);
container
  .bind<RequestPasswordResetCodeUseCase>(TYPES.RequestPasswordResetCodeUseCase)
  .to(RequestPasswordResetCodeUseCase);
container
  .bind<ValidatePasswordResetCodeUseCase>(
    TYPES.ValidatePasswordResetCodeUseCase,
  )
  .to(ValidatePasswordResetCodeUseCase);
container
  .bind<ResetPasswordUseCase>(TYPES.ResetPasswordUseCase)
  .to(ResetPasswordUseCase);
container
  .bind<GetAllProjectsUseCaseImpl>(TYPES.GetAllProjectsUseCaseImpl)
  .to(GetAllProjectsUseCaseImpl);
container
  .bind<GetProjectDetailUseCaseImpl>(TYPES.GetProjectDetailUseCase)
  .to(GetProjectDetailUseCaseImpl);
container
  .bind<GetPendingProposalCountUseCase>(TYPES.GetPendingProposalCountUseCase)
  .to(GetPendingProposalCountUseCase);
container
  .bind<GetPendingFeedbackProposalCountUseCase>(
    TYPES.GetPendingFeedbackProposalCountUseCase,
  )
  .to(GetPendingFeedbackProposalCountUseCase);
container
  .bind<CreatePasswordUseCase>(TYPES.CreatePasswordUseCase)
  .to(CreatePasswordUseCase);
container
  .bind<VerifyAccountUseCase>(TYPES.VerifyAccountUseCase)
  .to(VerifyAccountUseCase);
container
  .bind<RequestOtpWithPhoneUseCase>(TYPES.RequestOtpWithPhoneUseCase)
  .to(RequestOtpWithPhoneUseCase);
container
  .bind<ValidateOtpUseCase>(TYPES.ValidateOtpUseCase)
  .to(ValidateOtpUseCase);
container
  .bind<GetSupportAgentUseCase>(TYPES.GetSupportAgentUseCase)
  .to(GetSupportAgentUseCase);
container
  .bind<UpdateAccountLogoUseCase>(TYPES.UpdateAccountLogoUseCase)
  .to(UpdateAccountLogoUseCase);
container
  .bind<GetAccountServicesUseCase>(TYPES.GetAccountServicesUseCase)
  .to(GetAccountServicesUseCase);
container
  .bind<CancelSubscriptionUseCase>(TYPES.CancelSubscriptionUseCase)
  .to(CancelSubscriptionUseCase);
container
  .bind<GetHistoricalScoringUseCase>(TYPES.GetHistoricalScoringUseCase)
  .to(GetHistoricalScoringUseCase);
container
  .bind<SaveDeviceTokenUseCase>(TYPES.SaveDeviceTokenUseCase)
  .to(SaveDeviceTokenUseCase);
container
  .bind<RemoveDeviceTokenUseCase>(TYPES.RemoveDeviceTokenUseCase)
  .to(RemoveDeviceTokenUseCase);
container
  .bind<SubscribeToTopicUseCase>(TYPES.SubscribeToTopicUseCase)
  .to(SubscribeToTopicUseCase);
container
  .bind<GetProposalScheduleUseCase>(TYPES.GetProposalScheduleUseCase)
  .to(GetProposalScheduleUseCase);
container
  .bind<GetNotificationsUseCase>(TYPES.GetNotificationsUseCase)
  .to(GetNotificationsUseCase);
container
  .bind<GetPendingNotificationsUseCase>(TYPES.GetPendingNotificationsUseCase)
  .to(GetPendingNotificationsUseCase);
container
  .bind<SetNotificationsReadUseCase>(TYPES.SetNotificationsReadUseCase)
  .to(SetNotificationsReadUseCase);
container
  .bind<GetGalleryCategoriesUseCase>(TYPES.GetGalleryCategoriesUseCase)
  .to(GetGalleryCategoriesUseCase);
container
  .bind<GetGalleryFilesUseCase>(TYPES.GetGalleryFilesUseCase)
  .to(GetGalleryFilesUseCase);
container
  .bind<DeleteGalleryFilesUseCase>(TYPES.DeleteGalleryFilesUseCase)
  .to(DeleteGalleryFilesUseCase);
container
  .bind<SaveGalleryFilesUseCase>(TYPES.SaveGalleryFilesUseCase)
  .to(SaveGalleryFilesUseCase);
container.bind<GetBriefUseCase>(TYPES.GetBriefUseCase).to(GetBriefUseCase);
container
  .bind<SaveBriefProgressUseCase>(TYPES.SaveBriefProgressUseCase)
  .to(SaveBriefProgressUseCase);
container
  .bind<GetBriefProgressUseCase>(TYPES.GetBriefProgressUseCase)
  .to(GetBriefProgressUseCase);
container
  .bind<GetBriefAddressSuggestionsUseCase>(
    TYPES.GetBriefAddressSuggestionsUseCase,
  )
  .to(GetBriefAddressSuggestionsUseCase);
container
  .bind<GetBriefCountriesSuggestionsUseCase>(
    TYPES.GetBriefCountriesSuggestionsUseCase,
  )
  .to(GetBriefCountriesSuggestionsUseCase);
container
  .bind<GetOnboardingVideoTutorialsUseCase>(
    TYPES.GetOnboardingVideoTutorialsUseCase,
  )
  .to(GetOnboardingVideoTutorialsUseCase);
container
  .bind<SubmitClientFeedbackUseCase>(TYPES.SubmitClientFeedbackUseCase)
  .to(SubmitClientFeedbackUseCase);
container
  .bind<CheckClientFeedbackUseCase>(TYPES.CheckClientFeedbackUseCase)
  .to(CheckClientFeedbackUseCase);
container
  .bind<GetWebDigitalAssetUseCase>(TYPES.GetWebDigitalAssetUseCase)
  .to(GetWebDigitalAssetUseCase);
container
  .bind<GetSocialMediaDigitalAssetUseCase>(
    TYPES.GetSocialMediaDigitalAssetUseCase,
  )
  .to(GetSocialMediaDigitalAssetUseCase);
container
  .bind<GetSeoDigitalAssetUseCase>(TYPES.GetSeoDigitalAssetUseCase)
  .to(GetSeoDigitalAssetUseCase);
container
  .bind<GetGmbDigitalAssetUseCase>(TYPES.GetGmbDigitalAssetUseCase)
  .to(GetGmbDigitalAssetUseCase);

// [ Services ]
container
  .bind<AuthTokenManagementService>(TYPES.AuthTokenManagementService)
  .to(AuthTokenManagementService);
container
  .bind<PermissionsManager>(TYPES.PermissionsManager)
  .to(PermissionsManagerImpl);

container
  .bind<GetDigitalIdentityUseCase>(TYPES.GetDigitalIdentityUseCase)
  .to(GetDigitalIdentityUseCase);

container
  .bind<EventTrackerManager>(TYPES.AmplitudeEventTrackerImpl)
  .to(AmplitudeEventTrackerImpl);

container
  .bind<GetCommentsPlatformUseCase>(TYPES.GetCommentsPlatformUseCase)
  .to(GetCommentsPlatformUseCase);
container
  .bind<GetSummaryPlatformUseCase>(TYPES.GetSummaryPlatformUseCase)
  .to(GetSummaryPlatformUseCase);
container
  .bind<SetCommentPlatformStatusUseCase>(TYPES.SetCommentPlatformStatusUseCase)
  .to(SetCommentPlatformStatusUseCase);
container
  .bind<GetCommentsPlatformByIdUseCase>(TYPES.GetCommentsPlatformByIdUseCase)
  .to(GetCommentsPlatformByIdUseCase);
container
  .bind<SetCommentPlatformUseCase>(TYPES.SetCommentPlatformUseCase)
  .to(SetCommentPlatformUseCase);
container
  .bind<DeleteGoogleAccountPlatformUseCase>(
    TYPES.DeleteGoogleAccountPlatformUseCase,
  )
  .to(DeleteGoogleAccountPlatformUseCase);
container
  .bind<DeleteInstagramAccountPlatformUseCase>(
    TYPES.DeleteInstagramAccountPlatformUseCase,
  )
  .to(DeleteInstagramAccountPlatformUseCase);
container
  .bind<DeleteSocialAccountUseCase>(TYPES.DeleteSocialAccountUseCase)
  .to(DeleteSocialAccountUseCase);
container
  .bind<GetCurrentStoreAppVersionUseCase>(
    TYPES.GetCurrentStoreAppVersionUseCase,
  )
  .to(GetCurrentStoreAppVersionUseCase);
container
  .bind<HandleNotificationPermissionUseCase>(
    TYPES.HandleNotificationPermissionUseCase,
  )
  .to(HandleNotificationPermissionUseCase);
export {TYPES, container};
