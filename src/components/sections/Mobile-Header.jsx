import React from "react";
import styled from "styled-components";
import Image from "next/image";
import { device } from "../../../public/breakpoints";
import Drawer from "../component/Drawer";
import { MobileDrawer } from "../component";

const MobileHeader = () => {
  return (
    <Header>
      <Container>
        <Image
          placeholder="blur"
          alt="Logo"
          blurDataURL="/assets/logo1.jpg"
          src={
            "https://media.graphassets.com/glNAkem7SIWgSFiEJ5ie?_gl=1*ljn4ch*_ga*NjMwNTM3MTYuMTY1Nzc4NjAzMA..*_ga_G6FYGSYGZ4*MTY2MzYxNTg4Ny4zOC4xLjE2NjM2MTYwMDUuMjEuMC4w"
          }
          height={40}
          width={120}
        />
        <MobileDrawer />
      </Container>
    </Header>
  );
};

export default MobileHeader;

// ===================== STYLED COMPONENTS ===================
const Header = styled.section`
  display: none;
  width: 100%;
  background-color: ${({ theme }) => theme.color.secondary};
  z-index: 10;
  position: fixed;
  box-shadow: 0px 5px 20px 10px rgba(0, 0, 0, 0.3);
  @media ${device.tablet} {
    display: block;
  }
`;
const Container = styled.div`
  opacity: 1;
  padding: 15px 8%;
  display: flex;
  flex-direction: row-reverse;
  justify-content: space-between;
  align-items: center;
  & img {
    border-radius: 5px;
  }
`;
