import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./initialState";
import { getSignInResponse, sendOtpToEmail } from "../../apis/authApis";
import { confirmNewPassword } from "../../apis/authApis";
const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  extraReducers: (builder) => {
    // Sign in
    builder
      .addCase(getSignInResponse.pending, (status) => {
        status.loading = true;
        status.error = null;
        status.response = null;
      })
      .addCase(getSignInResponse.fulfilled, (status, action) => {
        status.loading = false;
        status.response = action.payload;
      })
      .addCase(getSignInResponse.rejected, (status, action) => {
        status.loading = false;
        status.error = action.payload;
      });
    // Forgot Password
    builder
      .addCase(sendOtpToEmail.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.otpResponse = null; // clear old OTP response if needed
      })
      .addCase(sendOtpToEmail.fulfilled, (state, action) => {
        state.loading = false;
        state.otpResponse = action.payload;
      })
      .addCase(sendOtpToEmail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Confirm New Password
    builder
      .addCase(confirmNewPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.resetPasswordResponse = null;
      })
      .addCase(confirmNewPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.resetPasswordResponse = action.payload;
      })
      .addCase(confirmNewPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default authSlice.reducer;
