import Link from "next/link";
import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { Button } from "@mui/material";
import EastIcon from "@mui/icons-material/East";

const Websites = () => {
  return (
    <Section>
      <Container>
        {/* Bildungsakademie */}
        <Item>
          <ItemContainer
            style={{
              backgroundImage: "url(/assets/slider-2.jpg)",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
            }}
          >
            <OverLay
              style={{
                background:
                  "linear-gradient(90deg, rgba(28, 181, 224, .5) 0%, rgba(0, 8, 81, .5) 100%)",
              }}
            >
              <h5>Bildungsakademie</h5>
              <LinksContainer>
                <ContainerLeft>
                  <Link href={"/umschulung"}>Umschulung</Link>
                  <Link href={"/wieterbildung"}>Weiterbildung</Link>
                  <Link href={"/arbietsvermittlung"}>Arbeitsvermittlung</Link>
                  <Link href={"/bildungsgutschein"}>Bildungsgutschein</Link>
                </ContainerLeft>
                <ContainerRight>
                  <Link href={"/umschulung"}>Sprache</Link>
                  <Link href={"/wieterbildung"}>Coaching</Link>
                  <Link href={"/arbietsvermittlung"}>Beratung</Link>
                  <Link href={"/bildungsgutschein"}>Maßnahmen</Link>
                </ContainerRight>
              </LinksContainer>
            </OverLay>
          </ItemContainer>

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
        </Item>

        {/* Fahrshcule */}
        <Item>
          <ItemContainer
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
              <h5>Fahrshcule</h5>
              <LinksContainer>
                <ContainerLeft>
                  <Link href={"/umschulung"}>Klasse A</Link>
                  <Link href={"/wieterbildung"}>Klasse B</Link>
                </ContainerLeft>
                <ContainerRight>
                  <Link href={"/umschulung"}>Klasse C</Link>
                  <Link href={"/wieterbildung"}>Klasse D</Link>
                </ContainerRight>
              </LinksContainer>
            </OverLay>
          </ItemContainer>

          <ButtonContainer>
            <Link href={"https://www.ba-fahrschule.de"}>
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
            </Link>
          </ButtonContainer>
        </Item>

        {/* Pflege */}
        <Item>
          <ItemContainer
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
              <LinksContainer style={{ width: "100%" }}>
                <ContainerLeft style={{ width: "100%" }}>
                  <Link href={"/umschulung"}>PflegeMaßnahmen</Link>
                  <Link href={"/wieterbildung"}>KrankenPlege</Link>
                  <Link href={"/arbietsvermittlung"}>Beratung</Link>
                  <Link href={"/umschulung"}>Haushaltsführung</Link>
                </ContainerLeft>
              </LinksContainer>
            </OverLay>
          </ItemContainer>

          <ButtonContainer>
            <Link href={"https://www.ba-pflege.de"}>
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
            </Link>
          </ButtonContainer>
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
`;
const Container = styled.div`
  margin-top: 80px;
  width: 80%;
  max-width: 1332px;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 3rem 3rem;
  @media ${device.mobileL} {
    width: 90%;
  }
  @media ${device.mobileS} {
    width: 95%;
  }
`;
const Item = styled.div`
  width: 390px;
  height: 300px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  @media ${device.mobileL} {
    height: 350px;
  }
`;
const ItemContainer = styled.div`
  width: 100%;
  height: 230px;
  border-radius: 10px;
  overflow: hidden;
  @media ${device.mobileL} {
    height: 280px;
  }
`;
const OverLay = styled.div`
  padding: 40px 30px;
  background-color: bisque;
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
const LinksContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  column-gap: 4rem;
  @media ${device.mobileS} {
    column-gap: 2rem;
  }
`;
const ContainerLeft = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 0.2rem;
  & a {
    transition: all 0.4s ease;
  }
  & a:hover {
    padding-left: 5px;
  }
  @media ${device.mobileL} {
    row-gap: .5rem;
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
  justify-content: center;
  row-gap: 0.2rem;
  & a {
    transition: all 0.4s ease;
  }
  & a:hover {
    padding-left: 5px;
  }
`;
const ButtonContainer = styled.div`
  border-radius: 10px;
  width: 100%;
  height: 56px;
  font-family: "Poppins", sans-serif;
  font-size: 18px;
  font-weight: 600;
`;

