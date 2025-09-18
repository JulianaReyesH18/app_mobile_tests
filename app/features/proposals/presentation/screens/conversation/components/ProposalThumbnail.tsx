import OrbidiText from '@app/common/components/OrbidiText';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {Image, Pressable, View} from 'react-native';
import {IconButton} from 'react-native-paper';
import tw from 'styles';

type ThumbnailProposalProps = {
  proposal: ProposalEntity;
};

const ThumbnailProposal = ({proposal}: ThumbnailProposalProps) => {
  const image = ProposalUtils.getMainImage(proposal.attachments);

  return (
    <View
      style={tw`flex-row items-center border-lightGrayBorderColor border w-11/12 p-2 rounded-lg mt-4`}>
      <Image
        source={{uri: image}}
        style={tw`mr-2 rounded-md`}
        width={52}
        height={42}
      />
      <View style={tw`ml-1 flex-1 `}>
        <View style={tw`flex-row gap-1`}>
          <Pressable
            style={tw`flex justify-center items-center h-6 w-8 rounded-md bg-tagNeutralBg border border-tagNeutralBorder`}
            android_ripple={{color: '#c5c5c5', radius: 20}}
            onPress={() => console.log('Pressed')}>
            <IconButton
              icon={ProposalUtils.getPlatformIcon(proposal)}
              size={20}
              style={{
                borderRadius: 6,
              }}
              iconColor="#000"
            />
          </Pressable>
          <Pressable
            style={tw`flex-row justify-center items-center rounded-md bg-tagNeutralBg border-tagNeutralBorder border h-6`}
            android_ripple={{color: '#c5c5c5', radius: 27}}
            onPress={() => console.log('Pressed')}>
            <OrbidiText
              text={ProposalUtils.getProposalModeLabel(proposal)}
              style={tw`text-titlePrimary text-xs text-black mx-2.5 font-geistMedium`}
            />
          </Pressable>
        </View>
        <OrbidiText
          text={ProposalUtils.getMainText(proposal?.attachments!)}
          style={tw`font-geistSemiBold text-sm text-darkBackground w-48 mt-1 w-2/3`}
          numberOfLines={1}
        />
      </View>
    </View>
  );
};

export default ThumbnailProposal;
