import Link from "next/link";
import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { Button } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import Image from "next/image";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";

const Websites = () => {
  return (
    <Section>
      <Container>
        {/* ==================== BILDUNGSAKADEMIE ==================== */}
        <Item>
          <Link href={"/startseite"}>
            <TopContainer
              style={{
                backgroundImage: "url(/assets/slider-2.jpg)",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                cursor: "pointer",
              }}
            >
              <OverLay
                style={{
                  background:
                    "linear-gradient(90deg, rgba(28, 181, 224, .5) 0%, rgba(0, 8, 81, .5) 100%)",
                }}
              >
                <h5>Bildungsakademie</h5>
              </OverLay>
              <ImageContainer className="hover">
                <Image
                  width={160}
                  height={60}
                  objectFit="contain"
                  alt="Bildungsakademie Logo"
                  src={"/assets/BALogo.png"}
                />
              </ImageContainer>
            </TopContainer>
          </Link>

          <BottomContainer>
            <h4> Bildungsakademie</h4>

            <LinksContainer>
              <ContainerLeft>
                <Link href={"/umschulung"}>
                  <p>
                    <ArrowRightIcon /> Umschulung
                  </p>
                </Link>
                <Link href={"/weiterbildung"}>
                  <p>
                    <ArrowRightIcon /> Weiterbildung
                  </p>
                </Link>
                <Link href={"/arbietsvermittlung"}>
                  <p>
                    <ArrowRightIcon /> Arbeitsvermittlung
                  </p>
                </Link>
                <Link href={"/bildungsgutschein"}>
                  <p>
                    <ArrowRightIcon /> Bildungsgutschein
                  </p>
                </Link>
              </ContainerLeft>
              <ContainerRight>
                <Link href={"/kurs/sprache"}>
                  <p>
                    <ArrowRightIcon /> Sprache
                  </p>
                </Link>
                <Link href={"/fahrschule"}>
                  <p>
                    <ArrowRightIcon /> Fahrschule
                  </p>
                </Link>
                <Link href={"/beratung"}>
                  <p>
                    <ArrowRightIcon /> Beratung
                  </p>
                </Link>
                <Link href={"/Veranstaltungen"}>
                  <p>
                    <ArrowRightIcon /> Veranstaltung
                  </p>
                </Link>
              </ContainerRight>
            </LinksContainer>

            <ButtonContainer>
              <Link href={"/startseite"}>
                <Button
                  sx={{
                    width: "100%",
                    height: "100%",
                    color: "#001340",
                    borderColor: "white",
                    border: "1px solid",
                  }}
                  endIcon={<EastIcon />}
                  variant="outlined"
                >
                  Bildungsakademie
                </Button>
              </Link>
            </ButtonContainer>
          </BottomContainer>
        </Item>

        {/* ==================== FAHRSCHULE ==================== */}
        <Item style={{ backgroundColor: "#d6fbf6" }}>
          <Link passHref href={"https://www.ba-fahrschule.de"}>
            <a target={"_blank"} rel="noopener noreferrer">
              <TopContainer
                style={{
                  backgroundImage: "url(/assets/hero3.jpeg)",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                }}
              >
                <OverLay
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(0, 210, 255, .5) 0%, rgba(0, 201, 255, .5) 100%)",
                  }}
                >
                  <h5>Fahrschule</h5>
                </OverLay>
                <ImageContainer className="hover">
                  <Image
                    width={160}
                    height={60}
                    objectFit="contain"
                    alt="Fahrschule Logo"
                    src={"/assets/Logo BA FS.png"}
                  />
                </ImageContainer>
              </TopContainer>
            </a>
          </Link>

          <BottomContainer>
            <h4> BA Fahrschule </h4>
            <LinksContainer>
              <ContainerLeft>
                <Link
                  passHref
                  href={
                    "https://www.ba-fahrschule.de/index.php/fuehrerscheinklassen"
                  }
                >
                  <a target={"_blank"} rel="noopener noreferrer">
                    <p>
                      <ArrowRightIcon /> Klasse A
                    </p>
                  </a>
                </Link>
                <Link
                  passHref
                  href={
                    "https://www.ba-fahrschule.de/index.php/fuehrerscheinklassen"
                  }
                >
                  <a target={"_blank"} rel="noopener noreferrer">
                    <p>
                      <ArrowRightIcon /> Klasse B
                    </p>
                  </a>
                </Link>
              </ContainerLeft>
              <ContainerRight>
                <Link
                  passHref
                  href={
                    "https://www.ba-fahrschule.de/index.php/fuehrerscheinklassen"
                  }
                >
                  <a target={"_blank"} rel="noopener noreferrer">
                    <p>
                      <ArrowRightIcon /> Klasse C
                    </p>
                  </a>
                </Link>
                <Link
                  passHref
                  href={
                    "https://www.ba-fahrschule.de/index.php/fuehrerscheinklassen"
                  }
                >
                  <a target={"_blank"} rel="noopener noreferrer">
                    <p>
                      <ArrowRightIcon /> Klasse D
                    </p>
                  </a>
                </Link>
              </ContainerRight>
            </LinksContainer>
            <ButtonContainer>
              <Link passHref href={"https://www.ba-fahrschule.de"}>
                <a target={"_blank"} rel="noopener noreferrer">
                  <Button
                    sx={{
                      width: "100%",
                      height: "100%",
                      color: "#001340",
                      borderColor: "white",
                      border: "1px solid",
                    }}
                    endIcon={<EastIcon />}
                    variant="outlined"
                  >
                    Fahrschule
                  </Button>
                </a>
              </Link>
            </ButtonContainer>
          </BottomContainer>
        </Item>

        {/* ==================== PFLEGE ==================== */}
        <Item style={{ backgroundColor: "#fcecf0" }}>
          <Link passHref href={"https://www.ba-pflege.de"}>
            <a target={"_blank"} rel="noopener noreferrer">
              <TopContainer
                style={{
                  backgroundImage: "url('/assets/hero mobile4.jpg')",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                }}
              >
                <OverLay
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(252, 70, 107, .5) 0%, rgba(63, 94, 251, .5) 100%)",
                  }}
                >
                  <h5>Pflege</h5>
                </OverLay>
                <ImageContainer className="hover">
                  <Image
                    width={160}
                    height={60}
                    objectFit="contain"
                    alt="Fahrschule Logo"
                    src={"/assets/BA Pflege Logo.png"}
                  />
                </ImageContainer>
              </TopContainer>
            </a>
          </Link>

          <BottomContainer>
            <h4>BA Pflege</h4>
            <LinksContainer style={{ width: "100%" }}>
              <ContainerLeft style={{ width: "100%" }}>
                <Link href={"/#"}>
                  <p>
                    <ArrowRightIcon /> PflegeMaßnahmen
                  </p>
                </Link>
                <Link href={"/#"}>
                  <p>
                    <ArrowRightIcon /> KrankenPlege
                  </p>
                </Link>
                <Link href={"/#"}>
                  <p>
                    <ArrowRightIcon /> Häusliche KrankenPlege
                  </p>
                </Link>
              </ContainerLeft>
              <ContainerRight>
                <Link href={"/#"}>
                  <p>
                    <ArrowRightIcon /> Haushaltsführung
                  </p>
                </Link>
                <Link href={"/#"}>
                  <p>
                    <ArrowRightIcon /> Beratung
                  </p>
                </Link>
              </ContainerRight>
            </LinksContainer>
            <ButtonContainer>
              <Link passHref href={"https://www.ba-pflege.de"}>
                <a target={"_blank"} rel="noopener noreferrer">
                  <Button
                    sx={{
                      width: "100%",
                      height: "100%",
                      color: "#001340",
                      borderColor: "white",
                      border: "1px solid",
                    }}
                    endIcon={<EastIcon />}
                    variant="outlined"
                  >
                    Pflege
                  </Button>
                </a>
              </Link>
            </ButtonContainer>
          </BottomContainer>
        </Item>
      </Container>
    </Section>
  );
};

export default Websites;

// ======================= STYLED COMPONENTS ==================
const Section = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: fit-content;
  min-height: 90vh;
`;
const Container = styled.div`
  position: relative;
  margin-top: 80px;
  width: 90%;
  max-width: 1440px;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 3rem 3rem;
  transition: all 0.4s ease;
  @media ${device.mobileL} {
    width: 90%;
    padding: 30px 0 60px 0;
  }
  @media ${device.mobileM} {
    width: 95%;
  }
`;
const Item = styled.div`
  background-color: ${({ theme }) => theme.color.accent2};
  width: 400px;
  height: 650px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  border-radius: 10px;
  transition: all 0.4s ease;
  box-shadow: 5px 4px 10px 5px rgba(0, 0, 0, 0.1);
  position: relative;
  &:hover {
    box-shadow: 5px 4px 10px 5px rgba(0, 0, 0, 0.2);
    transition: all 0.4s ease;
    & .hover {
      top: 45%;
    }
  }
  @media ${device.tablet} {
    box-shadow: 5px 4px 10px 5px rgba(0, 0, 0, 0.1);
    :hover {
      box-shadow: none;
    }
  }
  @media ${device.mobileL} {
    padding-bottom: 20px;
  }
  @media (max-width: 380px) {
    height: fit-content;
  }
`;
const TopContainer = styled.div`
  width: 100%;
  height: 230px;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  @media ${device.mobileL} {
    height: 280px;
  }
`;
const ImageContainer = styled.div`
  position: absolute;
  width: 190px;
  height: 70px;
  margin-left: auto;
  margin-right: auto;
  top: 50%;
  left: 0;
  right: 0;
  border-top-right-radius: 20px;
  border-bottom-left-radius: 20px;
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.4s ease;
  opacity: 0.8;
  & img {
    position: relative;
  }
`;
const OverLay = styled.div`
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: center;
  width: 100%;
  height: 100%;
  color: ${({ theme }) => theme.color.primary};
  row-gap: 1rem;
  & h5 {
    margin: 0;
  }
`;
const BottomContainer = styled.div`
  height: 370px;
  width: 100%;
  padding: 30px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  position: relative;
  & h4 {
    margin-top: 20px;
    margin-bottom: 3rem;
  }
  & p {
    margin: 0;
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  @media ${device.mobileL} {
    padding: 20px;
    & h4 {
      margin-top: 10px;
      margin-bottom: 1rem;
    }
  }
  @media (max-width: 380px) {
    height: fit-content;
  }
`;
const LinksContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  column-gap: 1rem;
  position: relative;
  @media (max-width: 380px) {
    flex-direction: column;
  }
`;
const ContainerLeft = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 0.3rem;
  & a {
    transition: all 0.4s ease;
  }
  & a:hover {
    padding-left: 5px;
  }
  @media ${device.mobileL} {
    row-gap: 0.5rem;
    & a:hover {
      padding: none;
      text-decoration: underline;
      font-size: 1rem;
    }
  }
`;
const ContainerRight = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 0.3rem;
  & a {
    transition: all 0.4s ease;
  }
  & a:hover {
    padding-left: 5px;
  }
`;
const ButtonContainer = styled.div`
  position: absolute;
  bottom: 0px;
  left: 0;
  right: 0;
  margin-left: auto;
  margin-right: auto;
  border-radius: 10px;
  width: 80%;
  height: 56px;
  font-family: "Poppins", sans-serif;
  font-size: 18px;
  font-weight: 600;
  @media ${device.mobileL} {
    bottom: 20px;
  }
  @media (max-width: 380px) {
    position: relative;
    margin-top: 3rem;
    margin-left: 0;
    width: 100%;
  }
`;
