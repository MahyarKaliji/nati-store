"use client";

import { Input } from "antd";
import { TextAreaProps } from "antd/es/input";
import React from "react";
import styled from "styled-components";

export const TextareaUikit: React.FC<TextAreaProps> = (props) => {
  return <AntdTextareaStyled rows={4} {...props} />;
};

const AntdTextareaStyled = styled(Input.TextArea)`
  border-radius: 8px;
  padding: 6px 8px;
  font-size: var(--text-body5);
  font-weight: var(--text-body5--font-weight);
  line-height: var(--text-body5--line-height);
`;
