import AnalyticsIcon from '@app/common/components/icons/AnalyticsIcon';
import CartIcon from '@app/common/components/icons/CartIcon';
import DesktopIcon from '@app/common/components/icons/DesktopIcon';
import DonateHeartIcon from '@app/common/components/icons/DonateHeartIcon';
import LikeIcon from '@app/common/components/icons/LikeIcon';
import PositioningIcon from '@app/common/components/icons/PositioningIcon';
import {
  ProjectEntity,
  ProjectType,
} from '@app/features/tracking/domain/entities/project';
import {SvgProps} from 'react-native-svg';

export default class ProjectUtils {
  static getProjectIcon(projectType: ProjectType, props?: SvgProps) {
    switch (projectType) {
      case ProjectType.WEB:
        return <DesktopIcon {...props} />;
      case ProjectType.ECOM:
        return <CartIcon {...props} />;
      case ProjectType.SOCIAL_MEDIA:
        return <LikeIcon {...props} />;
      case ProjectType.SEO:
        return <PositioningIcon {...props} />;
      case ProjectType.ANALYTICS:
        return <AnalyticsIcon {...props} />;
      case ProjectType.DESKTOP:
      case ProjectType.PROCEDURE:
        return <DonateHeartIcon {...props} />;
    }
  }

  static getProjectCurrentStep(project: ProjectEntity) {
    return project.stepper_list.find(step => step.status === project.status);
  }
}
