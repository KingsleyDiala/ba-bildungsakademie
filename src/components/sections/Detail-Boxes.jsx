import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import BtnContained from "./Btn_Contained";
import BtnOutlined from "./Btn_Outlined";

const DetailBoxes = () => {
  return (
    <Section>
      <Container>
        <LeftContainer>
          <h6> Ausbildungsinhalte</h6>
          <h2> Ausbildungs-Programm </h2>
          <p>
            {" "}
            Als Mitglied des Presseclubs der Universität Oxford haben wir Zugang
            zu relevanten Schulungsressourcen, Nachrichten und Artikeln, die ein
            vielfältiges Klassenzimmer für Sprachschüler bilden. Unsere
            Lernenden erhalten Zugang zu Online-Aktivitäten in der Sprache, die
            sie lernen, um ihr Wissen innerhalb und außerhalb des Klassenzimmers
            zu verbessern und zu verinnerlichen.{" "}
          </p>
          <BtnContained link={"/kontakt"} text={"Kontakt"} />
        </LeftContainer>
        <RightContainer>
          <TopContainer>
            <h3 className="back"> Face-to-Face-Kurs </h3>
            <p className="back">
              {" "}
              Die moderne Art des Unterrichts im Klassenzimmer: Ein Lehrer
              unterstützt die Lernenden mit einem individuellen Lehrplan in
              Konversationskursen in der Gruppe, auf Wunsch auch mit
              Privatunterricht oder Einzelunterricht.{" "}
            </p>
            <p className="front">
              {" "}
              Wir bieten zahlreiche Themen aus verschiedenen Branchen an. Unser
              Professional-Kurs ist für Lernende geeignet, die ein
              strukturiertes Programm und einen vertieften Einblick in
              unternehmensrelevante Themen wünschen.{" "}
            </p>
            <div className="front btn">
              <BtnOutlined link={"/kontakt"} text={"Kontakt"} />
            </div>
          </TopContainer>
          <BottomContainer>
            <h3 className="back"> Unsere Methode </h3>
            <p className="back">
              {" "}
              Wir verwenden einen kommunikativen und aufgabenorientierten
              Ansatz, bei dem die mündlichen Fähigkeiten in praxisrelevanten
              Situationen trainiert werden. Rollenspiele, Übungen und
              Diskussionen sorgen für eine aktive Beteiligung der Teilnehmer,
              auch bei unterschiedlichen Lernstilen.{" "}
            </p>
            <p className="front">
              {" "}
              Während der Ausbildung führen wir regelmäßige Evaluierungen durch.
              Nach Abschluss der Schulung geben wir eine detaillierte Bewertung
              der Lernfortschritte und Empfehlungen für weitere Maßnahmen.{" "}
            </p>
            <div className="front btn">
              <BtnOutlined link={"/kontakt"} text={"Kontakt"} />
            </div>
          </BottomContainer>
        </RightContainer>
      </Container>
    </Section>
  );
};

export default DetailBoxes;

// ===================== STYLED COMPONENTS =====================
const Section = styled.div`
  position: relative;
  top: 120px;
  height: fit-content;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  column-gap: 2rem;
  width: 80%;
  max-width: 1232px;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  & h2 {
    margin: 2rem 0 0 0;
    color: ${({ theme }) => theme.color.secondary};
    line-height: 3.5rem;
    font-weight: 900;
  }
  & h3 {
    margin: 0;
    color: ${({ theme }) => theme.color.secondary};
    font-size: 2.5rem;
    line-height: 2.8rem;
  }
  & h6 {
    margin: 0;
    font-family: "Robot";
    font-size: 1.6rem;
    opacity: 0.6;
  }
  @media ${device.tablet} {
    flex-direction: column;
    row-gap: 2rem;
    padding: 80px 0;
  }
  @media ${device.mobileL} {
    width: 90%;
    & h2 {
      font-size: 2.5rem;
      margin-top: 1rem;
    }
  }
`;
const LeftContainer = styled.div`
  padding: 50px 80px;
  background-color: ${({ theme }) => theme.color.primary};
  width: 50%;
  box-shadow: 10px 10px 20px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;
  transition: all 0.4s ease;
  & p {
    margin-bottom: 3rem;
    margin-top: 2rem;
    opacity: 0.8;
  }
  &:hover {
    background-color: ${({ theme }) => theme.color.accent2};
  }
  @media ${device.laptop} {
    padding: 50px;
  }
  @media ${device.tablet} {
    width: 100%;
  }
  @media ${device.laptop} {
    padding: 50px 20px;
  }
`;
const RightContainer = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  transition: all 0.4s ease;
  row-gap: 2rem;
  & .front {
    display: none;
  }
  @media ${device.tablet} {
    width: 100%;
  }
`;
const TopContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: ${({ theme }) => theme.color.accent1};
  padding: 40px 60px;
  box-shadow: -2px 4px 10px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;
  height: 300px;
  & p {
    margin-top: 1rem;
    opacity: 0.8;
  }
  &:hover {
    background-color: ${({ theme }) => theme.color.secondary2};
    color: ${({ theme }) => theme.color.primary};
    & .back {
      display: none;
    }
    & .front {
      display: block;
    }
    & .btn {
      margin-top: 1rem;
    }
  }
  @media (max-width: 1136px) {
    height: fit-content;
  }
  @media ${device.laptop} {
    padding: 40px;
  }
  @media ${device.tablet} {
    width: 100%;
  }
  @media ${device.mobileL} {
    padding: 50px 20px;
  }
`;
const BottomContainer = styled.div`
  background-color: ${({ theme }) => theme.color.accent1};
  padding: 50px 60px;
  box-shadow: -4px -5px 20px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 300px;
  transition: all 0.4s ease;
  & p {
    margin-top: 1rem;
    opacity: 0.8;
  }
  &:hover {
    background-color: ${({ theme }) => theme.color.secondary2};
    color: ${({ theme }) => theme.color.primary};
    & .back {
      display: none;
    }
    & .front {
      display: block;
    }
    & .btn {
      margin-top: 1rem;
    }
  }
  @media (max-width: 1136px) {
    height: fit-content;
  }
  @media ${device.laptop} {
    padding: 40px;
  }
  @media ${device.mobileL} {
    padding: 50px 20px;
  }
`;
