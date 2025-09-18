import {Linking, Platform} from 'react-native';
import {
  APP_STORE_URL,
  APP_STORE_URL_FALLBACK,
  PERSONAL_AGENT_DUMMY_DATA,
  PLAY_STORE_URL,
  WHATSAPP_DEFAULT_URL,
  WHATSAPP_REDIRECT_URL,
} from '../constants/appConstants';

class LinkinUtils {
  static openAgentWhatsappChat() {
    Linking.openURL(
      `${WHATSAPP_REDIRECT_URL}?phone=${PERSONAL_AGENT_DUMMY_DATA.contactPhone}`,
    )
      .then(() => console.log('Whatsapp opened'))
      .catch(e => {
        console.log('Make sure whatsapp is installed in your device', e);
        Linking.openURL(
          `${WHATSAPP_DEFAULT_URL}${PERSONAL_AGENT_DUMMY_DATA.contactPhone}`,
        );
      });
  }

  static openAgentWhatsappChatCustom(
    phoneNumber: string = PERSONAL_AGENT_DUMMY_DATA.contactPhone,
    message: string = '',
  ) {
    Linking.openURL(
      `${WHATSAPP_REDIRECT_URL}?phone=${phoneNumber}&text=${message}`,
    )
      .then(() => console.log('Whatsapp opened'))
      .catch(e => {
        console.log('Make sure whatsapp is installed in your device', e);
        Linking.openURL(`${WHATSAPP_DEFAULT_URL}${phoneNumber}`);
      });
  }

  static openStore() {
    const url = Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;

    Linking.openURL(url).catch(() => {
      // Fallback to HTTPS URL if the App Store URL fails
      if (Platform.OS === 'ios') {
        Linking.openURL(APP_STORE_URL_FALLBACK);
      } else {
        console.error("Couldn't open store on Android");
      }
    });
  }
}

export default LinkinUtils;
