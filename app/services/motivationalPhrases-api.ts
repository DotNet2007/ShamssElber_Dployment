
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthHandling } from "./baseQuery";

// =========================================================
// Types
// =========================================================

export interface MotivationalPhrase {
  Id: number;
  Phrase: string;
}

export interface RandomMotivationalPhraseResponse {
  success: boolean;
  message: string;
  data: MotivationalPhrase | null;
}

// =========================================================
// Motivational Phrases API
// =========================================================

export const motivationalPhrasesApi = createApi({
  reducerPath: "motivationalPhrasesApi",
  baseQuery: baseQueryWithAuthHandling,
  tagTypes: ["MotivationalPhrases"],

  endpoints: (builder) => ({

    // =====================================================
    // Get One Random Motivational Phrase
    // GET /api/motivational-phrases/random
    // =====================================================

    getRandomMotivationalPhrase: builder.query< RandomMotivationalPhraseResponse, void >({
      query: () => ({
        url: "/api/motivational-phrases/random",
        method: "GET",
      }),
      providesTags: ["MotivationalPhrases"],
    }),

  }),
});

// =========================================================
// Hooks
// =========================================================

export const {
  useGetRandomMotivationalPhraseQuery,
  useLazyGetRandomMotivationalPhraseQuery,
} = motivationalPhrasesApi;
