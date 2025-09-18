import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ViewProposalScreen from '@app/features/proposals/presentation/screens/view_proposal/ViewProposalScreen';
import UploadImageScreen from '@app/features/proposals/presentation/screens/view_proposal/UploadImageScreen';
import ConversationScreen from '@app/features/proposals/presentation/screens/conversation/ConversationScreen';
import ProposalScreenRouteConstants, {ProposalStackParamList} from './types';
import StoryProposalPreviewScreen from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/StoryProposalPreviewScreen';
import {VideoAdjustmentsScreen} from '@app/features/proposals/presentation/components/reel_proposal/VideoAdjustmentsScreen';
import MarkVideoChangeScreen from '@app/features/proposals/presentation/components/reel_proposal/MarkVideoChangeScreen';
import MultipleMediaProposalPreviewScreen from '@app/features/proposals/presentation/screens/preview/MultipleMediaProposalPreviewScreen';
import AttachmentsScreen from '@app/features/proposals/presentation/screens/conversation/components/AttachmentsScreen/AttachmentsScreen';
import {RootStackParamList} from '../types';

const ProposalStack = createNativeStackNavigator<
  ProposalStackParamList & RootStackParamList
>();

const ProposalStackNavigation = ({route}: {route: any}) => {
  const {proposalId} = route.params || {};

  return (
    <ProposalStack.Navigator
      initialRouteName={ProposalScreenRouteConstants.ViewProposalScreen}>
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.ViewProposalScreen}
        component={ViewProposalScreen}
        initialParams={{proposalId}}
        options={{
          headerShown: false,
        }}
      />
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.UploadImageScreen}
        component={UploadImageScreen}
        options={{
          headerShown: false,
        }}
      />
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.ConversationScreen}
        component={ConversationScreen}
        initialParams={{proposalId}}
        options={{
          headerShown: false,
        }}
      />
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.AttachmentsScreen}
        component={AttachmentsScreen}
        options={{
          headerShown: false,
        }}
      />
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.StoryProposalPreviewScreen}
        component={StoryProposalPreviewScreen}
        options={{
          headerShown: false,
        }}
      />
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.VideoAdjustmentsScreen}
        component={VideoAdjustmentsScreen}
        options={{
          headerShown: false,
        }}
      />
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.MarkVideoChangesScreen}
        component={MarkVideoChangeScreen}
        options={{
          headerShown: false,
        }}
      />
      <ProposalStack.Screen
        name={ProposalScreenRouteConstants.MultipleMediaProposalPreviewScreen}
        component={MultipleMediaProposalPreviewScreen}
        options={{
          headerShown: false,
        }}
      />
    </ProposalStack.Navigator>
  );
};

export default ProposalStackNavigation;
