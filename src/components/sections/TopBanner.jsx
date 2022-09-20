import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";

const TopBanner = ({ text, image, alt }) => {
  return (
    <Section>
      <div className="img">
        <img src={image} alt={alt} />
      </div>
      <div className="gradient"></div>
      <Container>
        <h3>{text}</h3>
      </Container>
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
  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    top: 0;
  }
  @media ${device.tablet} {
    top: 97px;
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
`;
const Container = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  padding: 150px 0;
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
