import {ReactNode} from 'react';
import {SafeAreaView, View} from 'react-native';
import tw from 'styles';
import Header from '../screens/action_detail/components/Header';

export default function ActionPreviewWrapper({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <SafeAreaView style={tw`flex-1`}>
      <Header />
      <View
        style={tw`w-full flex flex-1 flex-col pb-0 items-center justify-between`}>
        {children}
      </View>
    </SafeAreaView>
  );
}
