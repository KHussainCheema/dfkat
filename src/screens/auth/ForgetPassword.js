import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../../constants/Colors";
import { Strings } from "../../constants/Strings";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import { Screens } from "../../constants/Screens";
import { useDispatch, useSelector } from "react-redux";
import { showRetryAlert } from "../../utils/AlertUtils";
import Loader from "../../components/loaders/Loader";
import Header from "../../components/toolbars/Header";
import { getInterRegular } from "../../constants/Fonts";
import CustomInputFields from "../../components/inputs/CustomInputFields";
import { validateFields } from "../../utils/Utils";
import { sendOtpToEmail } from "../../data/apis/authApis";
import { Keys } from "../../keys/Keys";
import TitleText from "../../components/Texts/TitleText";
import { useToast } from "../../services/toastProvider/ToastContext";
validateFields;
const Forget = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { loading } = useSelector((status) => status.auth);
  // ✅ Using formData and errors
  const [formData, setFormData] = useState({ email: "" });
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();
  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
    if (errors[key]) {
      setErrors({ ...errors, [key]: "" });
    }
  };

  const handleSignIn = () => {
    navigation.goBack();
  };

  const handleContinue = async () => {
    const validationErrors = validateFields(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(sendOtpToEmail({ email: formData.email }))
        .unwrap()
        .then((response) => {
          // 🟢 Handle Success
          console.log(
            "OTP Received:",
            response?.response?.data?.authResponse?.otp
          );
          showToast(Strings.otpSentSuccessfully);
          navigation.navigate(Screens.VERIFICATION, {
            otp: response?.response?.data?.authResponse?.otp,
            email: formData.email,
          });
        })
        .catch((error) => {
          console.log("OTP send failed:", error?.message);
          showRetryAlert(error?.message, () => {
            handleContinue();
          });
        });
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

      <Header />

      <View style={styles.contentContainer}>
        <TitleText>{Strings.forgetPassword}</TitleText>
        <CustomInputFields
          placeholder={Strings.email}
          value={formData.email}
          onChangeText={(text) => handleChange(Keys.email, text)}
          errorMessage={errors.email}
          keyboardType={Keys.emailAddress}
        />
      </View>

      <View style={styles.buttonContainer}>
        <View style={{ marginVertical: 1 }}>
          <PrimaryButton text={Strings.continue} onPress={handleContinue} />
        </View>
        <TouchableOpacity onPress={handleSignIn}>
          <Text style={styles.sign}>{Strings.signIn}</Text>
        </TouchableOpacity>
      </View>
      <Loader visible={loading} />
    </View>
  );
};

export default Forget;

const styles = StyleSheet.create({
  root: {
    backgroundColor: Colors.cream_F9F9F9,
    flex: 1,
  },
  contentContainer: {
    backgroundColor: Colors.cream_F9F9F9,
    padding: 20,
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: 20,
  },
  sign: {
    color: Colors.primaryYellow_F9AC19,
    textAlign: "center",
    marginTop: 15,
    fontFamily: getInterRegular(),
    textDecorationLine: "underline",
  },
});
