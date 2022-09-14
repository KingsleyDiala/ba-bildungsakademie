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
        <Image placeholder="blur" blurDataURL="/assets/logo1.jpg" src={"/assets/logo1.jpg"} height={45} width={140} />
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
  padding: 15px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  & img {
    border-radius: 5px;
  }
`;
