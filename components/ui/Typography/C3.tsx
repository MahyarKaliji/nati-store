"use client";
import { FC, PropsWithChildren } from "react";
import styled from "styled-components";

interface IProps extends React.HTMLAttributes<HTMLDivElement> {}

export const C3: FC<IProps & PropsWithChildren> = (props) => {
  return <Container {...props} />;
};

const Container = styled.div`
  color: ${(props) => props.color || props.theme.colors.Text.primaryText};
  font-size: 10px;
  line-height: 180%;
  font-weight: 700;
`;
