import AppBar from '@app/common/components/AppBar';
import OrbidiText from '@app/common/components/OrbidiText';
import {DigitalIdentityStackParamList} from '@app/common/navigation/digital_identity_navigator/types';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {DigitalIdentityFormInput} from '@app/features/digitalIdentity/domain/entities/digitalIdentityFormInput';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import React, {useEffect} from 'react';
import {SafeAreaView, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import tw from 'styles';
import useDigitalIdentity from '../../hooks/useDigitalIdentity';
import SegmentedTabControl from './components/SegmentedTabControl';
import TabFormContent from './components/TabFormContent';
import {t} from 'i18next';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';

type DigitalIdentityScreenProps =
  NativeStackScreenProps<DigitalIdentityStackParamList>;

export default function DigitalIdentityScreen(
  props: DigitalIdentityScreenProps,
) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const {selectedAccountUuid} = useAccountStore();
  useTrackPageView('digitalIdentity.screenView');
  const tabs: {
    title: string;
    key: string;
    fields: DigitalIdentityFormInput[];
  }[] = [
    {
      title: t('digitalIdentity.fields.businessInfo.title'),
      key: 'businessInfo',
      fields: [
        {
          id: 'email',
          label: t('digitalIdentity.fields.businessInfo.email'),
          type: 'text',
        },
        {
          id: 'website',
          label: t('digitalIdentity.fields.businessInfo.website'),
          type: 'text',
        },
        {
          id: 'facebook',
          label: t('digitalIdentity.fields.businessInfo.facebook'),
          type: 'text',
        },
        {
          id: 'instagram',
          label: t('digitalIdentity.fields.businessInfo.instagram'),
          type: 'text',
        },
        {
          id: 'phone',
          label: t('digitalIdentity.fields.businessInfo.phone'),
          type: 'text',
        },
        {
          id: 'address',
          label: t('digitalIdentity.fields.businessInfo.address'),
          type: 'text',
        },
        {
          id: 'workingHours',
          label: t('digitalIdentity.fields.businessInfo.workingHours'),
          type: 'text-area',
        },
        {
          id: 'category',
          label: t('digitalIdentity.fields.businessInfo.category'),
          type: 'single-select',
        },
        {
          id: 'productsOrServices',
          label: t('digitalIdentity.fields.businessInfo.productsOrServices'),
          type: 'text',
        },
        {
          id: '',
          label: t('digitalIdentity.fields.businessInfo.strategy'),
          type: 'section-title',
        },
        {
          id: 'objectives',
          label: t('digitalIdentity.fields.businessInfo.objectives'),
          type: 'multi-select',
        },
        {
          id: 'businessContext',
          label: t('digitalIdentity.fields.businessInfo.businessContext'),
          type: 'text-area',
        },
        {
          id: 'importantConsiderations',
          label: t(
            'digitalIdentity.fields.businessInfo.importantConsiderations',
          ),
          type: 'text-area',
        },
      ],
    },
    {
      title: t('digitalIdentity.fields.communication.title'),
      key: 'communication',
      fields: [
        {
          id: 'brandingFiles',
          label: t('digitalIdentity.fields.communication.brandingFiles'),
          type: 'link',
        },
        {
          id: 'tone',
          label: t('digitalIdentity.fields.communication.tone'),
          type: 'multi-select',
        },
        {
          id: 'typography',
          label: t('digitalIdentity.fields.communication.typography'),
          type: 'text',
        },
        {
          id: 'colors',
          label: t('digitalIdentity.fields.communication.colors'),
          type: 'color',
        },
        {
          id: 'contents',
          label: t('digitalIdentity.fields.communication.contents'),
          type: 'multi-select',
        },
        {
          id: 'callToAction',
          label: t('digitalIdentity.fields.communication.callToAction'),
          type: 'text-area',
        },
        {
          id: 'languages',
          label: t('digitalIdentity.fields.communication.languages'),
          type: 'multi-select',
        },
        {
          id: '',
          label: t('digitalIdentity.fields.communication.commentResponse'),
          type: 'section-title',
        },
        {id: 'commentResponse', type: 'comment-response'},
        {
          id: 'favoriteEmojis',
          label: t('digitalIdentity.fields.communication.favoriteEmojis'),
          type: 'emoji',
        },
      ],
    },
    {
      title: t('digitalIdentity.fields.targetAudience.title'),
      key: 'targetAudience',
      fields: [
        {
          id: 'influenceArea',
          label: t('digitalIdentity.fields.targetAudience.influenceArea'),
          type: 'multi-select',
        },
        {
          id: 'ageRanges',
          label: t('digitalIdentity.fields.targetAudience.ageRanges'),
          type: 'multi-select',
        },
        {
          id: 'genders',
          label: t('digitalIdentity.fields.targetAudience.genders'),
          type: 'multi-select',
        },
        {
          id: 'maritalStatuses',
          label: t('digitalIdentity.fields.targetAudience.maritalStatuses'),
          type: 'multi-select',
        },
        {
          id: 'educationalLevels',
          label: t('digitalIdentity.fields.targetAudience.educationalLevels'),
          type: 'multi-select',
        },
        {
          id: 'incomeLevels',
          label: t('digitalIdentity.fields.targetAudience.incomeLevels'),
          type: 'multi-select',
        },
        {
          id: 'occupations',
          label: t('digitalIdentity.fields.targetAudience.occupations'),
          type: 'multi-select',
        },
        {
          id: 'interestsBehaviors',
          label: t('digitalIdentity.fields.targetAudience.interestsBehaviors'),
          type: 'multi-select',
        },
        {
          id: 'sectorIndustry',
          label: t('digitalIdentity.fields.targetAudience.sectorIndustry'),
          type: 'text',
        },
        {
          id: 'customerJourneyCycle',
          label: t(
            'digitalIdentity.fields.targetAudience.customerJourneyCycle',
          ),
          type: 'multi-select',
        },
        {
          id: 'communicationChannels',
          label: t(
            'digitalIdentity.fields.targetAudience.communicationChannels',
          ),
          type: 'multi-select',
        },
        {
          id: 'geographicalBehaviors',
          label: t(
            'digitalIdentity.fields.targetAudience.geographicalBehaviors',
          ),
          type: 'multi-select',
        },
        {
          id: 'devices',
          label: t('digitalIdentity.fields.targetAudience.devices'),
          type: 'multi-select',
        },
        {
          id: 'technologicalKnowledge',
          label: t(
            'digitalIdentity.fields.targetAudience.technologicalKnowledge',
          ),
          type: 'multi-select',
        },
      ],
    },
  ];

  if (!selectedAccountUuid) {
    return null;
  }

  useDigitalIdentity(selectedAccountUuid!);

  useEffect(() => {
    const params = props.route.params as any;

    if (params.tab === 'business') {
      setSelectedIndex(0);
    } else if (params.tab === 'communication') {
      setSelectedIndex(1);
    } else if (params.tab === 'targetAudience') {
      setSelectedIndex(2);
    }
  }, []);

  return (
    <SafeAreaView style={tw`flex-1`}>
      <AppBar />

      <ScrollView>
        <TitleText />
        <View style={tw`h-2`} />
        <SegmentedTabControl
          values={tabs.map(tab => tab.title)}
          selectedIndex={selectedIndex}
          onChange={setSelectedIndex}
        />
        <TabFormContent
          formInputs={tabs[selectedIndex].fields}
          digitalIdentityTab={tabs[selectedIndex].key}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const TitleText = () => {
  return (
    <OrbidiText
      style={tw`text-8 font-geistSemiBold p-4`}
      text="Identidad digital"
    />
  );
};
