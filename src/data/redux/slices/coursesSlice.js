import { createSlice } from "@reduxjs/toolkit";
import {
  getCoursesRequest,
  updateCoursesRequest,
} from "../../apis/coursesApis";
import { initialState } from "./initialState";

const coursesSlice = createSlice({
  name: "courses",
  initialState: initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getCoursesRequest.pending, (status) => {
        status.loading = true;
        status.error = null;
        status.response = null;
      })
      .addCase(getCoursesRequest.fulfilled, (status, action) => {
        status.loading = false;
        status.response = action.payload;
      })
      .addCase(getCoursesRequest.rejected, (status, action) => {
        status.loading = false;
        status.error = action.payload;
      });
    // update courses
    builder
      .addCase(updateCoursesRequest.pending, (status) => {
        status.loading = true;
        status.error = null;
        status.response = null;
      })
      .addCase(updateCoursesRequest.fulfilled, (status, action) => {
        status.loading = false;
        status.response = action.payload;
      })
      .addCase(updateCoursesRequest.rejected, (status, action) => {
        status.loading = false;
        status.error = action.payload;
      });
  },
});
export default coursesSlice.reducer;
