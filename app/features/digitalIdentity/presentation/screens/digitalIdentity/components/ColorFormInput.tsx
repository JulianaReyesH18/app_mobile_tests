import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {t} from 'i18next';
import {FlatList, View} from 'react-native';
import tw from 'styles';

const ColorFormInput = ({
  label,
  value,
  onPress,
}: {
  label: string | undefined;
  value: string[] | null;
  onPress?: () => void;
}) => {
  return (
    <View style={tw`mb-4`}>
      <OrbidiTextInput
        disabled
        label={label}
        value={
          value
            ? value.join('; ').toUpperCase()
            : t('digitalIdentity.nonSelected')
        }
        onPressIn={onPress}
      />
      <View style={tw`flex-row gap-2 mt-3`}>
        <FlatList
          data={value}
          scrollEnabled={false}
          numColumns={5}
          ItemSeparatorComponent={() => <View style={tw`h-4`} />}
          renderItem={({item}) => (
            <View style={tw`flex-1 items-center`}>
              <View
                style={[
                  tw`h-9 w-9 rounded-1.5 border border-textInputBorder`,
                  {backgroundColor: item},
                ]}
              />
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default ColorFormInput;
