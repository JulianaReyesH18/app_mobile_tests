import 'react-native-calendars';

declare module 'react-native-calendars' {
  interface CalendarListProps
    extends CalendarProps,
      Omit<FlatListProps<any>, 'data' | 'renderItem'> {
    theme: Theme & {
      'stylesheet.calendar.header': object;
    };
    pastScrollRange?: number;
    futureScrollRange?: number;
    calendarWidth?: number;
    calendarHeight?: number;
    calendarStyle?: ViewStyle;
    staticHeader?: boolean;
    showScrollIndicator?: boolean;
    animateScroll?: boolean;
  }
}
