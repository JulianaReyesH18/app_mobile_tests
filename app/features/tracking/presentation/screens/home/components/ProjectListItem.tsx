import React from 'react';
import {View, Image, Pressable} from 'react-native';
import tw from 'styles';
import {
  ProjectEntity,
  ProjectType,
} from '@app/features/tracking/domain/entities/project';
import PrimaryButton from '@app/common/components/PrimaryButton';
import OrbidiText from '@app/common/components/OrbidiText';
import ProjectUtils from '@app/common/utils/ProjectsUtils';
import LinearGradient from 'react-native-linear-gradient';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import TrackingScreenRouteConstants, {
  TrackingStackNavigation,
} from '@app/common/navigation/tracking_stack_navigator/types';
import {useTrackingStore} from '@app/features/tracking/presentation/stores/trackingStore';
import ProjectStatusChip from '@app/features/tracking/presentation/components/ProjectStatusChip';
import ProjectPriceTag from '@app/features/tracking/presentation/screens/home/components/ProjectPriceTag';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {Trans, useTranslation} from 'react-i18next';

interface ProjectListItemProps {
  project: ProjectEntity;
}

const excludedProjectTypes = [ProjectType.DESKTOP, ProjectType.PROCEDURE];

const ProjectListItem = ({project}: ProjectListItemProps) => {
  const {selectedAccountUuid, selectedAccount} = useAccountStore();
  const {projects} = useTrackingStore();
  const {trackEvent} = useEventTrack();
  const currentStep = project.current_step_name;
  const isInactiveStatus = currentStep === 'inactive';
  const isWaitingStatus = project.status === 'waiting';
  const {navigate} = useNavigation<StackNavigation & TrackingStackNavigation>();
  const {setCurrentProject} = useTrackingStore();
  const {t} = useTranslation();

  const handleNavigateToProjectDetail = () => {
    setCurrentProject(project.id);
    navigate(ScreenRouteConstants.TrackingScreen, {
      screen: TrackingScreenRouteConstants.ProjectDetailScreen,
    });

    const hasKdProduct = selectedAccount?.hasKdProduct;
    const hasSubscription = selectedAccount?.hasActiveSub;
    const isKdOnlyUser = hasKdProduct && !hasSubscription;

    trackEvent('tracking.homeListItemClicked', {
      tracking_project_type: project.type,
      tracking_project_status: project.status,
      is_kd_only_user: isKdOnlyUser,
      account_uuid: selectedAccountUuid,
      account_name: selectedAccount?.businessName,
    });
  };

  const getSupportText = () => {
    let text = '';
    projects?.forEach(project => {
      if (excludedProjectTypes.includes(project.type)) return;
      text = text.concat(project.type.replace('KD-', '/'));
    });

    return text.replace('/', '');
  };

  return (
    <Pressable onPress={handleNavigateToProjectDetail}>
      <View
        style={tw`flex-row opacity-${
          isInactiveStatus ? '40' : '100'
        } px-5 py-4 items-start`}>
        <View style={tw`relative`}>
          <Image
            source={{uri: project.project_image_url}}
            style={{objectFit: 'cover', ...tw`w-22 aspect-square rounded-md`}}
          />
          <View
            style={tw`w-6 h-6 p-0 aspect-square absolute rounded-md justify-center items-center bg-tagNeutralBg border border-tagNeutralBorder bottom-2 right-2`}>
            {ProjectUtils.getProjectIcon(project.type, {
              width: 17,
              height: 17,
            })}
          </View>
        </View>
        <View style={tw`ml-3 flex-1`}>
          <OrbidiText
            text={`${t(`tracking.home.projectLabel.${project.type}`)}`}
            style={tw`text-4 text-darkBackground font-geistMedium leading-6`}
          />
          <View style={tw`w-auto mr-auto mb-2.5 items-start`}>
            <ProjectStatusChip status={project.status} />
            {isWaitingStatus && (
              <OrbidiText style={tw`text-textSoft text-xs pl-5 leading-4`}>
                <Trans
                  i18nKey={'tracking.home.projectSupportTextWaitingStatus'}
                  values={{projects: getSupportText()}}
                  shouldUnescape={true}
                />
              </OrbidiText>
            )}
          </View>
          <LinearGradient
            colors={[tw.color('white')!, tw.color('secondaryBtnGradientEnd')!]}
            style={[tw`rounded-6px self-start`]}>
            <PrimaryButton
              onPress={handleNavigateToProjectDetail}
              isSecondary={true}
              buttonStyle={tw`px-3 py-1.2 font-geistMedium`}
              containerStyle={tw`shadow-sm self-start`}
              disabled={isInactiveStatus}
              child={
                <OrbidiText
                  text={t('common.seeDetails')}
                  style={tw`text-3.25 leading-5 font-geistMedium text-center`}
                />
              }
            />
          </LinearGradient>
        </View>
        <ProjectPriceTag
          price={project.price}
          priceWithoutDiscount={project.price_without_discount}
        />
      </View>
    </Pressable>
  );
};

export default ProjectListItem;
