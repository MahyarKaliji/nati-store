"use client";

import styled from "styled-components";
import React from "react";
import { Input, InputProps } from "antd";
import { KeyRound } from "lucide-react";

export const PasswordInputUikit: React.FC<InputProps> = (props) => {
  return (
    <AntdPasswordInput
      dir="ltr"
      // suffix={null}
      prefix={<KeyRound size={16} />}
      type={"password"}
      {...props}
    />
  );
};

const AntdPasswordInput = styled(Input)`
  height: 40px;
  border-radius: 8px;
  padding: 6px 8px;
  font-size: var(--text-body5);
  font-weight: var(--text-body5--font-weight);
  line-height: var(--text-body5--line-height);

  &:focus {
    box-shadow: none;
  }
`;
