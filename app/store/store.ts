import { configureStore } from "@reduxjs/toolkit";
import { videosDropdownAPI } from "../services/sectors-api";
import { videosApi } from "../services/videos-api";
import { audiosApi } from "../services/audios-api";
import { motivationalPhrasesApi } from "../services/motivationalPhrases-api";
import { centerVisionApi } from "../services/centerVision-api";



export const store = configureStore({
  reducer: {
    [videosDropdownAPI.reducerPath]: videosDropdownAPI.reducer,
    [videosApi.reducerPath]: videosApi.reducer,
    [audiosApi.reducerPath]: audiosApi.reducer,
    [motivationalPhrasesApi.reducerPath]: motivationalPhrasesApi.reducer,
    [centerVisionApi.reducerPath]: centerVisionApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      videosDropdownAPI.middleware,
      videosApi.middleware,
      audiosApi.middleware,
      motivationalPhrasesApi.middleware,
      centerVisionApi.middleware
    ),
});

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch = typeof store.dispatch;