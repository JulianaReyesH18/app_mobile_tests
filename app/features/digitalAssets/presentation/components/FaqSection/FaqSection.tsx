import {View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import FaqItem from './FaqItem';
import {FaqsSectionType} from '../../../domain/entities';

interface FaqSectionProps {
  section: FaqsSectionType;
}

export default function FaqSection({section}: FaqSectionProps) {
  const faqItems = section.data;
  const handleFaqPress = (question: string, index: number) => {
    console.log(`FAQ item ${index + 1} pressed: ${question}`);
  };

  return (
    <View style={tw`pb-4`}>
      <View style={tw`bg-white rounded-3 p-4`}>
        <OrbidiText
          text={section.title.main}
          style={tw`text-lg font-geistMedium text-textPrimary mb-4`}
        />
        <View style={tw`h-px bg-lightGrayBackgroundAlt`} />

        {faqItems.map((question, index) => (
          <FaqItem
            key={index}
            question={question}
            onPress={() => handleFaqPress(question, index)}
            isLast={index === faqItems.length - 1}
          />
        ))}
      </View>
    </View>
  );
}
