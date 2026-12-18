"use client";

import { CookieKeys } from "@/constants/cookies";
import React, {
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { ThemeProvider } from "styled-components";
import { darkColors, lightColors } from "./ts";

const lightTheme = {
  colors: lightColors,
};

export type Theme = typeof lightTheme;
export type ThemeType = "dark" | "light";
export interface ThemeContextValue {
  theme: Theme;
  themeType: ThemeType;
  isDarkTheme: boolean;
  toggleThemeType: () => void;
  setThemeType: React.Dispatch<React.SetStateAction<ThemeType>>;
}

export const ThemeContext = React.createContext<ThemeContextValue>({
  theme: lightTheme,
  themeType: "light",
  isDarkTheme: false,
  setThemeType: () => {},
  toggleThemeType: () => {},
});

export const useTheme = () => useContext<ThemeContextValue>(ThemeContext);

interface ThemeContextProviderProps extends PropsWithChildren {
  initialTheme: ThemeType;
}

export const ThemeContextProvider: React.FC<ThemeContextProviderProps> = ({
  children,
  initialTheme,
}) => {
  const [themeType, setThemeTypeState] = useState<ThemeType>(initialTheme);

  const setThemeType = useCallback<
    React.Dispatch<React.SetStateAction<ThemeType>>
  >(
    (value) => {
      const newTheme = typeof value === "function" ? value(themeType) : value;
      setThemeTypeState(newTheme);
      document.cookie = `${CookieKeys.theme}=${newTheme}; path=/; max-age=31536000; SameSite=Lax`;
    },
    [themeType],
  );
  const toggleThemeType = useCallback(() => {
    setThemeType(themeType === "dark" ? "light" : "dark");
  }, [themeType, setThemeType]);
  const isDarkTheme = useMemo(() => themeType === "dark", [themeType]);
  const colors: typeof lightColors = useMemo(
    () => (isDarkTheme ? darkColors : lightColors),
    [isDarkTheme],
  );
  const theme = useMemo(() => {
    return { colors };
  }, [colors]);

  const contextValue = useMemo(
    () => ({
      theme,
      themeType,
      isDarkTheme,
      setThemeType,
      toggleThemeType,
    }),
    [theme, themeType, isDarkTheme, setThemeType, toggleThemeType],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;
