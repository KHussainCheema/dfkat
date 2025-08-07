import React, { useState, useRef } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";
import Toolbar from "../../components/toolbars/Toolbar";
import { Colors } from "../../constants/Colors";
import { Strings } from "../../constants/Strings";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { getInterMedium } from "../../constants/Fonts";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";
import Loader from "../../components/loaders/Loader";
import { Screens } from "../../constants/Screens";
import { Constants } from "../../constants/Constants";
import { Keys } from "../../keys/Keys";
import TitleText from "../../components/Texts/TitleText";
export default function Verification({ navigation, route }) {
  const { email, otp } = route.params;
  const [code, setCode] = useState(["", "", "", ""]);
  const [errorMessage, setErrorMessage] = useState("");
  const [showLoader, setShowLoader] = useState(false);

  const inputsRef = useRef([]);

  const handleChange = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 3) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleContinue = () => {
    const enteredOtp = code.join("");
    if (code.includes("")) {
      setErrorMessage(Strings.enterOtp);
      return;
    }
    if (enteredOtp == otp) {
      setErrorMessage("");
      setShowLoader(true); // Show loader

      setTimeout(() => {
        setShowLoader(false); // Hide loader after navigation
        console.log("success");
        navigation.navigate(Screens.NEWPASSWORD, {
          otp,
          email,
        });
      }, Constants.LOADING_TIME); // Delay to show loader (1.5 sec)
    } else {
      setErrorMessage(Strings.invalidOtp);
    }
  };

  const handleKeyPress = (e, index) => {
    if (
      e.nativeEvent.key === Keys.backSpace &&
      code[index] === "" &&
      index > 0
    ) {
      inputsRef.current[index - 1].focus();
    }
  };

  return (
    <View style={styles.root}>
      <FocusAwareStatusBar
        barStyle="light-content"
        backgroundColor={Colors.primaryYellow_F9AC19}
      />
      <SafeAreaView
        edges={["top"]}
        style={{ backgroundColor: Colors.primaryYellow_F9AC19 }}
      />
      <Toolbar
        text={Strings.verification}
        onBackPress={handleBackPress}
        bgColor={Colors.primaryYellow_F9AC19}
      />

      <View style={styles.body}>
        <TitleText style={styles.title}>{Strings.enterCode}</TitleText>

        <View style={styles.codeContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputsRef.current[index] = ref)}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              maxLength={1}
              keyboardType="number-pad"
              style={styles.codeInput}
              autoFocus={index === 0}
            />
          ))}
        </View>
        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}
      </View>
      <View style={styles.buttonContainer}>
        <View>
          <PrimaryButton text={Strings.continue} onPress={handleContinue} />
        </View>
        <Loader visible={showLoader} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: Colors.cream_F9F9F9,
    flex: 1,
  },
  body: {
    padding: 20,
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: 20,
  },
  errorText: {
    color: Colors.red_clr,
    fontSize: 14,
    marginTop: -25,
    marginBottom: 20,
    textAlign: "left",
    fontFamily: getInterMedium(),
  },

  title: {
    marginTop: 30,
    marginBottom: 20,
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    backgroundColor: Colors.cream_F9F9F9,
  },
  codeInput: {
    width: 56,
    height: 65,
    backgroundColor: Colors.sandCream_F9EBD1,
    borderRadius: 4,
    textAlign: "center",
    fontSize: 14,
    fontFamily: getInterMedium(),
    color: Colors.grey_333,
  },
});
