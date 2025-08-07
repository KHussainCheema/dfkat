import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import ImagesPaths from "../../constants/ImagesPaths";
import { Colors } from "../../constants/Colors";
import { getInterMedium, getInterRegular } from "../../constants/Fonts";
export default function CustomInputFields({
  placeholder,
  secureTextEntry,
  value,
  onChangeText,
  keyboardType = "default",
  errorMessage,
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  return (
    <View style={styles.container}>
      <View
        style={[styles.inputContainer, errorMessage ? styles.inputError : null]}
      >
        {secureTextEntry ? (
          <Image source={ImagesPaths.icPassword} style={styles.leftIcons} />
        ) : (
          <Image source={ImagesPaths.icEmail} style={styles.leftIcons} />
        )}

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={Colors.grey_999}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          keyboardType={keyboardType}
          value={value}
          onChangeText={onChangeText}
        />
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.rightIcon}
          >
            <Image
              source={
                isPasswordVisible
                  ? ImagesPaths.icOpenEye
                  : ImagesPaths.icCloseEye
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
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    backgroundColor: Colors.white_fff,
    borderRadius: 4,
    paddingHorizontal: 12,
    alignItems: "center",
    marginVertical: 10,
    shadowColor: Colors.black_00000,
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  inputError: {
    borderColor: Colors.red_clr,
  },
  leftIcons: {
    marginRight: 8,
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
  rightIcon: {
    position: "absolute",
    right: 15,
  },
  icEye: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
  input: {
    flex: 1,
    height: 48,
    color: Colors.grey_333,
    paddingVertical: 0,
  },
  errorText: {
    color: Colors.red_clr,
    fontSize: 12,
    fontFamily: getInterRegular(),
    marginTop: -7,
  },
});
