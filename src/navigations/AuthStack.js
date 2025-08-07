import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Screens } from "../constants/Screens";
import Login from "../screens/auth/Login";
import Forget from "../screens/auth/ForgetPassword";
import Verification from "../screens/auth/Verfication";
import NewPassword from "../screens/auth/NewPassword";
const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name={Screens.LOGIN} component={Login} />
        <Stack.Screen name={Screens.FORGET} component={Forget} />
        <Stack.Screen name={Screens.VERIFICATION} component={Verification} />

        <Stack.Screen name={Screens.NEWPASSWORD} component={NewPassword} />
      </Stack.Navigator>
    </>
  );
}
