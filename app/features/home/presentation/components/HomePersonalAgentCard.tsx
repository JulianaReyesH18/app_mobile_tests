import {useEventTrack} from '@app/common/hooks/useEventTrack';
import LinkinUtils from '@app/common/utils/LinkinUtils';
import {SupportAgentEntity} from '@app/features/tracking/domain/entities/projectAgent';
import PersonalAgentBox from '@app/features/tracking/presentation/screens/home/components/PersonalAgentBox';
import React from 'react';
import {View} from 'react-native';
import tw from 'styles';

interface HomePersonalAgentCardProps {
  personalAgent: SupportAgentEntity | null;
}

const HomePersonalAgentCard = ({personalAgent}: HomePersonalAgentCardProps) => {
  const {trackEvent} = useEventTrack();
  if (!personalAgent) return null;

  const {description, imageUrl, name} = personalAgent;
  const handleOnPressPersonalAgent = () => {
    trackEvent('home.agentButtonClicked');
    LinkinUtils.openAgentWhatsappChat();
  };

  return (
    <View style={tw`flex-1 justify-center my-4 justify-center items-center`}>
      <PersonalAgentBox
        avatarSrc={imageUrl}
        name={name}
        description={description}
        onPress={handleOnPressPersonalAgent}
      />
    </View>
  );
};

export default HomePersonalAgentCard;
