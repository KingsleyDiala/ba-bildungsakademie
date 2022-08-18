import React from "react";
import styled from "styled-components";
import Button from "@mui/material/Button";
import { device } from "../public/breakpoints";
import Image from "next/image";
import logo from "../public/assets/logo.png";
import Link from "next/link";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

// =================== STYLED COMPONENT ===================

const Hero = styled.div`
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  & * {
  }

  @media ${device.mobileL} {
    padding: 100px 0;
  }
  @media (max-width: 200px) {
    display: none;
  }
`;
const Container = styled.div`
  padding: 50px 0px;
  width: 90%;
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
  align-items: center;
  row-gap: 3rem;
  z-index: 2;

  @media ${device.tablet} {
    row-gap: 3rem;
  }
  @media ${device.mobileL} {
    row-gap: 4rem;
  }
`;
const TextContainer = styled.div`
  height: fit-content;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  overflow: hidden;
  row-gap: 1rem;

  @media ${device.mobileL} {
    width: 90%;
  }
`;
const LogoContainer = styled.div`
  position: absolute;
  height: 250px;
  width: 250px;
  z-index: 1;
  opacity: 0.2;
  top: 8%;
  left: 50%;
  transform: translate(-50%, -50%);

  @media ${device.mobileL} {
    top: 5%;
  }
`;
const ItemContainer = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 3rem;
  position: relative;
  z-index: 2;
  position: relative;

  @media ${device.laptopM} {
    width: 90%;
  }

  @media ${device.laptop} {
    width: 95%;
  }
  @media ${device.tablet} {
    flex-wrap: wrap;
    row-gap: 3rem;
    justify-content: center;
  }

  @media ${device.mobileL} {
    width: fit-content;
  }
`;
const Title = styled.h2`
  margin: 0;
  color: aliceblue;
  font-size: 2.5rem;
  text-align: center;
  font-weight: 900;
  font-family: "Roboto", sans-serif;
  z-index: 2;
  line-height: 2.9rem;

  @media ${device.tablet} {
    font-size: 2rem;
    font-weight: 800;
  }

  @media ${device.mobileL} {
    font-size: 1.8rem;
  }
`;
const SubText = styled.p`
  margin: 0;
  color: aliceblue;
  font-size: 16px;
  font-family: "Poppins", sans-serif;
  text-transform: capitalize;
  z-index: 2;
  text-align: center;
`;
const Item = styled.div`
  max-width: 300px;
  width: 30%;
  max-height: 500px;
  height: 100%;
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
  position: relative;

  @media ${device.laptopM} {
    max-width: 300px;
    max-height: 500px;
  }

  @media ${device.laptop} {
    max-width: 250px;
    max-height: 400px;
  }

  @media ${device.tablet} {
    max-height: 300px;
    max-width: 200px;
  }

  @media ${device.mobileL} {
    max-width: 90%;
    width: 90%;
    max-height: 500px;
  }
`;
const ImageContainer = styled.div`
  width: 100%;
  height: 500px;
  background-color: lightgray;
  border-radius: 10px;
  transition: transform 0.5s ease-out;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  &:hover * {
    transition: all 0.4s ease-out;
    transform: scale(1.03);
  }
`;
const ButtonContainer = styled.div`
  border-radius: 7px;
  width: 100%;
  height: 56px;
  font-family: "Poppins", sans-serif;
  font-size: 18px;
  font-weight: 600;
`;

// ==================  FUNCTION COMPONENT =================

const FrontPage = () => {
  return (
    <AnimatedOnScroll
      animationIn="fadeIn"
      animationInDuration="1000"
      animationInDelay="100"
    >
      <Hero>
        <Container>
          <TextContainer>
            <LogoContainer>
              <Image src={logo} alt="logo" />
            </LogoContainer>
            <Title>
              WILLKOMEN <br /> BEI DER <br /> BA BILDUNGSAKADEMIE
            </Title>
            <SubText>
              Bitte wählen Sie eine Website, die Sie besuchen möchten.
            </SubText>
          </TextContainer>
          <ItemContainer>
            {/* =============  BA BILDUNGSAKADEMIE ============= */}
            <Item>
              <Link href={"/startseite"}>
                <ImageContainer>
                  <Image
                    placeholder="blur"
                    objectFit="cover"
                    blurDataURL="/assets/website.png"
                    layout="fill"
                    src={"/assets/website.png"}
                  />
                </ImageContainer>
              </Link>
              <ButtonContainer>
                <Link href={"/startseite"}>
                  <Button
                    sx={{
                      width: "100%",
                      height: "100%",
                      color: "white",
                      borderColor: "white",
                      border: "2px solid",
                    }}
                    variant="outlined"
                  >
                    Bildungsakademie
                  </Button>
                </Link>
              </ButtonContainer>
            </Item>

            {/* =============  BA FAHRSCHULE ============= */}
            <Item>
              <ImageContainer></ImageContainer>
              <ButtonContainer>
                <Button
                  sx={{
                    width: "100%",
                    height: "100%",
                    color: "white",
                    borderColor: "white",
                    border: "2px solid",
                  }}
                  variant="outlined"
                >
                  FAHRSCHULE
                </Button>
              </ButtonContainer>
            </Item>

            {/* =============  BA PFLEGE ============= */}
            <Item>
              <ImageContainer></ImageContainer>
              <ButtonContainer>
                <Button
                  sx={{
                    width: "100%",
                    height: "100%",
                    color: "white",
                    borderColor: "white",
                    border: "2px solid",
                  }}
                  variant="outlined"
                >
                  PFLEGE
                </Button>
              </ButtonContainer>
            </Item>
          </ItemContainer>
        </Container>
      </Hero>
    </AnimatedOnScroll>
  );
};

export default FrontPage;
