import OrbidiText from '@app/common/components/OrbidiText';
import {View} from 'react-native';
import tw from 'styles';

const SectionTitleFormInput = ({label}: {label: string}) => {
  return (
    <View style={tw`my-4`}>
      <OrbidiText
        text={label.toUpperCase()}
        style={tw`font-geistMedium text-textSub`}
      />
    </View>
  );
};

export default SectionTitleFormInput;
