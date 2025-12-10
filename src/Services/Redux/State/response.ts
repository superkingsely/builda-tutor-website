import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ResponseData {
  courseToTake: string;
  otherSuggestedCourses: string[];
  personalityTraitMethod: string[];
}

interface ResponseState {
  responseData: ResponseData;
}

const initialState: ResponseState = {
  responseData: {
    courseToTake: "",
    otherSuggestedCourses: [],
    personalityTraitMethod: [],
  },
};

const responseSlice = createSlice({
  name: "response",
  initialState,
  reducers: {
    setResponseData: (state, action: PayloadAction<ResponseData>) => {
      state.responseData = action.payload;
    },
  },
});

export const { setResponseData } = responseSlice.actions;
export default responseSlice.reducer;
