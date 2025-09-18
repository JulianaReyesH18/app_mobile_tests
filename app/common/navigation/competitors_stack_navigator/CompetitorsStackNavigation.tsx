import CompetitorsDetailScreen from '@app/features/competitors/presentation/screens/CompetitorsDetailScreen';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import CompetitorsScreenRouteConstants from './types';
import EditCompetitorsScreen from '@app/features/competitors/presentation/screens/EditCompetitorsScreen';

const CompetitorsStack = createNativeStackNavigator();

const CompetitorsStackNavigation = () => {
  return (
    <CompetitorsStack.Navigator>
      <CompetitorsStack.Screen
        name={CompetitorsScreenRouteConstants.CompetitorsDetailScreen}
        component={CompetitorsDetailScreen}
        options={{
          headerShown: false,
        }}
      />
      <CompetitorsStack.Screen
        name={CompetitorsScreenRouteConstants.EditCompetitorsScreen}
        component={EditCompetitorsScreen}
        options={{
          headerShown: false,
        }}
      />
    </CompetitorsStack.Navigator>
  );
};

export default CompetitorsStackNavigation;
