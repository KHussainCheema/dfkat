import React from "react";
import { View, Image, StyleSheet, Text } from "react-native";
import ImagesPaths from "../../constants/ImagesPaths";
import { Colors } from "../../constants/Colors";
export default function Header() {
  return (
    <View style={styles.header}>
      <Image
        source={ImagesPaths.icLogo}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 180,
    backgroundColor: Colors.primaryYellow_F9AC19,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 100,
  },
});
