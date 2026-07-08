import { useEffect, type ReactNode } from 'react'
import { useAppDispatch, useAppSelector } from '../shared/hooks'
import { setTheme, getInitialTheme } from '../store/slices/themeSlice'

interface ThemeProviderProps {
  children: ReactNode
}

/**
 * Reads the saved/system theme once on mount, applies it to <html>
 * and keeps the Redux store in sync.
 */
export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((s) => s.theme.theme)

  // Apply theme on first load
  useEffect(() => {
    const initial = getInitialTheme()
    dispatch(setTheme(initial))
  }, []) // eslint-disable-line

  // Keep <html data-theme="..."> in sync whenever slice changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return <>{children}</>
}
