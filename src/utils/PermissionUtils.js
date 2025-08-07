import { Alert, Linking, Platform } from "react-native";
import { request, PERMISSIONS, RESULTS } from "react-native-permissions";

const PermissionUtils = {
  requestCameraPermission: async () => {
    if (Platform.OS === "android") {
      const result = await request(PERMISSIONS.ANDROID.CAMERA);
      return result === RESULTS.GRANTED;
    } else if (Platform.OS === "ios") {
      const result = await request(PERMISSIONS.IOS.CAMERA);
      return result === RESULTS.GRANTED;
    }
    return false;
  },

  requestLocationPermission: async () => {
    if (Platform.OS === "android") {
      const result = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
      return result === RESULTS.GRANTED;
    } else if (Platform.OS === "ios") {
      const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return result === RESULTS.GRANTED;
    }
    return false;
  },

  requestStoragePermission: async () => {
    if (Platform.OS === "android") {
      const result = await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
      return result === RESULTS.GRANTED;
    } else if (Platform.OS === "ios") {
      const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
      return result === RESULTS.GRANTED;
    }
    return false;
  },

  requestGalleryPermission: async () => {
    if (Platform.OS === "android") {
      const result = await request(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES);
      return result === RESULTS.GRANTED;
    } else if (Platform.OS === "ios") {
      const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
      return result === RESULTS.GRANTED;
    }
    return false;
  },

  openAppSettings: () => {
    Linking.openSettings();
  },

  showPermissionAlert: () => {
    Alert.alert(
      "Permission Required",
      "This feature requires this permission to access the feature. Please grant the necessary permissions in Settings.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Go to Settings", onPress: PermissionUtils.openAppSettings },
      ]
    );
  },
};

export default PermissionUtils;
