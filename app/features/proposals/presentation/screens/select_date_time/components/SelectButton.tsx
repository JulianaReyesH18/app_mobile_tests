import PrimaryButton from '@app/common/components/PrimaryButton';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {StackNavigation} from '@app/common/navigation/types';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import EventUtils from '@app/common/utils/EventUtils';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import useProposalMutations from '../../../hooks/useProposalMutations';
import {useProposalsStore} from '../../../stores/proposalStore';
import {useUpdateDateTimeStore} from '../../../stores/updateDateTimeStore';
import {useQueryClient} from '@tanstack/react-query';

export const SelectButton: React.FC = () => {
  const {t} = useTranslation();
  const queryClient = useQueryClient();
  const {configureProposalMutation} = useProposalMutations();
  const {currentProposal, setCurrentProposal} = useProposalsStore();
  const {selectedDateTime, isValidDateTime} = useUpdateDateTimeStore();
  const {showAlert} = userGlobalAlertStore();
  const {trackEvent} = useEventTrack();
  const navigation = useNavigation<StackNavigation>();

  const proposalUuid = currentProposal?.uuid;

  const enableButton = isValidDateTime;

  return (
    <View style={tw`px-3.5`}>
      <PrimaryButton
        loading={configureProposalMutation.isPending}
        text={t('common.select')}
        disabled={!enableButton}
        onPress={() => {
          if (!proposalUuid) {
            return;
          }

          configureProposalMutation.mutate(
            {
              proposalUuid: proposalUuid,
              releaseDate: selectedDateTime.toISOString(),
            },
            {
              onSuccess: _data => {
                queryClient.invalidateQueries({
                  queryKey: ['scheduleProposals'],
                });
                trackEvent(
                  'proposals.publicationTimeSuccessfulChange',
                  EventUtils.buildEventProperties(currentProposal),
                );
                showAlert({
                  message: t('proposals.updatePublishDate.successNotification'),
                  type: 'success',
                });

                setCurrentProposal({
                  ...currentProposal!,
                  release_date: selectedDateTime.toISOString(),
                });

                navigation.goBack();
              },
              onError: () => {
                showAlert({
                  message: t('proposals.updatePublishDate.errorNotification'),
                  type: 'error',
                });
              },
            },
          );
        }}
      />
    </View>
  );
};

export default SelectButton;
