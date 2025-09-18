import OrbidiText from '@app/common/components/OrbidiText';
import {Pressable, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Shadow} from 'react-native-shadow-2';
import tw from 'styles';

interface SegmentedControlProps {
  values: string[];
  selectedIndex: number;
  onChange: (selectedSegmentIndex: number) => void;
}

const SegmentedTabControl = ({
  values,
  selectedIndex,
  onChange,
}: SegmentedControlProps) => {
  return (
    <View style={tw`w-full px-4`}>
      <Shadow
        style={tw`w-full`}
        distance={5}
        startColor={tw.color('textInputBorder')}>
        <View style={tw`flex-row bg-white rounded-1.5 h-10`}>
          {values.map((value, index) => {
            const isSelected = selectedIndex === index;
            let tabContainerStyle = isSelected ? 'bg-black' : 'bg-white';
            const tabTextStyle = isSelected ? 'text-white' : 'text-black';

            if (index === 0) {
              tabContainerStyle +=
                ' rounded-tl-1.5 rounded-bl-1.5 border border-textInputBorder border-t-0 border-l-0 border-b-0';
            } else if (index === values.length - 1) {
              tabContainerStyle +=
                ' rounded-tr-1.5 rounded-br-1.5 border border-textInputBorder border-t-0 border-r-0 border-b-0';
            }

            let buttonGradientStart = 'white';
            let buttonGradientEnd = 'white';

            if (isSelected) {
              buttonGradientStart = 'primaryBtnGradientStart';
              buttonGradientEnd = 'darkBackground';
            }

            return (
              <View style={[tw`flex-1 ${tabContainerStyle}`]}>
                <LinearGradient
                  key={index}
                  colors={[
                    tw.color(buttonGradientStart)!,
                    tw.color(buttonGradientEnd)!,
                  ]}
                  style={[tw`flex-1 px-0.5 py-2 ${tabContainerStyle}`]}>
                  <Pressable
                    style={tw`flex-1`}
                    onPress={() => {
                      onChange(index);
                    }}>
                    <View style={tw`flex-1 items-center`}>
                      <OrbidiText
                        text={value}
                        numberOfLines={1}
                        style={tw`text-3.5 font-geistMedium ${tabTextStyle}`}
                      />
                    </View>
                  </Pressable>
                </LinearGradient>
              </View>
            );
          })}
        </View>
      </Shadow>
    </View>
  );
};

export default SegmentedTabControl;
