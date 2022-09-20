import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";

const UmschulungSection = ({ content }) => {
  return (
    <Section>
      <Container>
        <h3>Umschulung</h3>
        <h6>
          Sie sind sich sicher, dass Sie sich beruflich neu orientieren, müssen,
          wissen aber nicht, für welchen Beruf Sie sich begeistern können?
        </h6>
        <Box>
          <p>Wir beraten Sie gerne!</p>
          <p>
            Für Ihre Umschulung in Erfurt haben wir die Tools, die Ihnen helfen,
            verschiedene Berufe kennenzulernen, um endlich Ihren Wunschberuf zu
            finden.
          </p>
        </Box>
        <h6>
          Sie haben Ihren Traumjob gefunden, verfügen aber nicht über die
          erforderlichen Fähigkeiten und Kenntnisse, um sich in diesem Bereich
          zu behaupten?{" "}
        </h6>
        <Box>
          <p>
            Die BA Bildungsakademie GmbH bietet Ihnen verschiedene Umschulungs-
            und Weiterbildungsprogramme an, die es Ihnen ermöglichen, sich zu
            Qualifizieren und Ihren Horizont zu erweitern.
          </p>
          <p>
            Holen Sie sich hier alle Informationen und Angebote, die Sie
            brauchen und starten Sie mit Begeisterung und Schwung in Ihre
            Karriere.
          </p>
        </Box>
      </Container>
    </Section>
  );
};

export default UmschulungSection;

// ============== STYLED COMPONENTS ===================
const Section = styled.section`
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${device.mobileL} {
    top: 90px;
  }
`;
const Container = styled.div`
  width: 65%;
  max-width: 1232px;
  height: fit-content;
  padding: 100px 0px;
  & h6 {
    margin: 2.5rem 0 1rem 0;
    opacity: 0.9;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    border-radius: 10px;
  }
  & h3 {
    margin: 0 0 2rem 0;
    opacity: 0.9;
    font-size: 30px;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    border-radius: 10px;
  }
  & .bold {
    font-weight: 400;
    font-style: italic;
  }
  & p {
    opacity: 0.8;
  }
  @media ${device.laptop} {
    width: 80%;
    padding-top: 50px;
  }
  @media ${device.mobileL} {
    width: 90%;
  }
`;
const Box = styled.div`
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 20px 20px;
  border-radius: 5px;
`;
