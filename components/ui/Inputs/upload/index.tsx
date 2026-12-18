"use client";

import { Form, Upload } from "antd";
import { CircleX, FileUp } from "lucide-react";
import React from "react";
import styled from "styled-components";

interface UploadUikitProps {
  value?: File | null;
  onChange?: (file: File | null) => void;
  accept?: string;
  placeholder?: string;
  disabled?: boolean;
}

export const UploadUikit: React.FC<UploadUikitProps> = ({
  value,
  onChange,
  accept,
  placeholder = "نام فایل",
  disabled = false,
  //   ...props
}) => {
  const { status } = Form.Item.useStatus();
  const hasError = status === "error";

  return (
    <Wrapper $disabled={disabled} $error={hasError}>
      <FileName $empty={!value}>
        <span>{value?.name ?? placeholder}</span>

        {value && (
          <RemoveButton
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onChange?.(null);
            }}
          >
            <CircleX size={16} />
          </RemoveButton>
        )}
      </FileName>

      <AntdUploadStyled
        accept={accept}
        disabled={disabled}
        showUploadList={false}
        beforeUpload={(file) => {
          onChange?.(file);
          console.log(file);
          return false;
        }}
      >
        <ButtonStyled>
          <FileUp size={20} />
          <span>انتخاب فایل</span>
        </ButtonStyled>
      </AntdUploadStyled>
    </Wrapper>
  );
};

const Wrapper = styled.div<{ $disabled: boolean; $error?: boolean }>`
  display: flex;
  align-items: stretch;
  height: 40px;
  border: 1px solid
    ${({ theme, $error }) =>
      $error
        ? theme.colors.Upload.errBorderColor
        : theme.colors.Upload.defBorderColor};
  border-radius: 8px;
  overflow: hidden;
`;

const AntdUploadStyled = styled(Upload)`
  display: flex;
  flex: 1;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.Upload.defBgColor};
  color: ${({ theme }) => theme.colors.base.white};
  height: 100%;

  .ant-upload {
    display: flex;
    height: 100%;
  }
`;

const ButtonStyled = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 24px;
  cursor: pointer;
`;

const FileName = styled.div<{ $empty: boolean }>`
  flex: 1;
  display: flex;
  align-items: center;
  font-size: var(--text-body5);
  font-weight: var(--text-body5--font-weight);
  line-height: var(--text-body5--line-height);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  justify-content: space-between;
  padding-inline: 8px;
  gap: 8px;

  & > span {
    flex: 1;
  }
`;

const RemoveButton = styled.button`
  display: flex;
  align-items: center;
  padding: 0;
  border: none;
  background-color: transparent;
  color: inherit;
  cursor: pointer;
`;
