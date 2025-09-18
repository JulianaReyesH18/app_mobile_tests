import OrbidiText from '@app/common/components/OrbidiText';
import ProjectUtils from '@app/common/utils/ProjectsUtils';
import {ProjectType} from '@app/features/tracking/domain/entities/project';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';

interface ProjectTitleProps {
  projectType: ProjectType;
}

export default function ProjectTitle({
  projectType,
}: Readonly<ProjectTitleProps>) {
  const {t} = useTranslation();
  const projectName = t(
    `tracking.home.projectLabel.${projectType}`,
    'proposals.home.projectLabel.default',
  );
  const projectIcon = ProjectUtils.getProjectIcon(projectType, {
    width: 32,
    height: 32,
  });

  return (
    <View style={tw`flex flex-row items-center gap-2`}>
      {projectIcon}
      <OrbidiText
        text={projectName}
        style={tw`text-5 leading-8 font-geistBold text-titlePrimary`}
      />
    </View>
  );
}
