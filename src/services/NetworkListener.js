import { useEffect, useState } from "react";
import NetInfo from "@react-native-community/netinfo";
import Snackbar from "react-native-snackbar";
import { Strings } from "../constants/Strings";
import { Colors } from "../constants/Colors";

const NetworkListener = ({ retryAction }) => {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) {
        if (!isConnected) {
          Snackbar.dismiss();
        }
        setIsConnected(true);
      } else {
        if (isConnected) {
          showSnackbar();
        }
        setIsConnected(false);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [isConnected]);

  const showSnackbar = () => {
    Snackbar.show({
      text: Strings.noInternetConnection,
      duration: Snackbar.LENGTH_INDEFINITE,
      action: {
        text: Strings.retry,
        textColor: Colors.greenColor,
        onPress: retryNetworkRequest,
      },
    });
  };

  const retryNetworkRequest = () => {
    console.log("NetworkListener=> Retrying to connect network.");
    NetInfo.fetch().then((state) => {
      if (state.isConnected) {
        setIsConnected(true);
        Snackbar.dismiss();
        if (retryAction) {
          retryAction();
        }
      } else {
        console.log("NetworkListener=> No internet connection");
        setIsConnected(false);
        showSnackbar();
      }
    });
  };

  return null;
};

export default NetworkListener;
