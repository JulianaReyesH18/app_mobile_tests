import React from 'react';
import {useTranslation} from 'react-i18next';
import {Text, TouchableOpacity, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import tw from 'styles';

const ResponseGeneratedIAOptions = ({
  ai_response_proposal,
  handlePressOption,
  valueOptionIA,
}: {
  ai_response_proposal: string[];
  handlePressOption: (index: number, text: string) => void;
  valueOptionIA:
    | {
        index: number;
        text: string;
      }
    | undefined;
}) => {
  const {t} = useTranslation();

  if (!ai_response_proposal.length) return null;

  return (
    <View style={tw`pl-6 bg-background`}>
      <View>
        <Text style={tw`text-3 pt-2 font-geistMedium text-darkBackground`}>
          {t('inbox.autoResponse')}
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={tw`py-4.5`}>
        {ai_response_proposal.map((item, index) => {
          return (
            <TouchableOpacity
              key={index + '-' + item}
              onPress={() => handlePressOption(index, item)}
              style={tw`bg-white rounded-1.5 mr-2 mb-1 w-47 p-2.5 border-lightGrayBorderColor border border-tagNeutralBorder border-t-0 border-l-0 border-r-2 border-b-2
              ${valueOptionIA?.index === index ? 'bg-black' : ''}
              `}>
              <Text
                style={tw`text-3 font-geistRegular leading-4
                  ${
                    valueOptionIA?.index === index
                      ? 'text-white'
                      : 'text-textSoft'
                  }
                  `}
                numberOfLines={2}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export {ResponseGeneratedIAOptions};
