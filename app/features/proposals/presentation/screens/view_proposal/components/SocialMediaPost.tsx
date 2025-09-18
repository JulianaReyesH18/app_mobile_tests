import React from 'react';
import {View, Image, ViewStyle, StyleProp} from 'react-native';
import {Icon, IconButton} from 'react-native-paper';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import {ORBIDI_ISOTYTPE_URL} from '@app/common/constants/appConstants';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import SendMessageIconOutline from '@app/common/components/icons/SendMessageIconOutline';
import {ScrollView} from 'react-native-gesture-handler';
import {t} from 'i18next';
import BoosterChip from '@app/common/components/BoosterChip';

type SocialMediaPostMainProps = {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

type SocialMediaPostHeaderProps = {
  foregroundColor?: string;
  showCloseButton?: boolean;
  showTime?: boolean;
  showPremiumTag?: boolean;
};

export function SocialMediaPost({
  children,
  style,
}: Readonly<SocialMediaPostMainProps>) {
  return (
    <ScrollView
      contentContainerStyle={[
        tw`rounded-4 border border-lightGrayBorderColor bg-white pt-2 justify-start`,
        style,
      ]}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

const SocialMediaPostHeader = ({
  foregroundColor = 'black',
  showCloseButton,
  showTime,
  showPremiumTag,
}: SocialMediaPostHeaderProps) => {
  const {user} = useUserStore();
  const {selectedAccountUuid} = useAccountStore();
  const userCompanies = user?.accounts || [];
  const selectedUserCompany = userCompanies.find(
    company => company.uuid === selectedAccountUuid,
  );

  return (
    <View style={tw`flex-row items-center justify-between mx-3`}>
      <Image
        style={tw`w-30px h-30px rounded-full`}
        source={{
          uri: selectedUserCompany?.logoUrl || ORBIDI_ISOTYTPE_URL,
        }}
      />

      <OrbidiText
        text={selectedUserCompany?.businessName || ''}
        style={tw`text-sm text-${foregroundColor} font-geistMedium max-w-[80%] ml-2`}
        numberOfLines={1}
      />

      {showTime && (
        <OrbidiText
          text="1h"
          style={tw`text-sm text-${foregroundColor} opacity-50 ml-2`}
        />
      )}
      <View style={tw`flex flex-row ml-auto items-center`}>
        <BoosterChip
          boosterType={'premium'}
          color={'light'}
          isActive={!!showPremiumTag}
        />
        <IconButton
          icon="dots-horizontal"
          onPress={() => {}}
          iconColor={tw.color(foregroundColor)}
        />
        {showCloseButton && (
          <Icon source="close" size={22} color={tw.color(foregroundColor)} />
        )}
      </View>
    </View>
  );
};

SocialMediaPost.Header = SocialMediaPostHeader;

SocialMediaPost.Body = ({children}: Readonly<{children?: React.ReactNode}>) => {
  const cardHeight = widthWithPadding * 1.05;
  return <View style={tw`h-${cardHeight}px relative`}>{children}</View>;
};

SocialMediaPost.Footer = ({
  children,
}: Readonly<{children?: React.ReactNode}>) => {
  const iconColor = tw.color('titlePrimary');
  return (
    <View style={tw`flex-col justify-center my-4`}>
      <View style={tw`flex-row justify-between items-center mx-1.75`}>
        <View style={tw`flex-row items-center`}>
          <IconButton
            icon="heart-outline"
            size={24}
            onPress={() => {}}
            style={tw`m-0 p-0`}
            iconColor={iconColor}
          />
          <IconButton
            icon="comment-outline"
            size={24}
            onPress={() => {}}
            style={tw`m-0`}
            iconColor={iconColor}
          />
          <View style={tw`mx-2 pb-0.5`}>
            <SendMessageIconOutline color={iconColor} />
          </View>
        </View>
        <IconButton
          icon="bookmark-outline"
          size={24}
          onPress={() => {}}
          style={tw`m-0`}
        />
      </View>
      <View style={tw`mx-3.75`}>
        <View style={tw`flex-row relative`}>
          <View
            style={[
              tw`flex-row items-center w-1/6 h-6 relative `,
              {alignSelf: 'flex-start'},
            ]}>
            {[1, 2, 3].map((id, idx) => {
              return (
                <Image
                  source={{uri: `https://i.pravatar.cc/300?img=${id}`}}
                  width={22}
                  height={22}
                  style={tw`rounded-full border-2 border-white absolute left-${
                    idx * 3
                  }`}
                  key={`avatarId-${id}`}
                />
              );
            })}
          </View>
          <View style={tw`flex-row text-center justify-center items-center`}>
            <OrbidiText
              text={
                t('proposals.viewProposal.uploadImage.previewCardLike').split(
                  '|',
                )[0]
              }
              style={tw`text-xs text-titlePrimary`}
            />
            <OrbidiText
              text={
                t('proposals.viewProposal.uploadImage.previewCardLike').split(
                  '|',
                )[1]
              }
              style={tw`text-xs text-titlePrimary font-geistMedium`}
            />
          </View>
        </View>
        <View style={tw`mt-1`}>{children}</View>
      </View>
    </View>
  );
};
