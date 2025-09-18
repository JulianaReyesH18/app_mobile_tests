import {View, TouchableOpacity} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import {ActionsSectionType} from '@app/features/digitalAssets/domain/entities';

interface ActionsSectionProps {
  section: ActionsSectionType;
}

export default function ActionsSection({section}: ActionsSectionProps) {
  const actions = section.actions;

  return (
    <View style={tw`bg-white rounded-3 p-4`}>
      <OrbidiText
        text={section.title.main}
        style={tw`text-lg font-geistMedium text-textPrimary mb-4`}
      />

      <View style={tw`gap-3`}>
        {actions.map((action, index) => (
          <TouchableOpacity
            key={`action-${index}`}
            style={tw`bg-white border border-digitalAssets-status-text rounded-md py-3.5 items-center`}
            onPress={() => {}}
            activeOpacity={0.8}>
            <OrbidiText
              text={action.text}
              style={tw`text-base font-geistMedium text-digitalAssets-status-text `}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
