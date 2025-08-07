import React from "react";
import { Text, StyleSheet, Animated } from "react-native";
import { Colors } from "../../constants/Colors";
import { getInterMedium } from "../../constants/Fonts";

const ToastMessage = ({ message }) => {
  return (
    <Animated.View style={styles.toastContainer}>
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: "absolute",
    // top: 40,
    // left: 20,
    // right: 20,
    bottom: 40,
    backgroundColor: Colors.primaryYellow_F9AC19,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    zIndex: 1000,

    alignSelf: "center",
    maxWidth: "90%",
    shadowColor: Colors.black_00000,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  toastText: {
    fontSize: 14,
    fontFamily: getInterMedium(),
    color: Colors.whiteColor,
    textAlign: "center",
  },
});

export default ToastMessage;
