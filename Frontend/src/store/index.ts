import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import auditReducer from './slices/auditSlice';

// Load initial state from local storage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('aiAuditState');
    if (serializedState === null) {
      return undefined;
    }
    return { audit: JSON.parse(serializedState) };
  } catch (err) {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    audit: auditReducer,
  },
  preloadedState: loadState(),
});

// Save state to local storage whenever it changes
store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem('aiAuditState', JSON.stringify(state.audit));
  } catch (err) {
    // Ignore write errors
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

