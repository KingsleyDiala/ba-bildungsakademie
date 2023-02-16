import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import Image from "next/image";

const TopBanner = ({ text, image, alt }) => {
  return (
    <Section>
      <div >
        <Image className="img" layout="fill" placeholder="blur" blurDataURL={image} src={image} alt={alt} />
      </div>
      <div className="gradient"></div>
      <Container>
        <h3>{text}</h3>
      </Container>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 300">
        <path
          fill="#fff"
          fillOpacity="1"
          d="M0,224L120,240C240,256,480,288,720,288C960,288,1200,256,1320,240L1440,224L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"
        ></path>
      </svg>
    </Section>
  );
};

export default TopBanner;

// =============== STYLED COMPONENTS ==================
const Section = styled.section`
  position: relative;
  overflow: hidden;
  top: 120px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  & .gradient {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      270deg,
      rgba(6, 27, 87, 0.1) 21%,
      rgba(6, 27, 87, 1) 87%
    );
  }
  & .img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    top: 0;
  }
  @media ${device.tablet} {
    top: 70px;
  }
  & .gradient {
    background: linear-gradient(
      270deg,
      rgba(6, 27, 87, 0.1) 11%,
      rgba(6, 27, 87, 0.9) 67%
    );
  }
  @media ${device.mobileL} {
    top: 70px;
    & .gradient {
      background: linear-gradient(
        270deg,
        rgba(6, 27, 87, 0.1) 0%,
        rgba(6, 27, 87, 0.7) 0%
      );
    }
  }
  & svg {
    position: absolute;
    bottom: 0;
    display: none;
  }
`;
const Container = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  padding: 170px 0;
  & h3 {
    margin: 0;
    font-size: 3rem;
    text-align: center;
    color: ${({ theme }) => theme.color.primary};
  }
  @media ${device.tablet} {
    padding: 150px 0;
  }
  @media ${device.mobileL} {
    & h3 {
      font-size: 2rem;
      width: 95%;
    }
  }
`;
