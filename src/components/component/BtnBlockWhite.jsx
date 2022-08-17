import React from "react";
import styled from "styled-components";
import { UilArrowRight } from "@iconscout/react-unicons";
import Link from "next/link";
import { device } from "../../../public/breakpoints";

const BtnBlockWhite = ({ text, link }) => {
  return (
    <Container>
      <Link href={`${link}`}>
        <a>
          <span>{text}<UilArrowRight /></span>
          
        </a>
      </Link>
    </Container>
  );
};

export default BtnBlockWhite;

// ================= STYLED COMPONENTS =============
const Container = styled.button`
  outline: none;
  background-color: transparent;
  border: 2px solid ${({ theme }) => theme.color.primary};
  padding: 16px 50px;
  color: ${({ theme }) => theme.color.primary};
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  transition: all 0.4s ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 10px;
  &:hover {
    color: ${({ theme }) => theme.color.secondary};
    background-color: ${({ theme }) => theme.color.primary};
    border: 2px solid ${({ theme }) => theme.color.primary};
  }
  &:active {
    transform: scale(0.8);
  }
  & span {
    display: flex;
    justify-content: center;
    align-items: center;
    column-gap: 8px;
  }
  @media ${device.tablet} {
    &:active {
      transform: none;
    }
  }
`;
