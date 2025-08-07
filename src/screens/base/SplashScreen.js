import { Linking, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Constants } from "../../constants/Constants";
import { Colors } from "../../constants/Colors";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";
import { Image } from "@rneui/base";
import ImagesPaths from "../../constants/ImagesPaths";
import { Stacks } from "../../constants/Stacks";
import { Screens } from "../../constants/Screens";
import { useNavigation } from "@react-navigation/native";
import { fetchRemoteValues } from "../../utils/FirebaseUtils";
import DeviceInfo from "react-native-device-info";
import UpdateDialog from "../../components/dialogs/UpdateDialog";
import { Strings } from "../../constants/Strings";
import { getData } from "../../utils/AsyncStorageUtils2";
import { StorageKeys } from "../../keys/Keys";
const SplashScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [isForceUpdate, setIsForceUpdate] = useState(false);

  useEffect(() => {
    fetchRemoteValues((isImmediate, remoteVersionCode) => {
      const localVersionCode = parseInt(DeviceInfo.getBuildNumber(), 10);

      if (remoteVersionCode > localVersionCode) {
        setIsForceUpdate(isImmediate);
        setShowUpdateDialog(true);
      } else {
        goToNextScreen();
      }
    });
  }, []);

  const goToNextScreen = async () => {
    // ✅ Wait for SPLASH_TIME, then check session
    setTimeout(async () => {
      const token = await getData(StorageKeys.JWT_TOKEN);

      if (token) {
        // ✅ Session exists → Navigate to MainStack
        navigation.replace(Stacks.MainStack, {
          screen: Screens.UNDER_DEVELOPMENT, // or Screens.HOME / DASHBOARD
        });
      } else {
        // ❌ No session → Navigate to Login
        navigation.replace(Stacks.AuthStack, {
          screen: Screens.LOGIN,
        });
      }
    }, Constants.SPLASH_TIME);
  };

  const goToNextScreenUsingTimer = () => {
    const timer = setInterval(() => {
      navigation.replace(Stacks.AuthStack, {
        screen: Screens.LOGIN,
      });
    }, Constants.SPLASH_TIME);

    return () => clearInterval(timer); // Clean up the timer when component unmounts
  };

  const openNextScreen = () => {
    navigation.replace(Stacks.MainStack, {
      screen: Screens.SERVER_SETTINGS,
    });
  };

  const handleUpdate = () => {
    const playStoreUrl = "https://www.google.com"; // <-- Change to your real package name
    Linking.openURL(playStoreUrl);
  };

  return (
    <View
      style={[
        styles.root,
        {
          backgroundColor: Colors.primaryYellow_F9AC19,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <FocusAwareStatusBar
        barStyle="light-content"
        backgroundColor={Colors.primaryYellow_F9AC19}
      />

      <Image source={ImagesPaths.icLogo} style={styles.logo} />

      <UpdateDialog
        visible={showUpdateDialog}
        title={Strings.updateAvailable}
        description={
          isForceUpdate
            ? Strings.aNewVersionHaveToUpdate
            : Strings.aNewVersionOfAppAvailable
        }
        buttonText={Strings.skip}
        onPositiveAction={openNextScreen}
        isForceUpdate={isForceUpdate}
        onClose={() => setShowUpdateDialog(false)}
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryYellow_F9AC19,
  },
  logo: {
    width: 186,
    height: 180,
  },
});
