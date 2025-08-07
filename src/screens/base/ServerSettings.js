import { Alert, Platform, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import DeviceInfo from "react-native-device-info";
import { Colors } from "../../constants/Colors";
import Config from "react-native-config";
import { getInterBold, getInterMedium } from "../../constants/Fonts";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";
import { SafeAreaView } from "react-native-safe-area-context";
import Toolbar from "../../components/toolbars/Toolbar";
import { FirebaseStrings, Strings } from "../../constants/Strings";
import { capitalizeFirstLetter } from "../../utils/Utils";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import { useToast } from "../../services/toastProvider/ToastContext";
import {
  fetchRemoteValue,
  forceCrash,
  getFcmToken,
  onFcmMessage,
} from "../../utils/FirebaseUtils";
import { FirebaseKeys } from "../../keys/Keys";
import CustomDialog from "../../components/dialogs/CustomDialog";

const ServerSettings = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const { showToast } = useToast();

  const [version, setVersion] = useState("");
  const [buildNumber, setBuildNumber] = useState("");
  const [minVersion, setMinVersion] = useState("");
  const [isImmidiateUpdate, setImmediateUpdate] = useState(null);
  const [remoteVersion, setRemoteVersion] = useState(null);
  const [fcmToken, setFCMToken] = useState("");
  const [isVisible, setVisible] = useState(false);
  let unsub;

  useEffect(() => {
    const getAppInfo = () => {
      const version = DeviceInfo.getVersion(); // App version name
      const buildNumber = DeviceInfo.getBuildNumber(); // Build number
      const minVersion = DeviceInfo.getReadableVersion(); // Minimum version (if available)

      setVersion(version);
      setBuildNumber(buildNumber);
      setMinVersion(minVersion);
    };

    getAppInfo();
    initApp();

    return () => unsub();
  }, [isFocused]);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleCrashPress = () => {
    Alert.alert(
      Strings.crashApp,
      Strings.areYouSureToCrash,
      [
        {
          text: Strings.cancel,
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: Strings.yes,
          onPress: () => forceCrash(FirebaseStrings.crashButtonClicked),
        },
      ],
      { cancelable: true }
    );
  };

  const initApp = async () => {
    if (Platform.OS === "android") {
      // Get FCM is only settled up for Android.
      // For iOS we need to setup Certificates and upload .p8 file on Firebase.
      // For iOS before fetching FCM we also have to implement Notification Permissions,
      // and enable remote notifications in Info.plist file.
      const token = await getFcmToken();
      setFCMToken(token);
    }

    const isImmediateUpdate = await fetchRemoteValue(
      FirebaseKeys.key_isImmediateUpdate
    );
    setImmediateUpdate(isImmediateUpdate);

    const remoteVersion = await fetchRemoteValue(
      FirebaseKeys.key_currentVersionCode
    );
    setRemoteVersion(remoteVersion);

    unsub = onFcmMessage((remoteMessage) => {
      Alert.alert(
        Strings.notificationMessage,
        JSON.stringify(remoteMessage.data)
      );
    });
  };

  const handleRefreshRemoteConfigPress = async () => {
    const msg = await fetchRemoteValue(FirebaseKeys.key_isImmediateUpdate);
    setImmediateUpdate(msg);

    const remoteVersion = await fetchRemoteValue(
      FirebaseKeys.key_currentVersionCode
    );
    setRemoteVersion(remoteVersion);

    if (Platform.OS === "android") {
      const token = await getFcmToken();
      setFCMToken(token);
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.innerView}>
        <FocusAwareStatusBar
          barStyle="light-content"
          backgroundColor={Colors.primaryYellow_F9AC19}
        />
        <SafeAreaView
          edges={["top"]}
          style={{ backgroundColor: Colors.primaryYellow_F9AC19 }}
        />
        <Toolbar
          text={Strings.serverSettings}
          bgColor={Colors.primaryYellow_F9AC19}
          onBackPress={handleBackPress}
        />

        <View style={styles.contentContainer}>
          <Text style={styles.flavorText}>
            {capitalizeFirstLetter(Config.ENV)}
          </Text>
          <Text style={styles.remainingTexts}>
            {Strings.buildNumber}: {buildNumber}
          </Text>

          <Text style={styles.remainingTexts}>
            {Strings.verisonName}: {version}{" "}
            {Platform.OS === "ios" && Config.ENV}
          </Text>

          <Text style={[styles.remainingTexts, { fontFamily: getInterBold() }]}>
            {Strings.remoteConfigValues}:
          </Text>

          <Text style={styles.remainingTexts}>
            {Strings.immediateUpdate}: {isImmidiateUpdate}
          </Text>
          <Text style={styles.remainingTexts}>
            {Strings.remoteVersion}: {remoteVersion}
          </Text>

          {Platform.OS === "android" && (
            <>
              <Text
                style={[styles.remainingTexts, { fontFamily: getInterBold() }]}
              >
                {Strings.fcmToken}:
              </Text>

              <Text style={styles.remainingTexts}>{fcmToken}</Text>
            </>
          )}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <PrimaryButton
          text={Strings.crashApp}
          onPress={handleCrashPress}
          bgColor={Colors.grey_C7C7C7}
          isDisabled={false}
        />
        <View style={{ marginTop: 10 }}>
          <PrimaryButton
            text={Strings.refreshRemoteValues}
            onPress={handleRefreshRemoteConfigPress}
          />
        </View>
      </View>

      <CustomDialog
        visible={isVisible}
        title={Strings.confirmation}
        description={Strings.areYouSureToLogout}
        yesButtonText={Strings.yes}
        noButtonText={Strings.no}
        onPositiveAction={() => {}}
        onClose={() => setVisible(false)}
      />
    </View>
  );
};

export default ServerSettings;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  innerView: {
    flex: 1,
    height: "100%",
    backgroundColor: Colors.whiteColor,
    paddingBottom: Platform.OS === "android" ? 150 : 170,
  },
  contentContainer: {
    padding: 20,
  },
  flavorText: {
    fontSize: 16,
    fontFamily: getInterBold(),
    color: Colors.textColor_344054,
    textAlign: "center",
  },
  remainingTexts: {
    fontSize: 14,
    fontFamily: getInterMedium(),
    color: Colors.textColor_344054,
    marginVertical: 5,
  },
  buttonContainer: {
    position: "absolute",
    width: "100%",
    bottom: 50,
    paddingHorizontal: 20,
  },
});
