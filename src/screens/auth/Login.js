import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Keyboard,
  ScrollView,
} from "react-native";
import React, { use, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../../constants/Colors";
import { Strings } from "../../constants/Strings";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import { Stacks } from "../../constants/Stacks";
import { Screens } from "../../constants/Screens";
import { useDispatch, useSelector } from "react-redux";
import { getSignInResponse } from "../../data/apis/authApis";
import { showExpireAlert, showRetryAlert } from "../../utils/AlertUtils";
import { removeData } from "../../utils/AsyncStorageUtils2";
import { StorageKeys } from "../../keys/Keys";
import Loader from "../../components/loaders/Loader";
import Header from "../../components/toolbars/Header";
import { getInterRegular } from "../../constants/Fonts";
import CustomInputFields from "../../components/inputs/CustomInputFields";
import { storeData } from "../../utils/AsyncStorageUtils2";
import { validateFields } from "../../utils/Utils";
import { Keys } from "../../keys/Keys";
import TitleText from "../../components/Texts/TitleText";
const Login = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { loading } = useSelector((status) => status.auth);
  const [signInResponse, setSignInResponse] = useState(null);

  // ✅ New form state
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // ✅ Handle input changes and clear error
  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
    if (errors[key]) {
      setErrors({ ...errors, [key]: "" });
    }
  };

  const handleForget = () => {
    navigation.navigate(Stacks.AuthStack, {
      screen: Screens.FORGET,
    });
  };

  const handleLogin = () => {
    const validationErrors = validateFields(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(
        getSignInResponse({
          email: formData.email,
          password: formData.password,
        })
      )
        .unwrap()
        .then((data) => {
          setSignInResponse(data.response.data);
          const authData = data.response.data.authResponse;

          // ✅ Save JWT token
          storeData(StorageKeys.JWT_TOKEN, authData.jwt);
          // ✅ Navigate to UnderDevelopment screen
          navigation.navigate(Stacks.MainStack, {
            screen: Screens.UNDER_DEVELOPMENT,
          });
          // Handle response here
        })
        .catch((error) => {
          if (error.response) {
            showRetryAlert(error.response.message, () => {
              handleLogin();
            });
            console.log("Login=> ERROR", error.response.message);
          } else if (error.message) {
            if (error.message === Strings.sessionExpired) {
              showExpireAlert(Strings.sessionHasBeenExpired, () => {
                removeData(StorageKeys.JWT_TOKEN).then(() => {
                  // This is a sample code, in other APIs move to login screen when session expired.
                  // navigation.popToTop();
                  // navigation.popTo(Screens.HOME);
                });
              });
            } else {
              showRetryAlert(error.message, () => {
                handleLogin();
              });
            }
            console.log("Login=> ERROR(else-if)", error.message);
          } else {
            console.log(`Login=> ERROR(catch): ${JSON.stringify(error)}`);
          }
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
        <TitleText>{Strings.login}</TitleText>

        <CustomInputFields
          placeholder={Strings.email}
          value={formData.email}
          onChangeText={(text) => handleChange(Keys.email, text)}
          errorMessage={errors.email}
          keyboardType={Keys.emailAddress}
        />
        <CustomInputFields
          placeholder={Strings.password}
          secureTextEntry
          value={formData.password}
          onChangeText={(text) => handleChange(Keys.password, text)}
          errorMessage={errors.password}
        />
      </View>

      <View style={styles.buttonContainer}>
        <View style={{ marginVertical: 1 }}>
          <PrimaryButton text={Strings.continue} onPress={handleLogin} />
        </View>
        <TouchableOpacity onPress={handleForget}>
          <Text style={styles.forgot}>{Strings.forgetPassword}</Text>
        </TouchableOpacity>
      </View>
      <Loader visible={loading} />
    </View>
  );
};

export default Login;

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
  forgot: {
    color: Colors.primaryYellow_F9AC19,
    textAlign: "right",
    marginTop: 15,
    fontFamily: getInterRegular(),
    textDecorationLine: "underline",
  },
});
