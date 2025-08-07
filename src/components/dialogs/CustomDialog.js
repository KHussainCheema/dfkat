import {
  Modal,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React from "react";
import { Colors } from "../../constants/Colors";
import { getInterRegular } from "../../constants/Fonts";
import TextButton from "../buttons/TextButton";

const CustomDialog = ({
  visible,
  onClose,
  title,
  description,
  yesButtonText,
  noButtonText,
  onPositiveAction,
}) => {
  const handleCancel = () => {
    onClose();
  };

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent={true}
    >
      <TouchableWithoutFeedback>
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            <View style={styles.innerView}>
              <View style={styles.toolbar}>
                <Text style={styles.toolbarButton}>{title}</Text>
              </View>

              <View style={styles.contentContainer}>
                <Text style={styles.descriptionText}>{description}</Text>
              </View>
            </View>
            <View style={styles.buttonView}>
              <View style={{ marginEnd: 20 }}>
                <TextButton text={noButtonText} onPress={handleCancel} />
              </View>
              <View style={{ marginHorizontal: 10 }}>
                <TextButton text={yesButtonText} onPress={onPositiveAction} />
              </View>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CustomDialog;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: Colors.loaderBackground,
  },
  bottomSheet: {
    backgroundColor: Colors.navyBlue_2A2E43,
    borderRadius: 20,
    marginHorizontal: 20,
  },
  innerView: {
    backgroundColor: Colors.cream_F8F4ED,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginHorizontal: 3,
    marginTop: 3,
  },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 18,
    borderBottomWidth: 0,
    borderColor: Colors.inputBorder_D0D5DD,
  },
  toolbarButton: {
    fontSize: 20,
    fontFamily: getInterRegular(),
    color: Colors.grey_C7C7C7,
  },
  icCrossBlack: {
    width: 24,
    height: 24,
  },
  contentContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  descriptionText: {
    fontSize: 14,
    fontFamily: getInterRegular(),
    color: Colors.grey_C7C7C7,
    textAlign: "justify",
  },
  buttonView: {
    marginBottom: 20,
    marginHorizontal: 20,
    paddingTop: 20,
    flexDirection: "row",
    alignSelf: "flex-end",
  },
});
