import { configureStore } from "@reduxjs/toolkit";
import { videosDropdownAPI } from "../services/sectors-api";
import { videosApi } from "../services/videos-api";
import { audiosApi } from "../services/audios-api";
import { motivationalPhrasesApi } from "../services/motivationalPhrases-api";
import { centerVisionApi } from "../services/centerVision-api";
import { imagesApi } from "../services/images-api";
import { storageApi } from "../services/storage-api";
import { usersApi } from "../services/users-api";
import { btsApi } from "../services/bts-api";



export const store = configureStore({
  reducer: {
    [videosDropdownAPI.reducerPath]: videosDropdownAPI.reducer,
    [videosApi.reducerPath]: videosApi.reducer,
    [audiosApi.reducerPath]: audiosApi.reducer,
    [imagesApi.reducerPath]: imagesApi.reducer,
    [motivationalPhrasesApi.reducerPath]: motivationalPhrasesApi.reducer,
    [centerVisionApi.reducerPath]: centerVisionApi.reducer,
    [storageApi.reducerPath]: storageApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
    [btsApi.reducerPath]: btsApi.reducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      videosDropdownAPI.middleware,
      videosApi.middleware,
      audiosApi.middleware,
      imagesApi.middleware,
      motivationalPhrasesApi.middleware,
      centerVisionApi.middleware,
      storageApi.middleware,
      usersApi.middleware,
      btsApi.middleware
      
    ),
});

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch = typeof store.dispatch;