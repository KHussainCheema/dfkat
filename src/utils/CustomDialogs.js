import {
  StyleSheet,
  Text,
  View,
  Modal,
  Dimensions,
  Image,
  TouchableWithoutFeedback,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React from "react";
import { Strings } from "../constants/Strings";
import ImagesPaths from "../constants/ImagesPaths";
import { Colors } from "../constants/Colors";
import {
  getInterMedium,
  getInterRegular,
  getInterSemiBold,
} from "../constants/Fonts";

const { width } = Dimensions.get("window");

export const ImagePickerDialog = ({ onPress, isVisible, openCamera }) => {
  return (
    <Modal
      animationType="fade"
      visible={Boolean(isVisible)}
      onRequestClose={onPress} // Handles Android back button press
      statusBarTranslucent={true}
      transparent
    >
      {/* Detect touch outside the modal */}
      <TouchableWithoutFeedback onPress={onPress}>
        <View style={styles.modalOverlay}>
          {/* Ensure modal content doesn't trigger close */}
          <TouchableWithoutFeedback>
            <View style={styles.mainContainer}>
              <Text style={styles.dialogTitle}>{Strings.selectImageFrom}</Text>

              <View style={styles.viewWrapper}>
                <TouchableOpacity
                  style={styles.itemContainer}
                  onPress={() => openCamera(Strings.camera)}
                >
                  <Image
                    source={ImagesPaths.dummyProfileImg}
                    tintColor={Colors.greyColor}
                    style={styles.image}
                  />
                  <Text style={styles.iconTitle}>{Strings.camera}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.itemContainer}
                  onPress={() => openCamera(Strings.gallery)}
                >
                  <Image
                    source={ImagesPaths.dummyProfileImg}
                    style={styles.image}
                  />
                  <Text style={styles.iconTitle}>{Strings.gallery}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export const ErrorDialog = ({
  title,
  desc,
  onOkPressed,
  onRetryPressed,
  onBackPressed,
  isError,
  isVisible,
}) => {
  return (
    <Modal
      animationType="fade"
      visible={Boolean(isVisible)}
      statusBarTranslucent={true}
      onRequestClose={onBackPressed} // Handles Android back button press
      transparent
    >
      {/* Detect touch outside the modal */}
      <TouchableWithoutFeedback onPress={onBackPressed}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={[styles.mainContainer, styles.erroMainContainer]}>
              <Text style={styles.errorDialogTitle}>{title}</Text>
              <Text style={styles.description}>{desc}</Text>
              <View style={styles.btnContainer}>
                <TouchableOpacity
                  style={styles.btnSyle}
                  onPress={onRetryPressed}
                >
                  <Text style={styles.btnTxt}>
                    {isError ? Strings.retry : Strings.cancel}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnSyle} onPress={onOkPressed}>
                  <Text style={styles.btnTxt}>{Strings.okay}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export const LoadingDialog = ({ isVisible }) => {
  return (
    <Modal
      animationType="fade"
      visible={Boolean(isVisible)}
      transparent
      statusBarTranslucent={true}
    >
      <View
        style={{
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: Colors.lightGreyColor,
        }}
      >
        <View
          style={{
            height: 80,
            width: 80,
            elevation: 5,
            padding: 50,
            backgroundColor: Colors.whiteColor,
            borderRadius: 8,
          }}
        >
          <ActivityIndicator color={Colors.greyColor} size={48} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.lightGreyColor,
  },
  viewWrapper: {
    width: "100%",
    flexDirection: "row",
    marginTop: 20,
    alignContent: "space-around",
    alignItems: "flex-end",
  },
  mainContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: "50%",
    left: "50%",
    elevation: 5,
    transform: [{ translateX: -(width * 0.4) }, { translateY: -90 }],
    padding: 12,
    width: width * 0.8,
    backgroundColor: Colors.whiteColor,
    borderRadius: 7,
  },
  erroMainContainer: {
    alignItems: "flex-start",
    padding: 20,
    borderRadius: 5,
  },
  dialogTitle: {
    color: Colors.greyColor,
    fontSize: 16,
    fontFamily: getInterMedium(),
    lineHeight: 18,
    marginTop: 5,
    width: "100%",
    textAlign: "left",
  },
  itemContainer: {
    flexDirection: "column",
    flex: 1,
    alignItems: "center",
  },
  iconTitle: {
    color: Colors.greyColor,
    fontSize: 14,
    fontFamily: getInterRegular(),
  },
  image: { width: 50, height: 50 },
  errorDialogTitle: {
    color: Colors.greyColor,
    fontSize: 17,
    fontFamily: getInterMedium(),
    lineHeight: 18,
    width: "100%",
    textAlign: "left",
  },
  description: {
    color: Colors.greyColor,
    fontSize: 14,
    fontFamily: getInterRegular(),
    marginVertical: 13,
  },
  btnContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignSelf: "flex-end",
    marginTop: 10,
  },
  btnSyle: {
    elevation: 3,
    backgroundColor: Colors.whiteColor,
    paddingVertical: 7,
    paddingHorizontal: 18,
    borderRadius: 4,
    marginStart: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  btnTxt: {
    color: Colors.greyColor,
    fontFamily: getInterSemiBold(),
    fontSize: 13,
  },
});
