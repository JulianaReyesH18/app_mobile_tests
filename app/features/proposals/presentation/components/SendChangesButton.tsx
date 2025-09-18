import ChangesIcon from '@app/common/components/icons/ChangesIcon';
import ConfirmChangesBottomSheet from '@app/features/proposals/presentation/components/ConfirmChangesBottomSheet';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {t} from 'i18next';
import {useRef} from 'react';
import tw from 'styles';
import {Button} from 'react-native-paper';

interface SendChangesButtonProps {
  onSendRequest: () => void;
  disabled: boolean;
}

export default function SendChangesButton({
  onSendRequest,
  disabled,
}: Readonly<SendChangesButtonProps>) {
  const confirmChangesSheetRef = useRef<BottomSheetModal>(null);

  const handleAskConfirmation = () => {
    confirmChangesSheetRef.current?.present();
  };

  return (
    <>
      <Button
        mode="contained"
        onPress={() => handleAskConfirmation()}
        style={[
          tw`rounded-full ${disabled ? '' : 'bg-darkBackground'} py-1 px-2`,
        ]}
        labelStyle={tw`text-4 leading-5 font-geistMedium`}
        disabled={disabled}
        icon={() => (
          <ChangesIcon
            fill={tw.color(disabled ? 'textSoft' : 'white')}
            width={20}
            height={20}
          />
        )}>
        {t('proposals.changeProposal.sendRequestButton')}
      </Button>
      <ConfirmChangesBottomSheet
        bottomSheetRef={confirmChangesSheetRef}
        onConfirm={onSendRequest}
      />
    </>
  );
}
