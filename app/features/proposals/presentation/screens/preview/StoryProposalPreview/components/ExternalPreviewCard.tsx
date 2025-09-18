import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {SafeAreaView, View} from 'react-native';
import Pdf from 'react-native-pdf';
import tw from 'styles';
import WebView from 'react-native-webview';
import {URL_ATTACHMENT_TYPES} from '@app/features/proposals/presentation/constants.ts';

const ExternalPreviewCard = () => {
  const {currentProposal} = useProposalsStore();
  const attachment = currentProposal?.attachments.find(attachment =>
    URL_ATTACHMENT_TYPES.includes(attachment.type),
  );

  const attachmentUrl = attachment?.content;
  const attachmentType = attachment?.type;

  return (
    <View style={tw`w-full h-full bg-transparent`}>
      {attachmentType === 'pdf' ? (
        <Pdf
          trustAllCerts={false}
          source={{uri: attachmentUrl, cache: true}}
          style={tw`w-full h-full`}
          onLoadComplete={(numberOfPages, _filePath) => {
            console.log(`Number of pages: ${numberOfPages}`);
          }}
          onPageChanged={(page, _numberOfPages) => {
            console.log(`Current page: ${page}`);
          }}
          onError={error => {
            console.log(error);
          }}
          onPressLink={uri => {
            console.log(`Link pressed: ${uri}`);
          }}
        />
      ) : (
        <SafeAreaView style={tw`h-full`}>
          <WebView source={{uri: attachmentUrl}} style={{marginTop: 4}} />
        </SafeAreaView>
      )}
    </View>
  );
};

export default ExternalPreviewCard;
