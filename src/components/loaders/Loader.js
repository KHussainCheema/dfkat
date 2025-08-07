import React from "react";
import { View, ActivityIndicator, StyleSheet, Modal } from "react-native";
import { Colors } from "../../constants/Colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";

const Loader = ({ visible, statusBarColor }) => {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      transparent={true}
      animationType="none"
      visible={visible}
      onRequestClose={() => {}}
      statusBarTranslucent={true}
    >
      <View
        style={[
          styles.loaderContainer,
          {
            backgroundColor: Colors.loaderBackground,
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left,
            paddingRight: insets.right,
          },
        ]}
      >
        <FocusAwareStatusBar
          barStyle="dark-content"
          backgroundColor={statusBarColor}
        />
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.greyColor} />
        </View>
      </View>
    </Modal>
  );
};

export default Loader;

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    //backgroundColor: Colors.loaderBackground, // Transparent background
  },
  loader: {
    padding: 20,
    backgroundColor: Colors.whiteColor,
    borderRadius: 10,
  },
});
