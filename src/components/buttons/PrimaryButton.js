import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import React from "react";
import { getInterBold } from "../../constants/Fonts";
import { Colors } from "../../constants/Colors";

const PrimaryButton = ({
  text,
  onPress,
  isDisabled,
  icon,
  bgColor,
  txtColor,
}) => {
  return (
    <TouchableOpacity
      disabled={isDisabled}
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.button,
        isDisabled && styles.disabledBg,
        bgColor && { backgroundColor: bgColor },
      ]}
    >
      <Text style={[styles.text, txtColor && { color: txtColor }]}>{text}</Text>
      {icon && (
        <Image
          source={icon}
          style={[styles.icArrowRightWhite, isDisabled && { opacity: 0.5 }]}
        />
      )}
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    fontFamily: getInterBold(),
    color: Colors.whiteColor,
    marginBottom: 3,
  },
  button: {
    backgroundColor: Colors.primaryYellow_F9AC19,
    borderRadius: 8,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  icArrowRightWhite: {
    width: 24,
    height: 24,
    marginStart: 6,
  },
  disabledBg: {
    opacity: 0.5,
    backgroundColor: Colors.grey_C7C7C7,
  },
});
