import OrbidiText from '@app/common/components/OrbidiText';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {t} from 'i18next';
import {View} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {Icon} from 'react-native-paper';
import tw from 'styles';

const MultiSelectFormInput = ({
  label,
  value,
  onPress,
}: {
  label: string | undefined;
  value: string[] | null;
  onPress?: () => void;
}) => {
  value?.sort((a, b) => a.length - b.length);

  return (
    <View style={tw`mb-4`}>
      <OrbidiTextInput
        disabled
        label={label}
        editable={false}
        value={`${value?.length ?? 0} ${t('digitalIdentity.selectedItems')}`}
        endChild={
          <View style={tw`justify-center gap--2 mr-3`}>
            <Icon
              source="chevron-up"
              size={20}
              color={tw.color('fgDisabled')}
            />
            <Icon
              source="chevron-down"
              size={20}
              color={tw.color('fgDisabled')}
            />
          </View>
        }
        onPressIn={onPress}
      />
      {!!value && (
        <FlatList
          data={value}
          horizontal
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={tw`w-2`} />}
          keyExtractor={item => item}
          renderItem={({item}) => (
            <View
              key={item}
              style={tw`my-2 flex-row items-center bg-inactive-background rounded py-1 px-2`}>
              <OrbidiText
                style={tw`text-xs font-geistRegular text-textSub`}
                text={item}
              />
            </View>
          )}
        />
      )}
    </View>
  );
};

export default MultiSelectFormInput;
