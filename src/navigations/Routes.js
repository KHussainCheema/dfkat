import { StyleSheet } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Screens } from "../constants/Screens";
import SplashScreen from "../screens/base/SplashScreen";
import { Stacks } from "../constants/Stacks";
import MainStack from "./MainStack";
import AuthStack from "./AuthStack";

const Stack = createNativeStackNavigator();

const Routes = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={Screens.SPLASH}
    >
      <Stack.Screen name={Screens.SPLASH} component={SplashScreen} />
      <Stack.Screen name={Stacks.MainStack} component={MainStack} />
      <Stack.Screen name={Stacks.AuthStack} component={AuthStack} />
    </Stack.Navigator>
  );
};

export default Routes;

const styles = StyleSheet.create({});
