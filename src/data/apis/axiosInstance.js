import axios from "axios";
import Config from "react-native-config";
import NetInfo from "@react-native-community/netinfo";
import { Platform } from "react-native";
import { Strings } from "../../constants/Strings";
import { getData } from "../../utils/AsyncStorageUtils2";
import { StorageKeys } from "../../keys/Keys";

const axiosInstance = axios.create({
  baseURL: Config.BASE_URL,
  validateStatus: (status) => status >= 200 && status < 300,
  timeout: 5000,
});

// Request interceptor to check network status
axiosInstance.interceptors.request.use(
  async (config) => {
    if (Platform.OS === "android") {
      // NetInfo is only working for Android, not for iOS
      const networkState = await NetInfo.fetch();
      if (!networkState.isConnected) {
        return Promise.reject({ message: Strings.pleaseConnectToWorking });
      }
    }

    const token = await getData(StorageKeys.JWT_TOKEN);
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    if (config.data && JSON.stringify(config.data).includes("avatar")) {
      config.headers["Content-Type"] = "multipart/form-data";
    } else if (!config.headers["Content-Type"]) {
      config.headers["Content-Type"] = "application/json; charset=UTF-8";
    }

    config.headers["api-key"] = Config.API_KEY;
    config.headers["Accept"] = "application/json";

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors including 401
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        // Handle 401 Unauthorized
        console.log("axiosInstance=> Error Status", error.response.status);
        error.message = Strings.sessionExpired;
      }
    } else {
      console.log("axiosInstance=> error.response.not()", error.response);
      error.message = Strings.pleaseConnectToWorking;
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
