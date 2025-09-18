import OrbidiText from '@app/common/components/OrbidiText';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {
  CommentResponse,
  CommentResponseContent,
} from '@app/features/digitalIdentity/domain/entities/digitalIdentityEntity';
import {t} from 'i18next';
import {Switch, View} from 'react-native';
import {Icon} from 'react-native-paper';
import tw from 'styles';

const CommentResponseFormInput = ({value}: {value: CommentResponse | null}) => {
  if (!value) {
    return (
      <OrbidiText text={'No hay respuestas'} style={tw`text-textSub mb-8`} />
    );
  }

  return (
    <View style={tw`mb-4 `}>
      <CommentResponseItem
        item={value?.positives}
        label={t('digitalIdentity.positives')}
      />
      <View style={tw`h-4`} />
      <CommentResponseItem
        item={value?.neutrals}
        label={t('digitalIdentity.neutrals')}
      />
      <View style={tw`h-4`} />
      <CommentResponseItem
        item={value?.negatives}
        label={t('digitalIdentity.negatives')}
      />
    </View>
  );
};

export default CommentResponseFormInput;

const CommentResponseItem = ({
  item,
  label,
}: {
  item: CommentResponseContent | null;
  label: string;
}) => {
  if (!item) {
    return (
      <OrbidiText
        text={t('digitalIdentity.noResponses')}
        style={tw`text-textSub mb-8`}
      />
    );
  }

  return (
    <View>
      <View style={tw`flex-row justify-between items-center mb-1`}>
        <OrbidiText text={label} style={tw`text-3.5 font-geistMedium mb-2`} />
        <View style={tw`flex-row justify-between items-center`}>
          <OrbidiText
            text={t('digitalIdentity.manualResponse').toUpperCase()}
            style={tw`text-xs font-geistRegular text-textSoft`}
          />
          <Switch
            style={{transform: [{scaleX: 0.7}, {scaleY: 0.7}]}}
            trackColor={{
              false: tw.color('tagNeutralBorder'),
              true: tw.color('stateSuccess'),
            }}
            value={item.automaticResponse ?? false}
            disabled
          />
        </View>
      </View>
      <OrbidiTextInput
        disabled
        value={item.value ?? ''}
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
      />
    </View>
  );
};
