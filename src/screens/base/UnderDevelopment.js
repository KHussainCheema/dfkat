import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { Colors } from "../../constants/Colors";
import Toolbar from "../../components/toolbars/Toolbar";
import { Strings } from "../../constants/Strings";
import FocusAwareStatusBar from "../../wrappers/FocusAwareStatusBar";
import { SafeAreaView } from "react-native-safe-area-context";

const UnderDevelopment = () => {
  const navigation = useNavigation();

  const handleBackPress = () => {
    navigation.goBack();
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
        text={Strings.underDevelopment}
        onBackPress={handleBackPress}
        bgColor={Colors.primaryYellow_F9AC19}
      />
      <View style={styles.contentContainer}>
        <Text>{Strings.underDevelopment}</Text>
      </View>
    </View>
  );
};

export default UnderDevelopment;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
