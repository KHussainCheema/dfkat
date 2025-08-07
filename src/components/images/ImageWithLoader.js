import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { Colors } from "../../constants/Colors";

const ImageWithLoader = ({
  uri,
  style,
  loaderSize = "small",
  loaderColor = Colors.black_00000,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {loading && (
        <ActivityIndicator
          style={StyleSheet.absoluteFill}
          size={loaderSize}
          color={loaderColor}
        />
      )}
      <Image
        source={{ uri }}
        style={[StyleSheet.absoluteFill, style]}
        resizeMode="cover"
        onLoadStart={() => {
          setLoading(true);
          setError(false);
        }}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
      {error && (
        <View style={[StyleSheet.absoluteFill, styles.errorOverlay]}>
          {/* Optional: show fallback text or icon */}
          <Text style={{ fontSize: 5 }}>NA</Text>
        </View>
      )}
    </View>
  );
};

export default ImageWithLoader;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  errorOverlay: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.lightGreyColor,
  },
});
