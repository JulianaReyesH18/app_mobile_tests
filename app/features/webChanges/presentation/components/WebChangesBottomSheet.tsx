import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import LockIcon from '@app/common/components/icons/LockIcon';
import ChangesIcon from '@app/common/components/icons/ChangesIcon';
import WebChangesBottomSheetActions from './WebChangesBottomSheetActions';
import tw from 'styles';
import WebChangesBottomSheetContent from './WebChangesBottomSheetContent';
import WebChangesBottomSheetHeader from './WebChangesBottomSheetHeader';

interface WebChangesBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
  onConfirm: () => void;
  onCancel: () => void;
  hasAccess: boolean;
}

export default function WebChangesBottomSheet({
  bottomSheetRef,
  onConfirm,
  onCancel,
  hasAccess,
}: Readonly<WebChangesBottomSheetProps>) {
  const {t} = useTranslation();

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={2}
        opacity={0.8}
      />
    ),
    [],
  );

  const handleCloseBottomSheet = () => {
    bottomSheetRef.current?.close();
    onCancel();
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      handleComponent={null}>
      <BottomSheetView>
        <WebChangesBottomSheetHeader
          title={
            hasAccess
              ? t('webChanges.bottomSheet.title')
              : t('webChanges.bottomSheet.needsAdvancedPlan.title')
          }
          icon={
            hasAccess ? (
              <ChangesIcon width={20} height={20} fill={tw.color('black')} />
            ) : (
              <LockIcon />
            )
          }
          onClose={handleCloseBottomSheet}
        />
        <WebChangesBottomSheetContent />
        <WebChangesBottomSheetActions
          primaryButtonText={
            hasAccess
              ? t('webChanges.bottomSheet.requestButton')
              : t('webChanges.bottomSheet.needsAdvancedPlan.requestInfo')
          }
          onPrimaryPress={onConfirm}
          onCancel={handleCloseBottomSheet}
          primaryButtonStyle={!hasAccess ? tw`mt-12` : undefined}
        />
      </BottomSheetView>
    </BottomSheetModal>
  );
}
