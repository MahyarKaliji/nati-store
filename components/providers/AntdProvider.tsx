"use client";

import { useTheme } from "@/app/_theme";
import { ConfigProvider, ThemeConfig } from "antd";
import { ReactNode } from "react";
import { useOverride } from "./override";
import { GlobalStyle } from "@/app/_styles/global.style";

interface IProps {
  children: ReactNode;
}

export default function AntdProvider({ children }: IProps) {
  const { themeType } = useTheme();
  const overrideToken = useOverride();
  const antdTheme: ThemeConfig = {
    components: overrideToken,
    hashed: false,
    token: {
      fontFamily: "IRANSansXFaNum",
      colorPrimary: themeType === "dark" ? "#f4b740" : "#a72f3b",
    },
  };

  return (
    <ConfigProvider theme={antdTheme}>
      <GlobalStyle />
      {children}
    </ConfigProvider>
  );
}
