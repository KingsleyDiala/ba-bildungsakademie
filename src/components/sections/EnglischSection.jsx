import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";

const EnglishSection = ({ content }) => {
  return (
    <Section>
      <Container>
        <h6>Englisch im Beruf und Privatleben</h6>
        <Box>
          <p>
            Immer mehr Menschen benötigen Englischkenntnisse im Arbeitsbereich,
            als auch im Privatbereich. Wir die BA Bildungsakademie können Ihnen
            dabei helfen. Gemeinsam mit Ihnen stellen wir Ihren Bildungsstand
            fest und setzen da an wo es nötig ist. Indivudelles Lernen ist unser
            Art und Weise eine Fremdsprache zu vermitteln.{" "}
          </p>
          <p>
            Möchten Sie Vorträge perfekt präsentieren, Besprechungen
            durchführen, Telefonkonferenzen abhalten, E-Mails oder Berichte in
            perfektem Englisch schreiben und mit anderen Kollegen oder Kunden
            auf Englisch in Kontakt treten? Oder möchten Sie ins Ausland fahren
            und benötigen dafür Englischkenntnisse?
          </p>
          <p>
            Wir trainieren und coachen Geschäfts- und Privatpersonen in Business
            English, um sie sprachlich startklar für die heutige Geschäftswelt
            zu machen. Sprachbarrieren sollen für Sie kein Hinderniss mehr sein.
            Unsere Türen stehen immer offen, damit Sie uns besuchen können. Wir
            führen auch Englischkurse für Berufstätige vor Ort bei unseren
            Kunden durch.
          </p>
          <p>
            Dann ist die BA Bildungsakademie die perfekte Institution für Sie.
            Wir bieten Ihnen maßgeschneiderte Sprachtrainings an, die
            ausschließlich auf Ihre individuellen und unternehmerischen
            Bedürfnisse ausgerichtet sind. Auch wenn Sie privat Englisch lernen,
            wir nehmen Rücksicht auf Ihre Vorkenntnisse. Unsere langjährige
            Erfahrung in der Ausbildung und dem Coaching von muttersprachlichen
            englisch - und deutschsprachigen Fachkräften macht unseren Erfolg
            aus. So erhalten Sie die optimale Weiterbildung für Ihr Englisch.
          </p>
          <p>
            Buchen Sie einen Termin mit unseren Koordinatoren für ein
            detailliertes Programm und Konzept, direkt auf Ihr Unternehmen
            zugeschnitten. Wir helfen Ihnen ihre Sprach - und
            Kommunikationsfähigkeiten in der englischen und deutschen Sprache zu
            verbessern. Das BA English Trainingskonzept beinhaltet die
            Einbeziehung alltäglicher Ereignisse, Themen und interaktiver
            Übungen, um unsere Lernenden zu motivieren. Unser Ziel ist, dass
            unsere Kunden Englisch oder Deutsch solide beherrschen können und
            eine gute Zugänglichkeit zur Sprache und den Umgang mit der Sprache
            erwerben. Durch die Integration von individuellen und angepassten
            Ideen und Strategien wollen wir unsere Kunden fachgerecht betreuen
            und fördern. Unsere Trainingsmaterialien sind modern und immer auf
            dem neuesten Stand.
          </p>
        </Box>
      </Container>
    </Section>
  );
};

export default EnglishSection;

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
  display: flex;
  flex-direction: column;
  row-gap: 0.5rem;
`;
