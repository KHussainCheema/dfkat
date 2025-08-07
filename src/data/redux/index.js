import { combineReducers } from "redux";
import coursesSlice from "./slices/coursesSlice";
import authSlice from "./slices/authSlice";

export const rootReducer = combineReducers({
  courses: coursesSlice,
  auth: authSlice,
});
