import OrbidiText from '@app/common/components/OrbidiText';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import TrackingScreenRouteConstants, {
  TrackingStackNavigation,
} from '@app/common/navigation/tracking_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {DetailStep} from '@app/features/tracking/domain/entities/projectDetail';
import ProjectGroupStep from '@app/features/tracking/presentation/components/ProjectGroupStep';
import ProjectInnerSteps from '@app/features/tracking/presentation/components/ProjectInnerSteps';
import ProjectVideoPlaceholder from '@app/features/tracking/presentation/components/ProjectVideoPlaceholder';
import useTrackingDetail from '@app/features/tracking/presentation/hooks/useTrackingDetail';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';

interface ProjectDetailStepProps {
  step: DetailStep;
}

export default function ProjectDetailStep({
  step,
}: Readonly<ProjectDetailStepProps>) {
  const {t} = useTranslation();
  const {project} = useTrackingDetail();
  const {navigate} = useNavigation<TrackingStackNavigation & StackNavigation>();
  const {selectedAccountUuid, selectedAccount} = useAccountStore();
  const {trackEvent} = useEventTrack();
  const metadata = step.metadata;

  const groupSteps = step.groups;
  const videoUrl = metadata?.video_url;

  const handleVideoPress = () => {
    trackEvent('tracking.trackerStepPlayVideoClicked', {
      tracking_project_type: project?.type,
      tracking_project_status: project?.status,
      is_kd_only_user: '',
      account_uuid: selectedAccountUuid,
      account_name: selectedAccount?.businessName,
    });

    if (project) {
      navigate(TrackingScreenRouteConstants.VideoPlayerScreen, {
        videoUrl,
        title: t(`tracking.home.projectLabel.${project.type}`),
      });
    }
  };

  return (
    <View style={tw`flex gap-4`}>
      {!!videoUrl && <ProjectVideoPlaceholder onPress={handleVideoPress} />}
      <OrbidiText
        text={metadata.description}
        style={tw`text-gray700 font-senRegular text-3.5 leading-5`}
      />
      {groupSteps.map((group, index) => {
        return (
          <ProjectGroupStep key={`${group.id}-${index}`} group={group}>
            {group.steps && <ProjectInnerSteps steps={group.steps} />}
          </ProjectGroupStep>
        );
      })}
    </View>
  );
}
