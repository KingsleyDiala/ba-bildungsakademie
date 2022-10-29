import styled from "styled-components";
import React from "react";
import { device } from "../../../public/breakpoints";
import Image from "next/image";
import { BtnBlockWhite } from "../component/index";

const CallToAction = () => {
  return (
    <Container>
      <Image
        alt="Photo of smiling university student"
        src={"/assets/megaMenu1.jpg"}
        layout="fill"
        objectFit="cover"
        placeholder="blur"
        blurDataURL={"/assets/megaMenu1"}
      />
      <Overlay></Overlay>
      <TextContainer>
        <h4>Mit jemandem sprechen</h4>
        <BtnBlockWhite link={"/kontakt"} text={"Kontakt"} />
      </TextContainer>
    </Container>
  );
};

export default CallToAction;

// ================= STYLED COMPONENTS ===============
const Container = styled.div`
  opacity: 0.9;
  position: relative;
  width: 300px;
  height: 450px;
  overflow: hidden;
  border-radius: 10px;
  & img {
    transition: all 1s ease;
  }
  &:hover {
    img {
      transition: transform 1s ease;
      transform: scale(1.1);
    }
  }
  @media screen and (max-width: 980px) {
    width: 45%;
  }
  @media ${device.tablet} {
    width: 45%;
    &:hover {
      img {
        transform: none;
      }
    }
  }
  @media ${device.mobileL} {
    width: 100%;
  }
`;
const Overlay = styled.div`
  position: absolute;
  opacity: 0.5;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  background-image: radial-gradient(
    circle,
    #0b3574,
    #004581,
    #00558c,
    #006596,
    #18759e
  );
`;
const TextContainer = styled.div`
  position: absolute;
  bottom: 10%;
  left: 50%;
  transform: translateX(-50%);
  color: ${({ theme }) => theme.color.primary};
  & h4 {
    color: ${({ theme }) => theme.color.primary};
  }
`;
