// searchSlice — client-side search state.
//
// Holds the current query string and the list of matching results produced by
// the flat search index (see lib/search-index.ts). The search page subscribes
// to this slice to render results without any server round-trip.

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SearchEntry } from '@/lib/types';

export interface SearchState {
  /** current query text */
  query: string;
  results: SearchEntry[];
}

const initialState: SearchState = {
  query: '',
  results: [],
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload ?? '';
    },
    setResults(state, action: PayloadAction<SearchEntry[]>) {
      state.results = Array.isArray(action.payload) ? action.payload : [];
    },
    clearSearch(state) {
      state.query = '';
      state.results = [];
    },
  },
});

export const { setQuery, setResults, clearSearch } = searchSlice.actions;

export default searchSlice.reducer;
