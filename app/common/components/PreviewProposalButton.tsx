import OrbidiText from '@app/common/components/OrbidiText';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import ProposalScreenRouteConstants, {
  ProposalStackNavigation,
} from '../navigation/proposal_stack_navigator/types';
import {StackNavigation} from '../navigation/types';
import {TouchableOpacity} from 'react-native-gesture-handler';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';

type PreviewProposalButtonProps = {
  route: ScreenRouteConstants | ProposalScreenRouteConstants;
  nestedScreen?: ProposalScreenRouteConstants;
};

const PreviewProposalButton = ({
  route,
  nestedScreen,
}: PreviewProposalButtonProps) => {
  const {t} = useTranslation();
  const navigation = useNavigation<ProposalStackNavigation & StackNavigation>();

  return (
    <TouchableOpacity
      style={[
        tw`flex flex-row justify-center items-center border border-lightGrayBorderColor bg-lightGrayBackgroundColor rounded-md px-2 py-1`,
      ]}
      onPress={() => {
        navigation.navigate(route as any, {screen: nestedScreen});
      }}>
      <Icon
        source="cellphone-play"
        size={14}
        color={tw.color('titlePrimary')}
      />
      <OrbidiText
        text={t('proposals.changeProposal.preview')}
        style={tw`text-xs text-titlePrimary font-geistMedium ml-1`}
      />
    </TouchableOpacity>
  );
};

export default PreviewProposalButton;
