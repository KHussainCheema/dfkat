import { StyleSheet, View } from "react-native";
import React, { useState } from "react";
import { Colors } from "../../constants/Colors";
import Toolbar from "../../components/toolbars/Toolbar";
import { Strings } from "../../constants/Strings";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/loaders/Loader";
import { getInterMedium } from "../../constants/Fonts";
import CustomInputFields from "../../components/inputs/CustomInputFields";
import { confirmNewPassword } from "../../data/apis/authApis";
import { validateFields } from "../../utils/Utils";
import { Stacks } from "../../constants/Stacks";
import { Screens } from "../../constants/Screens";
import { Keys } from "../../keys/Keys";
import TitleText from "../../components/Texts/TitleText";
import { showRetryAlert } from "../../utils/AlertUtils";
import { useToast } from "../../services/toastProvider/ToastContext";
const NewPassword = ({ navigation, route }) => {
  const { email, otp } = route.params;

  const dispatch = useDispatch();
  const { loading } = useSelector((status) => status.auth);
  const [signInResponse, setSignInResponse] = useState(null);

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
    if (errors[key]) {
      setErrors({ ...errors, [key]: "" });
    }
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleDone = () => {
    const validationErrors = validateFields(formData);

    // Extra manual check for password mismatch
    if (
      !validationErrors.password &&
      !validationErrors.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      validationErrors.confirmPassword = Strings.passwordDoNotMatch;
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(confirmNewPassword({ email, otp, password: formData.password }))
        .unwrap()
        .then((data) => {
          setSignInResponse(data?.response?.data);
          // ✅ Show toast
          showToast(Strings.passwordUpdatedSuccessfully);

          navigation.navigate(Stacks.AuthStack, {
            screen: Screens.LOGIN,
          });
        })
        .catch((error) => {
          console.log("OTP send failed:", error?.message);
          showRetryAlert(error?.message, () => {
            handleDone();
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

      <Toolbar
        text={Strings.newPassword}
        onBackPress={handleBackPress}
        bgColor={Colors.primaryYellow_F9AC19}
      />

      <View style={styles.contentContainer}>
        <TitleText style={styles.title}>{Strings.newPassword}</TitleText>
        <CustomInputFields
          placeholder={Strings.password}
          secureTextEntry
          value={formData.password}
          onChangeText={(text) => handleChange(Keys.password, text)}
          errorMessage={errors.password}
        />
        <CustomInputFields
          placeholder={Strings.confirmPassword}
          secureTextEntry
          value={formData.confirmPassword}
          onChangeText={(text) => handleChange(Keys.confirmPassword, text)}
          errorMessage={errors.confirmPassword}
        />
      </View>

      <View style={styles.buttonContainer}>
        <View style={{ marginVertical: 1 }}>
          <PrimaryButton text={Strings.done} onPress={handleDone} />
        </View>
      </View>

      <Loader visible={loading} />
    </View>
  );
};

export default NewPassword;

const styles = StyleSheet.create({
  root: {
    backgroundColor: Colors.cream_F9F9F9,
    flex: 1,
  },
  title: {
    marginTop: 30,
  },
  contentContainer: {
    backgroundColor: Colors.cream_F9F9F9,
    padding: 20,
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: 20,
  },
  forgot: {
    color: Colors.primaryYellow_F9AC19,
    textAlign: "right",
    marginTop: 15,
    fontFamily: getInterMedium(),
    textDecorationLine: "underline",
  },
});
