import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";
import { Colors } from "../../constants/Colors";
import TextButton from "../buttons/TextButton";
import { getInterRegular } from "../../constants/Fonts";

const UpdateDialog = ({
  visible,
  title,
  description,
  buttonText,
  onPositiveAction,
  isForceUpdate,
  onClose,
}) => {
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
          <View style={styles.dialogArea}>
            <View style={styles.innerView}>
              <View style={styles.toolbar}>
                <Text style={styles.toolbarButton}>{title}</Text>
              </View>

              <View style={styles.contentContainer}>
                <Text style={styles.descriptionText}>{description}</Text>
              </View>
            </View>

            {!isForceUpdate && (
              <View style={styles.buttonView}>
                <View style={{ marginHorizontal: 10 }}>
                  <TextButton text={buttonText} onPress={onPositiveAction} />
                </View>
              </View>
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default UpdateDialog;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: Colors.loaderBackground,
  },
  dialogArea: {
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
    paddingVertical: 20,
  },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 0,
    borderColor: Colors.inputBorder_D0D5DD,
  },
  toolbarButton: {
    fontSize: 22,
    fontFamily: getInterRegular(),
    color: Colors.grey_C7C7C7,
  },
  contentContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  descriptionText: {
    fontSize: 16,
    fontFamily: getInterRegular(),
    color: Colors.grey_C7C7C7,
  },
  buttonView: {
    marginBottom: 20,
    marginHorizontal: 20,
    paddingTop: 20,
    flexDirection: "row",
    alignSelf: "flex-end",
  },
});
