import React from 'react';
import {useTranslation} from 'react-i18next';
import {Image, Pressable, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Shadow} from 'react-native-shadow-2';
import tw from 'styles';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal.ts';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalUtils from '@app/common/utils/ProposalUtils';
interface ProposalCardImageProps {
  proposal: ProposalEntity;
  containerStyle?: any;
  width?: string;
  height?: string;
}

const ProposalCardImage: React.FC<ProposalCardImageProps> = ({
  proposal,
  containerStyle,
  width = 'h-full',
  height = 'w-full',
}) => {
  const {t} = useTranslation();

  if (!proposal) {
    return null;
  }

  const image = ProposalUtils.getMainImage(proposal.attachments);

  const proposalIconSrc = ProposalUtils.getPlatformIcon(proposal);
  const proposalProductMode = ProposalUtils.formatProductMode(proposal.mode);

  return (
    <View
      style={tw`${containerStyle} ${width} ${height} border-2  border-white  `}>
      <View
        style={[
          tw`absolute flex-row items-center justify-between w-full z-1 px-3.5 pt-2  `,
        ]}>
        <View style={tw`flex items-start w-full`}>
          <View style={tw`flex-row justify-between items-center w-full`}>
            <View style={tw`flex-row`}>
              <Pressable
                style={tw`flex justify-center items-center h-7 rounded-lg bg-tagNeutralBg border border-tagNeutralBorder p-1.5`}
                android_ripple={{color: '#c5c5c5', radius: 20}}
                onPress={() => console.log('Pressed')}>
                <Image
                  source={proposalIconSrc}
                  style={{width: 16, height: 16}}
                />
              </Pressable>
              <Pressable
                style={tw`flex-row justify-center items-center bg-tagNeutralBg h-7 rounded-lg ml-2 w-14 `}
                android_ripple={{color: '#c5c5c5', radius: 27}}
                onPress={() => console.log('Pressed')}>
                <OrbidiText
                  text={proposalProductMode}
                  style={tw`text-titlePrimary font-medium text-sm text-black font-geistMedium `}
                />
              </Pressable>
            </View>
            <View
              style={[
                tw`flex-row items-center justify-center gap-2 rounded-tr-md ml-1 max-w-1/2`,
              ]}>
              <View style={tw`items-end`}>
                <OrbidiText
                  text={`${t([
                    `proposals.itemFrom.${proposal.type}`,
                    'proposals.itemFrom.default',
                  ])}`}
                  style={tw`font-geistRegular tracking-tight text-background text-16px mb--1`}
                />
                <OrbidiText
                  text={`${proposal.responsible.name}`}
                  style={tw`text-background font-medium text-12px font-500`}
                  numberOfLines={2}
                />
              </View>
              <Shadow distance={2} startColor={'#03071214'} offset={[1.5, 1.5]}>
                <Image
                  style={tw`w-32px h-32px m-auto rounded-full bg-white`}
                  source={require('@assets/images/orbidi-isotype.png')}
                  resizeMode="contain"
                />
              </Shadow>
            </View>
          </View>
        </View>
      </View>

      <Image
        source={{
          uri: image,
        }}
        style={tw`w-full h-full rounded-md`}
      />
      <LinearGradient
        colors={['transparent', 'rgba(29, 35, 61, 0.45)']}
        style={tw`absolute inset-0 flex-1 rounded`}
        start={{x: 0, y: -0.8}}
        end={{x: 0, y: 1}}
      />
    </View>
  );
};

export default ProposalCardImage;
