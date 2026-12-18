"use client";

import { Select, SelectProps } from "antd";
import { ChevronDown, CircleX } from "lucide-react";
import React from "react";
import styled from "styled-components";

export const SelectUikit: React.FC<SelectProps> = (props) => {
  console.log("props", props);
  const clearIcon = (
    <div>
      <CircleX size={16} className="text-Gray-7" />
    </div>
  );

  return (
    <AntdSelectStyled
      suffix={<ChevronDown size={16} className="text-Gray-9" />}
      allowClear={{ clearIcon }}
      {...props}
    />
  );
};

const AntdSelectStyled = styled(Select)`
  height: 40px;
  border-radius: 8px;
  padding: 6px 8px;
  font-size: var(--text-body5);
  font-weight: var(--text-body5--font-weight);
  line-height: var(--text-body5--line-height);

  .ant-select-clear {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &:focus {
    box-shadow: none;
  }
`;
