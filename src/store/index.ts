// Redux Toolkit store — combines the client-side UI slices.
//
// A factory (`makeStore`) is exported so tests (and the per-request server
// boundary, if ever needed) can create isolated store instances. A default
// singleton is created for the client provider.
//
// RootState is derived from a standalone `rootReducer` (not from the store
// factory) so that `makeStore`'s `preloadedState` parameter can reference
// RootState without a circular type reference.

import { combineReducers, configureStore } from '@reduxjs/toolkit';

import uiReducer from './slices/uiSlice';
import searchReducer from './slices/searchSlice';
import progressReducer from './slices/progressSlice';
import authReducer from './slices/authSlice';

const rootReducer = combineReducers({
  ui: uiReducer,
  search: searchReducer,
  progress: progressReducer,
  auth: authReducer,
});

/** The root state shape, inferred from the combined reducers. */
export type RootState = ReturnType<typeof rootReducer>;

export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
  });
}

const store = makeStore();

/** The configured store type. */
export type AppStore = ReturnType<typeof makeStore>;
/** The store's dispatch type (thunk-aware). */
export type AppDispatch = AppStore['dispatch'];

export default store;
