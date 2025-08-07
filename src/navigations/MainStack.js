import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Screens } from "../constants/Screens";
import Home from "../screens/main/Home";
import ServerSettings from "../screens/base/ServerSettings";
import UnderDevelopment from "../screens/base/UnderDevelopment";

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={Screens.HOME} component={Home} />
        <Stack.Screen
          name={Screens.SERVER_SETTINGS}
          component={ServerSettings}
        />
        <Stack.Screen
          name={Screens.UNDER_DEVELOPMENT}
          component={UnderDevelopment}
        />
      </Stack.Navigator>
    </>
  );
}
