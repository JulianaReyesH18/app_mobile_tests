import OrbidiText from '@app/common/components/OrbidiText';
import {t} from 'i18next';
import {FlatList, Text, View} from 'react-native';
import tw from 'styles';

const EmojiFormInput = ({
  label,
  value,
}: {
  label: string | undefined;
  value: string[] | null;
}) => {
  return (
    <View style={tw`mb-4`}>
      <OrbidiText
        text={label}
        style={tw`text-3.5 font-geistMedium leading-5`}
      />
      <View style={tw`flex-row gap-2`}>
        {value ? (
          <FlatList
            data={value}
            scrollEnabled={false}
            numColumns={5}
            renderItem={({item}) => (
              <View style={tw`flex-1 items-center mt-4.5`}>
                <Text style={tw`text-8`}>{item}</Text>
              </View>
            )}
          />
        ) : (
          <OrbidiText
            text={t('digitalIdentity.none')}
            style={tw`text-textSub mt-4.5`}
          />
        )}
      </View>
    </View>
  );
};

export default EmojiFormInput;
