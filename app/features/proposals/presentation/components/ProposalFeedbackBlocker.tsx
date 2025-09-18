import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Icon, Button} from 'react-native-paper';
import tw from 'styles';

type ProposalFeedbackBlockerProps = {
  feedbackLimit: number;
};

export default function ProposalFeedbackBlocker({
  feedbackLimit,
}: Readonly<ProposalFeedbackBlockerProps>) {
  const {t} = useTranslation();

  return (
    <View
      style={tw`border-solid rounded-md border-[1px] border-lightGrayBorderColor flex items-center justify-center h-35 bg-white`}>
      <Icon
        source={'emoticon-sad-outline'}
        size={20}
        color={tw.color('gray')}
      />
      <OrbidiText
        style={tw`text-center text-xs w-[70%] my-4`}
        text={t('proposals.changeProposal.feedback.limitReached', {
          count: feedbackLimit,
        })}
      />
      <Button
        textColor="black"
        icon="plus"
        contentStyle={{flexDirection: 'row-reverse'}}>
        <OrbidiText
          text={t('proposals.changeProposal.feedback.buyMore')}
          style={tw`font-medium text-xs `}
        />
      </Button>
    </View>
  );
}
