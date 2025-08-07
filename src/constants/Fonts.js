import { Platform } from "react-native";

// For iOS it is reading the PostScript Name not the File name
export const FontsIos = {
  interBold: "Inter24pt-Bold",
  interSemiBold: "Inter24pt-SemiBold",
  interExtraBold: "Inter24pt-ExtraBold",
  interLight: "Inter28pt-Light",
  interExtraLight: "Inter24pt-ExtraLight",
  interMedium: "Inter28pt-Medium",
  interRegular: "Inter24pt-Regular",
};

export const FontsAndroid = {
  interBold: "Inter-Bold",
  interSemiBold: "Inter-SemiBold",
  interExtraBold: "Inter-ExtraBold",
  interLight: "Inter-Light",
  interExtraLight: "Inter-ExtraLight",
  interMedium: "Inter-Medium",
  interRegular: "Inter-Regular",
};

export const getInterBold = () => {
  if (Platform.OS === "android") {
    return FontsAndroid.interBold;
  } else {
    return FontsIos.interBold;
  }
};

export const getInterSemiBold = () => {
  if (Platform.OS === "android") {
    return FontsAndroid.interSemiBold;
  } else {
    return FontsIos.interSemiBold;
  }
};

export const getInterExtraBold = () => {
  if (Platform.OS === "android") {
    return FontsAndroid.interExtraBold;
  } else {
    return FontsIos.interExtraBold;
  }
};

export const getInterLight = () => {
  if (Platform.OS === "android") {
    return FontsAndroid.interLight;
  } else {
    return FontsIos.interLight;
  }
};

export const getInterExtraLight = () => {
  if (Platform.OS === "android") {
    return FontsAndroid.interExtraLight;
  } else {
    return FontsIos.interExtraLight;
  }
};

export const getInterMedium = () => {
  if (Platform.OS === "android") {
    return FontsAndroid.interMedium;
  } else {
    return FontsIos.interMedium;
  }
};

export const getInterRegular = () => {
  if (Platform.OS === "android") {
    return FontsAndroid.interRegular;
  } else {
    return FontsIos.interRegular;
  }
};
