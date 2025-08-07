import { getApp } from "@react-native-firebase/app";
import { getCrashlytics, log, crash } from "@react-native-firebase/crashlytics";
import { getRemoteConfig } from "@react-native-firebase/remote-config";
import DeviceInfo from "react-native-device-info";
import { getMessaging } from "@react-native-firebase/messaging";
import { FirebaseKeys } from "../keys/Keys";

const app = getApp();
const crashlyticsInstance = getCrashlytics(app);
const remoteConfigInstance = getRemoteConfig(app);
const messagingInstance = getMessaging(app);

export const forceCrash = (message) => {
  log(crashlyticsInstance, message);
  crash(crashlyticsInstance);
};

export const fetchRemoteValue = async (key) => {
  try {
    await remoteConfigInstance.fetch(0);
    await remoteConfigInstance.activate();
    return remoteConfigInstance.getValue(key).asString();
  } catch (e) {
    console.warn("Remote Config Error", e);
    return "";
  }
};

/**
 * Fetch remote config values from Firebase and return update flags.
 *
 * @param {Function} onResult - Callback function with (isImmediateUpdate, currentVersionCode)
 */
export const fetchRemoteValues = async (onResult) => {
  try {
    await remoteConfigInstance.setDefaults({
      isImmediateUpdate: false,
      currentVersionCode: DeviceInfo.getBuildNumber(), // fallback default
    });

    await remoteConfigInstance.setConfigSettings({
      minimumFetchIntervalMillis: 0, // Always fetch fresh values for testing
    });

    const activated = await remoteConfigInstance.fetchAndActivate();

    if (activated) {
      const isImmediateUpdate = remoteConfigInstance
        .getValue(FirebaseKeys.key_isImmediateUpdate)
        .asBoolean();
      const currentVersionCode = parseInt(
        remoteConfigInstance
          .getValue(FirebaseKeys.key_currentVersionCode)
          .asString(),
        10
      );

      onResult(isImmediateUpdate, currentVersionCode);
    } else {
      onResult(false, parseInt(DeviceInfo.getBuildNumber(), 10));
    }
  } catch (error) {
    console.log("Remote Config Error:", error);
    onResult(false, parseInt(DeviceInfo.getBuildNumber(), 10));
  }
};

export const getFcmToken = async () => {
  return messagingInstance.getToken();
};

export const onFcmMessage = (onMessage) => {
  return messagingInstance.onMessage(async (remoteMessage) => {
    onMessage(remoteMessage);
  });
};
