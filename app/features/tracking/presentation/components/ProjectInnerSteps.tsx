import OrbidiText from '@app/common/components/OrbidiText';
import TrackerIcon from '@app/common/components/TrackerProgress/TrackerIcon';
import {Step} from '@app/features/tracking/domain/entities/project';
import {Linking, Pressable, View} from 'react-native';
import tw from 'styles';

interface ProjectInnerStepsProps {
  steps: Step[];
}

export default function ProjectInnerSteps({steps}: ProjectInnerStepsProps) {
  return steps.map((step, index) => {
    const isInactive = step.status === 'inactive';
    const hasLink = step.media?.type === 'external_url';
    const contentUrl = step.media?.url;

    const handleLinkPress = () => {
      if (contentUrl) {
        Linking.openURL(contentUrl);
      }
    };

    return (
      <View key={`${step.id}-${index}`}>
        <View style={tw`flex flex-row gap-2 items-center`}>
          <TrackerIcon status={step.status} size="xs" />
          <View style={tw`flex justify-start`}>
            <OrbidiText
              style={tw`${
                isInactive ? 'text-unselectedDot' : ''
              } text-3.5 leading-5 font-geistMedium`}
              text={step.name}
            />
          </View>
        </View>
        {hasLink && (
          <Pressable onPress={handleLinkPress}>
            <OrbidiText
              text={step.media?.label ?? contentUrl}
              style={tw`text-primaryBase`}
            />
          </Pressable>
        )}
      </View>
    );
  });
}
