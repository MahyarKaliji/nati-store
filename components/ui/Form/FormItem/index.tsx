"use client";

import { Form, FormItemProps } from "antd";
import React from "react";
import styled from "styled-components";

const FormItemUikit: React.FC<FormItemProps> = ({ children, ...props }) => {
  return (
    <AntdFormItemStyled className="itemm" {...props}>
      {children}
    </AntdFormItemStyled>
  );
};

export default FormItemUikit;

const AntdFormItemStyled = styled(Form.Item)`
  &.ant-form-item-has-error {
    .ant-form-item-label > label.ant-form-item-required {
      color: ${({ theme }) => theme.colors.Form.formError};
    }
  }

  .ant-form-item-label {
    height: 24px;
    padding-bottom: 4px !important;

    & > label {
      color: ${({ theme }) => theme.colors.Form.label};
      font-size: 14px;
      line-height: 1.8;
      font-weight: 400;
    }
  }

  .ant-form-item-row:hover .ant-form-item-label > label {
    color: ${({ theme }) => theme.colors.Form.labelHover};
  }

  .ant-form-item-row:focus-within .ant-form-item-label > label {
    color: ${({ theme }) => theme.colors.Form.labelFocus};
  }

  .ant-form-item-label > label::after {
    content: "";
  }

  .ant-form-item-label > label.ant-form-item-required::before {
    content: "";
  }
  .ant-form-item-label > label.ant-form-item-required::after {
    content: "*";
    display: inline-block;
    color: ${({ theme }) => theme.colors.Form.reqIcon};
    font-size: 16px;
    visibility: visible;
    line-height: 1;
    position: absolute;
    inset-inline-end: -10px;
    inset-block-start: 30%;
    margin: 0;
  }

  .ant-form-item-additional
    > .ant-form-item-explain
    > .ant-form-item-explain-error {
    color: ${({ theme }) => theme.colors.Form.formError};
    font-size: 10px;
    line-height: 1.8;
    font-weight: 400;
  }

  .ant-form-item-control-input-content:focus-visible {
    outline: none;
  }
`;
