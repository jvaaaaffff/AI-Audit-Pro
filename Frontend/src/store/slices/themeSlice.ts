import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeState = 'light' | 'dark';

const initialState = 'light' as ThemeState;

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => (state === 'light' ? 'dark' : 'light') as ThemeState,
    setTheme: (state, action: PayloadAction<ThemeState>) => action.payload,
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
