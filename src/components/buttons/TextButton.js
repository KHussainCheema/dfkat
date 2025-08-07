import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { getInterSemiBold } from "../../constants/Fonts";
import { Colors } from "../../constants/Colors";

const TextButton = ({ text, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default TextButton;

const styles = StyleSheet.create({
  button: {},
  text: {
    fontSize: 14,
    fontFamily: getInterSemiBold(),
    color: Colors.primaryYellow_F9AC19,
  },
});
