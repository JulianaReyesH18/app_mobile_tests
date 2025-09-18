import React from 'react';
import {View} from 'react-native';
import BriefSummaryHomeBanner from '@app/features/brief/presentation/components/BriefSummaryHomeBanner';
import tw from 'styles';
import {DigitalIdentitySectionTitle} from '../components/DigitalIdentitySectionTitle';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import HomePersonalAgentCard from '../components/HomePersonalAgentCard';
import useSupportAgent from '@app/common/hooks/useSupportAgent';

const HomeBriefOnboarding = () => {
  const {selectedAccount} = useSelectedAccount();
  const hasKdProduct = selectedAccount?.hasKdProduct;
  const hasSubscription = selectedAccount?.hasActiveSub;
  const hasKdOrSubscription = hasKdProduct || hasSubscription;
  const {supportAgent} = useSupportAgent();

  return (
    <View style={tw`flex-1 android:pb-2 pt-2`}>
      <View style={tw`items-center`}>
        <DigitalIdentitySectionTitle />
        <BriefSummaryHomeBanner />
        {hasKdOrSubscription && (
          <HomePersonalAgentCard personalAgent={supportAgent} />
        )}
      </View>
    </View>
  );
};
export default HomeBriefOnboarding;
