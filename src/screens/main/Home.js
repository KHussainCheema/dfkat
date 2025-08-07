import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Android } from "../../../assets/svgs";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import ImagePicker from "../../components/bottomSheets/ImagePicker";
import {
  getCurrentTimeZone,
  getDeviceIdentifier,
  getDeviceType,
  getMyDeviceName,
} from "../../utils/DeviceUtils";
import { getInterExtraLight } from "../../constants/Fonts";
import { Colors } from "../../constants/Colors";
import { Strings } from "../../constants/Strings";
import ImagesPaths from "../../constants/ImagesPaths";
import { useToast } from "../../services/toastProvider/ToastContext";
import Config from "react-native-config";
import { useIsFocused } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import DeviceInfo from "react-native-device-info";
import { getCoursesRequest } from "../../data/apis/coursesApis";
import { CourseType, UserTypes } from "../../enums/Enums";
import { showExpireAlert, showRetryAlert } from "../../utils/AlertUtils";
import { removeData } from "../../utils/AsyncStorageUtils2";
import { Screens } from "../../constants/Screens";
import Loader from "../../components/loaders/Loader";

const Home = () => {
  const { showToast } = useToast();
  const isFocused = useIsFocused();
  const [courses, setCourses] = useState([{}]);

  const { loading } = useSelector((status) => status.courses);
  const dispatch = useDispatch();

  const [selectedImage, setSelectedImage] = useState("");
  const [selectedImageError, setSelectedImageError] = useState("");
  const [isPickerVisible, setPickerVisible] = useState(false);

  const openPicker = () => setPickerVisible(true);
  const closePicker = () => setPickerVisible(false);

  const handleSelectedImage = (image) => {
    setSelectedImage(image);
    setSelectedImageError("");
    closePicker();
    showToast("Image selected");
    console.log("Home=> Selected Image", image);
  };

  const handleCameraButtonClick = () => {
    openPicker();
  };

  const getAppInfo = () => {
    const version = DeviceInfo.getVersion(); // App version name
    const buildNumber = DeviceInfo.getBuildNumber(); // Build number
    const minVersion = DeviceInfo.getReadableVersion(); // Minimum version (if available)

    //console.log('Version Name:', version);
    //console.log('Build Number:', buildNumber);
    //console.log('Minimum Version:', minVersion);
  };

  useEffect(() => {
    const getDeviceInfo = async () => {
      const deviceName = await getMyDeviceName();
      const deviceIdentifier = await getDeviceIdentifier();
      const deviceType = getDeviceType();
      const timeZone = getCurrentTimeZone();
      console.log("MainApp: Device Name: ", deviceName);
      console.log("MainApp: Device Identifier: ", deviceIdentifier);
      console.log("MainApp: Device Type: ", deviceType);
      console.log("MainApp: Timezone: ", timeZone);
    };

    // getDeviceInfo();
    // getAppInfo();

    if (isFocused) {
      getSchoolMajor();
    }
  }, [isFocused]);

  // Function to call API
  const getSchoolMajor = () => {
    dispatch(
      getCoursesRequest({
        type: CourseType.SCHOOL,
        userType: UserTypes.TUTOR,
      })
    )
      .unwrap()
      .then((data) => {
        setCourses(data.response.data.school);
      })
      .catch((error) => {
        if (error.response) {
          showRetryAlert(error.response.message, () => {
            getSchoolMajor();
          });
          console.log("Home=> ERROR", error.response.message);
        } else if (error.message) {
          if (error.message === Strings.sessionExpired) {
            showExpireAlert(Strings.sessionHasBeenExpired, () => {
              removeData("_key_jwt").then(() => {
                // navigation.popToTop();
                navigation.popTo(Screens.HOME);
              });
            });
          } else {
            showRetryAlert(error.message, () => {
              getSchoolMajor();
            });
          }
          //console.log('HomeScreen=> ERROR(else-if)', error.message);
        } else {
          console.log(`Home=> ERROR(catch): ${JSON.stringify(error)}`);
        }
      });
  };

  return (
    <View style={styles.root}>
      <SafeAreaView>
        <Image
          style={styles.image}
          source={
            selectedImage ? { uri: selectedImage } : ImagesPaths.dummyProfileImg
          }
        />

        <Text style={styles.text}>{Config.ENV}</Text>
        <Android height={100} width={100} />

        <View style={{ marginTop: 32 }}>
          <PrimaryButton
            text={Strings.camera}
            onPress={handleCameraButtonClick}
          />
        </View>

        <FlatList
          data={courses}
          key={({ item }) => item.id}
          style={styles.listStyle}
          renderItem={({ item, index }) => <Text>{item.title}</Text>}
        />

        <ImagePicker
          visible={isPickerVisible}
          onTakeImage={handleSelectedImage}
          onClose={closePicker}
        />

        <Loader visible={loading} />
      </SafeAreaView>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
  },
  text: {
    fontFamily: getInterExtraLight(),
    fontSize: 20,
    marginVertical: 20,
    color: Colors.greenColor,
    textAlign: "center",
  },
  image: {
    width: 200,
    height: 200,
  },
});
