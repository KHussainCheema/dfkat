import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { getInterBold } from "../../constants/Fonts";
import { Colors } from "../../constants/Colors";

const OutlinedButton = ({ text, onPress, isDisabled, icon }) => {
  return (
    <TouchableOpacity
      disabled={isDisabled}
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.button, isDisabled && { opacity: 0.5 }]}
    >
      <Text style={[styles.text, isDisabled && { opacity: 0.5 }]}>{text}</Text>
      {icon && (
        <Image
          source={icon}
          style={[styles.icArrowRightWhite, isDisabled && { opacity: 0.5 }]}
        />
      )}
    </TouchableOpacity>
  );
};

export default OutlinedButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.whiteColor,
    borderRadius: 8,
    height: 56,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderColor: Colors.primaryYellow_F9AC19,
    borderWidth: 1,
  },
  text: {
    fontSize: 16,
    fontFamily: getInterBold(),
    color: Colors.black_00000,
    marginBottom: 3,
  },
  icArrowRightWhite: {
    width: 24,
    height: 24,
    marginStart: 6,
  },
});
