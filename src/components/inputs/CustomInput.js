import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import ImagesPaths from "../../constants/ImagesPaths";
import { Colors } from "../../constants/Colors";

const CustomInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  errorMessage,
  keyboardType = "default",
  editable = true,
  onPressIn,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View
        style={[styles.inputContainer, errorMessage ? styles.inputError : null]}
      >
        <Text
          style={[styles.label, (isFocused || value) && styles.labelActive]}
        >
          {label}
        </Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder=""
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          keyboardType={keyboardType}
          editable={editable}
          onPressIn={onPressIn}
        />
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.icon}
          >
            <Image
              source={
                isPasswordVisible
                  ? ImagesPaths.icCameraBlack
                  : ImagesPaths.icLogo
              }
              style={styles.icEye}
            />
          </TouchableOpacity>
        )}
      </View>
      {errorMessage ? (
        <Text style={styles.errorText}>{errorMessage}</Text>
      ) : null}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  inputContainer: {
    height: 56,
    borderWidth: 1,
    borderColor: Colors.inputBorder_D0D5DD,
    borderRadius: 8,
    paddingHorizontal: 15,
    justifyContent: "center",
    backgroundColor: Colors.whiteColor,
  },
  input: {
    fontSize: 16,
    color: Colors.black_00000,
    height: "100%",
    marginTop: 18, // Space for label inside input
  },
  label: {
    position: "absolute",
    left: 15,
    top: "50%",
    transform: [{ translateY: -10 }],
    fontSize: 16,
    color: Colors.black_00000,
    backgroundColor: Colors.whiteColor,
    paddingHorizontal: 2,
  },
  labelActive: {
    top: 15,
    fontSize: 12,
    color: Colors.black_00000,
  },
  inputError: {
    borderColor: Colors.red_clr,
  },
  icon: {
    position: "absolute",
    right: 15,
  },
  icEye: {
    width: 24,
    height: 24,
  },
  errorText: {
    color: Colors.red_clr,
    fontSize: 12,
    marginTop: 5,
  },
});
