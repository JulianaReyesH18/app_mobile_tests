import TargetIcon from '@app/common/components/icons/TargetIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';

const DigitalIdentitySection = () => {
  const Sections = [
    {
      tabId: 'business',
      title: t('digitalIdentity.fields.businessInfo.title'),
      color: 'blueScondary',
      icon: 'map-marker',
      iconColor: 'primaryBase',
      iconOpacity: 22,
      isSingleLine: true,
    },
    {
      tabId: 'communication',
      title: t('digitalIdentity.fields.communication.title'),
      color: 'purpleSecondary',
      icon: 'check-decagram',
      iconColor: 'stateFeature',
      iconOpacity: 22,
      isSingleLine: true,
    },
    {
      tabId: 'targetAudience',
      title: t('digitalIdentity.fields.targetAudience.title'),
      color: 'pinkSecondary',
      icon: 'target',
      iconColor: 'stateFeatureSecondary',
      iconOpacity: 100,
      isSingleLine: false,
    },
  ];

  const {navigate} = useNavigation<StackNavigation>();

  const handlePress = (
    tabIndex: 'business' | 'communication' | 'targetAudience',
  ) => {
    navigate(ScreenRouteConstants.DigitalIdentityScreen, {
      tab: tabIndex,
    });
  };

  return (
    <View style={tw`flex-row justify-between gap-2.5`}>
      {Sections.map((section, index) => {
        return (
          <View
            key={index}
            style={tw`flex-1 bg-${section.color} rounded-2 h-25`}>
            <TouchableOpacity
              onPress={() => handlePress(section.tabId as any)}
              style={tw`flex-1 bg-${section.color} rounded-2 h-25 overflow-hidden`}>
              <View
                style={tw`absolute right--6 top-3 bottom-3 opacity-${section.iconOpacity}`}>
                {section.icon === 'target' ? (
                  <TargetIcon
                    color={tw.color(section.iconColor)}
                    width={20}
                    height={20}
                  />
                ) : (
                  <Icon
                    source={section.icon}
                    size={80}
                    color={tw.color(section.iconColor)}
                  />
                )}
              </View>
              <OrbidiText
                text={section.title}
                adjustsFontSizeToFit={section.isSingleLine}
                numberOfLines={section.isSingleLine ? 1 : undefined}
                style={tw`font-geistBold uppercase text-white text-center absolute bottom-4 left-2 right-2 text-xs`}
              />
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
};

export default DigitalIdentitySection;
