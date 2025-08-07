import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axiosInstance";
import { Strings } from "../../constants/Strings";
import { Platform } from "react-native";
import { Constants } from "../../constants/Constants";
import coursesResponse from "../../../assets/dummyData/coursesResponse.json";

export const getCoursesRequest = createAsyncThunk(
  "courses/getCourse",
  async (data, { rejectWithValue }) => {
    try {
      if (Constants.isDummyData) {
        return coursesResponse; // Return mock data when isDummyData is true
      }

      const response = await axiosInstance.get("/user/courses", {
        //data: {},
        params: data,
      });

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

export const updateCoursesRequest = createAsyncThunk(
  "courses/updateCourses",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch("/user/update-courses", data);
      if (response && response.data) {
        return response.data;
      }
    } catch (error) {
      if (!error.response) {
        return rejectWithValue({ message: Strings.pleaseConnectToWorking });
      } else {
        return rejectWithValue(error.response && error.response.data);
      }
    }
  }
);
