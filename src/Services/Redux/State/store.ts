"use client";

import { configureStore } from "@reduxjs/toolkit";
import questionReducer from './question';
import answersReducer from './answers';
import responseReducer from "./response";

export const store = configureStore({
  reducer: {
    questions: questionReducer,
    answers: answersReducer,
    responses: responseReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
