import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Colors } from "../../constants/Colors";
import { getInterBold } from "../../constants/Fonts";
import ImagesPaths from "../../constants/ImagesPaths";

const Toolbar = ({ text, onBackPress, bgColor, isBackArrow = true }) => {
  return (
    <View
      style={[
        styles.root,
        bgColor && { backgroundColor: bgColor },
        !isBackArrow && styles.isBackArrow,
      ]}
    >
      {isBackArrow && (
        <TouchableOpacity activeOpacity={0.5} onPress={onBackPress}>
          <Image
            source={ImagesPaths.icBackArrowWhite}
            style={styles.icBackArrowWhite}
          />
        </TouchableOpacity>
      )}

      <Text style={styles.text}>{text}</Text>
      <View />
    </View>
  );
};

export default Toolbar;

const styles = StyleSheet.create({
  root: {
    height: 56,
    flexDirection: "row",
    backgroundColor: Colors.primaryYellow_F9AC19,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  icBackArrowWhite: {
    width: 24,
    height: 24,
  },
  text: {
    fontSize: 16,
    fontFamily: getInterBold(),
    color: Colors.whiteColor,
    marginEnd: 20,
  },
  isBackArrow: {
    justifyContent: "center",
    paddingStart: 40,
  },
});
