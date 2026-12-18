"use client";

import { Button, ButtonProps } from "antd";
import React from "react";
import styled from "styled-components";

type ButtonUikitSize = "sm" | "md" | "lg";

interface ButtonUikitProps extends Omit<ButtonProps, "size"> {
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  size?: ButtonUikitSize;
  dir?: "ltr" | "rtl";
}

export const ButtonUikit: React.FC<ButtonUikitProps> = ({
  iconStart,
  iconEnd,
  children,
  size = "md",
  dir = "rtl",
  className = "",
  ...props
}) => {
  const sizeClasses: Record<ButtonUikitSize, string> = {
    sm: "!h-8 !px-3 !py-2 !text-caption4 [&_svg]:!w-4 [&_svg]:!h-4",
    md: "!h-10 !px-6 !py-2 !text-button2 [&_svg]:!w-6 [&_svg]:!h-6",
    lg: "!h-12 !px-6 !py-2 !text-button2 [&_svg]:!w-6 [&_svg]:!h-6",
  };

  return (
    <AntdButtonStyled
      $size={size}
      {...props}
      className={`inline-flex items-center justify-center transition-all ${sizeClasses[size]} ${className}`}
    >
      <span dir={dir} className="inline-flex items-center gap-1">
        {iconStart}
        {children && <span>{children}</span>}
        {iconEnd}
      </span>
    </AntdButtonStyled>
  );
};

const AntdButtonStyled = styled(Button)<{ $size: ButtonUikitSize }>`
  &.ant-btn {
    box-shadow: none;
    /* Primary - Solid */
    &.ant-btn-color-primary.ant-btn-variant-solid:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.Buttons.primary.priBtn};
    }
    &.ant-btn-color-primary.ant-btn-variant-solid:not(:disabled):hover {
      background-color: ${({ theme }) =>
        theme.colors.Buttons.primary.priBtnHov};
    }
    &.ant-btn-color-primary.ant-btn-variant-solid:not(:disabled):active {
      background-color: ${({ theme }) =>
        theme.colors.Buttons.primary.priBtnAct};
    }
    &.ant-btn-color-primary.ant-btn-variant-solid:disabled {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtnDisTxt};
      border: none;
      background-color: ${({ theme }) =>
        theme.colors.Buttons.primary.priBtnDisBg};
    }

    /* Primary - Outlined */
    &.ant-btn-color-primary.ant-btn-variant-outlined:not(:disabled) {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtn};
      border-color: ${({ theme }) => theme.colors.Buttons.primary.priBtn};
    }
    &.ant-btn-color-primary.ant-btn-variant-outlined:not(:disabled):hover {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtnHov};
      border-color: ${({ theme }) => theme.colors.Buttons.primary.priBtnHov};
    }
    &.ant-btn-color-primary.ant-btn-variant-outlined:not(:disabled):active {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtnAct};
      border-color: ${({ theme }) => theme.colors.Buttons.primary.priBtnAct};
    }
    &.ant-btn-color-primary.ant-btn-variant-outlined:disabled {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtnDisTxt};
      border-color: ${({ theme }) => theme.colors.Buttons.primary.priBtnDisTxt};
      background-color: transparent;
    }

    /* Primary - Text */
    &.ant-btn-color-primary.ant-btn-variant-text:not(:disabled) {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtn};
      background-color: transparent;
    }
    &.ant-btn-color-primary.ant-btn-variant-text:not(:disabled):hover {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtnHov};
      background-color: transparent;
    }
    &.ant-btn-color-primary.ant-btn-variant-text:not(:disabled):active {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtnAct};
      background-color: transparent;
    }
    &.ant-btn-color-primary.ant-btn-variant-text:disabled {
      color: ${({ theme }) => theme.colors.Buttons.primary.priBtnDisTxt};
      border: none;
      background-color: transparent;
    }

    /* Default - Solid */
    &.ant-btn-color-default.ant-btn-variant-solid:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.Buttons.default.defBtn};
    }
    &.ant-btn-color-default.ant-btn-variant-solid:not(:disabled):hover {
      background-color: ${({ theme }) =>
        theme.colors.Buttons.default.defBtnHov};
    }
    &.ant-btn-color-default.ant-btn-variant-solid:not(:disabled):active {
      background-color: ${({ theme }) =>
        theme.colors.Buttons.default.defBtnAct};
    }
    &.ant-btn-color-default.ant-btn-variant-solid:disabled {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtnDisTxt};
      border: none;
      background-color: ${({ theme }) =>
        theme.colors.Buttons.default.defBtnDisBg};
    }

    /* Default - Outlined */
    &.ant-btn-color-default.ant-btn-variant-outlined:not(:disabled) {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtn};
      border-color: ${({ theme }) => theme.colors.Buttons.default.defBtn};
    }
    &.ant-btn-color-default.ant-btn-variant-outlined:not(:disabled):hover {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtnHov};
      border-color: ${({ theme }) => theme.colors.Buttons.default.defBtnHov};
    }
    &.ant-btn-color-default.ant-btn-variant-outlined:not(:disabled):active {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtnAct};
      border-color: ${({ theme }) => theme.colors.Buttons.default.defBtnAct};
    }
    &.ant-btn-color-default.ant-btn-variant-outlined:disabled {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtnDisTxt};
      border-color: ${({ theme }) => theme.colors.Buttons.default.defBtnDisTxt};
      background-color: transparent;
    }

    /* Default - Text */
    &.ant-btn-color-default.ant-btn-variant-text:not(:disabled) {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtn};
      background-color: transparent;
    }
    &.ant-btn-color-default.ant-btn-variant-text:not(:disabled):hover {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtnHov};
      background-color: transparent;
    }
    &.ant-btn-color-default.ant-btn-variant-text:not(:disabled):active {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtnAct};
      background-color: transparent;
    }
    &.ant-btn-color-default.ant-btn-variant-text:disabled {
      color: ${({ theme }) => theme.colors.Buttons.default.defBtnDisTxt};
      border: none;
      background-color: transparent;
    }
  }

  & svg {
    width: ${({ $size }) => ($size === "sm" ? "16px" : "24px")} !important;
    height: ${({ $size }) => ($size === "sm" ? "16px" : "24px")} !important;
  }
`;
