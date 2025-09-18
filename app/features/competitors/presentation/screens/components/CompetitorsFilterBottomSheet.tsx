import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import AnalyticsIcon from '@app/common/components/icons/AnalyticsIcon';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import FilterIcon from '@app/common/components/icons/FilterIcon';
import HalfStarIcon from '@app/common/components/icons/HalfStarIcon';
import MedalIcon from '@app/common/components/icons/MedalIcon';
import MenuButton from '@app/features/home/presentation/components/MenuButton';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Divider} from 'react-native-paper';
import tw from 'styles';
import {ScoringMetricType} from '@app/features/competitors/domain/entities/historicalScoringRequestParams';
import {useHistoricalScoringStore} from '@app/features/competitors/presentation/stores/useHistoricalScoringStore';
import SafePressable from '@app/common/components/SafePressable';

interface CompetitorsFilterBottomSheetProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal>;
}

export default function CompetitorsFilterBottomSheet({
  bottomSheetModalRef,
}: CompetitorsFilterBottomSheetProps) {
  const {t} = useTranslation();
  const {metric, setMetric} = useHistoricalScoringStore();
  const [selectedMetric, setSelectedMetric] = useState(metric);
  const snapPoints = useMemo(() => ['30%', '40%'], []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        onPress={() => {
          setSelectedMetric(metric);
        }}
        disappearsOnIndex={-1}
        appearsOnIndex={1}
        opacity={0.8}
        snapPoints={snapPoints}
      />
    ),
    [],
  );

  const handleCloseBottomSheet = () => {
    bottomSheetModalRef.current?.close();
    setSelectedMetric(metric);
  };

  const handleConfirmFilter = () => {
    setMetric(selectedMetric);
    bottomSheetModalRef.current?.close();
  };

  const FILTER_OPTIONS: {
    label: string;
    icon: JSX.Element;
    value: ScoringMetricType;
  }[] = [
    {
      label: t('competitors.scoringType.evolution'),
      icon: (
        <AnalyticsIcon width={20} height={20} fill={tw.color('textPrimary')} />
      ),
      value: 'evolution',
    },
    {
      label: t('competitors.scoringType.ratings'),
      icon: <MedalIcon />,
      value: 'ratings',
    },
    {
      label: t('competitors.scoringType.scoring'),
      icon: (
        <HalfStarIcon width={20} height={20} fill={tw.color('textPrimary')} />
      ),
      value: 'scoring',
    },
  ];

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      handleComponent={null}>
      {_ => (
        <BottomSheetView>
          <>
            <View
              style={tw`flex flex-row items-center justify-between py-5 px-8 `}>
              <FilterIcon fill={tw.color('black')} width={24} height={24} />

              <OrbidiText
                text={t('competitors.filters.title')}
                style={tw`ml-2 text-5 font-geistMedium text-textPrimary leading-8 mr-auto`}
              />
              <SafePressable
                style={tw`items-center justify-center`}
                onPress={handleCloseBottomSheet}>
                <CloseIcon fill={tw.color('black')} width={24} height={24} />
              </SafePressable>
            </View>
            <Divider />
            <View
              style={tw`py-6.5 flex flex-row flex-wrap items-start justify-left gap-y-6`}>
              {FILTER_OPTIONS.map((option, i) => {
                return (
                  <MenuButton
                    key={`menu-option-${i}`}
                    icon={option.icon}
                    label={option.label}
                    isSelected={selectedMetric === option.value}
                    onPress={() => setSelectedMetric(option.value)}
                  />
                );
              })}
            </View>

            <View style={tw`px-6 pt-4 pb-9`}>
              <PrimaryButton
                text={t('competitors.filters.confirmButton')}
                onPress={handleConfirmFilter}
                containerStyle={tw`mb-3`}
              />
            </View>
          </>
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
}
