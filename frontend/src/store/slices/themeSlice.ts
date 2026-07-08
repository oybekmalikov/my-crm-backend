import { createSlice } from '@reduxjs/toolkit'

export type Theme = 'light' | 'dark'

const getInitialTheme = (): Theme => {
  const stored = localStorage.getItem('theme') as Theme | null
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

interface ThemeState {
  theme: Theme
}

const initialState: ThemeState = {
  theme: 'light', // safe default; real value applied in ThemeProvider
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: { payload: Theme }) => {
      state.theme = action.payload
      localStorage.setItem('theme', action.payload)
      document.documentElement.setAttribute('data-theme', action.payload)
    },
    toggleTheme: (state) => {
      const next: Theme = state.theme === 'light' ? 'dark' : 'light'
      state.theme = next
      localStorage.setItem('theme', next)
      document.documentElement.setAttribute('data-theme', next)
    },
  },
})

export const { setTheme, toggleTheme } = themeSlice.actions
export { getInitialTheme }
export default themeSlice.reducer
