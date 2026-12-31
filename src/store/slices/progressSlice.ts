// progressSlice — lightweight reading-progress state.
//
// Tracks which concept pages the learner has visited/completed, keyed by a
// stable "language/slug" route key. Kept intentionally small and serializable
// so it can be persisted to localStorage by a client effect if desired.

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ProgressState {
  /** Map of route key -> true for visited/completed concepts. */
  visited: Record<string, boolean>;
}

const initialState: ProgressState = {
  visited: {},
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    markVisited(state, action: PayloadAction<string>) {
      state.visited[action.payload] = true;
    },
    clearVisited(state, action: PayloadAction<string>) {
      delete state.visited[action.payload];
    },
    resetProgress(state) {
      state.visited = {};
    },
    /** Hydrate from a persisted snapshot. */
    setProgress(state, action: PayloadAction<Record<string, boolean>>) {
      state.visited = action.payload || {};
    },
  },
});

export const { markVisited, clearVisited, resetProgress, setProgress } =
  progressSlice.actions;

export default progressSlice.reducer;
