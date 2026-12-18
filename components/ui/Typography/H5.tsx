"use client";

import { FC, PropsWithChildren } from "react";
import styled from "styled-components";

interface IProps extends React.HTMLAttributes<HTMLDivElement> {}

export const H5: FC<IProps & PropsWithChildren> = (props) => {
  return <Container {...props} />;
};

const Container = styled.div`
  color: ${(props) => props.color || props.theme.colors.Text.primaryText};
  font-size: 20px;
  line-height: 140%;
  font-weight: 700;
`;
