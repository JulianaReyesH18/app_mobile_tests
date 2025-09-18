import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import {useUpdateDateTimeStore} from '@app/features/proposals/presentation/stores/updateDateTimeStore.tsx';
import OrbidiText from '@app/common/components/OrbidiText';
import DateTimePicker from '@react-native-community/datetimepicker';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';

export const SelectPublicationTime: React.FC = () => {
  const {t} = useTranslation();
  const [show, setShow] = useState(false);
  const {selectedDateTime, setSelectedTime} = useUpdateDateTimeStore();

  const onChange = (_: any, selectedDate: any) => {
    setShow(false);
    setSelectedTime(selectedDate);
  };

  const timeString = DateTimeUtils.formatDateTime(selectedDateTime, {
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  return (
    <TouchableOpacity onPress={() => setShow(true)}>
      <View style={tw`flex-row items-center p-5`}>
        <Icon source="clock-outline" size={24} />
        <OrbidiText
          text={t('proposals.updatePublishDate.publicationTime')}
          style={tw`text-16px font-500 ml-2`}
        />

        <View style={tw`ml-auto`}>
          {show ? (
            <DateTimePicker
              mode="time"
              value={selectedDateTime}
              is24Hour={true}
              onChange={onChange}
            />
          ) : (
            <View style={tw`flex-row items-center`}>
              <OrbidiText
                text={`${timeString}`}
                style={tw`text-16px font-500 text-primaryBase mr-2`}
              />
              <Icon
                source="chevron-right"
                size={16}
                color={tw.color('textSoft')}
              />
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SelectPublicationTime;
