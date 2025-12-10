"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AnswerState {
  selectedAnswers: {
    email: string;
    answer1: string;
    answer2: string;
    answer3: string;
    answer4: string;
    answer5: string;
    answer6: string;
    answer7: string;
    answer8: string;
    [key: string]: string; // For type flexibility
  };
}

const initialState: AnswerState = {
  selectedAnswers: {
    email: "",
    answer1: "",
    answer2: "",
    answer3: "",
    answer4: "",
    answer5: "",
    answer6: "",
    answer7: "",
    answer8: "",
  },
};

const answersSlice = createSlice({
  name: "answers",
  initialState,
  reducers: {
    saveAnswer: (state, action: PayloadAction<{ num: string; answer: string }>) => {
      // The num param could be "fullname", "email", "answer1", etc.
      state.selectedAnswers[action.payload.num] = action.payload.answer;
    },
    // Reset all answers
    resetAnswers: (state) => {
      state.selectedAnswers = initialState.selectedAnswers;
    },
    // For form submission we might want to set all answers at once
    setAllAnswers: (state, action: PayloadAction<AnswerState["selectedAnswers"]>) => {
      state.selectedAnswers = action.payload;
    }
  },
});

export const { saveAnswer, resetAnswers, setAllAnswers } = answersSlice.actions;
export default answersSlice.reducer;