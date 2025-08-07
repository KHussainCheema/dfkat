import { Platform, StyleSheet } from "react-native";
import React from "react";
import NetworkListener from "../../services/NetworkListener";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import NavigationService from "../../wrappers/NavigationService";
import { ToastProvider } from "../../services/toastProvider/ToastContext";
import Routes from "../../navigations/Routes";
import { Provider } from "react-redux";
import store from "../../data/redux/store";

const MainApp = () => {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <ToastProvider>
          <NavigationContainer
            ref={(navigatorRef) => {
              // this ref is for navigation in non screen components
              NavigationService.setTopLevelNavigator(navigatorRef);
            }}
          >
            {/* It only works for Android in this project, don't know why. */}
            {Platform.OS === "android" && <NetworkListener />}
            <Routes />
          </NavigationContainer>
        </ToastProvider>
      </Provider>
    </SafeAreaProvider>
  );
};

export default MainApp;

const styles = StyleSheet.create({});
