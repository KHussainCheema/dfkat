import { createAsyncThunk } from "@reduxjs/toolkit";
import { Constants } from "../../constants/Constants";
import axiosInstance from "./axiosInstance";
import { Strings } from "../../constants/Strings";
import { Platform } from "react-native";

export const getSignInResponse = createAsyncThunk(
  "user/signin",
  async (data, { rejectWithValue }) => {
    try {
      if (Constants.isDummyData) {
        return {}; // Return dummy data {json file} when isDummyData is true
      }
      //   const response = await axiosInstance.post("user/signin", {
      //     data: data,
      //     // params: data,
      //   });
      const response = await axiosInstance.post("user/signin", data);

      if (response && response.data) {
        return response.data;
      }
    } catch (error) {
      console.log("Error Message:", error.message);
      //console.log('Error Request:', error.request);
      //console.log('Error Config:', JSON.stringify(error.config, null, 2));
      if (error.message === Strings.pleaseConnectToWorking) {
        if (Platform.OS === "android") {
          return rejectWithValue({ message: Strings.pleaseConnectToWorking });
        } else {
          return rejectWithValue({ message: Strings.somethingWentWrong });
        }
      } else if (error.message === Strings.sessionExpired) {
        return rejectWithValue({ message: Strings.sessionExpired });
      } else if (error.code === "ECONNABORTED") {
        return rejectWithValue({ message: Strings.requestTimeout });
      } else if (!error.response) {
        return rejectWithValue({ message: Strings.somethingWentWrong });
      } else {
        return rejectWithValue(error.response && error.response.data);
      }
    }
  }
);

export const sendOtpToEmail = createAsyncThunk(
  "user/email",
  async (data, { rejectWithValue }) => {
    try {
      if (Constants.isDummyData) {
        return {};
      }

      const response = await axiosInstance.post("user/email", data);

      if (response && response.data) {
        return response.data;
      }
    } catch (error) {
      console.log("Send OTP Error:", error.message);

      if (error.message === Strings.pleaseConnectToWorking) {
        return rejectWithValue({
          message:
            Platform.OS === "android"
              ? Strings.pleaseConnectToWorking
              : Strings.somethingWentWrong,
        });
      } else if (error.message === Strings.sessionExpired) {
        return rejectWithValue({ message: Strings.sessionExpired });
      } else if (error.code === "ECONNABORTED") {
        return rejectWithValue({ message: Strings.requestTimeout });
      } else if (!error.response) {
        return rejectWithValue({ message: Strings.somethingWentWrong });
      } else {
        const apiError = error.response?.data?.response;
        const message =
          apiError?.message || apiError?.errors || Strings.somethingWentWrong;
        return rejectWithValue({ message });
      }
    }
  }
);

export const confirmNewPassword = createAsyncThunk(
  "user/resetPassword",
  async (data, { rejectWithValue }) => {
    try {
      if (Constants.isDummyData) {
        return {};
      }

      const response = await axiosInstance.put("user/reset", data);

      if (response && response.status === 204) {
        return { message: "Password reset successfully" };
      }
    } catch (error) {
      console.log("Confirm New Password Error:", error.message);

      if (error.message === Strings.pleaseConnectToWorking) {
        return rejectWithValue({
          message:
            Platform.OS === "android"
              ? Strings.pleaseConnectToWorking
              : Strings.somethingWentWrong,
        });
      } else if (error.message === Strings.sessionExpired) {
        return rejectWithValue({ message: Strings.sessionExpired });
      } else if (error.code === "ECONNABORTED") {
        return rejectWithValue({ message: Strings.requestTimeout });
      } else if (!error.response) {
        return rejectWithValue({ message: Strings.somethingWentWrong });
      } else {
        return rejectWithValue({
          message:
            error.response?.data?.response?.message ||
            error.response?.data?.response?.errors ||
            Strings.somethingWentWrong,
        });
      }
    }
  }
);
