import AppBar from '@app/common/components/AppBar';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {container, TYPES} from '@app/common/inversify.config';
import {StackNavigation} from '@app/common/navigation/types';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import GetProposalScheduleUseCase from '@app/features/proposals/domain/use_cases/getProposalsScheduleUseCase';
import ProposalCalendar from '@app/features/proposals/presentation/components/ProposalCalendar/ProposalCalendar';
import {useProposalScheduleStore} from '@app/features/proposals/presentation/stores/proposalScheduleStore';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {endOfMonth, startOfMonth} from 'date-fns';
import {useCallback, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {SafeAreaView, View} from 'react-native';
import {DateData} from 'react-native-calendars';
import tw from 'styles';
import {ScheduleBottomSheet} from './ScheduleScreen/components/ScheduleBottomSheet';
import {ScheduleBottomSheetContent} from './ScheduleScreen/components/ScheduleBottomSheetContent';
import CalendarIcon from '@app/common/components/icons/CalendarIcon';
import {getSelectedDaySchedule} from '@app/common/utils/CalendarUtils';

const getScheduleUseCase = container.get<GetProposalScheduleUseCase>(
  TYPES.GetProposalScheduleUseCase,
);

export default function ScheduleScreen() {
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const {navigate} = useNavigation<StackNavigation>();
  const {t} = useTranslation();
  const {goBack} = useNavigation<StackNavigation>();
  const {
    setSchedule,
    scheduleRange,
    setScheduleRange,
    selectedDate,
    groupedSchedule,
    setSelectedDate,
  } = useProposalScheduleStore();

  const {selectedAccount} = useSelectedAccount();

  useFocusEffect(
    useCallback(() => {
      if (selectedDate) {
        bottomSheetRef.current?.present();
      }
    }, [selectedDate]),
  );

  const {isLoading} = useQuery({
    initialData: keepPreviousData,
    queryKey: [
      'scheduleProposals',
      {
        accountUuid: selectedAccount?.uuid,
        startDate: scheduleRange[0],
        endDate: scheduleRange[1],
      },
    ],
    enabled: !!selectedAccount?.uuid,
    queryFn: async () => {
      if (selectedAccount?.uuid) {
        const proposalsSchedule = await getScheduleUseCase.execute({
          accountUuid: selectedAccount.uuid,
          startDate: scheduleRange[0],
          endDate: scheduleRange[1],
        });

        if (proposalsSchedule.data) {
          setSchedule(proposalsSchedule.data);
        }

        return proposalsSchedule;
      }
    },
  });

  const handleMonthChange = (month: DateData) => {
    const startDate = startOfMonth(new Date(month.dateString));
    const endDate = endOfMonth(new Date(month.dateString));

    setScheduleRange([startDate, endDate]);
  };

  const selectedDaySchedule = selectedDate
    ? getSelectedDaySchedule(selectedDate, groupedSchedule)
    : [];

  const handleProposalPress = (proposalUuid: string) => {
    bottomSheetRef.current?.close();
    navigate(ScreenRouteConstants.ScheduleProposalPreviewScreen, {
      proposalUuid: proposalUuid,
    });
  };

  const handleCloseBottomSheet = () => {
    setSelectedDate(null);
    bottomSheetRef.current?.close();
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      <AppBar
        title={t('proposalsSchedule.title')}
        backgroundColor="white"
        containerStyle={tw`pb-3`}
        actionComponent={<CalendarIcon />}
        titleWeight="geistSemiBold"
        onGoBack={() => {
          handleCloseBottomSheet();
          goBack();
        }}
      />
      <View
        style={tw`flex-1 bg-calendar-background rounded-t-10 overflow-hidden pt-6`}>
        <ProposalCalendar
          isLoading={isLoading}
          onDayPress={() => {
            bottomSheetRef.current?.present();
          }}
          onMonthChange={handleMonthChange}
        />
      </View>

      <ScheduleBottomSheet
        bottomSheetModalRef={bottomSheetRef}
        proposalsCount={selectedDaySchedule.length}>
        {selectedDate ? (
          <ScheduleBottomSheetContent
            date={new Date(selectedDate)}
            proposals={selectedDaySchedule}
            onClose={handleCloseBottomSheet}
            onProposalPress={handleProposalPress}
          />
        ) : null}
      </ScheduleBottomSheet>
    </SafeAreaView>
  );
}
