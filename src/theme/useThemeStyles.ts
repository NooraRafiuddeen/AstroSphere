import { useMemo } from 'react';
import { useAppSelector } from '../store/hooks';
import {
  darkThemeColors,
  lightThemeColors,
  type ThemeColors,
} from './index';

export function useThemeColors(): ThemeColors {
  const isLight = useAppSelector((state) => state.content.isLightMode);
  return isLight ? lightThemeColors : darkThemeColors;
}

export function useThemeStyles<T>(
  createStyles: (colors: ThemeColors) => T,
): { colors: ThemeColors; styles: T } {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors, createStyles]);
  return { colors, styles };
}
