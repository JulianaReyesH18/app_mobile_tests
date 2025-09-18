import React from 'react';
import {useTranslation} from 'react-i18next';
import {Image, SafeAreaView, ScrollView, View} from 'react-native';
import {Divider} from 'react-native-paper';
import tw from 'styles';
import AppBar from '@app/common/components/AppBar';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import PickDateCalendar from '@app/features/proposals/presentation/screens/select_date_time/components/PickDateCalendar';
import PublicationDateDescriptionText from '@app/features/proposals/presentation/screens/select_date_time/components/PublicationDateDescriptionText';
import SelectButton from '@app/features/proposals/presentation/screens/select_date_time/components/SelectButton.tsx';
import SelectPublicationTime from '@app/features/proposals/presentation/screens/select_date_time/components/SelectPublicationTime.tsx';
import ProposalUtils from '@app/common/utils/ProposalUtils';

export const SelectDateTimeScreen: React.FC = () => {
  const {currentProposal} = useProposalsStore();
  const {t} = useTranslation();
  const image = ProposalUtils.getMainImage(currentProposal?.attachments!);

  return (
    <SafeAreaView style={tw`flex-1`}>
      <AppBar
        prefixComponent={
          <Image
            source={{uri: image}}
            style={tw`w-32px h-32px rounded-6px`}
            resizeMode="cover"
          />
        }
        title={t('proposals.updatePublishDate.publicationDate')}
      />
      <ScrollView style={tw`w-full`} showsVerticalScrollIndicator={false}>
        <View style={tw`p-4`}>
          <PublicationDateDescriptionText />
          <View style={tw`rounded-10px shadow-md py-14px bg-white mt-8 flex-1`}>
            <PickDateCalendar />
            <Divider style={tw`my-2`} />
            <SelectPublicationTime />
            <View style={tw`mt-2`} />
            <SelectButton />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SelectDateTimeScreen;
