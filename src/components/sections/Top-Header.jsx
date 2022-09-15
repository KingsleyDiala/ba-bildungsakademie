import React from "react";
import styled from "styled-components";
import {
  UilFacebookF,
  UilLinkedin,
  UilWhatsapp,
  UilPhone,
  UilEnvelope,
} from "@iconscout/react-unicons";
import Link from "next/link";
import { device } from "../../../public/breakpoints";

// ==================== FUNCTIONAL COMPONENT =================

const TopHeader = () => {
  return (
    <Header>
      <Container>
        <LeftContainer>
          <div>
            <UilPhone size={15} />
            <a href="tel:0361/78988101">0361/78988101</a>
          </div>
          <div>
            <UilEnvelope size={15} />
            <a href="mailto:service@ba-bildungsakademie.de">
              service@ba-bildungsakademie.de
            </a>
          </div>
        </LeftContainer>

        <RightContainer>
          <Link href={"/kontakt"}> Kontakt </Link>
          <Link href={"/impressum"}>Impressum</Link>
          <UilFacebookF size={20} />
          <UilLinkedin size={20} />
          <UilWhatsapp size={20} />
        </RightContainer>
      </Container>
    </Header>
  );
};

export default TopHeader;

// ================== STYLED COMPONENTS ===================
const Header = styled.section`
  overflow: hidden;
  width: 100%;
  height: 40px;
  display: grid;
  place-items: center;
  background-color: #00062d;
  position: fixed;
  z-index: 10;
  animation: slideDown .5s forwards;

  @media ${device.tablet} {
    display: none;
  }
  @keyframes slideDown {
    0% {
      top: 10%;
      opacity: 0;
    }

    100% {
      top: 0;
      opacity: 1;
    }
  }
`;
const Container = styled.div`
  width: 80%;
  max-width: 1232px;
  height: fit-content;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 0;
`;
const LeftContainer = styled.div`
  display: flex;
  column-gap: 2rem;
  color: aliceblue;
  transition: color 0.4s ease;
  & div {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 10px;
  }
  * {
    font-size: 0.9rem;
    &:hover {
      color: ${({ theme }) => theme.color.accent1};
    }
    &:active {
      transition: all 0.4s ease;
      transform: scale(0.8);
    }
  }
`;
const RightContainer = styled.div`
  color: aliceblue;
  display: flex;
  column-gap: 1rem;
  transition: all 0.3s ease;
  * {
    font-size: 0.9rem;
    &:hover {
      color: ${({ theme }) => theme.color.accent1};
      cursor: pointer;
    }
    &:active {
      transition: all 0.4s ease;
      transform: scale(0.8);
    }

    @media ${device.laptop} {
      display: none;
    }
  }
`;
