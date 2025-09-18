import {BottomSheetModal} from '@gorhom/bottom-sheet';
import React, {useMemo} from 'react';

interface ScheduleBottomSheetProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal>;
  children?: React.ReactNode;
  proposalsCount?: number;
}

export const ScheduleBottomSheet = ({
  bottomSheetModalRef,
  children,
  proposalsCount,
}: ScheduleBottomSheetProps) => {
  const snapPoints = useMemo(() => {
    const isEmpty = proposalsCount === 0;
    const isSingle = proposalsCount === 1;

    if (isEmpty || isSingle) {
      return ['30%'];
    }

    return ['30%', '50%', '90%'];
  }, [proposalsCount]);

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      snapPoints={snapPoints}
      enableDynamicSizing={false}
      enableDismissOnClose={true}
      backdropComponent={null}
      handleComponent={null}>
      {children}
    </BottomSheetModal>
  );
};
