import {
  Alert,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useState } from "react";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
// import { isCameraPresent } from "react-native-device-info";
import PermissionUtils from "../../utils/PermissionUtils";
import ImagesPaths from "../../constants/ImagesPaths";
import { isCameraPresent } from "react-native-device-info";

const ImagePicker = ({ onTakeImage, visible, onClose }) => {
  const [image, setSelectedImage] = useState("");
  const handleCancel = () => {
    onClose(); // Close without selecting an image
  };

  let options = {
    mediaType: "photo",
    quality: 1,
    selectionLimit: 1,
    presentationStyle: "popover",
    maxWidth: 200,
    maxHeight: 200,
    aspect: [16, 9],
  };

  async function openCamera() {
    try {
      const result = await launchCamera(options);
      setSelectedImage(result?.assets[0]?.uri);
      onTakeImage(result?.assets[0]?.uri);
    } catch (error) {
      Alert.alert("Error Camera", error.message);
    }
  }

  async function openGallery() {
    try {
      const result = await launchImageLibrary(options);
      setSelectedImage(result?.assets[0]?.uri);
      onTakeImage(result?.assets[0]?.uri);
    } catch (error) {
      Alert.alert("Error Gallery", error.message);
    }
  }

  const cameraPresent = async () => {
    try {
      const hasCamera = await isCameraPresent();
      return hasCamera;
    } catch (e) {
      // error will be thrown if the camera could not be queried or opened by the CameraManager on Android
      Alert.alert("Alert", "Something went wrong to launch the camera");
      return false;
    }
  };

  const handleCameraPermission = async () => {
    const granted = await PermissionUtils.requestCameraPermission();
    const isCameraPresent = await cameraPresent();

    if (granted) {
      if (isCameraPresent) {
        openCamera();
      } else {
        Alert.alert("No Camera", "Your device does not have a camera.");
      }
    } else {
      PermissionUtils.showPermissionAlert();
    }
  };

  const handleGalleryPermission = async () => {
    const granted = await PermissionUtils.requestGalleryPermission();
    if (granted) {
      openGallery();
    } else {
      PermissionUtils.showPermissionAlert();
    }
  };
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={handleCancel}>
        <View style={styles.modalOverlay}>
          {/* <FocusAwareStatusBar
                barStyle="dark-content"
                backgroundColor={Colors.loaderBackground}
              /> */}
          <View style={styles.bottomSheet}>
            {/* Toolbar */}
            <View style={styles.toolbar}>
              <Text style={styles.toolbarButton}>Select an Option</Text>
              <TouchableOpacity onPress={handleCancel}>
                <Image
                  source={ImagesPaths.icCameraBlack}
                  style={styles.icCrossBlack}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.cameraGalleryContainer}>
              <TouchableOpacity
                onPress={handleCameraPermission}
                activeOpacity={0.5}
                style={styles.cameraGalleryButton}
              >
                <View style={styles.buttonView}>
                  <Image
                    source={ImagesPaths.icCameraBlack}
                    style={styles.icCameraGallery}
                  />
                  <Text style={styles.cameraGalleryText}>{"Camera"}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleGalleryPermission}
                activeOpacity={0.5}
                style={styles.cameraGalleryButton}
              >
                <View style={styles.buttonView}>
                  <Image
                    source={ImagesPaths.icCameraBlack}
                    style={styles.icCameraGallery}
                  />
                  <Text style={styles.cameraGalleryText}>{"Gallery"}</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ImagePicker;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.1)", // Dimmed background
  },
  bottomSheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
  },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 18,
    borderBottomWidth: 0,
    borderColor: "#D0D5DD",
  },
  toolbarButton: {
    fontSize: 16,
    fontFamily: Platform.OS === "android" ? "Inter-Bold" : "Inter24pt-Bold",
    color: "#344054",
  },
  icCrossBlack: {
    width: 24,
    height: 24,
  },
  cameraGalleryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginVertical: 20,
  },
  cameraGalleryButton: {
    flex: 1,
    backgroundColor: "#ecf0f1",
    borderRadius: 8,
    paddingVertical: 12,
    marginHorizontal: 6,
  },
  icCameraGallery: {
    width: 20,
    height: 20,
  },
  cameraGalleryText: {
    fontSize: 14,
    fontFamily:
      Platform.OS === "android" ? "Inter-Regular" : "Inter24pt-Regular",
    color: "#344054",
  },
  buttonView: {
    alignItems: "center",
    justifyContent: "center",
  },
});
