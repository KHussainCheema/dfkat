import { Alert } from "react-native";

export const showAlert = (message, onOk) => {
  Alert.alert("Alert", message, [{ text: "OK", onPress: onOk }], {
    cancelable: false,
  });
};

export const showRetryAlert = (message, onRetry) => {
  Alert.alert(
    "Error",
    message,
    [
      { text: "Cancel", style: "default" },
      { text: "Retry", onPress: onRetry },
    ],
    { cancelable: false }
  );
};

export const showExpireAlert = (message, onOk) => {
  Alert.alert("Session Expired", message, [{ text: "OK", onPress: onOk }], {
    cancelable: false,
  });
};

export const showLogOutAlert = (onYes) => {
  Alert.alert(
    "Sign out",
    "Are you sure you want to signout?",
    [
      { text: "No", style: "default" },
      { text: "Yes", onPress: onYes },
    ],
    { cancelable: false }
  );
};

export const showConfirmationAlert = (
  title,
  description,
  cancelText,
  yesText,
  onYes
) => {
  Alert.alert(
    title,
    description,
    [
      { text: cancelText, style: "default" },
      { text: yesText, onPress: onYes },
    ],
    { cancelable: false }
  );
};
