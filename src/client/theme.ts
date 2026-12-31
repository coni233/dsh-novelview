export interface ThemeSnapshot {
  active: {
    colorScheme: 'light' | 'dark'
  }
}

export type ThemeSelectorHook = <Selected>(
  selector: (snapshot: ThemeSnapshot) => Selected,
  isEqual?: (previous: Selected, next: Selected) => boolean,
) => Selected

export interface ThemeProps {
  useTheme: ThemeSelectorHook
}
