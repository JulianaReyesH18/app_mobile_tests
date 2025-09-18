import OrbidiText from '@app/common/components/OrbidiText';
import TrackerIcon from '@app/common/components/TrackerProgress/TrackerIcon';
import {CombinedEventNames} from '@app/common/constants/EventNames';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {StackNavigation} from '@app/common/navigation/types';
import {StepGroup} from '@app/features/tracking/domain/entities/projectDetail';
import {useNavigation} from '@react-navigation/native';
import {Linking, Pressable, View} from 'react-native';
import tw from 'styles';

interface ProjectGroupStepProps {
  group: StepGroup;
  children?: React.ReactNode;
}

enum GroupMediaTypeLabels {
  AcademyAccess = 'Accede a la Academia',
  Support = 'Soporte',
}

const GroupMediaTypeLabelsToEventMap: {
  [key in GroupMediaTypeLabels]: CombinedEventNames;
} = {
  [GroupMediaTypeLabels.AcademyAccess]: 'tracking.detailAcademyLinkClicked',
  [GroupMediaTypeLabels.Support]: 'tracking.detailSupportLinkClicked',
};

export default function ProjectGroupStep({
  group,
  children,
}: Readonly<ProjectGroupStepProps>) {
  const {trackEvent} = useEventTrack();
  const {navigate} = useNavigation<StackNavigation>();

  const isExternalUrl = group.media?.type === 'external_url';
  const isWebView = group.media?.type === 'webview';
  const hasLink = isExternalUrl || isWebView;
  const contentUrl = group.media?.url;
  const isInactive = group.status === 'inactive';

  const groupDescription = group.description;

  const handleLinkPress = () => {
    const eventId =
      GroupMediaTypeLabelsToEventMap[
        group.media?.label as GroupMediaTypeLabels
      ];
    if (eventId) {
      trackEvent(eventId);
    }
    if (contentUrl) {
      if (isWebView) {
        navigate(ScreenRouteConstants.WebViewScreen, {
          uri: contentUrl,
          title: group.name ?? contentUrl,
        });
      } else {
        Linking.openURL(contentUrl);
      }
    }
  };

  return (
    <View style={tw`flex flex-row gap-4 max-w-full`}>
      <TrackerIcon status={group.status} />
      <View style={tw`flex justify-start flex-1`}>
        <OrbidiText
          style={tw`text-4 leading-6 font-geistMedium ${
            isInactive ? 'text-unselectedDot' : 'text-textPrimary'
          } flex-1 flex-wrap`}
          text={group.name}
        />
        {!!groupDescription && (
          <OrbidiText
            style={tw`text-3.5 font-geistMedium leading-5 ${
              isInactive ? 'text-unselectedDot' : 'text-textSoft'
            } flex-1 flex-wrap`}
            text={groupDescription}
          />
        )}
        {hasLink && (
          <Pressable onPress={handleLinkPress}>
            <OrbidiText
              text={group.media?.label ?? contentUrl}
              style={tw`text-primaryBase underline font-geistMedium`}
            />
          </Pressable>
        )}
        {children && <View style={tw`pt-3 flex gap-1`}>{children}</View>}
      </View>
    </View>
  );
}
