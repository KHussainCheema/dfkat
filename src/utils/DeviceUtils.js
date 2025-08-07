import moment from "moment-timezone";
import { Platform } from "react-native";
import DeviceInfo from "react-native-device-info";

export const getMyDeviceName = async () => {
  try {
    const deviceName = await DeviceInfo.getDeviceName();
    return deviceName;
  } catch (error) {
    console.error("Error fetching device name: ", error);
    return null; // Return null or an appropriate fallback value
  }
};

export const getDeviceIdentifier = async () => {
  try {
    const deviceId = DeviceInfo.getUniqueId(); // No need for 'await' as it's synchronous
    return deviceId;
  } catch (error) {
    console.error("Error fetching device identifier: ", error);
    return null; // Return null or an appropriate fallback value
  }
};

export const getDeviceType = () => {
  try {
    const deviceType = Platform.OS === "ios" ? "iOS" : "Android";
    return deviceType.toUpperCase();
  } catch (error) {
    console.error("Error determining device type: ", error);
    return null;
  }
};

export const getCurrentTimeZone = () => {
  try {
    const timeZone = moment.tz.guess();
    return timeZone;
  } catch (error) {
    console.error("Error fetching timezone: ", error);
    return null;
  }
};
