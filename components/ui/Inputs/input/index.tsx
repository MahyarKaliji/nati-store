"use client";

import { Input, InputProps } from "antd";
import React from "react";
import styled from "styled-components";

export const InputUikit: React.FC<InputProps> = ({ height = 40, ...props }) => {
  return <AntdInputStyled $height={height} {...props} />;
};

const AntdInputStyled = styled(Input)<{ $height: number | string }>`
  padding: 6px 8px;
  border-radius: 8px;
  font-size: var(--text-body5);
  font-weight: var(--text-body5--font-weight);
  line-height: var(--text-body5--line-height);
  height: ${({ $height }) => (Number($height) ? `${$height}px` : $height)};
  background-color: transparent;

  &::placeholder {
    color: ${({ theme }) => theme.colors.Inputs.placeholder};
  }

  &:focus {
    box-shadow: none;
  }

  &:disabled {
    background-color: red;
  }
`;
