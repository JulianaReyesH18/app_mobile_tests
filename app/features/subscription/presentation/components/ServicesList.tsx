import {widthWithPadding} from '@app/common/constants/deviceConstants';
import React, {useEffect} from 'react';
import {View} from 'react-native';
import tw from 'styles';

import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useLoadingStore} from '@app/common/stores/loadingStore';
import LinkinUtils from '@app/common/utils/LinkinUtils';
import Section from '@app/features/subscription/presentation/components/Section';
import {useTranslation} from 'react-i18next';
import useSubscriptionDetails from '../hooks/useSubscriptionDetails';

function ServicesList({
  actionComponent,
}: {
  readonly actionComponent?: React.ReactNode | null;
}) {
  const {trackEvent} = useEventTrack();
  const {t} = useTranslation();
  const {data, isLoading} = useSubscriptionDetails();
  const {setLoading} = useLoadingStore();

  const handleOnPressItem = (itemIdentifier: string) => {
    trackEvent('services.dropdownClick', {itemName: itemIdentifier});
  };

  useEffect(() => {
    if (isLoading) {
      setLoading(true, t('common.loading'));
    }
    return () => {
      setLoading(false, undefined);
    };
  }, [isLoading]);

  return (
    <>
      {data && (
        <View style={tw`w-[${widthWithPadding}px] mx-auto mb-8`}>
          <Section
            title={t('yourServices.section.includedInPlan')}
            services={data.services.services}
            onPressItem={handleOnPressItem}
          />
          <Section
            title={t('yourServices.section.accelerateYourOnlinePresence')}
            services={data.services.add_ons}
            onPressItem={handleOnPressItem}
            button={{
              text: t('yourServices.section.button.requestActivation'),
              action: name => {
                trackEvent('services.addonRequest', {addonName: name});
                LinkinUtils.openAgentWhatsappChatCustom(
                  data.support_number,
                  t('yourServices.section.button.messageDefaultOpenWhatsApp') +
                    ' ' +
                    name,
                );
              },
            }}
          />
          <Section
            title={t('yourServices.section.support')}
            services={data.services.support}
          />
          {actionComponent && <View style={tw`mt-3`}>{actionComponent}</View>}
        </View>
      )}
    </>
  );
}

export default ServicesList;
