import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";

const Details = () => {
  return (
    <Section>
      <Container>
        <LeftContainer>
          <h4>Unser Lehrkonzept</h4>
          <p>
            {" "}
            Das BA-Englisch-Trainingskonzept beinhaltet die Einbeziehung von
            alltäglichen Ereignissen, Themen und interaktiven Übungen, um unsere
            Lernenden zu motivieren. Unser Ziel ist es, dass unsere Kunden über
            solide Englisch- oder Deutschkenntnisse verfügen und einen leichten
            Zugang und Gebrauch der Sprache haben. Durch die Integration
            individueller und angepasster Ideen und Strategien wollen wir unsere
            Kunden professionell begleiten und unterstützen. Unsere
            Schulungsunterlagen sind modern und immer auf dem neuesten Stand.{" "}
          </p>
          <p>
            {" "}
            Vereinbaren Sie einen Termin mit unseren Koordinatoren für ein
            detailliertes Programm und Konzept, das direkt auf Ihr Unternehmen
            zugeschnitten ist. Wir helfen Ihnen, Ihre Sprach- und
            Kommunikationsfähigkeiten in Englisch und Deutsch zu verbessern.{" "}
          </p>
        </LeftContainer>
        <RightContainer>
          <h4> Wer unseren Kurs braucht </h4>
          <p>
            {" "}
            Sind Sie ein Unternehmen, das mit englischsprachigen Kunden zu tun
            hat?
          </p>
          <p> Ist Ihr Unternehmen ein Global Player </p>
          <p>
            {" "}
            Haben Sie ausländische Mitarbeiter, die ihre Deutschkenntnisse
            auffrischen müssen, um für das deutsche Arbeitsumfeld fit zu sein?{" "}
          </p>
          <p>
            {" "}
            Sind Sie eine Person, die die Notwendigkeit sieht, ihre Kenntnisse
            in Englisch und Deutsch zu erweitern?{" "}
          </p>
          <p>
            {" "}
            Vereinbaren Sie einen Termin mit unseren Koordinatoren, um ein
            detailliertes, auf Ihr Unternehmen zugeschnittenes Programm und
            Konzept zu erhalten. Wir helfen Ihnen, Ihre Sprach- und
            Kommunikationsfähigkeiten in Englisch und Deutsch zu verbessern.{" "}
          </p>
        </RightContainer>
      </Container>
    </Section>
  );
};

export default Details;

// ===================== STYLED COMPONENT ======================
const Section = styled.section`
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.section`
  width: 80%;
  max-width: 1232px;
  height: fit-content;
  display: flex;
  row-gap: 4rem;
  position: relative;
  padding: 100px 0;
  justify-content: space-between;
  & h4 {
    margin-top: 0;
    color: ${({ theme }) => theme.color.secondary};
  }
  & p {
    opacity: 0.8;
  }
  @media ${device.tablet} {
    flex-direction: column;
    padding: 80px 0;
  }
  @media ${device.mobileL} {
    width: 90%;
  }
`;
const LeftContainer = styled.section`
  width: 48%;
  height: fit-content;
  @media ${device.tablet} {
    width: 100%;
  }
`;
const RightContainer = styled.section`
  width: 48%;
  height: fit-content;
  @media ${device.tablet} {
    width: 100%;
  }
`;
