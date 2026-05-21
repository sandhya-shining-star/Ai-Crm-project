import { configureStore, createSlice } from "@reduxjs/toolkit";

const interactionSlice = createSlice({
  name: "interaction",
  initialState: {
    form: {
      hcpName: "",
      interactionType: "Meeting",
      date: new Date().toISOString().split("T")[0],
      time: new Date().toTimeString().slice(0, 5),
      attendees: "",
      topicsDiscussed: "",
      materialsShared: [],
      samplesDistributed: [],
      sentiment: "Neutral",
      outcomes: "",
      followUpActions: "",
    },
    chatHistory: [],
    savedInteractions: [],
  },
  reducers: {
    updateForm: (state, action) => {
      state.form = { ...state.form, ...action.payload };
    },
    resetForm: (state) => {
      state.form = {
        hcpName: "",
        interactionType: "Meeting",
        date: new Date().toISOString().split("T")[0],
        time: new Date().toTimeString().slice(0, 5),
        attendees: "",
        topicsDiscussed: "",
        materialsShared: [],
        samplesDistributed: [],
        sentiment: "Neutral",
        outcomes: "",
        followUpActions: "",
      };
    },
    addMessage: (state, action) => {
      state.chatHistory.push(action.payload);
    },
    saveInteraction: (state, action) => {
      state.savedInteractions.push(action.payload);
    },
  },
});

export const { updateForm, resetForm, addMessage, saveInteraction } =
  interactionSlice.actions;

export const store = configureStore({
  reducer: {
    interaction: interactionSlice.reducer,
  },
});