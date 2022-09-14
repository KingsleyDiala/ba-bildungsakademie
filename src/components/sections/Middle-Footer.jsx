import Link from "next/link";
import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";

const MiddleFooter = () => {
  return (
    <Section>
      <Container>
        <Link href={"/datenschutz"}> Datenschutz </Link>
        <Link href={"/impressum"}> Impressum </Link>
        <Link href={"/datenschutzeinstellungen"}> Datenschutzeinstellung </Link>
      </Container>
    </Section>
  );
};

export default MiddleFooter;

// ================== STYLED COMPONENTS ================
const Section = styled.section`
  position: relative;
  top: 120px;
  background-color: ${({ theme }) => theme.color.secondary};
  margin-top: 1px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  color: ${({ theme }) => theme.color.primary};
  width: 80%;
  max-width: 1232px;
  display: flex;
  column-gap: 1rem;
  padding: 30px 0;
  & a {
    opacity: 0.7;
    transition: all 0.4s ease;
    &:hover {
      color: ${({ theme }) => theme.color.accent1};
    }
    &:active {
      transform: scale(0.8);
    }
  }
  @media ${device.tablet} {
    width: 90%;
    flex-wrap: wrap;
    row-gap: 1rem;
  }
`;
