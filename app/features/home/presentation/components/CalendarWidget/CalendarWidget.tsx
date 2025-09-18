import OrbidiText from '@app/common/components/OrbidiText';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import useProposalsSchedule from '../../hooks/useProposalsSchedule';
import {useTranslation} from 'react-i18next';
import SkeletonCalendarWidget from './SkeletonCalendarWidget';
import tw from 'styles';
import {useNavigation} from '@react-navigation/native';
import {
  AppTabNavigation,
  AppTabRouteConstants,
} from '@app/common/navigation/app_tab_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';

interface DayProps {
  dayLetter: string;
  dayNumber: number;
  proposals: number;
  isCurrentDay: boolean;
  isPastDay: boolean;
}

interface WeekProps {
  days: DayProps[];
}

const DayCardStyles = {
  currentDay: {
    weekdayContainer: 'bg-calendar-today',
    countContainer: 'bg-black',
  },
  pastDay: {
    weekdayContainer: 'bg-secondaryGray',
    countContainer: 'bg-tertiaryGray',
  },
  futureDay: {
    weekdayContainer: 'bg-secondaryGray',
    countContainer: 'bg-black',
  },
};

const Day = ({
  dayLetter,
  dayNumber,
  proposals,
  isCurrentDay,
  isPastDay,
}: DayProps) => {
  const getDayItemStyle = () => {
    if (isCurrentDay) {
      return DayCardStyles.currentDay;
    }
    if (isPastDay) {
      return DayCardStyles.pastDay;
    }
    return DayCardStyles.futureDay;
  };

  const dayItemStyle = getDayItemStyle();
  return (
    <View
      style={tw`items-center rounded-xl flex-1 mx-1.5 px-1 pb-1.5 h-22 ${dayItemStyle.weekdayContainer}`}>
      <OrbidiText
        text={`${dayLetter}`}
        style={tw`text-base font-geistMedium`}
      />
      <View style={tw`items-center bg-white rounded-lg py-2 w-full`}>
        <OrbidiText
          text={`${dayNumber}`}
          style={tw`text-base font-geistMedium`}
        />
        <View
          style={tw`${
            proposals > 0 ? dayItemStyle.countContainer : ''
          } rounded-3xl w-6 h-4 items-center justify-center overflow-hidden`}>
          {proposals > 0 && (
            <OrbidiText
              text={`${proposals}`}
              style={tw`text-xs font-geistSemiBold text-white`}
            />
          )}
        </View>
      </View>
    </View>
  );
};

const Week = ({days}: WeekProps) => {
  return (
    <View style={tw`flex-row justify-around`}>
      {days.map((day, index) => (
        <Day key={index} {...day} />
      ))}
    </View>
  );
};

const CalendarWidget = () => {
  const {navigate} = useNavigation<AppTabNavigation & StackNavigation>();
  const {widgetData, isLoading, isError} = useProposalsSchedule();
  const {t} = useTranslation();

  const handlePress = () => {
    navigate(AppTabRouteConstants.Schedule);
  };

  if (isLoading)
    return (
      <View
        style={tw`flex-col justify-around p-2 bg-white rounded-2xl shadow-md`}>
        <SkeletonCalendarWidget />
      </View>
    );

  if (isError) return null;

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={tw`flex-col justify-around p-2 bg-white rounded-2xl shadow-md`}>
      {isLoading || !widgetData ? (
        <SkeletonCalendarWidget />
      ) : (
        <View>
          <OrbidiText
            text={t('proposalsSchedule.widget.title')}
            style={tw`text-base font-geistSemiBold ml-1 mb-2`}
          />
          <Week days={widgetData} />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CalendarWidget;
