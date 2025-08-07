import React from "react";
import { Text, StyleSheet } from "react-native";
import { Colors } from "../../constants/Colors";
import { getInterRegular } from "../../constants/Fonts";

const TitleText = ({ children, style }) => {
  return <Text style={[styles.title, style]}>{children}</Text>;
};

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontFamily: getInterRegular(),
    marginBottom: 10,
    color: Colors.primaryYellow_F9AC19,
  },
});

export default TitleText;
