// uiSlice — client-side UI state for the Dev Learning Platform.
//
// Holds: the appearance theme (constrained to 'light' | 'dark' | 'system'),
// the id of the code block currently showing "Copied!" feedback (at most one),
// the open/closed state of the navigation drawer and the topic sidebar drawer,
// and the set of expanded topic-tree node ids in the sidebar.

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

/** Allowed theme modes. `setTheme` rejects anything outside this set. */
export const THEMES = Object.freeze(['light', 'dark', 'system'] as const);

export type Theme = (typeof THEMES)[number];

export interface UiState {
  theme: Theme;
  /** id of the block currently showing copy feedback */
  copiedBlockId: string | null;
  /** desktop topic sidebar collapsed/expanded */
  sidebarOpen: boolean;
  /** mobile off-canvas navigation drawer */
  navDrawerOpen: boolean;
  /** mobile off-canvas topic-sidebar drawer */
  sidebarDrawerOpen: boolean;
  /** desktop mega menu: which category key is hovered/active (null = closed) */
  megaMenuOpen: string | null;
  /** mobile nav: set of expanded category accordion keys */
  mobileExpandedCategories: Record<string, boolean>;
  /** Expanded topic-tree node ids, keyed by id -> true. */
  expandedNodes: Record<string, boolean>;
}

const initialState: UiState = {
  theme: 'system',
  copiedBlockId: null,
  sidebarOpen: true,
  navDrawerOpen: false,
  sidebarDrawerOpen: false,
  megaMenuOpen: null,
  mobileExpandedCategories: {},
  expandedNodes: {},
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    /**
     * Mark a single code block as copied. Enforces the "single active copy"
     * invariant — setting a new id replaces any previous one.
     */
    setCopied(state, action: PayloadAction<string | null>) {
      state.copiedBlockId = action.payload;
    },
    /** Clear copy feedback. */
    clearCopied(state) {
      state.copiedBlockId = null;
    },
    /**
     * Set the appearance theme. Values outside THEMES are ignored so the
     * store can never hold an invalid mode.
     */
    setTheme(state, action: PayloadAction<Theme>) {
      if ((THEMES as readonly string[]).includes(action.payload)) {
        state.theme = action.payload;
      }
    },
    // Desktop sidebar collapse/expand
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action: PayloadAction<boolean>) {
      state.sidebarOpen = Boolean(action.payload);
    },
    // Mobile navigation drawer
    toggleNavDrawer(state) {
      state.navDrawerOpen = !state.navDrawerOpen;
    },
    setNavDrawerOpen(state, action: PayloadAction<boolean>) {
      state.navDrawerOpen = Boolean(action.payload);
    },
    // Mobile topic-sidebar drawer
    toggleSidebarDrawer(state) {
      state.sidebarDrawerOpen = !state.sidebarDrawerOpen;
    },
    setSidebarDrawerOpen(state, action: PayloadAction<boolean>) {
      state.sidebarDrawerOpen = Boolean(action.payload);
    },
    /** Toggle a single topic-tree node — accordion style: only one open at a time. */
    toggleNode(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.expandedNodes[id]) {
        // Closing the current node
        delete state.expandedNodes[id];
      } else {
        // Close all others, open only this one
        state.expandedNodes = { [id]: true };
      }
    },
    /** Explicitly set a node's expanded state. */
    setNodeExpanded(
      state,
      action: PayloadAction<{ id: string; expanded: boolean }>
    ) {
      const { id, expanded } = action.payload;
      if (expanded) {
        state.expandedNodes[id] = true;
      } else {
        delete state.expandedNodes[id];
      }
    },
    /** Replace the whole expanded-node map (e.g. when seeding from a route). */
    setExpandedNodes(state, action: PayloadAction<Record<string, boolean>>) {
      state.expandedNodes = action.payload || {};
    },
    // Mega menu (desktop)
    setMegaMenuOpen(state, action: PayloadAction<string | null>) {
      state.megaMenuOpen = action.payload; // category key or null
    },
    // Mobile accordion categories — only one open at a time
    toggleMobileCategory(state, action: PayloadAction<string>) {
      const key = action.payload;
      if (state.mobileExpandedCategories[key]) {
        state.mobileExpandedCategories = {};
      } else {
        state.mobileExpandedCategories = { [key]: true };
      }
    },
  },
});

export const {
  setCopied,
  clearCopied,
  setTheme,
  toggleSidebar,
  setSidebarOpen,
  toggleNavDrawer,
  setNavDrawerOpen,
  toggleSidebarDrawer,
  setSidebarDrawerOpen,
  toggleNode,
  setNodeExpanded,
  setExpandedNodes,
  setMegaMenuOpen,
  toggleMobileCategory,
} = uiSlice.actions;

export default uiSlice.reducer;
